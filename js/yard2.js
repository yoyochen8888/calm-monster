/* v97：院子微生態與植物差異化（純程式，沒有新圖）。只在家園的院子（#scene），冷靜流程不放。
   ① 花叢（y_flowers）、灌木（y_bush）、蕨類（y_fern）：依順序固定地左右翻、大小 0.86–1.14 倍、色調微調（柔和，不加飽和）、搖擺錯開
   ② 白天才有的小生命：季節葉子／花瓣飄過（同時 2–3 片，最多 4 片）、池塘偶爾一圈淡淡的波紋（點池塘旁邊的草地也會）、
      鳥屋或長椅上偶爾停一隻小鳥，主角走近就往右上飛走。不計分、不收集、不跳提示。
   ③ 減少動態（RM）、晚上、布置模式都不開；畫面上同時最多 6 個。
   拿掉這個檔案和 css/yard2.css 就回到 v96 */
const Y2_MAX=6,Y2_PETAL=4;
/* 固定的「隨機」：同一個位置每次畫都一樣，不會一重畫就跳 */
function y2r(i,k){const v=Math.sin(i*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)}
/* 色調：0 原色、1 暖一點、2 涼一點、3 淡一點亮一點（都不加飽和） */
const Y2_DEFS=`<defs>
  <filter id="y2f1" color-interpolation-filters="sRGB"><feColorMatrix type="hueRotate" values="-9"/><feComponentTransfer><feFuncR type="linear" slope="1.04"/><feFuncG type="linear" slope="1.03"/><feFuncB type="linear" slope="1.02"/></feComponentTransfer></filter>
  <filter id="y2f2" color-interpolation-filters="sRGB"><feColorMatrix type="hueRotate" values="12"/><feColorMatrix type="saturate" values=".94"/><feComponentTransfer><feFuncR type="linear" slope=".98"/><feFuncG type="linear" slope=".98"/><feFuncB type="linear" slope=".98"/></feComponentTransfer></filter>
  <filter id="y2f3" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values=".86"/><feComponentTransfer><feFuncR type="linear" slope="1.05" intercept=".02"/><feFuncG type="linear" slope="1.05" intercept=".02"/><feFuncB type="linear" slope="1.05" intercept=".02"/></feComponentTransfer></filter>
</defs>`;
const Y2_PLANT=/<g class="sway"(?: style="[^"]*")?><image href="img\/(y_flowers|y_bush|y_fern)\.webp" x="([-\d.]+)" y="([-\d.]+)" width="([-\d.]+)" height="([-\d.]+)"\/><\/g>/g;
const _sceneY2=scene;
scene=function(){let n=0;
  const h=_sceneY2.apply(this,arguments).replace(Y2_PLANT,(all,k,x,y,w,hh)=>{n++;
    /* 用自己的位置當種子：買新花、拖花圃，其他植物不會跟著變 */
    const i=Math.round(+x)*7+Math.round(+y)*13+k.length;
    const cx=+x+w/2,fy=+y+ +hh,s=.86+.28*y2r(i,1),fl=y2r(i,2)<.42?-1:1,f=Math.floor(y2r(i,5)*4),
      dur=(4.6+2.6*y2r(i,3)).toFixed(1),dl=(6*y2r(i,4)).toFixed(1);
    /* 翻轉、縮放包在裡面那層，外面那層照舊搖擺（點樹搖一下、布置拖拉都不受影響） */
    return `<g class="sway" style="animation-duration:${dur}s;animation-delay:-${dl}s"><g transform="translate(${cx.toFixed(1)} ${fy.toFixed(1)}) scale(${(s*fl).toFixed(3)} ${s.toFixed(3)}) translate(${(-cx).toFixed(1)} ${(-fy).toFixed(1)})"><image href="img/${k}.webp" x="${x}" y="${y}" width="${w}" height="${hh}"${f?` filter="url(#y2f${f})"`:''}/></g></g>`});
  return n?h.replace(/<\/svg>$/,Y2_DEFS+'</svg>'):h};

