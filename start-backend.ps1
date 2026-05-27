# Set Java environment variables
$env:JAVA_HOME = "C:\Users\purva\.vscode\extensions\redhat.java-1.52.0-win32-x64\jre\21.0.9-win32-x86_64"
$env:PATH = "$env:JAVA_HOME\bin;$env:PATH"

# Verify Java is available
Write-Host "=== Java Configuration ===" -ForegroundColor Cyan
Write-Host "JAVA_HOME: $env:JAVA_HOME"
Write-Host "Java Version:" -ForegroundColor Green
& "$env:JAVA_HOME\bin\java.exe" -version
Write-Host ""

# Check if Maven is already downloaded
$mavenHome = "$env:USERPROFILE\.m2\wrapper\dists"
if (Test-Path $mavenHome) {
    Write-Host "Maven wrapper cache found at: $mavenHome" -ForegroundColor Green
}
else {
    Write-Host "Maven will be downloaded on first run..." -ForegroundColor Yellow
}

Write-Host "`n=== Starting RentMyStyle Backend Server ===" -ForegroundColor Cyan
Write-Host "Server will start on http://localhost:8080" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop the server`n" -ForegroundColor Yellow

# Run Maven wrapper with spring-boot:run goal
try {
    & .\mvnw.cmd spring-boot:run
}
catch {
    Write-Host "Error starting server: $_" -ForegroundColor Red
    exit 1
}
