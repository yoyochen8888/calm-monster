/* v103：菜園 6 格各種各的菜（store.plots）。
   資料：
     store.plots：長度 6，每格 null 或 {k:'carrot'|'tomato'|'corn', st:0–3}
     第一次用到時從舊的 store.crop 複製到 6 格（舊存檔、舊備份都會自動轉）
     store.crop 不刪，每次改完都同步成「長最大的那格」，家園小工作文字、菜園訪客、舊畫面照常用；
     拿掉這個檔案就回到 v102（6 格又變成同一種）
   種法：
     6 歲以上：先點菜園圖上的空格（虛線框），再選種子；種完自動選下一個空格
     3–5 歲：點一次種子，空格全部種同一種（跟以前一樣）
   澆水一天一次，有種的格子各長一點；長好的格子先分給怪獸吃，其他格子繼續長。
   要放在 garden4 前面：garden4 包住的 renderGarden 才是這裡的新版。 */
const G5={pick:false,sel:-1};

function g5Plots(){
  let p=store.plots;
  if(!Array.isArray(p)||p.length!==6){
    const c=store.crop;
    p=[0,1,2,3,4,5].map(()=>c&&CROPS[c.k]?{k:c.k,st:Math.max(0,Math.min(3,c.st||0))}:null);
    store.plots=p;save();
  }
  return p;
}
/* store.crop = 長最大的那格（複本），全空就 null */
function g5Sync(){
  let best=null;
  g5Plots().forEach(x=>{if(x&&(!best||(x.st||0)>(best.st||0)))best=x});
  store.crop=best?{k:best.k,st:best.st||0}:null;
}
function g5Empty(){const p=g5Plots();const out=[];p.forEach((x,i)=>{if(!x)out.push(i)});return out}
function g5Ready(){return g5Plots().filter(x=>x&&(x.st||0)>=3)}
function g5Names(list){const ks=[...new Set(list.map(x=>x.k))];const n=ks.map(k=>CROPS[k][1]);return {name:n.length>1?n.slice(0,-1).join('、')+'和'+n[n.length-1]:n.join(''),emo:ks.map(k=>CROPS[k][0]).join('')}}

/* 菜園畫面的 6 格：每格看自己種了什麼（覆寫 garden3.js 的 g3Crops） */
g3Crops=function(B,c,lf,sh){
  const p=g5Plots();let out='';
  const allEmpty=p.every(x=>!x);
  G3_CELLS.forEach(([fx,fy],idx)=>{
    const cx=B.x+B.w*fx,cy=B.y+B.h*fy,x=p[idx];
    if(x){
      const st=x.st||0,src=g3CropSrc(x);
      const sz=(st===0?34:st===1?38:st===2?44:48)*(idx>=3?1.06:.96);
      const flip=idx%2?'-1':'1';
      out+=lf(cx.toFixed(1),cy.toFixed(1),`${sh(cx,cy+1,sz*.28,3.6,.95)}<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${flip} 1) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})"><image href="${src}" x="${(cx-sz/2).toFixed(1)}" y="${(cy-sz*.92).toFixed(1)}" width="${sz.toFixed(1)}" height="${sz.toFixed(1)}"/></g>`);
      /* 還沒長好：格子角落放小小的 3D 軟陶作物記號，看得出哪格種什麼 */
      if(st<3){const bx=cx+B.w*.09,by=cy+B.h*.015,ck=x.k==='tomato'||x.k==='corn'?x.k:'carrot';
        out+=`<g pointer-events="none"><circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="7.2" fill="#FFFDF8" opacity=".9" stroke="#E3D3B8" stroke-width=".9"/><image href="img/garden/c_${ck}.webp" x="${(bx-6).toFixed(1)}" y="${(by-6).toFixed(1)}" width="12" height="12"/></g>`;}
    }else if(!allEmpty||G5.pick){
      out+=`<ellipse cx="${cx.toFixed(1)}" cy="${(cy-3).toFixed(1)}" rx="5" ry="2.2" fill="#8A5E3B" opacity=".45" pointer-events="none"/>`;
    }
    /* 選種子時：空格可以點，選到的那格有虛線框 */
    if(G5.pick&&!x){
      const w=B.w*.25,h=B.h*.29,on=idx===G5.sel;
      out+=`<rect class="g5-cell" data-cell="${idx}" role="button" aria-label="第 ${idx+1} 格${on?'（選好了）':''}" x="${(cx-w/2).toFixed(1)}" y="${(cy-h*.78).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="7" fill="${on?'rgba(255,253,248,.35)':'transparent'}" style="stroke:${on?'var(--t-coral-d)':'rgba(255,253,248,.75)'};stroke-width:${on?2.2:1.2};stroke-dasharray:${on?'5 3':'3 3'};cursor:pointer"/>`;
    }
  });
  if(allEmpty&&!G5.pick)out+=`<g pointer-events="none"><rect x="130" y="176" width="100" height="22" rx="11" fill="#FFFDF8" opacity=".92"/><text x="180" y="191" text-anchor="middle" font-size="11.5" fill="#5C4A3D">還沒種東西</text></g>`;
  return out;
};