/* ---------- ② 白天的小生命 ---------- */
const Y2_NS='http://www.w3.org/2000/svg';
const Y2_PERCH=[[340,152],[110,153]];/* 鳥屋屋頂、長椅椅背 */
let y2T=null;
function y2El(tag,attrs,html){const e=document.createElementNS(Y2_NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(html)e.innerHTML=html;return e}
function y2PondC(){const h=YP.w*309/440,[dx,dy]=posOf('pond');return [YP.cx+dx,YP.base-h*.52+dy]}
function y2Off(){return RM||S.decor||isNight()}
function y2Ripple(fx,x,y){if(fx.childElementCount>=Y2_MAX)return;
  const g=y2El('g',{transform:`translate(${x.toFixed(1)} ${y.toFixed(1)})`},'<ellipse class="y2ring" rx="7" ry="2.6"/>');
  y2Gone(g,g.firstChild,3200);fx.appendChild(g)}
/* 動畫播完就拿掉；萬一動畫沒播（樣式沒載到、系統中途改成減少動態），時間到也拿掉，不會佔住上限 */
function y2Gone(g,a,ms){const rm=()=>g.remove();a.addEventListener('animationend',rm);setTimeout(rm,ms)}
function y2Petal(fx){const s=typeof season==='function'?season():'spring';if(s==='winter')return;/* 冬天已經有雪 */
  const i=Math.floor(Math.random()*1e4),y=70+Math.random()*150,dur=10+Math.random()*5;
  const art=s==='spring'?'<ellipse class="y2p spring" rx="2.4" ry="1.5"/>':`<path class="y2p ${s}" d="M0 -3 C3 -2 3 2 0 3 C-3 2 -3 -2 0 -3Z"/>`;
  const g=y2El('g',{transform:`translate(-12 ${y.toFixed(0)})`},`<g class="y2drift" style="animation-duration:${dur.toFixed(1)}s"><g class="y2spin" style="animation-delay:-${(i%30)/10}s">${art}</g></g>`);
  y2Gone(g,g.firstChild,dur*1000+600);fx.appendChild(g)}
function y2Bird(fx){const [x,y]=Y2_PERCH[Math.random()<.6?0:1];
  const g=y2El('g',{class:'y2bird',transform:`translate(${x} ${y})`},`<g class="y2land"><g class="y2peck">
    <ellipse class="y2b-body" cx="0" cy="-3.6" rx="4.4" ry="3.4"/><ellipse class="y2b-wing" cx="-.6" cy="-3.4" rx="2.6" ry="1.8"/>
    <circle class="y2b-body" cx="3.4" cy="-6.6" r="2.5"/><circle class="y2b-eye" cx="4.2" cy="-7.1" r=".55"/><path class="y2b-beak" d="M5.6 -6.9 L7.8 -6.3 L5.6 -5.7Z"/>
    <path class="y2b-tail" d="M-4 -4.4 L-7.4 -6 L-6.8 -3.2Z"/></g></g>`);
  g._x=x;g._y=y+25;/* 量到鳥屋、長椅的底部（主角是用腳站在地上） */g._ready=performance.now()+1400;g._until=performance.now()+14000+Math.random()*12000;fx.appendChild(g);return g}
function y2Fly(b){if(b._gone)return;b._gone=1;b.classList.add('away');setTimeout(()=>b.remove(),1500)}
function y2Start(){clearInterval(y2T);y2T=null;
  const svg=$('#scene svg.yard');if(!svg||y2Off())return;
  const old=svg.querySelector('#y2fx');if(old)old.remove();/* 同一張院子重綁時不重複 */
  const fx=y2El('g',{id:'y2fx','pointer-events':'none','aria-hidden':'true'});svg.appendChild(fx);
  const pond=store.owned.includes('pond');let nextRip=performance.now()+2000,nextBird=performance.now()+6000+Math.random()*8000,bird;
  /* 點池塘旁邊的草地：水面泛一圈（點池塘本身是去池塘小角落） */
  if(pond&&!svg._y2)svg._y2=1,svg.addEventListener('click',ev=>{const fx=svg.querySelector('#y2fx'),M=svg.getScreenCTM();if(!fx||!M)return;if(y2Off()||ev.target.closest('[data-it="pond"]'))return;
    const p=svg.createSVGPoint();p.x=ev.clientX;p.y=ev.clientY;const q=p.matrixTransform(M.inverse()),[px,py]=y2PondC();
    if(Math.hypot((q.x-px)/1.4,q.y-py)<46)y2Ripple(fx,px+(q.x-px)*.25,py+(q.y-py)*.2)});
  y2T=setInterval(()=>{
    /* 院子不見了、晚上了、換到別的畫面：停下來（回到家園會重畫院子，再重新開始） */
    if(!svg.isConnected||y2Off()||!svg.getClientRects().length){clearInterval(y2T);y2T=null;fx.innerHTML='';return}
    if(document.hidden)return;
    const now=performance.now(),room=()=>fx.childElementCount<Y2_MAX;
    /* 葉子：平常 2–3 片，最多 4 片 */
    const np=fx.querySelectorAll('.y2drift').length;
    if(room()&&np<Y2_PETAL&&(np<2?Math.random()<.5:np<3?Math.random()<.18:Math.random()<.04))y2Petal(fx);
    if(pond&&now>nextRip&&room()){const [px,py]=y2PondC();y2Ripple(fx,px+(Math.random()-.5)*26,py+(Math.random()-.5)*9);nextRip=now+4000+Math.random()*3500}
    bird=fx.querySelector('.y2bird');/* 直接看畫面上有沒有小鳥 */
    if(!bird&&now>nextBird&&room()){bird=y2Bird(fx);nextBird=now+30000+Math.random()*30000}
    if(bird&&!bird._gone&&now>bird._ready){const h=$('#scene [data-actor="h"]');let d=1e9;
      /* 主角走路是慢慢滑過去的：讀「現在」的位置，不是要走到的地方 */
      if(h)try{const M=new DOMMatrix(getComputedStyle(h).transform);d=Math.hypot(M.e-bird._x,(M.f-bird._y)*1.3)}catch(e){}
      if(d<52||now>bird._until)y2Fly(bird)}
  },700)}
const _bindY2=bindScene;
bindScene=function(){const r=_bindY2.apply(this,arguments);y2Start();return r};
