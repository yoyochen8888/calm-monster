"""把 Gemini 生的表情圖（綠底 1024×1024，照 inbox/動態/參考圖 的位置）切回跟網站原圖一樣大小的透明 webp。
用法：python3 -I tools/variant_cut.py 原圖.webp 生成圖.png 輸出.webp [--magenta]
參考圖的做法：原圖等比縮放到長邊 1024×0.82、水平置中、垂直置中再往下 20px（跟這裡的反推一致）。"""
import sys,argparse
import numpy as np
from PIL import Image
ap=argparse.ArgumentParser();ap.add_argument('orig');ap.add_argument('gen');ap.add_argument('out');ap.add_argument('--magenta',action='store_true');ap.add_argument('--full',action='store_true',help='整張用生成圖（大小、拿的東西都變時用，例如夥伴「有多開心」）');ap.add_argument('--pad',type=int,default=0,help='左右各多留幾 px（原圖單位），舉手時手才不會被切掉')
a=ap.parse_args()
o=Image.open(a.orig);w,h=o.size;sc=1024/max(w,h)*0.82;W,H=round(w*sc),round(h*sc);ox,oy=(1024-W)//2,(1024-H)//2+20
g=np.asarray(Image.open(a.gen).convert('RGB').resize((1024,1024),Image.LANCZOS)).astype(float)
r,gg,b=g[...,0],g[...,1],g[...,2]
key=(np.minimum(r,b)-gg) if a.magenta else (gg-np.maximum(r,b))
al=np.clip((140-key)/70,0,1)
if a.magenta:
  sp=np.clip(key-18,0,None);r=r-sp;b=b-sp  # 只扣掉紅藍「同時」比綠多的部分（黃色、紅色不會被扣）
else:
  gg=np.minimum(gg,np.maximum(r,b)+np.clip(key,0,18))
rgba=np.dstack([r,gg,b,al*255]).clip(0,255).astype('uint8')
P=a.pad;pp=round(P*sc)
im=Image.fromarray(rgba,'RGBA').crop((ox-pp,oy,ox+W+pp,oy+H)).resize((w+2*P,h),Image.LANCZOS)
if P:
  o2=Image.new('RGBA',(w+2*P,h),(0,0,0,0));o2.paste(o.convert('RGBA'),(P,0));o=o2
# 只拿「有變的地方」：其他地方用原圖，邊緣不會有綠邊、身體不會閃
from PIL import ImageFilter
O=np.asarray(o.convert('RGBA')).astype(float);V=np.asarray(im).astype(float)
def comp(x):return x[...,:3]*(x[...,3:]/255)+np.array([253,251,247])*(1-x[...,3:]/255)
d=np.ones(O.shape[:2],bool) if a.full else np.abs(comp(O)-comp(V)).max(2)>40
mk=Image.fromarray((d*255).astype('uint8'))
if not a.full: mk=mk.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(13)).filter(ImageFilter.GaussianBlur(3))
m=np.asarray(mk).astype(float)[...,None]/255
# 變的地方的半透明邊再去一次綠
ed=V[...,3:]<250
if a.magenta:
  sp=np.where(ed[...,0],np.clip(np.minimum(V[...,0],V[...,2])-V[...,1]-10,0,None),0);V[...,0]-=sp;V[...,2]-=sp
else: V[...,1]=np.where(ed[...,0],np.minimum(V[...,1],np.maximum(V[...,0],V[...,2])),V[...,1])
pa=lambda x:np.dstack([x[...,:3]*x[...,3:]/255,x[...,3:]])
P=pa(O)*(1-m)+pa(V)*m;al=P[...,3:];rgb=np.where(al>0,P[...,:3]*255/np.maximum(al,1e-6),0)
out=Image.fromarray(np.dstack([rgb,al]).clip(0,255).astype('uint8'),'RGBA')
out.save(a.out,quality=90);print('ok',a.out,out.size,'changed %.1f%%'%(m.mean()*100))
