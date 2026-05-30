package com.example.batchdemo.batch;

import com.example.batchdemo.person.PersonRecord;
import org.springframework.batch.core.Job;
import org.springframework.batch.core.Step;
import org.springframework.batch.core.job.builder.JobBuilder;
import org.springframework.batch.core.launch.support.RunIdIncrementer;
import org.springframework.batch.core.repository.JobRepository;
import org.springframework.batch.core.step.builder.StepBuilder;
import org.springframework.batch.item.database.BeanPropertyItemSqlParameterSourceProvider;
import org.springframework.batch.item.database.JdbcBatchItemWriter;
import org.springframework.batch.item.file.FlatFileItemReader;
import org.springframework.batch.item.file.builder.FlatFileItemReaderBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.transaction.PlatformTransactionManager;

import javax.sql.DataSource;

@Configuration
public class BatchConfig {

  @Bean
  public FlatFileItemReader<PersonRecord> personReader() {
    return new FlatFileItemReaderBuilder<PersonRecord>()
        .name("personReader")
        .resource(new ClassPathResource("input/people.csv"))
        .linesToSkip(1)
        .delimited()
        .names("firstName", "lastName", "email")
        .fieldSetMapper(fieldSet -> new PersonRecord(
            fieldSet.readString("firstName"),
            fieldSet.readString("lastName"),
            fieldSet.readString("email")
        ))
        .build();
  }

  @Bean
  public PersonItemProcessor personProcessor() {
    return new PersonItemProcessor();
  }

  @Bean
  public JdbcBatchItemWriter<PersonRecord> personWriter(DataSource dataSource) {
    JdbcBatchItemWriter<PersonRecord> writer = new JdbcBatchItemWriter<>();
    writer.setItemSqlParameterSourceProvider(new BeanPropertyItemSqlParameterSourceProvider<>());
    writer.setSql("""
        insert into people (first_name, last_name, email)
        values (:firstName, :lastName, :email)
        """);
    writer.setJdbcTemplate(new NamedParameterJdbcTemplate(dataSource));
    return writer;
  }

  @Bean
  public Step importPeopleStep(
      JobRepository jobRepository,
      PlatformTransactionManager transactionManager,
      FlatFileItemReader<PersonRecord> personReader,
      PersonItemProcessor personProcessor,
      JdbcBatchItemWriter<PersonRecord> personWriter
  ) {
    return new StepBuilder("importPeopleStep", jobRepository)
        .<PersonRecord, PersonRecord>chunk(10, transactionManager)
        .reader(personReader)
        .processor(personProcessor)
        .writer(personWriter)
        .build();
  }

  @Bean
  public Job importPeopleJob(JobRepository jobRepository, Step importPeopleStep) {
    return new JobBuilder("importPeopleJob", jobRepository)
        .incrementer(new RunIdIncrementer())
        .start(importPeopleStep)
        .build();
  }
}

