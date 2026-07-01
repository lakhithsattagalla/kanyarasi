@echo off
setlocal enabledelayedexpansion
set "GIT=C:\Program Files\Git\cmd\git.exe"
set "OUT=E:\Learning\.vscode\New folder\vs project\git-setup-output.txt"
if not exist "%GIT%" (
  echo MISSING_GIT > "%OUT%"
  exit /b 1
)
cd /d "E:\Learning\.vscode\New folder\vs project"
"%GIT%" --version > "%OUT%" 2>&1
"%GIT%" init >> "%OUT%" 2>&1
"%GIT%" add . >> "%OUT%" 2>&1
"%GIT%" commit -m "Initial commit" >> "%OUT%" 2>&1
"%GIT%" status --short --branch >> "%OUT%" 2>&1
"%GIT%" remote -v >> "%OUT%" 2>&1
echo DONE >> "%OUT%"
endlocal
