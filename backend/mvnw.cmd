@REM Maven Wrapper script for Windows
@REM Downloads Maven if not found and runs it
@echo off

set MAVEN_PROJECTBASEDIR=%~dp0
set WRAPPER_JAR="%MAVEN_PROJECTBASEDIR%.mvn\wrapper\maven-wrapper.jar"
set WRAPPER_URL="https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.3.2/maven-wrapper-3.3.2.jar"

if not exist "%MAVEN_PROJECTBASEDIR%.mvn\wrapper" mkdir "%MAVEN_PROJECTBASEDIR%.mvn\wrapper"

if not exist %WRAPPER_JAR% (
    echo Downloading Maven Wrapper...
    powershell -Command "Invoke-WebRequest -Uri %WRAPPER_URL% -OutFile %WRAPPER_JAR%"
)

set MAVEN_OPTS=-Xmx512m

for /f "tokens=*" %%i in ('type "%MAVEN_PROJECTBASEDIR%.mvn\wrapper\maven-wrapper.properties" ^| findstr "distributionUrl"') do set %%i

set MAVEN_HOME=%USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.9
if not exist "%MAVEN_HOME%\bin\mvn.cmd" (
    echo Downloading Maven distribution...
    if not exist "%MAVEN_HOME%" mkdir "%MAVEN_HOME%"
    powershell -Command "Invoke-WebRequest -Uri '%distributionUrl%' -OutFile '%MAVEN_HOME%\maven.zip'"
    powershell -Command "Expand-Archive -Path '%MAVEN_HOME%\maven.zip' -DestinationPath '%MAVEN_HOME%' -Force"
    move "%MAVEN_HOME%\apache-maven-3.9.9\*" "%MAVEN_HOME%\" >nul 2>&1
    rmdir "%MAVEN_HOME%\apache-maven-3.9.9" /s /q >nul 2>&1
    del "%MAVEN_HOME%\maven.zip" >nul 2>&1
)

"%MAVEN_HOME%\bin\mvn.cmd" %*
