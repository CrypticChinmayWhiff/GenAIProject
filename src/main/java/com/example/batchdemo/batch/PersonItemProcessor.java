package com.example.batchdemo.batch;

import com.example.batchdemo.person.PersonRecord;
import org.springframework.batch.item.ItemProcessor;

import java.util.Locale;

public class PersonItemProcessor implements ItemProcessor<PersonRecord, PersonRecord> {
  @Override
  public PersonRecord process(PersonRecord item) {
    String firstName = normalize(item.firstName());
    String lastName = normalize(item.lastName());
    String email = normalizeEmail(item.email());
    return new PersonRecord(firstName, lastName, email);
  }

  private static String normalize(String s) {
    if (s == null) return null;
    String trimmed = s.trim();
    if (trimmed.isEmpty()) return trimmed;
    return trimmed.substring(0, 1).toUpperCase(Locale.ROOT) + trimmed.substring(1);
  }

  private static String normalizeEmail(String s) {
    if (s == null) return null;
    return s.trim().toLowerCase(Locale.ROOT);
  }
}

