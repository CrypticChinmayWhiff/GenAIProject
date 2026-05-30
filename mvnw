#!/bin/sh
# ----------------------------------------------------------------------------
# Apache Maven Wrapper bootstrap script, POSIX sh compatible.
# This is a trimmed version of the standard Maven Wrapper script.
# ----------------------------------------------------------------------------

set -eu

BASE_DIR=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
WRAPPER_DIR="$BASE_DIR/.mvn/wrapper"
WRAPPER_JAR="$WRAPPER_DIR/maven-wrapper.jar"
WRAPPER_PROPS="$WRAPPER_DIR/maven-wrapper.properties"

if [ ! -f "$WRAPPER_JAR" ]; then
  echo "Missing $WRAPPER_JAR. Please run the setup step to download it." >&2
  exit 1
fi

JAVA_EXE="${JAVA_HOME:-}/bin/java"
if [ ! -x "$JAVA_EXE" ]; then
  JAVA_EXE="$(command -v java || true)"
fi
if [ -z "${JAVA_EXE:-}" ]; then
  echo "Java not found. Install a JDK and ensure 'java' is on PATH." >&2
  exit 1
fi

exec "$JAVA_EXE" \
  -Dmaven.multiModuleProjectDirectory="$BASE_DIR" \
  -classpath "$WRAPPER_JAR" \
  org.apache.maven.wrapper.MavenWrapperMain "$@"

