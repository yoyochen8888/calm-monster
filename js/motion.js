/* v87：角色動態（換表情圖）。試看頁 docs/motion-preview.html 使用者看過才放進來。
   做法：畫面上出現有表情圖的角色（<image href="img/X.webp">），就在它旁邊疊上同大小的表情圖（img/motion/X_{表情}.webp），
   平常藏起來，需要時換上去：眨眼、東張西望、怪獸寶寶醒來看看、被點會笑、走到怪獸旁邊揮手、遊戲結束歡呼、晚上睡覺。
   - 只在家園、圖鑑、怪獸介紹、遊戲結束卡；冷靜流程不放（不彈、不閃）
   - 表情圖還沒做的角色照舊，不會壞
   - 拿掉這個檔案（和 css/motion.css）就回到 v86 */
const MOTION={
  hero_fox1:['blink','smile','look','wave','wave2','cheer'],hero_fox2:['blink','smile','look','wave','wave2','cheer'],hero_fox3:['blink','smile','look','wave','wave2','cheer'],hero_fox4:['blink','smile','look','wave','wave2','cheer'],
  hero_rabbit1:['blink','smile','look','wave','wave2','cheer'],hero_rabbit2:['blink','smile','look','wave','wave2','cheer'],hero_rabbit3:['blink','smile','look','wave','wave2','cheer'],hero_rabbit4:['blink','smile','look','wave','wave2','cheer'],
  hero_bear1:['blink','smile','wave','wave2','cheer'],hero_bear2:['blink','smile','wave','wave2','cheer'],hero_bear3:['blink','smile','wave','wave2','cheer'],hero_bear4:['blink','smile','wave','wave2','cheer'],
  hero_dog1:['blink','smile','look','wave','wave2','cheer'],hero_dog2:['blink','smile','look','wave','wave2','cheer'],hero_dog3:['blink','smile','look','wave','wave2','cheer'],hero_dog4:['blink','smile','look','wave','wave2','cheer'],
  hero_cat1:['blink','smile','look','wave','wave2','cheer'],hero_cat2:['blink','smile','look','wave','wave2','cheer'],hero_cat3:['blink','smile','look','wave','wave2','cheer'],hero_cat4:['blink','smile','look','wave','wave2','cheer'],
  angryg1:['open'],angryg2:['blink','smile'],angryg3:['blink','smile'],angryg4:['blink','smile'],
  sadg1:['open'],sadg2:['blink','smile'],sadg3:['blink','smile'],sadg4:['blink','smile'],
  defiantg1:['open'],defiantg2:['blink','smile'],defiantg3:['blink','smile'],defiantg4:['blink','smile'],
  stuckg1:['open'],stuckg2:['blink','smile'],stuckg3:['blink','smile'],stuckg4:['blink','smile'],
  scaredg1:['open'],scaredg2:['blink','smile'],scaredg3:['blink','smile'],scaredg4:['blink','smile'],
  wrongedg1:['open'],wrongedg2:['blink','smile'],wrongedg3:['blink','smile'],wrongedg4:['blink','smile'],
  reluctantg1:['open'],reluctantg2:['blink','smile'],reluctantg3:['blink','smile'],reluctantg4:['blink','smile'],
  jealousg1:['open'],jealousg2:['blink','smile'],jealousg3:['blink','smile'],jealousg4:['blink','smile'],
  shyg1:['open'],shyg2:['blink','smile'],shyg3:['blink','smile'],shyg4:['blink','smile'],
  hyperg1:['open'],hyperg2:['blink','smile'],hyperg3:['blink','smile'],hyperg4:['blink','smile'],
  embarrassedg1:['open'],embarrassedg2:['blink','smile'],embarrassedg3:['blink','smile'],embarrassedg4:['blink','smile'],
  guiltyg2:['blink','smile'],guiltyg3:['blink','smile'],guiltyg4:['blink','smile'],
  lonelyg1:['open'],lonelyg2:['blink','smile'],lonelyg3:['blink','smile'],lonelyg4:['blink','smile'],
  stressg1:['open'],stressg2:['blink','smile'],stressg3:['blink','smile'],stressg4:['blink','smile'],
  /* v102 正向夥伴（家園、圖鑑用的 g1–g4；選夥伴畫面的 0、1–4 不用） */
  joy_happyg1:['open'],joy_happyg2:['blink','smile'],joy_happyg3:['blink','smile'],joy_happyg4:['blink','smile'],
  joy_curiousg1:['blink','smile'],joy_curiousg2:['blink','smile'],joy_curiousg3:['blink','smile'],joy_curiousg4:['blink','smile'],
  joy_proudg1:['blink','smile'],joy_proudg2:['blink','smile'],joy_proudg3:['blink','smile'],joy_proudg4:['blink','smile'],
  joy_gratefulg1:['open'],joy_gratefulg2:['open'],joy_gratefulg3:['open'],joy_gratefulg4:['open'],
  joy_safeg1:['open'],joy_safeg2:['open'],joy_safeg3:['open'],joy_safeg4:['open']
};
/* v89：五個主角、13 隻怪獸都有表情圖了（小熊的眼睛是小圓點，沒有「看旁邊」；內疚寶寶本來就睜眼，沒有「醒來」）
   v88：舉手的圖左右各多留 0.35 倍寬（手才不會被切掉），疊上去時跟著放寬。tools/hero_variants.py 的 PADF 要一樣 */
