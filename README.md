# Spring Boot + Spring Batch Demo

This project demonstrates a simple Spring Batch job that:

- Reads a CSV from `src/main/resources/input/people.csv`
- Normalizes the data (name casing + email lowercasing)
- Writes rows into an in-memory H2 table (`people`)

## Prerequisites

- JDK 21+

## Run

From the repo root:

```bash
./mvnw spring-boot:run
```

You should see the batch job `importPeopleJob` complete successfully.

## Install JDK on macOS (recommended)

Using Homebrew:

```bash
brew install openjdk@21
export JAVA_HOME="$("/usr/libexec/java_home" -v 21)"
export PATH="$JAVA_HOME/bin:$PATH"
java -version
```

## Notes

- Batch metadata tables are auto-created (`spring.batch.jdbc.initialize-schema=always`).
- The `people` table is created from `src/main/resources/schema.sql`.

