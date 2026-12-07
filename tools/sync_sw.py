"""自動整理離線快取清單（sw.js 的 CODE、MEDIA）和版本號。（v92 起，v93 分成程式／圖兩份）

用法（在專案根目錄跑）：
  python3 -I tools/sync_sw.py              重新產生 CODE、MEDIA
  python3 -I tools/sync_sw.py --bump v94   重新產生清單，並把 sw.js 的 VERSION、js/backup.js 的 APP_VER 改成 v94
  python3 -I tools/sync_sw.py --check      只檢查不改；有問題就列出來並回傳 1（之後給 CI 用）

CODE（程式，每版整包重抓）：
  - './'、index.html、manifest.webmanifest、pond/index.html、sos.html、sos.webmanifest（v95「先穩住」圖示）
  - index.html 裡 <link href> 的 css、<script src> 的 js（照載入順序）
MEDIA（圖，跨版本沿用；值是內容 SHA-256 前 8 碼，內容變了裝置才會重抓）：
  - index.html 裡 <link href> 的 icons、img/ 底下所有圖（含子資料夾）、pond/assets/ 的圖
新增圖片只要放進 img/ 再跑一次就會自動加進去；不要的圖直接刪掉檔案；同檔名換圖也要再跑一次。"""
import hashlib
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


def uniq(xs):
    seen, out = set(), []
    for x in xs:
        if x not in seen:
            seen.add(x); out.append(x)
    return out


def h8(p):
    with open(os.path.join(ROOT, p), 'rb') as f:
        return hashlib.sha256(f.read()).hexdigest()[:8]


def build():
    html = read('index.html')
    css = re.findall(r'<link[^>]+href="(css/[^"]+)"', html)
    icons = re.findall(r'<link[^>]+href="(icons/[^"]+)"', html)
    js = re.findall(r'<script[^>]+src="(js/[^"]+)"', html)
    code = uniq(['./', 'index.html', 'manifest.webmanifest'] + css + js + ['pond/index.html', 'sos.html', 'sos.webmanifest'])
    imgs = uniq(icons + walk_imgs('img') + walk_imgs('pond/assets'))
    missing = [f for f in code + imgs if f != './' and not os.path.exists(os.path.join(ROOT, f))]
    bad = [f for f in code + imgs if "'" in f or '\\' in f]
    media = {f: h8(f) for f in imgs if f not in missing}
    return code, media, missing, bad


CODE_RE = re.compile(r"const CODE=\[.*?\];", re.S)
MEDIA_RE = re.compile(r"const MEDIA=\{.*?\};", re.S)
VER_RE = re.compile(r"const VERSION='(v\d+)';")
APP_RE = re.compile(r"const APP_VER='(v\d+)';")


def render_code(files):
    return "const CODE=[\n" + ",\n".join(f"  '{f}'" for f in files) + "\n];"


def render_media(m):
    return "const MEDIA={\n" + ",\n".join(f"  '{k}':'{v}'" for k, v in m.items()) + "\n};"


def main(argv):
    check = '--check' in argv
    bump = None
    if '--bump' in argv:
        i = argv.index('--bump')
        bump = argv[i + 1] if i + 1 < len(argv) else ''
        if not re.fullmatch(r'v\d+', bump):
            print('版本號要寫成 v94 這種格式'); return 2

    sw, bk = read('sw.js'), read('js/backup.js')
    code, media, missing, bad = build()
    problems = [f'引用了不存在的檔案：{f}' for f in missing] + [f'檔名不能有引號或反斜線：{f}' for f in bad]

    mc, mm = CODE_RE.search(sw), MEDIA_RE.search(sw)
    v, a = VER_RE.search(sw), APP_RE.search(bk)
    if not mc or not mm:
        print('sw.js 裡找不到 const CODE=[...]; 或 const MEDIA={...};'); return 2
    if not v or not a:
        print('找不到 sw.js 的 VERSION 或 js/backup.js 的 APP_VER'); return 2
    old_code = re.findall(r"'([^']+)'", mc.group(0))
    old_media = dict(re.findall(r"'([^']+)':'([0-9a-f]+)'", mm.group(0)))

    add = [f for f in code if f not in old_code] + [f for f in media if f not in old_media]
    rm = [f for f in old_code if f not in code] + [f for f in old_media if f not in media]
    changed = [f for f in media if f in old_media and old_media[f] != media[f]]

    if check:
        problems += [f'清單少了：{f}' for f in add] + [f'清單多了（檔案不存在或沒被引用）：{f}' for f in rm]
        problems += [f'圖的內容變了，清單還是舊的：{f}' for f in changed]
        if old_code != code and not add and not rm:
            problems.append('CODE 順序跟 index.html 載入順序不同')
        if v.group(1) != a.group(1):
            problems.append(f'版本號不一樣：sw.js {v.group(1)}、backup.js {a.group(1)}')
        if problems:
            print('\n'.join(problems)); print(f'共 {len(problems)} 個問題，跑 python3 -I tools/sync_sw.py 修正')
            return 1
        print(f'✅ 程式 {len(code)} 個、圖 {len(media)} 個都對得上，版本 {v.group(1)}'); return 0

    if problems:
        print('\n'.join(problems)); return 1
    new_sw = sw[:mc.start()] + render_code(code) + sw[mc.end():]
    mm = MEDIA_RE.search(new_sw)
    new_sw = new_sw[:mm.start()] + render_media(media) + new_sw[mm.end():]
    if bump:
        new_sw = VER_RE.sub(f"const VERSION='{bump}';", new_sw, count=1)
        write('js/backup.js', APP_RE.sub(f"const APP_VER='{bump}';", bk, count=1))
    write('sw.js', new_sw)
    if not bump and new_sw != sw:
        print('⚠️ 清單變了但版本號沒改：記得加 --bump 新版本號，不然裝置可能拿不到新內容')
    for f in add: print('+', f)
    for f in rm: print('-', f)
    for f in changed: print('~', f, '（內容變了）')
    print(f'程式 {len(code)} 個、圖 {len(media)} 個（新增 {len(add)}、拿掉 {len(rm)}、圖換內容 {len(changed)}）'
          + (f'，版本改成 {bump}' if bump else ''))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
