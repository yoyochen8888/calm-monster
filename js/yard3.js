/* v101：院子家具與碰頭互動（純程式，沒有新圖）。只在家園的院子（#scene），冷靜流程不放。
   ① 長椅休息：角色晃來晃去時，偶爾（約 15%）走到長椅旁停 6–9 秒，輕輕呼吸、閉眼一下。
      長椅跟 yard2.js 的小鳥共用：有人在休息，小鳥只停鳥屋；小鳥停在長椅上，角色先不去。
   ② 池塘邊：有池塘時，偶爾走到池塘邊的草地（不踩進水裡，用 yFix）看水 5–7 秒，水面泛一圈。
   ③ 碰頭：兩個角色走到很近（36 以內），各輕跳一下，其中一個頭上冒一個小泡泡（1.8 秒淡掉），會笑的就笑一下。
      全院子 12 秒最多一次；同一對要先分開才會再冒。
   泡泡掛在 #y2fx，跟葉子、波紋、小鳥一起算 Y2_MAX（最多 6 個）。減少動態、晚上、布置模式、離開家園都不開。
   不計分、不收集、不跳提示。拿掉這個檔案和 css/yard3.css 就回到 v100 */
const Y3_BUB=['heart','sparkle','flower','star'],Y3_CHANCE=.15,Y3_GAP=12000;
let y3T=null,y3Bi=0;
/* 長椅（Y_DECOR 的 bench：腳在 120,178）右邊的草地；鳥停長椅的位置是 Y2_PERCH[1] */
const Y3_BENCH=[148,182],Y3_PERCH=Y2_PERCH[1].slice();
function y3Pos(el){try{const M=new DOMMatrix(getComputedStyle(el).transform);return [M.e,M.f,M.a||1]}catch(e){return null}}
function y3Id(el){return el.dataset.actor==='h'?'hero':el.dataset.mon}
/* 角色的表情圖（motion.js 疊上去的那張 svg） */
function y3Face(el){return [...el.querySelectorAll('svg')].find(s=>s.querySelector(':scope > image[data-mvk]'))}
function y3Mv(el,v,ms){if(typeof mvShow!=='function')return;const s=y3Face(el);if(s&&mvHas(s,v)){s._mvBusy=1;mvShow(s,v,ms)}}
/* 長椅有人：小鳥改停鳥屋；沒人了再放回來 */
function y3Bench(on){Y2_PERCH[1]=on?Y2_PERCH[0].slice():Y3_PERCH.slice()}
function y3BirdOnBench(fx){const b=fx.querySelector('.y2bird');return !!(b&&!b._gone&&b._x===Y3_PERCH[0])}
function y3Stop(){clearInterval(y3T);y3T=null;y3Bench(false);
  $$('#scene .actor').forEach(el=>{el._y3=null})}

/* 走過去、停下來；回傳 false 表示沒去 */
function y3Go(el,spot,fx){const [nx,ny]=yFix(spot.x,spot.y);
  const now=performance.now(),dur=yMoveTo(el,y3Id(el),nx,ny,el.dataset.actor==='h'?26:18,'#scene'),
    stay=spot.kind==='bench'?6000+Math.random()*3000:5000+Math.random()*2000;
  el._y3={kind:spot.kind,x:nx,y:ny,arrive:now+dur*1000,until:now+dur*1000+stay,done:0};
  if(spot.kind==='bench')y3Bench(true);
  el._next=el._y3.until+1500+Math.random()*2000;return true}
/* 到了：長椅輕輕呼吸、閉眼一下；池塘邊看一看、水面泛一圈 */
function y3Arrive(el,fx){const s=el._y3,stay=s.until-performance.now();s.done=1;
  if(s.kind==='bench'){actDo(el,'rest',stay);setTimeout(()=>{if(el._y3===s)y3Mv(el,'blink',1600)},stay*.4)}
  else{actDo(el,'look',2400);
    setTimeout(()=>{if(el._y3!==s||!fx.isConnected||fx.childElementCount>=Y2_MAX)return;const [px,py]=y2PondC();y2Ripple(fx,px+(s.x<px?-12:6),py+4)},1600)}}
function y3Leave(el){const s=el._y3;el._y3=null;if(s&&s.kind==='bench')y3Bench(false)}

