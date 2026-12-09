"""綠幕／洋紅幕去背切圖，轉 webp（2026-12-09 放進 tools/；v109–v113 冷靜流程的圖都是用它切的）
不用 Pillow：用 Playwright 開 Chromium，在瀏覽器畫布裡去背、縮小、存 webp（這台 Mac 的系統 Python 沒有 Pillow）
執行：系統 python3 沒有 Playwright，用固定環境 ~/.venvs/playwright 的 python 跑
      （2026-12-09 使用者同意裝的：playwright 1.60.0，瀏覽器用 ~/Library/Caches/ms-playwright/chromium-1223）

用法：~/.venvs/playwright/bin/python -I tools/canvas_cut.py 原圖 輸出.webp --key g|m [選項]
  --key g     綠幕（#00FF00）；m 洋紅幕（#FF00FF，綠色物件用）
  --box       只看原圖的這一塊（0–1 比例 x0,y0,x1,y1），一張圖裡有兩個物件時分開切
  --h / --w   輸出的高或寬（像素，畫面上顯示大小的 2 倍）
  --pad       物件四周留白（物件長邊的比例，預設 0.03）
  --erode     往內收幾像素（原圖像素）。Gemini 原圖邊緣常帶背景色反光：2000px 原圖用 6–7
  --t0 / --t1 背景色程度在 t0 以下全不透明、t1 以上全透明（預設 60／110）
  --q         webp 品質（預設 0.9）
  多張要疊在一起對齊（動畫兩格、兩層）：
  --scale 倍率 --fit 寬,高 --origin x,y   原圖的 (x,y) 對到輸出左上角，每張用同一個倍率、同一個畫布大小
  --peek 檢查.png   另外把結果放在奶油、深咖啡、薄荷三種底色上截圖，檢查邊緣有沒有色邊
  stdout 會印出物件在原圖的外框（bbox），對齊時用

v109–v113 冷靜流程用過的指令（原圖在 _生圖參考/冷靜流程/）：
  檸檬   --key m --h 360 --pad 0.02 --erode 7                      → img/calm/lemon.webp
  翅膀   --key g --h 280 --pad 0.02 --erode 6                      → img/calm/wing.webp
  烏龜   --key m --box 0,0,0.5,1 --erode 7 --scale 0.5 --fit 420,296 --origin 108,278   → turtle_out.webp
         --key m --box 0.5,0,1,1 --erode 7 --scale 0.5 --fit 420,296 --origin 1121,298  → turtle_in.webp
         （兩隻殼頂在原圖差 1013,20 像素，origin 也差這麼多）
  推牆   --key g --h 380 --pad 0.02 --erode 7                      → img/calm/wallpush.webp
  營火   --key g --box 0,0,0.55,1 --erode 6 --scale 0.42 --fit 394,366 --origin 83,104          → fire_logs.webp
         --key g --box 0.55,0,1,1 --erode 6 --scale 0.357 --fit 394,366 --origin 956.24,208.88  → fire_flame.webp
         （火焰縮成木柴的 0.85 倍，底部中心對到木柴堆中間）"""
import sys, json, base64, argparse
from playwright.sync_api import sync_playwright

ap = argparse.ArgumentParser(description='綠幕／洋紅幕去背切圖，轉 webp（Chromium 畫布）')
ap.add_argument('src', help='原圖（png／jpg／webp）'); ap.add_argument('out', help='輸出 .webp')
ap.add_argument('--key', default='g', help='g 綠幕、m 洋紅幕'); ap.add_argument('--box', default='0,0,1,1', help='只看這一塊（0–1 比例）')
ap.add_argument('--h', type=int, default=0, help='輸出高'); ap.add_argument('--w', type=int, default=0, help='輸出寬')
ap.add_argument('--pad', type=float, default=0.03, help='四周留白比例'); ap.add_argument('--q', type=float, default=0.9, help='webp 品質')
ap.add_argument('--scale', type=float, default=0, help='直接指定縮放倍率')
ap.add_argument('--fit', default='', help='固定輸出畫布 寬,高')
ap.add_argument('--anchor', default='bottom', help='--fit 沒給 --origin 時物件靠下（bottom）或置中（center）')
ap.add_argument('--origin', default='', help='原圖的 x,y 對到輸出左上角（配 --scale、--fit）')
ap.add_argument('--ox', type=float, default=0, help='--fit 時水平位移（輸出像素）'); ap.add_argument('--oy', type=float, default=0, help='--fit 時垂直位移')
ap.add_argument('--minfrac', type=float, default=0.002, help='小於原圖這個比例的碎塊丟掉')
ap.add_argument('--erode', type=int, default=0, help='往內收幾像素（原圖像素）')
ap.add_argument('--t0', type=float, default=60); ap.add_argument('--t1', type=float, default=110)
ap.add_argument('--peek', default='', help='另存三種底色的檢查截圖')
a = ap.parse_args()

