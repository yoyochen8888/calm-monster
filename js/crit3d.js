/* v99：院子、菜園的小生物和小牌子換成 3D 軟陶圖（img/crit/），跟 2.5D 場景同一種質感。
   - 蝴蝶、蜜蜂：兩格圖輪流換（翅膀張開／收起），不再用壓扁的方式拍翅膀
   - 小鳥：停著一張、飛一張（飛來、飛走時換成飛的那張）
   - 覆寫：yAmbient()（yard.js 白天蝴蝶）、y2Bird()（yard2.js）、g2Bfly()（corners2.js 菜園蝴蝶）、g3Bee()、g3Sign()（garden3.js）
   - 晚上的螢火蟲照舊程式畫；減少動態時只停在第一格
   拿掉 js/crit3d.js 與 css/crit3d.css 即可回到 v98。 */
const CR_BF={'#FFB3D1':'pink','#B9A0F0':'purple','#FFD86B':'yellow'};
/* 兩格輪流的小圖：w 寬、ar 圖的寬高比、(x,y) 左上角 */
function cr2(a,b,x,y,w,h){return `<image class="cr-a" href="img/crit/${a}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/><image class="cr-b" href="img/crit/${b}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>`}
/* 蝴蝶：圖 120×88，以身體中心對齊原點 */
function crBfly(c){const k=CR_BF[c]||'pink';return cr2(`bf_${k}_a`,`bf_${k}_b`,-7,-5.1,14,10.3)}

/* 院子：白天三隻蝴蝶 */
if(typeof yAmbient==='function'){const _yAmbCr=yAmbient;
  yAmbient=function(C,night){
    if(night)return _yAmbCr(C,night);
    const bf=(cls,c)=>`<g class="bfly cr3 ${cls}">${crBfly(c)}</g>`;
    return `<g pointer-events="none">${bf('b1','#FFB3D1')}${bf('b2','#B9A0F0')}${bf('b3','#FFD86B')}</g>`}}

/* 院子：鳥屋、長椅上的小鳥（保留 yard2.js 的停下、啄、飛走動畫與距離判斷） */
if(typeof y2Bird==='function'){
  y2Bird=function(fx){const [x,y]=Y2_PERCH[Math.random()<.6?0:1];
    const g=y2El('g',{class:'y2bird cr3',transform:`translate(${x} ${y})`},`<g class="y2land"><g class="y2peck">
      <image class="cr-sit" href="img/crit/bird_sit.webp" x="-8" y="-12.8" width="16" height="12.8"/><image class="cr-fly" href="img/crit/bird_fly.webp" x="-8" y="-12.8" width="16" height="12.8"/></g></g>`);
    g._x=x;g._y=y+25;g._ready=performance.now()+1400;g._until=performance.now()+14000+Math.random()*12000;fx.appendChild(g);return g}}

/* 菜園：蝴蝶、蜜蜂（外層 g2-bx／g2-bee 的飛行路線不變） */
if(typeof g2Bfly==='function')g2Bfly=function(c){return `<g class="cr3">${crBfly(c)}</g>`};
if(typeof g3Bee==='function')g3Bee=function(){return `<g class="cr3 bee">${cr2('bee_a','bee_b',-7,-10.3,14,13.9)}</g>`};

/* 菜園：小牌子（圖 160×177，木樁底在 y=26 的地面上，牌面貼 3D 軟陶作物圖取代扁平表情符號） */
if(typeof g3Sign==='function')g3Sign=function(C,c){
  const ck=c&&c.k?(c.k==='tomato'||c.k==='corn'?c.k:'carrot'):'';
  return `<g transform="translate(298 206)"><ellipse cx="0" cy="26" rx="7" ry="2.4" fill="url(#g3Sh)" opacity=".9"/><image href="img/crit/sign.webp" x="-15" y="-6.6" width="30" height="33.2"/>${ck?`<image href="img/garden/c_${ck}.webp" x="-7" y="-.2" width="14" height="14"/>`:`<text x="0" y="10.8" text-anchor="middle" font-size="9.5" fill="#8A6640">?</text>`}</g>`};
