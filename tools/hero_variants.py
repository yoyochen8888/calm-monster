"""把一個主角的 Gemini 動作圖（綠底，照 inbox/動態/參考圖/主角 的位置）切成 img/motion/hero_{type}{1-4}_{表情}.webp。
用法：python3 -I tools/hero_variants.py 類型 生成圖資料夾 [--face 衣服編號] [--base1 原圖]
- 生成圖檔名：衣服{n}*-{閉眼|笑|看旁邊|揮手1|揮手2|歡呼}.png（例如 衣服2-閉眼.png、衣服3條紋-揮手1.png）
- 閉眼、笑、看旁邊只要一套衣服有就好（--face 指定哪套，預設 1），臉會對齊貼到其他三套
- --base1：衣服1 的參考圖是用哪張原圖做的（例如 img/hero_rabbit.webp，方形大圖）；會再對齊、調色到 hero_{type}1
"""
import sys, os, glob, argparse, subprocess, tempfile
import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = {'閉眼': 'blink', '笑': 'smile', '看旁邊': 'look', '揮手1': 'wave', '揮手2': 'wave2', '歡呼': 'cheer'}
FACE = ('blink', 'smile', 'look')
WIDE = ('wave', 'wave2', 'cheer')  # 手會舉到圖外面：左右各多留 PADF 倍寬（js/motion.js 的 MV_PAD 要一樣）
PADF = 0.35

def rgba(p): return np.asarray(Image.open(p).convert('RGBA')).astype(float)
def flat(x): return x[..., :3] * (x[..., 3:] / 255) + np.array([253, 251, 247]) * (1 - x[..., 3:] / 255)

def soft(mask, grow=13):
    m = Image.fromarray((mask * 255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(grow)).filter(ImageFilter.GaussianBlur(3))
    return np.asarray(m).astype(float)[..., None] / 255

def blend(O, Vv, m):
    pa = lambda x: np.dstack([x[..., :3] * x[..., 3:] / 255, x[..., 3:]])
    P = pa(O) * (1 - m) + pa(Vv) * m; al = P[..., 3:]
    rgb = np.where(al > 0, P[..., :3] * 255 / np.maximum(al, 1e-6), 0)
    return Image.fromarray(np.dstack([rgb, al]).clip(0, 255).astype('uint8'), 'RGBA')

def cut(orig, gen, pad=0):
    out = tempfile.mktemp(suffix='.webp')
    subprocess.run([sys.executable, '-I', os.path.join(ROOT, 'tools/variant_cut.py'), orig, gen, out, '--pad', str(pad)], check=True, capture_output=True)
    return out

def best_offset(src, dst, box, rng=40):
    """src 的 box 區塊，在 dst 裡找最像的位置（dx,dy）"""
    x0, y0, x1, y1 = box; S = flat(src)[y0:y1, x0:x1]; D = flat(dst); best = None
    for dy in range(-rng, rng + 1):
        for dx in range(-rng, rng + 1):
            if y0 + dy < 0 or x0 + dx < 0 or y1 + dy > D.shape[0] or x1 + dx > D.shape[1]: continue
            e = np.abs(D[y0 + dy:y1 + dy, x0 + dx:x1 + dx] - S).mean()
            if best is None or e < best[0]: best = (e, dx, dy)
    return best[1], best[2]

def padw(T, P):
    if not P: return T
    Z = np.zeros((T.shape[0], T.shape[1] + 2 * P, 4)); Z[:, P:P + T.shape[1]] = T; return Z

def retarget(var_path, ref_path, tgt_path, P=0):
    """參考圖原圖（例如方形大圖）切出來的表情圖 → 對齊、調色到網站用的 hero_{type}1"""
    R, T, Vv = rgba(ref_path), rgba(tgt_path), rgba(var_path)
    th, tw = T.shape[:2]; best = None
    for dy in range(0, R.shape[0] - th + 1):
        for dx in range(0, R.shape[1] - tw + 1):
            c = R[dy:dy + th, dx:dx + tw]; e = np.abs(c[..., 3] - T[..., 3]).mean()
            if best is None or e < best[0]: best = (e, dx, dy)
    _, dx, dy = best; Rc = R[dy:dy + th, dx:dx + tw]; Vc = padw(Vv, P)[dy:dy + th, dx:dx + tw + 2 * P].copy()
    on = (Rc[..., 3] > 250) & (T[..., 3] > 250)
    for ch in range(3):  # 每個顏色通道線性對到調過色的原圖
        a, b = np.polyfit(Rc[..., ch][on], T[..., ch][on], 1); Vc[..., ch] = np.clip(Vc[..., ch] * a + b, 0, 255)
    T = padw(T, P)
    d = np.abs(flat(T) - flat(Vc)).max(2) > 40
    return blend(T, Vc, soft(d))

def face_to(src_orig, src_var, tgt_orig):
    """把一套衣服的表情（只有臉變）對齊貼到另一套衣服"""
    O, Vv, T = rgba(src_orig), rgba(src_var), rgba(tgt_orig)
    d = np.abs(flat(O) - flat(Vv)).max(2) > 12
    ys, xs = np.where(d)
    if not len(xs): raise ValueError('表情圖跟原圖一樣（沒有變的地方）')
    box = (max(xs.min() - 6, 0), max(ys.min() - 6, 0), min(xs.max() + 7, O.shape[1]), min(ys.max() + 7, O.shape[0]))
    dx, dy = best_offset(O, T, box)
    m = soft(d, 9)[..., 0]; M = np.zeros(T.shape[:2]); W = T.copy()
    h, w = O.shape[:2]
    for y in range(h):
        ty = y + dy
        if not 0 <= ty < T.shape[0]: continue
        xs0, xs1 = max(0, -dx), min(w, T.shape[1] - dx)
        M[ty, xs0 + dx:xs1 + dx] = m[y, xs0:xs1]; W[ty, xs0 + dx:xs1 + dx] = Vv[y, xs0:xs1]
    return blend(T, W, M[..., None]), (dx, dy)

ap = argparse.ArgumentParser(); ap.add_argument('type'); ap.add_argument('dir'); ap.add_argument('--face', type=int, default=1); ap.add_argument('--base1')
a = ap.parse_args()
img = lambda n: os.path.join(ROOT, f'img/hero_{a.type}{n}.webp')
outp = lambda n, v: os.path.join(ROOT, f'img/motion/hero_{a.type}{n}_{v}.webp')
done = {}
for g in sorted(glob.glob(os.path.join(a.dir, '衣服*.png'))):
    name = os.path.basename(g)[:-4]; n = int(name[2]); v = V[name.split('-')[-1]]
    P = round(Image.open(img(n)).width * PADF) if v in WIDE else 0
    if n == 1 and a.base1:
        out = retarget(cut(a.base1, g), a.base1, img(1), P)
    else:
        out = Image.open(cut(img(n), g, P))
    out.save(outp(n, v), quality=90); done.setdefault(n, []).append(v); print('ok', outp(n, v))
for v in FACE:
    src = outp(a.face, v)
    if not os.path.exists(src): continue
    for n in (1, 2, 3, 4):
        if n == a.face or v in done.get(n, []): continue
        out, off = face_to(img(a.face), src, img(n)); out.save(outp(n, v), quality=90)
        done.setdefault(n, []).append(v); print('face', outp(n, v), off)
order = ['blink', 'smile', 'look', 'wave', 'wave2', 'cheer']
print('MOTION:', ','.join(f"hero_{a.type}{n}:{[v for v in order if v in done[n]]}" for n in sorted(done)))
