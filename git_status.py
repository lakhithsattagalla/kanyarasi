import os
import subprocess
from pathlib import Path
root = Path(r'E:\Learning\.vscode\New folder\vs project')
git = Path(r'C:\Program Files\Git\cmd\git.exe')
print('root:', root)
print('git exists:', git.exists())
if not git.exists():
    raise SystemExit('Git executable not found')
os.chdir(root)
for args in [['--version'], ['rev-parse','--is-inside-work-tree'], ['status','--short','--branch'], ['log','--oneline','-1']]:
    print('\nCOMMAND:', 'git', *args)
    proc = subprocess.run([str(git)] + args, capture_output=True, text=True)
    print('returncode:', proc.returncode)
    print('stdout:\n' + proc.stdout)
    print('stderr:\n' + proc.stderr)
    if proc.returncode != 0:
        raise SystemExit(f'Command failed: git {args}')
print('\nDONE')