/* 碰頭的小泡泡：圓圓的泡泡＋小尾巴，1.8 秒淡掉 */
function y3Bubble(fx,x,y){if(fx.childElementCount>=Y2_MAX)return;
  const e=Y3_BUB[y3Bi++%Y3_BUB.length];
  const g=y2El('g',{transform:`translate(${x.toFixed(1)} ${y.toFixed(1)})`},`<g class="y3bub">
    <path class="y3bub-bg" d="M-7.5 -16 h15 a5.5 5.5 0 0 1 5.5 5.5 v1 a5.5 5.5 0 0 1 -5.5 5.5 h-5.5 l-2 3 l-2 -3 h-5.5 a5.5 5.5 0 0 1 -5.5 -5.5 v-1 a5.5 5.5 0 0 1 5.5 -5.5Z"/>
    <image href="img/ico/${e}.webp" x="-5" y="-15" width="10" height="10"/></g>`);
  y2Gone(g,g.firstChild,2200);fx.appendChild(g)}

function y3Start(){y3Stop();
  const svg=$('#scene svg.yard');if(!svg||y2Off())return;
  let lastBump=performance.now()-Y3_GAP+4000;const armed={};/* 同一對：分開（48 以外）才算「走過來碰頭」 */
  y3T=setInterval(()=>{const fx=svg.querySelector('#y2fx');
    if(!svg.isConnected||!fx||y2Off()||!svg.getClientRects().length){y3Stop();return}
    if(document.hidden)return;
    const now=performance.now(),acts=$$('#scene .actor');
    const benchBusy=acts.some(a=>a._y3&&a._y3.kind==='bench'),pondOn=store.owned.includes('pond');
    acts.forEach(el=>{const s=el._y3;
      if(s){/* 被點去別的地方（主角）就不等了 */
        const hp=HOME_POS[y3Id(el)];if(!hp||Math.abs(hp[0]-s.x)>1||Math.abs(hp[1]-s.y)>1){y3Leave(el);return}
        if(!s.done&&now>=s.arrive)y3Arrive(el,fx);
        if(now>=s.until)y3Leave(el);else if(el._next<s.until)el._next=s.until+1500;/* 別被晃走 */
        return}
      /* 晃來晃去要決定下一步之前，偶爾改成去長椅或池塘邊（主角剛被點過就不搶） */
      if(el._y3roll===el._next||now<el._next-450||now<(el._until||0)||(el._busy||0)>now)return;
      el._y3roll=el._next;if(Math.random()>=Y3_CHANCE)return;
      let opts=[];
      if(!benchBusy&&!y3BirdOnBench(fx))opts.push({kind:'bench',x:Y3_BENCH[0],y:Y3_BENCH[1]});
      if(pondOn&&!acts.some(a=>a._y3&&a._y3.kind==='pond')){const [dx,dy]=posOf('pond'),px=YP.cx+dx,cy=YP.base-30+dy;
        opts.push(Math.random()<.5?{kind:'pond',x:px-58,y:cy+6}:{kind:'pond',x:px-26,y:cy+34})}
      /* 那裡已經站著別人（或有人正走過去）就不去，不疊在一起 */
      opts=opts.filter(o=>{const [fx2,fy2]=yFix(o.x,o.y);return !acts.some(a=>{if(a===el)return false;const hp=HOME_POS[y3Id(a)],q=y3Pos(a);
        return [hp,q].some(v=>v&&Math.hypot(v[0]-fx2,v[1]-fy2)<26)})});
      if(opts.length)y3Go(el,opts[Math.floor(Math.random()*opts.length)],fx)});
    /* 碰頭 */
    const P=acts.map(el=>[el,y3Pos(el)]).filter(p=>p[1]);
    for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
      const [a,pa]=P[i],[b,pb]=P[j],k=y3Id(a)+'|'+y3Id(b),d=Math.hypot(pa[0]-pb[0],pa[1]-pb[1]);
      if(d>48){armed[k]=1;continue}
      if(d>=36||!armed[k]||now-lastBump<Y3_GAP||a._y3||b._y3)continue;
      armed[k]=0;lastBump=now;
      [a,b].forEach(el=>{if((el._until||0)<now)actDo(el,'hop',900)});
      const [c,pc]=Math.random()<.5?[a,pa]:[b,pb];
      y3Bubble(fx,pc[0],pc[1]-48*pc[2]);y3Mv(c,'smile',1100)}
  },500)}
const _bindY3=bindScene;
bindScene=function(){const r=_bindY3.apply(this,arguments);y3Start();return r};
