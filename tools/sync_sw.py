"""自動整理離線快取清單（sw.js 的 FILES）和版本號。（v91）

用法（在專案根目錄跑）：
  python3 -I tools/sync_sw.py              重新產生 FILES
  python3 -I tools/sync_sw.py --bump v92   重新產生 FILES，並把 sw.js 的 VERSION、js/backup.js 的 APP_VER 改成 v92
  python3 -I tools/sync_sw.py --check      只檢查不改；有問題就列出來並回傳 1（之後給 CI 用）

FILES 的來源：
  - './'、index.html、manifest.webmanifest
  - index.html 裡 <link href> 的 css 和 icons、<script src> 的 js（照載入順序）
  - img/ 底下所有圖（含子資料夾），照檔名排序
  - pond/index.html 和 pond/assets/ 的圖
新增圖片只要放進 img/ 再跑一次就會自動加進去；不要的圖直接刪掉檔案。"""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG_EXT = ('.webp', '.png', '.jpg', '.jpeg', '.svg', '.gif')


def read(p):
    with open(os.path.join(ROOT, p), encoding='utf-8') as f:
        return f.read()


def write(p, s):
    with open(os.path.join(ROOT, p), 'w', encoding='utf-8') as f:
        f.write(s)


def walk_imgs(d):
    out = []
    for base, dirs, files in os.walk(os.path.join(ROOT, d)):
        dirs[:] = [x for x in dirs if not x.startswith('.')]
        for n in files:
            if n.lower().endswith(IMG_EXT) and not n.startswith('.'):
                out.append(os.path.relpath(os.path.join(base, n), ROOT).replace(os.sep, '/'))
    return sorted(out)


def build_files():
    html = read('index.html')
    css = re.findall(r'<link[^>]+href="(css/[^"]+)"', html)
    icons = re.findall(r'<link[^>]+href="(icons/[^"]+)"', html)
    js = re.findall(r'<script[^>]+src="(js/[^"]+)"', html)
    files = ['./', 'index.html', 'manifest.webmanifest'] + css + js + icons
    files += walk_imgs('img')
    files += ['pond/index.html'] + walk_imgs('pond/assets')
    seen, uniq = set(), []
    for f in files:
        if f not in seen:
            seen.add(f); uniq.append(f)
    return uniq


FILES_RE = re.compile(r"const FILES=\[.*?\];", re.S)
VER_RE = re.compile(r"const VERSION='(v\d+)';")
APP_RE = re.compile(r"const APP_VER='(v\d+)';")


def render(files):
    return "const FILES=[\n" + ",\n".join(f"  '{f}'" for f in files) + "\n];"


def main(argv):
    check = '--check' in argv
    bump = None
    if '--bump' in argv:
        i = argv.index('--bump')
        bump = argv[i + 1] if i + 1 < len(argv) else ''
        if not re.fullmatch(r'v\d+', bump):
            print('版本號要寫成 v92 這種格式'); return 2

    sw, bk = read('sw.js'), read('js/backup.js')
    files = build_files()
    problems = []

    missing = [f for f in files if f != './' and not os.path.exists(os.path.join(ROOT, f))]
    problems += [f'index.html 引用了不存在的檔案：{f}' for f in missing]

    m = FILES_RE.search(sw)
    if not m:
        print('sw.js 裡找不到 const FILES=[...];'); return 2
    old = re.findall(r"'([^']+)'", m.group(0))
    new_sw = sw[:m.start()] + render(files) + sw[m.end():]

    v, a = VER_RE.search(sw), APP_RE.search(bk)
    if not v or not a:
        print('找不到 sw.js 的 VERSION 或 js/backup.js 的 APP_VER'); return 2

    if check:
        add = [f for f in files if f not in old]
        rm = [f for f in old if f not in files]
        problems += [f'FILES 少了：{f}' for f in add] + [f'FILES 多了（檔案不存在或沒被引用）：{f}' for f in rm]
        if old != files and not add and not rm:
            problems.append('FILES 順序跟 index.html 載入順序不同')
        if v.group(1) != a.group(1):
            problems.append(f'版本號不一樣：sw.js {v.group(1)}、backup.js {a.group(1)}')
        if problems:
            print('\n'.join(problems)); print(f'共 {len(problems)} 個問題，跑 python3 -I tools/sync_sw.py 修正')
            return 1
        print(f'✅ FILES {len(files)} 個檔案都對得上，版本 {v.group(1)}'); return 0

    if problems:
        print('\n'.join(problems)); return 1
    if bump:
        new_sw = VER_RE.sub(f"const VERSION='{bump}';", new_sw, count=1)
        write('js/backup.js', APP_RE.sub(f"const APP_VER='{bump}';", bk, count=1))
    write('sw.js', new_sw)
    add = [f for f in files if f not in old]
    rm = [f for f in old if f not in files]
    for f in add: print('+', f)
    for f in rm: print('-', f)
    print(f'FILES 共 {len(files)} 個檔案（新增 {len(add)}、拿掉 {len(rm)}）' + (f'，版本改成 {bump}' if bump else ''))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
