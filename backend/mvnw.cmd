@ECHO OFF
SETLOCAL
SET BASEDIR=%~dp0
SET WRAPPER_JAR=%BASEDIR%\.mvn\wrapper\maven-wrapper.jar
SET WRAPPER_LAUNCHER=org.apache.maven.wrapper.MavenWrapperMain
IF NOT EXIST "%WRAPPER_JAR%" (
  ECHO Wrapper jar not found: %WRAPPER_JAR%
  EXIT /B 1
)
"%JAVA_HOME%\bin\java" %MAVEN_OPTS% -cp "%WRAPPER_JAR%" %WRAPPER_LAUNCHER% %*
