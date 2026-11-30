"""3D 圖示切圖：一張綠幕原圖（一排 6 個）→ 6 個透明背景的方形圖示。
用法：python3 icon_cut.py 原圖 輸出資料夾 名稱1,名稱2,...,名稱6 [--glass 名稱,名稱] [--size 128]
- 小零件（聲波、星星閃光、水滴）會併到最近的那一個圖示，不會被切掉
- --glass：玻璃類（眼鏡、玻璃罐）把透出來的綠色改成半透明淡色玻璃"""
import sys,os,argparse
import numpy as np
from PIL import Image
from scipy import ndimage

ap=argparse.ArgumentParser()
ap.add_argument('src');ap.add_argument('out');ap.add_argument('names')
ap.add_argument('--glass',default='');ap.add_argument('--size',type=int,default=128)
a=ap.parse_args()
names=a.names.split(',');glass=set(filter(None,a.glass.split(',')));N=len(names)
os.makedirs(a.out,exist_ok=True)

im=np.asarray(Image.open(a.src).convert('RGB')).astype(float)
H,W,_=im.shape;r,g,b=im[...,0],im[...,1],im[...,2]
gn=g-np.maximum(r,b)                       # 綠的程度
alpha=np.clip((140-gn)/(140-70),0,1)       # ≥140 透明、≤70 不透明
solid=alpha>0.4
lab,n=ndimage.label(solid)
sizes=ndimage.sum(solid,lab,range(1,n+1));objs=ndimage.find_objects(lab)
comps=[(i+1,sizes[i],objs[i]) for i in range(n) if sizes[i]>40]
comps.sort(key=lambda c:-c[1])
mains=sorted(comps[:N],key=lambda c:c[2][1].start)   # 最大的 N 塊＝N 個圖示
if len(mains)<N: print('警告：只找到',len(mains),'塊')
owner=np.zeros((H,W),int)
for k,(lid,_,_) in enumerate(mains): owner[lab==lid]=k+1
# 小零件：併到水平距離最近的圖示
for lid,s,o in comps[N:]:
    cx=(o[1].start+o[1].stop)/2;cy=(o[0].start+o[0].stop)/2
    def dist(m):
        ys,xs=m[2];dx=max(xs.start-cx,0,cx-xs.stop);dy=max(ys.start-cy,0,cy-ys.stop);return dx+dy*0.5
    k=min(range(len(mains)),key=lambda i:dist(mains[i]))
    if dist(mains[k])<90: owner[lab==lid]=k+1
# 去綠邊
g2=np.minimum(g,np.maximum(r,b)+np.clip(gn,0,18))   # 保留一點點綠（灰綠色的葉子、勾勾）
rgb=np.stack([r,g2,b],2)
for k,name in enumerate(names[:len(mains)]):
    m=owner==k+1
    m=ndimage.binary_fill_holes(m) if name in glass else m
    grow=ndimage.binary_dilation(m,iterations=3)
    A=np.where(grow,alpha,0.0)
    C=rgb.copy()
    if name in glass:
        inside=ndimage.binary_fill_holes(owner==k+1)
        glassy=inside&(gn>30)
        # 玻璃：顏色換成淡淡的藍灰，半透明
        C[glassy]=[214,228,234]; A=np.where(glassy,0.55,A)
    ys,xs=np.nonzero(A>0.03)
    y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    tile=np.dstack([C[y0:y1,x0:x1],A[y0:y1,x0:x1]*255]).clip(0,255).astype(np.uint8)
    t=Image.fromarray(tile,'RGBA')
    S=a.size;pad=round(S*0.06);inner=S-2*pad
    s=inner/max(t.width,t.height);t=t.resize((max(1,round(t.width*s)),max(1,round(t.height*s))),Image.LANCZOS)
    canvas=Image.new('RGBA',(S,S),(0,0,0,0));canvas.paste(t,((S-t.width)//2,(S-t.height)//2),t)
    canvas.save(os.path.join(a.out,name+'.webp'),'WEBP',quality=92,method=6)
print('ok',a.src,len(mains))
