/* calm3d.js（v111 起）冷靜流程換成軟陶圖：程式部分（樣式在 css/calm3d.css）
   - 包住 clayIcon()：冷靜流程的大圖（150 以上）換成 img/calm/ 的兩張圖疊在一起，小圖示照舊
     烏龜法 tuck：探頭（turtle_out）、縮進殼（turtle_in），#pic 加上 .in 時由樣式慢慢淡入淡出
     推牆 wallpush（v112）：一張牆＋手，#pic 加上 .on（用力推）時由樣式慢慢往裡壓一點
     營火 campfire（v113）：木柴（fire_logs）＋火焰（fire_flame），火焰照 #pic 的 --f 從底部慢慢縮小
     ico3d.js 的 ICO3D_ANIM 保留：拿掉這個檔案時，大圖會回到程式畫的動畫版
   - 放在 sos2.js 後面（包在 ico3d.js 外層）；整個檔案拿掉就回到程式畫的版本 */
const CALM3D={tuck:['turtle_out','turtle_in'],wallpush:['wallpush'],campfire:['fire_logs','fire_flame']};
(function(){
  if(typeof clayIcon!=='function')return;
  const _clay=clayIcon;
  clayIcon=function(name,size=56){
    const f=CALM3D[name];
    if(!f||size<150)return _clay(name,size);
    return `<span class="cico c3pic c3-${name}" style="--s:${size}px" aria-hidden="true">${
      f.map((n,i)=>`<img class="c3f c3f${i}" src="img/calm/${n}.webp" alt="" draggable="false" decoding="async">`).join('')}</span>`};
})();

/* v137 吹蒲公英呼吸（取代 v127 的聞花／吹泡泡）：3–5 歲，和「先穩住」（S.sos，不分年齡）都用
   - 舞台只有一個主角：軟陶蒲公英（img/calm/dandelion_full.webp），後面一圈很淡的怪獸色呼吸光環
   - 吸氣 3 秒（.dlin）：光環慢慢變大、蒲公英微微變大、往左後一點點蓄氣
   - 吐氣 5 秒（.dlout）：光環慢慢收回、蒲公英被風推向右邊一點，頭上飄出 6–8 顆種子（dandelion_seed.webp），
     大小、角度都不同，轉著往右上方慢慢飄走、淡掉
   - 做完 5 次（.dldone）：蒲公英後面慢慢亮起一圈暖黃微光（不閃），換結語、輕輕唸出來
   - 減少動態時：光環、蒲公英不縮放不傾斜，只淡淡變亮變暗；種子不飛，停在頭的右上方淡入淡出
   - 不叫原本的 actBreathe／ballRun；6–8 歲氣球、9–12 歲方塊（平常練習、選怪獸後的呼吸）照舊
   - 拿掉這一段＋css/calm3d.css 的 v137 段，就回到原本程式畫的花／泡泡球（v127 之前） */
const DL_SAY={
  hint:'吸 3 秒、慢慢吹 5 秒，把蒲公英的種子吹飛，做 5 次',
  speech:'我們來吹蒲公英。用鼻子慢慢吸一口氣，準備好——。再用嘴巴輕輕吹，呼——，把種子吹去旅行。',
  in:'吸一口氣，準備吹蒲公英～',
  out:'呼～～把蒲公英吹飛囉～',
  done:'種子飛去旅行囉。感覺看看，身體有沒有慢下來？'};
