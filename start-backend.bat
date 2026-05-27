@echo off
REM Set JAVA_HOME to the VSCode embedded JDK
SET JAVA_HOME=C:\Users\purva\.vscode\extensions\redhat.java-1.52.0-win32-x64\jre\21.0.9-win32-x86_64
SET PATH=%JAVA_HOME%\bin;%PATH%

REM Display Java version
echo Using Java from: %JAVA_HOME%
"%JAVA_HOME%\bin\java.exe" -version

REM Start Spring Boot application
echo.
echo Starting RentMyStyle Backend Server...
echo.
call mvnw.cmd spring-boot:run
