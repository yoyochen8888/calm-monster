/* v98：菜園小角落 2.5D 紙娃娃分層（覆寫 gardenSvg 與院子裡的 yGardenCrops）。
   五層結構：
     1. 遠景底圖：img/garden/bg.webp（3D 軟陶花園全景，中間留空）
     2. 中景植物：沿用院子現有蘋果樹（依季節）與花圃（套用翻轉、縮放與色調微調）
     3. 木框土床：沿用 img/y_garden.webp，疊一層半透明 #soil 濕土遮罩（完全相容 corners.js 澆水變深）
     4. 作物紙娃娃：6 格木框依 store.crop 與成長階段 st=0–3 貼 img/garden/c_*.webp，保留 data-leaf 摸葉彈跳
     5. 微生態與互動：沿用 corners2.css 的下雨雲（.pour）、蝴蝶／蜜蜂、澆水後水珠與 #drops
   拿掉 js/garden3.js 與 css/garden3.css 即可回到 v97。 */
const G3_BED={x:76,y:122,w:208,h:124.3};/* img/y_garden.webp 420×251 等比 */
const G3_CELLS=[[.215,.39],[.50,.39],[.785,.39],[.215,.71],[.50,.71],[.785,.71]];
const G3_FLOWERS=[[38,144,44,1,0],[76,154,38,-1,1],[26,174,40,1,2],[62,188,34,-1,3],[318,166,38,-1,1],[334,190,34,1,2]];

function g3CropSrc(crop){
  const st=(crop&&crop.st)||0;
  if(st<=0)return 'img/garden/c_seed.webp';
  if(st===1)return 'img/garden/c_sprout1.webp';
  if(st===2)return 'img/garden/c_sprout2.webp';
  const k=crop&&crop.k;
  return `img/garden/c_${k==='tomato'||k==='corn'?k:'carrot'}.webp`;
}

function g3TreeSrc(){
  const s=typeof season==='function'?season():'';
  if(s==='spring'||s==='summer'||s==='autumn'||s==='winter')return `img/yard_tree_apple_${s}.webp`;
  return 'img/yard_tree_apple.webp';
}

/* v99：蜜蜂、小牌子抽成函式，js/crit3d.js 換成 3D 軟陶圖時覆蓋這兩個 */
function g3Bee(){return `<g transform="scale(.9)"><ellipse cx="-1" cy="-5" rx="3" ry="2" fill="#fff" opacity=".8" class="g2-flap"/><ellipse cx="2" cy="-5" rx="3" ry="2" fill="#fff" opacity=".8" class="g2-flap"/><ellipse cx="0" cy="0" rx="5.4" ry="4" fill="#FFD25E"/><path d="M-1.5 -3.8 v7.6 M1.6 -3.8 v7.6" stroke="#6B5A52" stroke-width="1.3"/><circle cx="4.4" cy="-.6" r="1" fill="#4A3B3B"/></g>`}
function g3Sign(C,c){return `<g transform="translate(298 206)"><ellipse cx="0" cy="26" rx="7" ry="2.4" fill="url(#g3Sh)" opacity=".9"/><rect x="-1.8" y="4" width="3.6" height="22" rx="1.6" fill="#B98A5E"/><rect x="-13" y="-10" width="26" height="17" rx="5" fill="${C.v('#F3D9AE',.3,-.08)}"/>${c?`<text x="0" y="3" text-anchor="middle" font-size="10.5">${CROPS[c.k][0]}</text>`:`<text x="0" y="2.5" text-anchor="middle" font-size="9" fill="#9C7A55">?</text>`}</g>`}

/* v103：6 格作物抽成函式，js/garden5.js 改成每格各自種時覆蓋這個 */
function g3Crops(B,c,lf,sh){let out='';
  if(c){
    const src=g3CropSrc(c),st=c.st||0;
    const baseSz=st===0?34:st===1?38:st===2?44:48;
    G3_CELLS.forEach(([fx,fy],idx)=>{
      const cx=B.x+B.w*fx,cy=B.y+B.h*fy;
      const sz=baseSz*(idx>=3?1.06:.96);
      const flip=idx%2?'-1':'1';
      out+=lf(cx.toFixed(1),cy.toFixed(1),`${sh(cx,cy+1,sz*.28,3.6,.95)}<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${flip} 1) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})"><image href="${src}" x="${(cx-sz/2).toFixed(1)}" y="${(cy-sz*.92).toFixed(1)}" width="${sz.toFixed(1)}" height="${sz.toFixed(1)}"/></g>`);
    });
  }else{
    out+=`<g pointer-events="none"><rect x="130" y="176" width="100" height="22" rx="11" fill="#FFFDF8" opacity=".92"/><text x="180" y="191" text-anchor="middle" font-size="11.5" fill="#5C4A3D">還沒種東西</text></g>`;
  }
  return out}

