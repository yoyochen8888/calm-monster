/* v100：菜園怪獸訪客（純偶遇、不收集、不計分）。
   每次進菜園（renderGarden 重畫）決定這次有沒有訪客：
     - 已搬進家園的怪獸隨機 1 隻，約 75% 會來；一隻都還沒有，就改主角來陪看（一樣 75%）
     - 菜長好、要分給怪獸吃的時候不放訪客
   三種樣子（每次隨機 1 種）：
     watch 看澆花（50%）：站在菜圃旁草地，按住澆水時笑一下、輕輕跳一下；澆完或點牠冒一句話
     stroll 慢慢經過（25%）：從左邊慢慢走到右邊（約 15 秒）後淡出；點牠停一下、笑一下
     nap 草地打盹（25%）：一直閉眼、慢慢呼吸、小小 Zz；點牠不會醒，只冒一句話
   減少動態（RM）：不走路，改成 watch，不跳、不呼吸、沒有 Zz。晚上：一律打盹。
   訪客只有身體一小塊能點，不擋 6 格作物和小牌子。
   拿掉這個檔案（和 css/garden4.css）就回到 v99。 */
const G4_SAY={
  watch:['菜喝飽水了','雨滴落下來了','葉子亮晶晶的','土變濕濕的了','我在旁邊陪你看'],
  stroll:['來逛逛菜園','微風吹過來了'],
  nap:['呼呼……休息一下','草地軟軟的']
};
/* 站的位置（腳底座標，菜園畫面 360×250）：左前、右前草地；打盹在左下踏石旁 */
const G4_SPOT={watchL:[42,240],watchR:[334,242],nap:[40,244]};
const G4_SIZE=66;
const G4={v:null,t:[],raf:0,obs:null,poured:false};

function g4Pick(){
  const c=store.crop;
  if(c&&(c.st||0)>=3)return null;/* 分給怪獸吃的畫面不放 */
  if(Math.random()>=.75)return null;
  const fr=Object.keys(EMO).filter(k=>(store.xp[k]||0)>0);
  let who;
  if(fr.length)who=fr[Math.floor(Math.random()*fr.length)];
  else if(store.hero&&store.hero.type)who='hero';
  else return null;
  const r=Math.random();
  let mode=r<.5?'watch':r<.75?'stroll':'nap';
  if(typeof isNight==='function'&&isNight())mode='nap';
  if(mode==='stroll'&&typeof RM!=='undefined'&&RM)mode='watch';
  const side=Math.random()<.5?'L':'R';
  return {who,mode,side};
}
function g4Stop(){
  G4.t.forEach(clearTimeout);G4.t=[];
  cancelAnimationFrame(G4.raf);G4.raf=0;
  if(G4.obs){G4.obs.disconnect();G4.obs=null}
}
function g4Later(fn,ms){const id=setTimeout(()=>{G4.t=G4.t.filter(x=>x!==id);fn()},ms);G4.t.push(id);return id}

/* 角色圖：沿用 monster()／hero()，放成巢狀 <svg>，motion.js 會自動疊上表情圖 */
function g4Art(who){
  if(who==='hero'){const s=G4_SIZE*.78;return {svg:hero(store.hero.type,s).replace('<svg ','<svg class="g4-art" '),w:s,h:Math.round(s*1.36),foot:.985}}
  return {svg:monster(who,G4_SIZE,'g4-art'),w:G4_SIZE,h:G4_SIZE,foot:(121+22)/150}
}
function g4Markup(v){
  const a=g4Art(v.who);
  const [fx,fy]=v.mode==='nap'?G4_SPOT.nap:v.mode==='stroll'?[-40,246]:G4_SPOT['watch'+v.side];
  const x=-a.w/2,y=-a.h*a.foot;
  const art=a.svg.replace(/^<svg /,`<svg x="${x.toFixed(1)}" y="${y.toFixed(1)}" `);
  const zz=v.mode==='nap'?`<g class="g4-zz" pointer-events="none"><text x="12" y="-30" font-size="9">z</text><text x="18" y="-38" font-size="11">Z</text></g>`:'';
  return `<g class="g4 g4-${v.mode}" id="g4v" transform="translate(${fx} ${fy})">
    <g class="g4-body">${art}</g>${zz}
    <ellipse class="g4-hit" cx="0" cy="-24" rx="17" ry="20" fill="transparent" role="button" aria-label="來菜園的${v.who==='hero'?(store.hero.name||'主角'):EMO[v.who].name}"/>
    <g class="g4-say" pointer-events="none"></g>
  </g>`;
}

/* 換表情（motion.js 有的才換） */
function g4Svg(){const g=document.getElementById('g4v');return g&&g.querySelector('svg.g4-art')}
function g4Face(v,ms){
  const s=g4Svg();if(!s||typeof mvShow!=='function')return;
  if(typeof mvDecorate==='function')mvDecorate(s);
  if(v==='smile'&&!mvHas(s,'smile'))v=mvHas(s,'open')?'open':'';
  s._mvBusy=1;mvShow(s,v,ms||0);
}
function g4FaceOff(){const s=g4Svg();if(!s||typeof mvShow!=='function')return;s._mvBusy=0;mvShow(s,s._mvHold||'')}
/* 打盹：一直閉眼（寶寶本來就閉眼，不換） */
function g4Sleep(){
  const s=g4Svg();if(!s||typeof mvShow!=='function')return;
  if(typeof mvDecorate==='function')mvDecorate(s);
  s._mvBusy=1;mvShow(s,mvHas(s,'blink')?'blink':'');
}