/* 院子裡的小菜園也每格各自畫（覆寫 garden3.js 版的 yGardenCrops） */
if(typeof yGardenCrops==='function'){
  yGardenCrops=function(C,crop){
    const cells=yGardenCells(),p=g5Plots();
    if(p.every(x=>!x))return `<text x="${YG.cx-3}" y="${cells[3][1]-6}" text-anchor="middle" font-size="7.4" fill="#FFF4DE" opacity=".95">還沒種東西</text>`;
    const out=cells.map(([x,y],i)=>{const c=p[i];
      if(!c)return `<ellipse cx="${x}" cy="${y-3}" rx="3" ry="1.4" fill="#8A5E3B" opacity=".45"/>`;
      const st=c.st||0,sz=st===0?14:st===1?15:st===2?17:19;
      return `<image href="${g3CropSrc(c)}" x="${(x-sz/2).toFixed(1)}" y="${(y-sz*.88).toFixed(1)}" width="${sz}" height="${sz}"${i%2?` transform="translate(${(x*2).toFixed(1)} 0) scale(-1 1)"`:''}/>`}).join('');
    return `<g class="sway" style="animation-duration:6s">${out}</g>`;
  };
}

/* 菜園小角落（覆寫 corners.js 的 renderGarden；澆水的部分照原本的寫法） */
renderGarden=function(){
  stopAct();G5.pick=false;G5.sel=-1;
  const o=store.owned;const A=$('#gdArea'),btns=$('#gdBtns');$('#gdMsg').textContent='';
  const plants=SHOP.filter(x=>x.plant&&o.includes(x.id));
  if(!o.includes('garden')&&!plants.length){A.innerHTML='';$('#gdHint').textContent='在商店買小菜園或花草，就可以來這裡照顧它們。';
    btns.innerHTML=`<button class="btn" id="gShop">去商店看看</button>`;$('#gShop').onclick=()=>{S.shopCat='home';go(11)};return}
  if(o.includes('garden')){
    g5Plots();g5Sync();
    if(g5Ready().length)return g5Share();
    if(!g5Empty().length||g5Plots().some(x=>x))return g5Water();
    return g5Seed();
  }
  g5Water();
};

/* 長好了：分給怪獸吃（只收長好的格子） */
function g5Share(){
  const A=$('#gdArea'),btns=$('#gdBtns');
  A.innerHTML=gardenSvg(1,true);bindLeaves();
  const nm=g5Names(g5Ready());
  const fr=Object.keys(EMO).filter(k=>(store.xp[k]||0)>0);
  $('#gdHint').textContent=`${nm.name}長好了！要分給誰吃呢？`;
  btns.innerHTML=(fr.length?fr:['hero']).map(k=>`<button class="chip" data-share="${k}">${k==='hero'?(store.hero?store.hero.name:'自己'):EMO[k].name}</button>`).join('');
  $$('[data-share]').forEach(b=>b.onclick=()=>{const k=b.dataset.share;ac();chime();
    const p=g5Plots();p.forEach((x,i)=>{if(x&&(x.st||0)>=3)p[i]=null});g5Sync();save();
    const who=k==='hero'?hero(store.hero.type,110):monster(k,110);
    A.innerHTML=`<div class="share"><div class="sharemon">${who}</div><div class="bubble">謝謝你！${nm.emo} 好好吃～</div></div>`;
    $('#gdHint').textContent='一起分享，大家都很開心。';
    btns.innerHTML=`<button class="btn" id="gAgain">${g5Plots().some(x=>x)?'回菜園':'再種一次'}</button><button class="btn ghost" id="gHome">回家園</button>`;
    $('#gAgain').onclick=renderGarden;$('#gHome').onclick=()=>go(10)});
}