/* 覆寫小角落菜園畫面（保留 #soil、#drops、data-leaf、.pour 全部既有互動） */
const _gardenSvgG3=gardenSvg;
gardenSvg=function(m,sway){
  const o=store.owned,c=store.crop,g=store.grow,C=Clay('g3');
  const soil=`rgb(${Math.round(185-75*m)},${Math.round(138-64*m)},${Math.round(94-48*m)})`;
  const lf=(x,base,inner)=>`<g class="leaf ${sway?'sway':''}" data-leaf="1" style="transform-origin:${x}px ${base}px">${inner}</g>`;
  const sh=(cx,cy,rx,ry,op=.2)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#g3Sh)" opacity="${op}"/>`;
  const defs=`<defs>
    <radialGradient id="g3Sh"><stop offset="0" stop-color="#3E5630" stop-opacity=".42"/><stop offset=".65" stop-color="#3E5630" stop-opacity=".18"/><stop offset="1" stop-color="#3E5630" stop-opacity="0"/></radialGradient>
    <clipPath id="g3SoilClip">
      <rect x="${(G3_BED.x+G3_BED.w*.09).toFixed(1)}" y="${(G3_BED.y+G3_BED.h*.15).toFixed(1)}" width="${(G3_BED.w*.245).toFixed(1)}" height="${(G3_BED.h*.27).toFixed(1)}" rx="6"/>
      <rect x="${(G3_BED.x+G3_BED.w*.378).toFixed(1)}" y="${(G3_BED.y+G3_BED.h*.15).toFixed(1)}" width="${(G3_BED.w*.244).toFixed(1)}" height="${(G3_BED.h*.27).toFixed(1)}" rx="6"/>
      <rect x="${(G3_BED.x+G3_BED.w*.665).toFixed(1)}" y="${(G3_BED.y+G3_BED.h*.15).toFixed(1)}" width="${(G3_BED.w*.245).toFixed(1)}" height="${(G3_BED.h*.27).toFixed(1)}" rx="6"/>
      <rect x="${(G3_BED.x+G3_BED.w*.09).toFixed(1)}" y="${(G3_BED.y+G3_BED.h*.49).toFixed(1)}" width="${(G3_BED.w*.245).toFixed(1)}" height="${(G3_BED.h*.25).toFixed(1)}" rx="6"/>
      <rect x="${(G3_BED.x+G3_BED.w*.378).toFixed(1)}" y="${(G3_BED.y+G3_BED.h*.49).toFixed(1)}" width="${(G3_BED.w*.244).toFixed(1)}" height="${(G3_BED.h*.25).toFixed(1)}" rx="6"/>
      <rect x="${(G3_BED.x+G3_BED.w*.665).toFixed(1)}" y="${(G3_BED.y+G3_BED.h*.49).toFixed(1)}" width="${(G3_BED.w*.245).toFixed(1)}" height="${(G3_BED.h*.25).toFixed(1)}" rx="6"/>
    </clipPath>
    <filter id="g3f1" color-interpolation-filters="sRGB"><feColorMatrix type="hueRotate" values="-10"/></filter>
    <filter id="g3f2" color-interpolation-filters="sRGB"><feColorMatrix type="hueRotate" values="14"/><feColorMatrix type="saturate" values=".95"/></filter>
    <filter id="g3f3" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values=".88"/></filter>
  </defs>`;

  /* 1. 底景層 */
  const bg=`<image href="img/garden/bg.webp" x="0" y="0" width="360" height="250" preserveAspectRatio="xMidYMid slice"/>
    <g class="g2-cloud" pointer-events="none" opacity=".75">${typeof g2Cloud==='function'?g2Cloud(68,26,.62):''}</g>`;

  /* 2. 中景植物層（有買才出現，沿用現有 3D 黏土圖） */
  let mid='';
  if(o.includes('tree')){
    const s=[.78,.9,1][Math.max(0,Math.min(2,(g.tree||1)-1))];
    const tw=106*s,th=tw*520/449,tx=312,ty=156;
    mid+=sh(tx,ty-2,38*s,9*s,1)+lf(tx,ty,`<image href="${g3TreeSrc()}" x="${(tx-tw/2).toFixed(1)}" y="${(ty-th).toFixed(1)}" width="${tw.toFixed(1)}" height="${th.toFixed(1)}"/>`);
  }
  if(o.includes('flowers')){
    const cnt=Math.min(G3_FLOWERS.length,2+(g.flowers||1)*2);
    for(let i=0;i<cnt;i++){
      const [fx,fy,fw,fl,fi]=G3_FLOWERS[i],fh=fw*163/240;
      const filt=fi?` filter="url(#g3f${fi})"`:'';
      mid+=sh(fx,fy-1,fw*.48,4.2,.9)+lf(fx,fy,`<g transform="translate(${fx} ${fy}) scale(${fl} 1) translate(${-fx} ${-fy})"><image href="img/y_flowers.webp" x="${(fx-fw/2).toFixed(1)}" y="${(fy-fh).toFixed(1)}" width="${fw}" height="${fh.toFixed(1)}"${filt}/></g>`);
    }
  }

  /* 3. 木框土床層 + 4. 作物紙娃娃層 */
  let bed='';
  if(o.includes('garden')){
    const B=G3_BED;
    bed+=sh(B.x+B.w/2,B.y+B.h-2,B.w*.53,12,1);
    bed+=`<image href="img/y_garden.webp" x="${B.x}" y="${B.y}" width="${B.w}" height="${B.h}"/>`;
    /* 濕土漸深遮罩：id="soil" 由 corners.js 即時更新 fill，用 multiply 讓軟陶泥土自然變濕變深 */
    bed+=`<g class="g3-soil" clip-path="url(#g3SoilClip)" pointer-events="none"><rect id="soil" x="${B.x}" y="${B.y}" width="${B.w}" height="${B.h}" fill="${soil}"/></g>`;
    bed+=g3Crops(B,c,lf,sh);
    /* 小牌子（顯示目前種的作物） */
    bed+=g3Sign(C,c);
  }

  /* 5. 微生態與澆水互動層（沿用 corners2.css 動畫） */
  const rain=typeof g2Cloud==='function'?`<g class="g2-rain" pointer-events="none">${g2Cloud(126,90,1.02)}${g2Cloud(190,82,1.16)}${g2Cloud(254,90,1.02)}</g>`:'';
  const life=typeof g2Bfly==='function'?`<g pointer-events="none">
    <g class="g2-bx1"><g class="g2-by1">${g2Bfly('#FFB3D1')}</g></g>
    <g class="g2-bx2"><g class="g2-by2">${g2Bfly('#B9A0F0')}</g></g>
    <g class="g2-bee">${g3Bee()}</g>
  </g>`:'';
  const dew=m>=1&&o.includes('garden')?`<g pointer-events="none">${G3_CELLS.map(([fx,fy],i)=>`<circle class="g2-tw" style="animation-delay:${i*.45}s" cx="${(G3_BED.x+G3_BED.w*fx+6).toFixed(1)}" cy="${(G3_BED.y+G3_BED.h*fy-14).toFixed(1)}" r="1.8" fill="#FFFDF8"/>`).join('')}</g>`:'';

  return `<svg viewBox="0 0 360 250" width="100%" class="gardensvg g2 g3" role="img" aria-label="花園與菜園">${C.defs()}${defs}${bg}${mid}${bed}${dew}${life}${rain}<g id="drops"></g></svg>`;
};

/* 同步讓家園院子裡的小菜園（yard.js）也共用這組 3D 軟陶作物 */
if(typeof yGardenCrops==='function'){
  yGardenCrops=function(C,crop){
    const cells=yGardenCells();
    if(!crop)return `<text x="${YG.cx-3}" y="${cells[3][1]-6}" text-anchor="middle" font-size="7.4" fill="#FFF4DE" opacity=".95">還沒種東西</text>`;
    const src=g3CropSrc(crop),st=crop.st||0;
    const sz=st===0?14:st===1?15:st===2?17:19;
    const out=cells.map(([x,y],i)=>`<image href="${src}" x="${(x-sz/2).toFixed(1)}" y="${(y-sz*.88).toFixed(1)}" width="${sz}" height="${sz}"${i%2?` transform="translate(${(x*2).toFixed(1)} 0) scale(-1 1)"`:''}/>`).join('');
    return `<g class="sway" style="animation-duration:6s">${out}</g>`;
  };
}