const MV_WIDE=/^hero_(fox|rabbit|bear|dog|cat)\d$/,MV_PAD={wave:.35,wave2:.35,cheer:.35};
const MV_AREA='[data-step="25"],[data-step="10"],[data-step="9"],[data-step="22"],[data-step="27"],.gend';
function mvKey(href){const m=/^img\/([\w]+)\.webp$/.exec(href||'');return m&&MOTION[m[1]]?m[1]:''}
/* 在 <image> 旁邊疊上表情圖（主角是紙偶：只疊在身體那一張上，兩腳不動） */
function mvDecorate(root){
  (root||document).querySelectorAll('image[href^="img/"]:not([data-mvk]):not(.mv)').forEach(im=>{
    const k=mvKey(im.getAttribute('href'));if(!k)return;
    const cp=im.getAttribute('clip-path')||'';if(cp&&!/b\)$/.test(cp))return;
    im.dataset.mvk=k;
    MOTION[k].forEach(v=>{const n=im.cloneNode(false);n.removeAttribute('data-mvk');n.setAttribute('href',`img/motion/${k}_${v}.webp`);
      if(MV_WIDE.test(k)&&MV_PAD[v]){const x=+im.getAttribute('x')||0,w=+im.getAttribute('width')||0,p=w*MV_PAD[v];n.setAttribute('x',(x-p).toFixed(1));n.setAttribute('width',(w+2*p).toFixed(1))}
      n.setAttribute('class','mv');n.dataset.v=v;im.after(n)})});
}
function mvHosts(){return [...document.querySelectorAll('svg')].filter(s=>s.querySelector(':scope > image[data-mvk]')&&s.closest(MV_AREA)&&!document.body.classList.contains('focus')&&s.getClientRects().length)}
function mvHas(svg,v){return !!svg.querySelector(`:scope > image.mv[data-v="${v}"]`)}
/* 換表情：v 空字串＝回到原本；ms 之後回到 hold（晚上是閉眼） */
function mvShow(svg,v,ms,cls){if(!svg)return;
  const base=svg.querySelector(':scope > image[data-mvk]');if(!base)return;
  const has=v&&mvHas(svg,v);
  svg.querySelectorAll(':scope > image.mv').forEach(i=>{i.classList.toggle('on',has&&i.dataset.v===v);i.classList.toggle(cls||'_',!!(has&&cls&&i.dataset.v===v))});
  base.classList.toggle('mvhide',!!has);
  clearTimeout(svg._mvT);if(ms)svg._mvT=setTimeout(()=>{svg._mvBusy=0;mvShow(svg,svg._mvHold||'')},ms);
  return has}
