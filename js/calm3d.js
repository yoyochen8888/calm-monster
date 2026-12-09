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