src = open(a.src, 'rb').read()
ext = a.src.lower().rsplit('.', 1)[-1]
mime = {'webp': 'image/webp', 'jpg': 'image/jpeg', 'jpeg': 'image/jpeg'}.get(ext, 'image/png')
url = f'data:{mime};base64,' + base64.b64encode(src).decode()

JS = r"""
async ([url, o]) => {
  const img = new Image(); img.src = url; await img.decode();
  const W = img.naturalWidth, H = img.naturalHeight;
  const c = new OffscreenCanvas(W, H), x = c.getContext('2d'); x.drawImage(img, 0, 0);
  const d = x.getImageData(0, 0, W, H), p = d.data;
  const [bx0, by0, bx1, by1] = o.box.map((v, i) => Math.round(v * (i % 2 ? H : W)));
  const A = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) {
    const r = p[i*4], g = p[i*4+1], b = p[i*4+2];
    const k = o.key === 'm' ? Math.min(r, b) - g : g - Math.max(r, b);   // 背景色的程度
    let al = Math.min(1, Math.max(0, (o.t1 - k) / (o.t1 - o.t0)));
    const X = i % W, Y = (i / W) | 0;
    if (X < bx0 || X >= bx1 || Y < by0 || Y >= by1) al = 0;
    A[i] = al;
    // 去色邊
    if (o.key === 'm') { const s = Math.max(0, Math.min(r, b) - g); p[i*4] = r - s; p[i*4+2] = b - s; }
    else { const s = Math.max(0, g - Math.max(r, b)); p[i*4+1] = g - s; }
  }
  // 連通區塊：只留大塊（去雜點）
  const lab = new Int32Array(W * H); let n = 0; const sizes = [0]; const boxes = [null];
  const st = new Int32Array(W * H);
  for (let i = 0; i < W * H; i++) {
    if (A[i] <= 0.5 || lab[i]) continue;
    n++; let sp = 0; st[sp++] = i; lab[i] = n; let cnt = 0, x0 = W, y0 = H, x1 = 0, y1 = 0;
    while (sp) {
      const j = st[--sp]; cnt++; const X = j % W, Y = (j / W) | 0;
      if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y;
      const nb = [X > 0 ? j-1 : -1, X < W-1 ? j+1 : -1, Y > 0 ? j-W : -1, Y < H-1 ? j+W : -1];
      for (const q of nb) if (q >= 0 && !lab[q] && A[q] > 0.5) { lab[q] = n; st[sp++] = q; }
    }
    sizes.push(cnt); boxes.push([x0, y0, x1, y1]);
  }
  const keep = new Uint8Array(n + 1); let X0 = W, Y0 = H, X1 = 0, Y1 = 0;
  for (let k = 1; k <= n; k++) if (sizes[k] > W * H * o.minfrac) {
    keep[k] = 1; const [a0, b0, a1, b1] = boxes[k];
    X0 = Math.min(X0, a0); Y0 = Math.min(Y0, b0); X1 = Math.max(X1, a1); Y1 = Math.max(Y1, b1);
  }
  // 半透明邊：靠近保留區塊的才留（3px 內）
  const near = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) if (lab[i] && keep[lab[i]]) near[i] = 1;
  for (let pass = 0; pass < 3; pass++) {
    const nn = near.slice();
    for (let i = 0; i < W * H; i++) if (!near[i]) {
      const X = i % W;
      if ((X > 0 && near[i-1]) || (X < W-1 && near[i+1]) || (i >= W && near[i-W]) || (i < W*H-W && near[i+W])) nn[i] = 1;
    }
    near.set(nn);
  }
  // 往內收 E 像素（原圖邊緣常帶背景色反光）
  if (o.erode > 0) {
    const E = o.erode, T = new Float32Array(W * H);
    for (let y = 0; y < H; y++) for (let X = 0; X < W; X++) {
      let m = 1; for (let k = -E; k <= E; k++) { const q = X + k; const v = (q < 0 || q >= W) ? 0 : A[y*W+q]; if (v < m) m = v; } T[y*W+X] = m; }
    for (let y = 0; y < H; y++) for (let X = 0; X < W; X++) {
      let m = 1; for (let k = -E; k <= E; k++) { const q = y + k; const v = (q < 0 || q >= H) ? 0 : T[q*W+X]; if (v < m) m = v; } A[y*W+X] = m; }
  }
  // 邊緣半透明的像素：顏色改成旁邊不透明像素的顏色（去掉背景色滲進來的邊）
  let known = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) known[i] = A[i] >= 0.97 ? 1 : 0;
  for (let pass = 0; pass < 6 + o.erode; pass++) {
    const nk = known.slice();
    for (let i = 0; i < W * H; i++) if (!known[i] && near[i]) {
      const X = i % W; let sr = 0, sg = 0, sb = 0, m = 0;
      for (const q of [X > 0 ? i-1 : -1, X < W-1 ? i+1 : -1, i >= W ? i-W : -1, i < W*H-W ? i+W : -1])
        if (q >= 0 && known[q]) { sr += p[q*4]; sg += p[q*4+1]; sb += p[q*4+2]; m++; }
      if (m) { p[i*4] = sr/m; p[i*4+1] = sg/m; p[i*4+2] = sb/m; nk[i] = 1; }
    }
    known = nk;
  }
  for (let i = 0; i < W * H; i++) p[i*4+3] = near[i] ? Math.round(A[i] * 255) : 0;
  x.putImageData(d, 0, 0);
  const bw = X1 - X0 + 1, bh = Y1 - Y0 + 1;
  const pad = Math.round(Math.max(bw, bh) * o.pad);
  let sx = X0 - pad, sy = Y0 - pad, sw = bw + 2*pad, sh = bh + 2*pad;
  let s = o.scale || (o.h ? o.h / sh : o.w ? o.w / sw : 1);
  if (o.origin) { sx = o.origin[0]; sy = o.origin[1]; sw = o.fit[0] / s; sh = o.fit[1] / s; }
  let OW = Math.round(sw * s), OH = Math.round(sh * s), dx = 0, dy = 0;
  if (o.fit) {
    const [fw, fh] = o.fit; OW = fw; OH = fh;
    if (!o.origin) { dx = (fw - sw * s) / 2 + o.ox; dy = (o.anchor === 'bottom' ? fh - sh * s : (fh - sh * s) / 2) + o.oy; }
  }
  // 分兩段縮小，邊緣比較平順
  let srcC = c, cw = W, ch = H, cxo = sx, cyo = sy, cww = sw, chh = sh;
  while (s < 0.5) {
    const t = new OffscreenCanvas(Math.ceil(cww / 2), Math.ceil(chh / 2)), tx = t.getContext('2d');
    tx.imageSmoothingQuality = 'high'; tx.drawImage(srcC, cxo, cyo, cww, chh, 0, 0, t.width, t.height);
    srcC = t; cxo = 0; cyo = 0; s = s * (cww / t.width); cww = t.width; chh = t.height;
  }
  const out = new OffscreenCanvas(OW, OH), ox = out.getContext('2d');
  ox.imageSmoothingQuality = 'high';
  ox.drawImage(srcC, cxo, cyo, cww, chh, dx, dy, cww * s, chh * s);
  const blob = await out.convertToBlob({ type: 'image/webp', quality: o.q });
  const buf = new Uint8Array(await blob.arrayBuffer());
  let bin = ''; for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  return { b64: btoa(bin), bbox: [X0, Y0, X1, Y1], scale: OW / sw, size: [OW, OH], parts: sizes.filter((v, k) => keep[k]).length };
}
"""