/* 選種子：6 歲以上先點空格再選；3–5 歲一次種滿空格 */
function g5Seed(){
  const A=$('#gdArea'),btns=$('#gdBtns'),young=S.age==='young';
  const empty=g5Empty();
  if(!empty.length)return g5Water();
  G5.pick=!young;
  if(G5.pick&&!empty.includes(G5.sel))G5.sel=empty[0];
  A.innerHTML=gardenSvg(store.waterDay===today()?1:0,false);bindLeaves();
  $('#gdHint').textContent=young?'選一種種子，種下去吧。':'點一個空的格子，再選要種什麼。';
  const any=g5Plots().some(x=>x);
  btns.innerHTML=Object.entries(CROPS).map(([id,cc])=>`<button class="chip" data-seed="${id}">${cc[0]} ${cc[1]}</button>`).join('')
    +(any&&!young?`<button class="btn ghost" id="gDone">好了，去澆水</button>`:'');
  $$('#gdArea [data-cell]').forEach(r=>r.addEventListener('click',e=>{e.stopPropagation();ac();tone(560,.06,'triangle',.03);G5.sel=+r.dataset.cell;g5Seed()}));
  $$('[data-seed]').forEach(x=>x.onclick=()=>{
    const k=x.dataset.seed,p=g5Plots();
    if(young)g5Empty().forEach(i=>p[i]={k,st:0});
    else{const i=g5Empty().includes(G5.sel)?G5.sel:g5Empty()[0];if(i==null)return;p[i]={k,st:0};const left=g5Empty();G5.sel=left.find(j=>j>i)??left[0]??-1}
    g5Sync();save();tone(600,.12);drip();
    if(young||!g5Empty().length){G5.pick=false;g5Water()}else g5Seed()});
  const d=$('#gDone');if(d)d.onclick=()=>{G5.pick=false;g5Water()};
}

/* 澆水（沿用 corners.js 原本的按住澆水） */
function g5Water(){
  G5.pick=false;
  const t=today(),o=store.owned;const A=$('#gdArea'),btns=$('#gdBtns'),msg=$('#gdMsg');
  const plants=SHOP.filter(x=>x.plant&&o.includes(x.id));
  const watered=store.waterDay===t;let m=watered?1:0,done=watered;
  const hasG=o.includes('garden');
  const plantBtn=()=>hasG&&g5Empty().length&&g5Plots().some(x=>x)?`<button class="btn ghost" id="gPlant">🌱 種空的格子</button>`:'';
  const bindPlant=()=>{const b=$('#gPlant');if(b)b.onclick=()=>{ac();g5Seed()}};
  A.innerHTML=gardenSvg(m,false);bindLeaves();
  $('#gdHint').textContent=watered?'今天已經澆過水了，土還濕濕的。可以摸摸葉子，聽它沙沙響。':'按住下面的水壺，慢慢澆水。不用急，土會一點一點變深。';
  btns.innerHTML=(watered?'':`<button class="btn hold-water" id="gWater">💧 按住澆水</button>`)+plantBtn()+`<button class="btn ghost" id="gHome">回家園</button>`;
  $('#gHome').onclick=()=>go(10);bindPlant();
  const wb=$('#gWater');if(!wb)return;
  let holding=false,last=0,dropT=0;
  const step=now=>{if(!holding||!$('#soil'))return;const dt=Math.min(100,now-last);last=now;
    m=Math.min(1,m+dt/5000);const s=$('#soil');s.setAttribute('fill',`rgb(${Math.round(185-75*m)},${Math.round(138-64*m)},${Math.round(94-48*m)})`);
    if(now>dropT){dropT=now+90;const d=document.createElementNS('http://www.w3.org/2000/svg','circle');d.setAttribute('cx',80+Math.random()*200);d.setAttribute('cy',120+Math.random()*20);
      d.setAttribute('r',2.5);d.setAttribute('fill','#7CC5F0');d.setAttribute('class','drop');$('#drops').appendChild(d);setTimeout(()=>d.remove(),900)}
    if(m>=1&&!done){finish();return}
    raf=requestAnimationFrame(step)};
  const start=e=>{e.preventDefault();if(done)return;ac();holding=true;last=performance.now();rainStart();raf=requestAnimationFrame(step)};
  const end=()=>{holding=false;rainStop()};
  wb.addEventListener('pointerdown',start);wb.addEventListener('pointerup',end);wb.addEventListener('pointerleave',end);wb.addEventListener('pointercancel',end);
  function finish(){done=true;holding=false;rainStop();
    if(store.waterDay!==t){store.waterDay=t;plants.forEach(p=>store.grow[p.id]=Math.min(3,(store.grow[p.id]||1)+1));
      if(hasG){g5Plots().forEach(x=>{if(x)x.st=Math.min(3,(x.st||0)+1)});g5Sync()}
      save();gain('照顧菜園',1)}
    A.innerHTML=gardenSvg(1,true);bindLeaves();chime();
    const rd=hasG?g5Ready():[],any=hasG&&g5Plots().some(x=>x);
    msg.textContent=rd.length?`${g5Names(rd).name}長好了！可以分給怪獸吃了 🌱`:any?'菜喝飽水，長大了一點，它們說謝謝你 🌱':'花草喝飽水了，它們說謝謝你 🌱';
    $('#gdHint').textContent='今天的菜園照顧好了，明天再來看看它。';
    btns.innerHTML=(rd.length?`<button class="btn" id="gShare">分給怪獸吃</button>`:'')+plantBtn()+`<button class="btn ghost" id="gHome">回家園</button>`;
    $('#gHome').onclick=()=>go(10);bindPlant();const sh=$('#gShare');if(sh)sh.onclick=renderGarden}
}
