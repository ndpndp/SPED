"""Cập nhật danh sách tệp cho chế độ offline (sw.js) và đổi số phiên bản.

Chạy lệnh này mỗi lần sửa app, trước khi đẩy lên GitHub:
    python tools/build-sw.py
Máy của cô sẽ tự tải bản mới ở lần mở app kế tiếp."""
import os, re, datetime
import sys
sys.stdout.reconfigure(encoding='utf-8', errors='replace')  # in được tiếng Việt trên mọi cửa sổ lệnh

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIP_DIRS = {'.git', '.claude', 'Doc', 'drafts', 'tools', '__pycache__'}
KEEP_EXT = {'.html', '.css', '.js', '.webmanifest', '.svg', '.png', '.webp', '.jpg'}

files = []
for d, dirs, names in os.walk(ROOT):
    dirs[:] = sorted(x for x in dirs if x not in SKIP_DIRS)
    for n in sorted(names):
        rel = os.path.relpath(os.path.join(d, n), ROOT).replace(os.sep, '/')
        if os.path.splitext(n)[1] in KEEP_EXT and rel != 'sw.js':
            files.append(rel)

sw_path = os.path.join(ROOT, 'sw.js')
sw = open(sw_path, encoding='utf8').read()
version = datetime.datetime.now().strftime('%Y%m%d-%H%M')
listing = "\n".join(f"  '{f}'," for f in ['./'] + files)
sw = re.sub(r"const VERSION = '[^']*';", f"const VERSION = '{version}';", sw)
sw = re.sub(r"const FILES = \[.*?\n\];", f"const FILES = [\n{listing}\n];", sw, flags=re.S)
open(sw_path, 'w', encoding='utf8', newline='\n').write(sw)
print(f'sw.js: phiên bản {version}, {len(files) + 1} tệp')
