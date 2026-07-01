$git = 'C:\Program Files\Git\cmd\git.exe'
$out = 'E:\Learning\.vscode\New folder\vs project\git-check-output.txt'
Remove-Item -Path $out -ErrorAction SilentlyContinue
if (-not (Test-Path $git)) {
    'NO_GIT' | Out-File -FilePath $out
    exit 1
}
Set-Location 'E:\Learning\.vscode\New folder\vs project'
& $git --version 2>&1 | Out-File -FilePath $out -Append
& $git init 2>&1 | Out-File -FilePath $out -Append
& $git add . 2>&1 | Out-File -FilePath $out -Append
& $git commit -m 'Initial commit' 2>&1 | Out-File -FilePath $out -Append
& $git status --short --branch 2>&1 | Out-File -FilePath $out -Append
& $git remote -v 2>&1 | Out-File -FilePath $out -Append
'DONE' | Out-File -FilePath $out -Append
