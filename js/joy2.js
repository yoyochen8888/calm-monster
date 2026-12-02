/* v90：正向夥伴「有多開心」：選了夥伴之後，跟怪獸的「有多大」一樣，選有多開心（多驕傲、多安心……）。
   - 圖：img/joy_{k}1–4.webp（一點點 → 滿滿的，拿的東西越來越大、表情越來越開心）
   - 新步驟先只給 6 歲以上（3–5 歲流程最短，照舊）
   - 存在快樂寶盒的紀錄 sz（1–4）
   - 拿掉這個檔案就回到 v89 */
const JOY_SIZE=['一點點','有一些','很多','滿滿的'];
Object.assign(JOY_ASPECT,{joy_happy3:1.07,joy_happy4:1.05,joy_proud3:1.02,joy_safe3:1.09,joy_safe4:1.16,joy_curious3:1.16,joy_curious4:1.1});

/* friend(k,size,cls,{mood:1–4}) 用「有多開心」的圖，大小照怪獸的 SIZES */
const _joy2Friend=friend;
friend=function(k,size=110,cls='',opt={}){
  if(!opt.mood)return _joy2Friend(k,size,cls,opt);
  const e=JOY[k],m=opt.mood,w=136*SIZES[m-1].s,y=124-w,f=`joy_${k}${m}`,ar=JOY_ASPECT[f]||1;
  return `<svg class="mon ${cls}" width="${size}" height="${size}" viewBox="-8 -22 136 150" aria-label="${JOY_SIZE[m-1]}${e.short}">
    <ellipse cx="60" cy="121" rx="${w*.36}" ry="5" fill="${e.color}" opacity=".18"/>
    <image href="img/${f}.webp" x="${(60-w*ar/2).toFixed(1)}" y="${y}" width="${(w*ar).toFixed(1)}" height="${w}"/></svg>`};

const _joy2Render=renderJoy;
renderJoy=function(){const R=S.jy;
  /* 選完夥伴、還沒選有多開心 → 先出這一步（6 歲以上） */
  if(R&&R.i===1&&R.k&&!R.sz&&(S.age||'mid')!=='young'){const e=JOY[R.k],q=`有多${e.short}？`;
    $('#jyDots').style.visibility='hidden';
    $('#jyTitle').textContent=q;$('#jyHint').textContent='點一個最像你現在的';
    $('#jyArea').innerHTML=`<div class="grid g2 jysize">${[1,2,3,4].map(m=>`<button class="pick" data-jz="${m}">${friend(R.k,innerWidth>=700?170:120,'',{mood:m})}<b>${JOY_SIZE[m-1]}${e.short}</b></button>`).join('')}</div>`;
    $$('[data-jz]').forEach(b=>b.onclick=()=>{R.sz=+b.dataset.jz;tone(560+R.sz*60,.12);renderJoy();window.scrollTo({top:0,behavior:'smooth'})});
    $('#jyNav').innerHTML=`<button class="btn ghost" id="jyBack">上一步</button><button class="speak" id="jySpeak">🔊 唸給我聽</button>`;
    $('#jyBack').onclick=()=>{R.i=0;renderJoy()};$('#jySpeak').onclick=()=>speak(q);
    speak(q);return}
  const done=R&&R.i===4,sz=R&&R.sz;
  _joy2Render();
  /* 身體那一步按上一步：回到有多開心 */
  if(R&&R.i===1&&R.sz){const bk=$('#jyBack');if(bk)bk.onclick=()=>{R.sz=0;renderJoy()}}
  /* 存好的紀錄補上有多開心 */
  if(done&&sz){const L=joyLog(),j=L[L.length-1];if(j&&!j.sz){j.sz=sz;save()}}
};
