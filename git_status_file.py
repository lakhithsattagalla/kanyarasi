from pathlib import Path
import subprocess
import sys
root = Path(r'E:\Learning\.vscode\New folder\vs project')
git = Path(r'C:\Program Files\Git\cmd\git.exe')
out = root / 'git-status-report.txt'
with out.open('w', encoding='utf-8') as f:
    f.write(f'root: {root}\n')
    f.write(f'git exists: {git.exists()}\n')
    if not git.exists():
        sys.exit(1)
    os = None
    try:
        import os
    except Exception as e:
        f.write(f'os import failed: {e}\n')
        sys.exit(1)
    os.chdir(root)
    commands = [
        ['--version'],
        ['rev-parse', '--is-inside-work-tree'],
        ['status', '--short', '--branch'],
        ['log', '--oneline', '-1'],
    ]
    for args in commands:
        f.write('\nCOMMAND: git ' + ' '.join(args) + '\n')
        proc = subprocess.run([str(git)] + args, capture_output=True, text=True)
        f.write('returncode: ' + str(proc.returncode) + '\n')
        f.write('stdout:\n' + proc.stdout + '\n')
        f.write('stderr:\n' + proc.stderr + '\n')
    f.write('\nDONE\n')
