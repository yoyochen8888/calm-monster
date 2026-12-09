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

/* v127 3–5 歲呼吸：不再把花包在實心球裡
   - 球（#ball）只當外圈很淡的呼吸光環，照原本的程式吸氣變大、吐氣變小
   - 花和泡泡另外疊在舞台正中間（.b3pic），不跟著光環放大：吸氣時花微微放大，吐氣時淡出換成泡泡、慢慢往上飄開
   - ballRun() 原本用 ball.textContent='🌸'／'🫧' 換圖：這裡把這顆球的 textContent 改成「切換 .b3in／.b3out」，ballRun 不用改
   - 6–8 歲氣球、9–12 歲方塊不動；拿掉這一段就回到 v126 */
if(typeof actBreathe==='function'){
  const _breathe=actBreathe;
  actBreathe=function(){
    _breathe.apply(this,arguments);
    if(S.age!=='young')return;
    const ball=document.getElementById('ball'),box=ball&&ball.parentElement;if(!box)return;
    ball.classList.add('b3halo');ball.innerHTML='';
    box.classList.add('b3y');
    box.insertAdjacentHTML('beforeend',`<div class="b3pic" aria-hidden="true">
      <img class="b3flower" src="img/ico/flower.webp" alt="" draggable="false" decoding="async">
      <span class="b3bubs"><img src="img/ico/bubbles.webp" alt="" draggable="false" decoding="async"></span></div>`);
    Object.defineProperty(ball,'textContent',{configurable:true,
      get(){return ''},
      set(v){const out=v==='🫧';box.classList.toggle('b3out',out);box.classList.toggle('b3in',!out)}});
  };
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