opt = dict(key=a.key, box=[float(v) for v in a.box.split(',')], h=a.h, w=a.w, pad=a.pad, q=a.q,
           scale=a.scale, fit=[int(v) for v in a.fit.split(',')] if a.fit else None,
           anchor=a.anchor, ox=a.ox, oy=a.oy, minfrac=a.minfrac, t0=a.t0, t1=a.t1, erode=a.erode,
           origin=[float(v) for v in a.origin.split(',')] if a.origin else None)
with sync_playwright() as pw:
    b = pw.chromium.launch(); pg = b.new_page()
    r = pg.evaluate(JS, [url, opt])
    data = base64.b64decode(r.pop('b64'))
    open(a.out, 'wb').write(data)
    if a.peek:   # 放在奶油、深咖啡、薄荷底上看邊緣
        u = 'data:image/webp;base64,' + base64.b64encode(data).decode()
        cells = ''.join(f'<div style="background:{bg};padding:10px;display:inline-block"><img src="{u}" style="height:300px;display:block"></div>'
                        for bg in ('#FDFBF7', '#5C4A3D', '#A8DCC5'))
        pg.set_viewport_size({'width': 1100, 'height': 340}); pg.set_content(f'<body style="margin:0">{cells}</body>')
        pg.screenshot(path=a.peek, full_page=True)
    b.close()
print(json.dumps(r))
