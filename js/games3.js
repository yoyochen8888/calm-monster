/* v84 起：小遊戲場景換成生成的 3D 黏土圖（素材見 Project〈小遊戲場景指令包〉）
   只改看起來的樣子，規則和星星都沒變；拿掉這個檔案（和 css/games3.css）就回到 v83。 */

/* ---------- 烏龜兔子石頭：跑道是生成的場景，烏龜換成「頭伸出來、往前走」的圖 ---------- */
if(typeof ICO3D!=='undefined')ICO3D.add('turtlewalk');
if(typeof trCmdHtml==='function'){
  const TR_ICO=k=>k==='turtle'?'turtlewalk':k;
  trCmdHtml=function(cmd){return `<span class="trcmd">${gIcon(TR_ICO(cmd),54)}<b>${TR_WORD[cmd]||''}</b></span>`};
  const _rt=renderTR;renderTR=function(){_rt.apply(this,arguments);
    const L=$('#trLegend');if(L)L.querySelectorAll('.trleg-turtle').forEach(e=>{const c=e.querySelector('.cico');if(c)c.outerHTML=gIcon('turtlewalk',34)})};
}

/* ---------- 安靜觀察：森林、池塘、海邊換成生成場景（v86） ----------
   小動物的 emoji 由 emo3d.js 自動換成 3D 圖；場景的小裝飾（雲、樹、花）已經畫在圖裡，拿掉。 */
if(typeof WSCENES==='object'){
  const SC={forest:'forest',pond:'pondside',sea:'sea'};
  Object.entries(SC).forEach(([k,f])=>{if(WSCENES[k]){WSCENES[k].bg=`url(img/scene/${f}.webp) center/cover no-repeat`;WSCENES[k].deco=[]}});
}

/* ---------- v144 安靜觀察：前景遮罩（小草叢、荷葉、礁石），小動物從後面探頭 ----------
   前景圖 img/scene/watch_fg_{forest,pond,sea}.webp（16:9 透明底，東西都在左右下角）。觀察時在 #wScene 放 .wfg，
   左右兩半各自貼齊下角（手機場景接近正方形，照背景那樣放會把兩側裁掉），樣式在 css/games3.css 的 v144 段。
   前景擋在小動物前面、不擋點擊；小動物出現在前景後面時，往上挪到「臉露出來」，孩子才看得到、點得到：
   照前景圖每一欄最上面不透明的地方算（第一次用到才讀圖，換圖不用改程式）。拿掉這段（和 games3.css 的 v144 段）就回到 v143 */
(function(){
  if(typeof renderWatch!=='function')return;
  const FG=['forest','pond','sea'],PROF={};
  /* 每一欄最上面不透明的位置（0–1，照圖的高；整欄透明是 1） */
  const prof=k=>PROF[k]||(PROF[k]=new Promise(ok=>{const im=new Image();
    im.onload=()=>{try{const w=im.naturalWidth,h=im.naturalHeight,c=document.createElement('canvas');c.width=w;c.height=h;
      const x=c.getContext('2d');x.drawImage(im,0,0);const a=x.getImageData(0,0,w,h).data,top=new Float32Array(w).fill(1);
      for(let i=0;i<w;i++)for(let y=0;y<h;y++)if(a[(y*w+i)*4+3]>120){top[i]=y/h;break}
      ok({top,ar:w/h})}catch(e){ok(null)}};
    im.onerror=()=>ok(null);im.src=`img/scene/watch_fg_${k}.webp`}));
  /* 場景裡橫向 x（px）的地方，前景最上緣離場景上方幾 px；那裡沒有前景回傳 null */
  const fgTop=(sc,p,x)=>{const s=sc.getBoundingClientRect(),X=s.left+x;
    for(const el of sc.querySelectorAll('.wfg i')){const r=el.getBoundingClientRect();if(X<r.left||X>r.right)continue;
      const W=r.height*p.ar,f=el.classList.contains('fr')?1-(r.right-X)/W:(X-r.left)/W;
      return r.top-s.top+p.top[Math.min(p.top.length-1,Math.max(0,Math.round(f*p.top.length)))]*r.height}
    return null};
  /* 小動物中心最多在前景上緣上面 6px：上面約六成（臉）露出來，下面躲在草叢／荷葉／礁石後面 */
  const lift=(sc,p,el)=>{const s=sc.getBoundingClientRect(),x=parseFloat(el.style.left)/100*s.width,y=parseFloat(el.style.top)/100*s.height;
    const ts=[-18,-9,0,9,18].map(d=>fgTop(sc,p,x+d)).filter(v=>v!=null);if(!ts.length)return;
    const t=ts.reduce((a,b)=>a+b,0)/ts.length-6;
    if(y>t)el.style.top=(Math.max(12,t)/s.height*100).toFixed(1)+'%'};
  const rw=renderWatch;
  renderWatch=function(){rw.apply(this,arguments);
    const sc=document.getElementById('wScene'),k=S.w&&S.w.scene;if(!sc||!FG.includes(k)||sc.querySelector('.wfg'))return;
    sc.insertAdjacentHTML('beforeend',`<div class="wfg" data-s="${k}" aria-hidden="true"><i class="fl"></i><i class="fr"></i></div>`);
    prof(k);
    /* 小動物是 games.js 一隻一隻 append 進來的；在牠淡入之前（下一個畫面前）就挪好位置 */
    new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(el=>{
      if(el.classList&&el.classList.contains('crit'))prof(k).then(p=>{if(p&&el.isConnected)lift(sc,p,el)})}))).observe(sc,{childList:true})};
})();

/* ---------- v131 顏色泡泡：泡泡換成 3D 軟陶圖（img/game/bub_{怪獸}.webp），會輕輕左右搖 ----------
   泡泡是 games.js 在 #cbPond 裡一顆一顆生出來的，只帶顏色（--bc）：這裡看到新泡泡就照顏色補上 data-k，
   圖和搖擺都在 css/games3.css（::before），規則、計分、戳破判斷都不動；拿掉這段（和 games3.css 的 v131 段）就回到 v130 */
(function(){
  if(typeof EMO!=='object')return;
  const BUB3D=['angry','sad','defiant','stuck','scared'],byColor={};
  BUB3D.forEach(k=>{if(EMO[k])byColor[EMO[k].color.toLowerCase()]=k});
  const tag=b=>{if(!b.classList||!b.classList.contains('bub')||b.dataset.k)return;
    const k=byColor[(b.style.getPropertyValue('--bc')||'').trim().toLowerCase()];if(!k)return;
    b.dataset.k=k;b.style.setProperty('--sw',(-Math.random()*2.6).toFixed(2)+'s')};
  const start=()=>{const p=document.getElementById('cbPond');if(!p)return;
    new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(tag))).observe(p,{childList:true})};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