function mvNight(svg){return typeof isNight==='function'&&isNight()&&!!svg.closest('#scene')}

/* 自己會動：眨眼、東張西望、寶寶醒來；晚上一直閉眼 */
setInterval(()=>{const now=performance.now();
  mvHosts().forEach(s=>{
    const hold=mvNight(s)&&mvHas(s,'blink')?'blink':'';
    if(s._mvHold!==hold){s._mvHold=hold;if(!s._mvBusy)mvShow(s,hold)}
    if(hold||s._mvBusy)return;
    if(!s._mvNext){s._mvNext=now+1500+Math.random()*3000;return}
    if(now<s._mvNext)return;
    const r=Math.random();
    if(mvHas(s,'open')){mvShow(s,'open',2200);s._mvNext=now+5000+Math.random()*5000}
    else if(mvHas(s,'look')&&r<.18){mvShow(s,'look',1400);s._mvNext=now+3000+Math.random()*3000}
    else{mvShow(s,'blink',150);s._mvNext=now+2600+Math.random()*3400}
  })},300);

/* 被點：笑一下（寶寶睜開眼） */
document.addEventListener('pointerdown',ev=>{
  const t=ev.target.closest&&ev.target.closest('[data-mon],[data-actor="h"],.pick,.gend-hero,.mdcard,.stage');if(!t)return;
  const s=[...t.querySelectorAll('svg')].find(x=>x.querySelector(':scope > image[data-mvk]'));if(!s||!s.closest(MV_AREA))return;
  if(mvNight(s))return;
  s._mvBusy=1;mvShow(s,mvHas(s,'smile')?'smile':'open',1100)},true);

/* 揮手：有兩格的（v88 起）手來回擺，只有一格的身體左右擺 */
function mvWave(s){if(!mvHas(s,'wave'))return;s._mvBusy=1;
  if(!mvHas(s,'wave2')){mvShow(s,'wave',1600,'sway');return}
  let i=0;clearTimeout(s._mvW);const step=()=>{mvShow(s,i%2?'wave2':'wave');s._mvW=setTimeout(++i<7?step:()=>{s._mvBusy=0;mvShow(s,s._mvHold||'')},260)};step()}
/* 主角走到怪獸旁邊：揮手打招呼 */
if(typeof yMoveTo==='function'){const _mv=yMoveTo;
  yMoveTo=function(el,id,nx,ny){const d=_mv.apply(this,arguments);
    if(id==='hero'&&el.closest('#scene'))setTimeout(()=>{if(!el.isConnected)return;
      const near=[...document.querySelectorAll('#scene [data-mon]')].some(m=>{const mm=/translate\(([-\d.]+)px,\s*([-\d.]+)px\)/.exec(m.style.transform);return mm&&Math.hypot(nx-mm[1],ny-mm[2])<40});
      const s=el.querySelector('svg');if(near&&s)mvWave(s)},d*1000+60);
    return d}}

/* 遊戲結束卡：主角歡呼 */
function mvCheer(){const s=document.querySelector('.gend-hero svg');if(!s)return;mvDecorate(s);
  if(mvHas(s,'cheer')){s._mvBusy=1;setTimeout(()=>mvShow(s,'cheer',2000),280)}}

/* 新出現的角色都疊上表情圖 */
let mvQ=0;
new MutationObserver(()=>{if(mvQ)return;mvQ=requestAnimationFrame(()=>{mvQ=0;mvDecorate();if(document.querySelector('.gend-hero svg:not([data-mvcheer])')){const s=document.querySelector('.gend-hero svg');s.dataset.mvcheer=1;mvCheer()}})})
  .observe(document.body,{childList:true,subtree:true});
mvDecorate();