if(typeof actBreathe==='function'){
  const _breathe=actBreathe;
  actBreathe=function(){
    if(!(S.age==='young'||S.sos))return _breathe.apply(this,arguments);
    const e=EMO[S.emo],c=e?e.color:'var(--t-mint)';
    actSpeech=DL_SAY.speech;$('#actHint').textContent=DL_SAY.hint;
    $('#actArea').innerHTML=`<div class="breath-box dl" style="--mc:${c}" aria-hidden="true">
        <i class="dlglow"></i><i class="dlhalo"></i>
        <img class="dlplant" src="img/calm/dandelion_full.webp" alt="" draggable="false" decoding="async">
        <span class="dlseeds"></span></div>
      <div class="breath-word" id="bw">準備好了嗎？</div>
      <div class="actslot"><div class="count" id="bc"></div><div class="row"><button class="btn" id="bStart">開始</button></div></div>`;
    $('#bStart').onclick=()=>{$('#bStart').style.display='none';dlRun(0)};
  };
}
function dlRun(i){
  const box=document.querySelector('#actArea .dl'),bw=$('#bw'),bc=$('#bc');if(!box||!bw)return;
  const total=5,inT=3000,outT=5000;
  if(i>=total){
    box.classList.remove('dlin','dlout');box.classList.add('dldone');
    bw.textContent=DL_SAY.done;bc.textContent='';chime();later(()=>speak(DL_SAY.done),1400);return}
  bc.textContent=`第 ${i+1} / ${total} 次`;
  box.classList.remove('dlout');box.classList.add('dlin');bw.textContent=DL_SAY.in;tone(392,.3,'sine',.08);
  later(()=>{
    box.classList.remove('dlin');box.classList.add('dlout');bw.textContent=DL_SAY.out;tone(294,.3,'sine',.08);dlSeeds(box);
    later(()=>dlRun(i+1),outT+400)},inT);
}
/* 吐氣時從蒲公英頭的右上半邊飄出 6–8 顆種子；每顆飄完就拿掉，同時最多 8 顆 */
function dlSeeds(box){
  const L=box.querySelector('.dlseeds'),P=box.querySelector('.dlplant');if(!L||!P)return;
  const rm=typeof RM!=='undefined'&&RM,R=P.offsetHeight*.3,n=6+Math.floor(Math.random()*3);
  for(let k=0;k<n;k++){
    const a=(-100+100*(k+Math.random()*.8)/n)*Math.PI/180,r=R*(.7+Math.random()*.25);
    const x=Math.cos(a)*r,y=Math.sin(a)*r,h=26+Math.round(Math.random()*18),r0=Math.round(-20+Math.random()*40);
    const s=document.createElement('img');s.className='dlseed';s.src='img/calm/dandelion_seed.webp';s.alt='';s.draggable=false;
    s.style.cssText=`height:${h}px;left:${(x-h*.365).toFixed(1)}px;top:${(y-h/2).toFixed(1)}px`;
    L.appendChild(s);
    const dx=70+Math.random()*90,dy=-(40+Math.random()*80),r1=r0+40+Math.random()*90;
    /* 減少動態：種子停在頭外面一點（不然白色種子疊在白色頭上看不到），只淡入淡出 */
    const still=`translate(${(dx*.5).toFixed(1)}px,${(dy*.5).toFixed(1)}px) rotate(${r0}deg)`;
    const kf=rm?[{opacity:0,transform:still},{opacity:.9,offset:.3},{opacity:.9,offset:.65},{opacity:0,transform:still}]
      :[{opacity:0,transform:`translate(0,0) rotate(${r0}deg) scale(.85)`},{opacity:.95,offset:.15},
        {opacity:.9,transform:`translate(${(dx*.5).toFixed(1)}px,${(dy*.35).toFixed(1)}px) rotate(${((r0+r1)/2).toFixed(1)}deg) scale(1)`,offset:.55},
        {opacity:0,transform:`translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) rotate(${r1.toFixed(1)}deg) scale(1)`}];
    const an=s.animate(kf,{duration:rm?3000:3600+Math.random()*900,delay:k*150+Math.random()*150,easing:rm?'ease-in-out':'cubic-bezier(.3,.5,.4,1)',fill:'both'});
    an.onfinish=()=>s.remove();
  }
}

/* v128 蝴蝶抱：「左／右」從翅膀上移到翅膀下面，變成小圓角徽章（.b3tag）
   中間的軟陶身體、亮起那邊發光＋微傾都在 css/calm3d.css；beat() 只切換 .on，不改字，所以包一次就好
   拿掉這一段就回到字壓在翅膀上 */
if(typeof actButterfly==='function'){
  const _bf=actButterfly;
  actButterfly=function(){
    _bf.apply(this,arguments);
    ['wl','wr'].forEach(id=>{const w=document.getElementById(id);if(w&&!w.querySelector('.b3tag'))w.innerHTML=`<b class="b3tag">${w.textContent}</b>`});
  };
}

/* v129 擠檸檬：擠的時候冒小水滴；3 次都擠完，檸檬慢慢變成一杯檸檬水
   - 把 #lemon 包進 .lmwrap（同樣 170 大小，版面不動），水滴、檸檬水圖、星星都放在 .lmwrap 裡，按鈕換字時不會被洗掉
   - 按住時（#lemon 有 .hold）每 0.5 秒從檸檬邊緣冒一顆淡黃水滴，往外飄、淡掉
   - 原本完成時按鈕字會變成「完成！」：看到這個就加 .lmdone（樣式慢慢換成檸檬水、星星慢慢亮再淡掉），換說明句、唸出來、多兩個輕輕的音
   - 冷靜流程不彈、不閃；拿掉這一段就回到 v128 */
const LEMON_DONE='擠完囉！檸檬變成一杯好喝的檸檬水，手變軟軟的';
if(typeof actSqueeze==='function'){
  const _sq=actSqueeze;
  actSqueeze=function(){
    _sq.apply(this,arguments);
    const L=document.getElementById('lemon');if(!L)return;
    const W=document.createElement('div');W.className='lmwrap';L.replaceWith(W);W.appendChild(L);
    W.insertAdjacentHTML('beforeend',`<img class="lmade" src="img/calm/lemonade.webp" alt="" aria-hidden="true" draggable="false" decoding="async">
      <span class="lmstars" aria-hidden="true"><img src="img/ico/sparkle.webp" alt=""><img src="img/ico/sparkle.webp" alt=""><img src="img/ico/sparkle.webp" alt=""></span>`);
    let n=0,going=false;
    const drop=()=>{if(!document.body.contains(W)||!L.classList.contains('hold')){going=false;return}going=true;
      if(!RM&&W.querySelectorAll('.lmdrop').length<6){const a=(n++*137.5+Math.random()*30)%360,d=document.createElement('i');d.className='lmdrop';d.style.setProperty('--a',a+'deg');
        d.addEventListener('animationend',()=>d.remove());W.appendChild(d)}
      later(drop,500)};
    L.addEventListener('pointerdown',()=>{if(!going)later(drop,300)});
    new MutationObserver(()=>{if(W.classList.contains('lmdone')||!/完成/.test(L.textContent))return;
      W.classList.add('lmdone');W.querySelectorAll('.lmdrop').forEach(d=>d.remove());
      const bw=document.getElementById('bw');if(bw)bw.textContent=LEMON_DONE;
      later(()=>tone(784,.25,'sine',.06),1300);later(()=>tone(988,.4,'sine',.06),1550);later(()=>speak(LEMON_DONE),2100)}).observe(L,{childList:true});
  };
}