/* 說一句話：2.5 秒自己淡掉 */
function g4Say(list){
  const g=document.getElementById('g4v');if(!g)return;
  const box=g.querySelector('.g4-say');const txt=list[Math.floor(Math.random()*list.length)];
  const w=txt.length*10+16,h=20;
  /* 泡泡不要跑出畫面 */
  const m=/translate\(([-\d.]+)/.exec(g.getAttribute('transform')||'');const gx=m?+m[1]:0;
  let bx=-w/2;if(gx+bx<4)bx=4-gx;if(gx+bx+w>356)bx=356-gx-w;
  box.innerHTML=`<g class="g4-bub"><rect x="${bx.toFixed(1)}" y="-${G4_SIZE+18}" width="${w}" height="${h}" rx="10"/><text x="${(bx+w/2).toFixed(1)}" y="-${G4_SIZE+4}" text-anchor="middle" font-size="10">${txt}</text></g>`;
  clearTimeout(box._t);box._t=g4Later(()=>{box.innerHTML=''},2500);
}

/* 慢慢經過：從左走到右（約 15 秒），點了停 0.8 秒 */
function g4Stroll(g){
  const x0=-40,x1=400,dur=15000,y=246;let t=0,last=performance.now(),pause=0;
  const step=now=>{
    if(!g.isConnected){g4Stop();return}
    const dt=Math.min(100,now-last);last=now;
    if(now<pause){g.classList.add('stop')}else{g.classList.remove('stop');t+=dt}
    const p=Math.min(1,t/dur);
    g.setAttribute('transform',`translate(${(x0+(x1-x0)*p).toFixed(1)} ${y})`);
    if(p>=1){g.classList.add('gone');g4Later(()=>g.remove(),900);G4.raf=0;return}
    G4.raf=requestAnimationFrame(step);
  };
  G4.raf=requestAnimationFrame(step);
  g._pause=()=>{pause=performance.now()+800};
}

/* 每次畫面畫好（gardenSvg 之後）接上互動 */
function g4Bind(){
  const g=document.getElementById('g4v');if(!g||g._g4)return;g._g4=1;
  g4Stop();
  const v=G4.v,root=g.closest('svg.gardensvg');
  if(v.mode==='nap'){g4Later(g4Sleep,60)}
  if(v.mode==='stroll')g4Stroll(g);
  if(v.mode==='watch'&&root){
    /* 按住澆水時（corners2.js 幫菜園加 .pour）：笑、輕輕跳一下 */
    G4.obs=new MutationObserver(()=>{
      if(!g.isConnected){g4Stop();return}
      const on=root.classList.contains('pour');
      if(on&&!g._pour){g._pour=1;G4.poured=true;g4Face('smile');
        if(!(typeof RM!=='undefined'&&RM)){g.classList.remove('hop');void g.getBoundingClientRect();g.classList.add('hop')}}
      else if(!on&&g._pour){g._pour=0;g4FaceOff()}
    });
    G4.obs.observe(root,{attributes:true,attributeFilter:['class']});
    /* 剛澆完水（畫面重畫）：冒一句 */
    if(G4.poured&&store.waterDay===today()){G4.poured=false;g4Later(()=>{g4Face('smile',1400);g4Say(G4_SAY.watch.slice(0,4))},350)}
  }
  g.querySelector('.g4-hit').addEventListener('click',e=>{
    e.stopPropagation();if(typeof ac==='function')ac();
    if(typeof tone==='function')tone(620+Math.random()*120,.08,'triangle',.03);
    if(v.mode==='nap'){g4Say(G4_SAY.nap);return}
    g4Face('smile',1100);
    if(v.mode==='stroll'){if(g._pause)g._pause();g4Say(G4_SAY.stroll);return}
    g4Say(G4_SAY.watch);
  });
}

/* 進菜園：決定這次的訪客 */
const _renderGardenG4=renderGarden;
renderGarden=function(){g4Stop();G4.v=g4Pick();G4.poured=false;return _renderGardenG4.apply(this,arguments)};
/* 菜園畫面：把訪客放在作物、小牌子前面，雨雲和水珠後面 */
const _gardenSvgG4=gardenSvg;
gardenSvg=function(m,sway){
  const s=_gardenSvgG4.apply(this,arguments);
  if(!G4.v)return s;
  queueMicrotask(g4Bind);
  return s.replace('<g id="drops"></g></svg>',g4Markup(G4.v)+'<g id="drops"></g></svg>');
};
/* 離開菜園：計時器全部清掉 */
const _goG4=go;go=function(){g4Stop();G4.v=null;return _goG4.apply(this,arguments)};
