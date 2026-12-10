/* yard4.js（v141）家園的池塘、菜園、花叢：點兩下才進去（防誤觸）
   - 原本（yard.js 的 bindScene）點一下就跳到小角落，孩子在院子裡點著玩很容易不小心跑進去
   - 第 1 下：主角走到旁邊（池塘左前、菜園右邊、花叢就在點的地方旁邊），東西上方浮出氣泡按鈕
     「🐟 進池塘」「🌷 進菜園」（花叢也是進菜園，跟原本一樣）；第 2 下點氣泡才進去
   - 點院子別的地方（草地、怪獸、樹）或畫面其他按鈕，氣泡就收起來；再點同一個東西，氣泡留著
   - 晚上照舊跳「大家都在睡覺」的提示；布置模式不動；減少動態時主角不走，直接出氣泡
   - 氣泡是 HTML 按鈕疊在 #scene 上（手指好按，大小不跟著院子縮放）；院子重畫時跟著消失
   - 包住 bindScene()，放在 yard3.js 後面；拿掉這個檔案（和 css/yard4.css）就回到點一下直接進去 */
const Y4_GO={pond:[24,'🐟 進池塘'],garden:[25,'🌷 進菜園'],flowers:[25,'🌷 進菜園']};
let y4Cur=null,y4Seq=0;
function y4Close(){
  y4Cur=null;y4Seq++;const b=document.querySelector('#scene .y4bub');if(!b)return;
  b.classList.remove('on');b.classList.add('off');setTimeout(()=>b.remove(),220)}
/* 主角要站的地方：yFix() 會把點推出池塘、菜園外面 */
function y4Spot(id,q){
  if(id==='pond'){const [px,py]=posOf('pond');return yFix(YP.cx+px-60,YP.base+py-8)}
  if(id==='garden'){const [gx,gy]=posOf('garden');return yFix(YG.cx+gx+64,YG.base+gy-12)}
  return yFix(q.x+(q.x<180?22:-22),q.y+8)}
function y4Open(id,el,q){
  const sc=$('#scene');if(!sc)return;
  if(y4Cur&&y4Cur.el===el&&sc.querySelector('.y4bub'))return;
  y4Close();const seq=++y4Seq;y4Cur={id,el};
  const h=$('#scene [data-actor="h"]');let wait=0;
  if(h&&!RM){const [x,y]=y4Spot(id,q);const dur=yMoveTo(h,'hero',x,y,90,'#scene');h._busy=performance.now()+dur*1000+6000;wait=Math.min(dur*1000,1000)}
  setTimeout(()=>{
    if(seq!==y4Seq||!el.isConnected)return;
    const r=el.getBoundingClientRect(),s=sc.getBoundingClientRect(),[st,label]=Y4_GO[id];
    const left=Math.max(70,Math.min(s.width-70,r.left+r.width/2-s.left)),top=Math.max(48,r.top-s.top+6);
    const b=document.createElement('div');b.className='y4bub';b.style.left=left.toFixed(0)+'px';b.style.top=top.toFixed(0)+'px';
    b.innerHTML=`<button class="btn small">${label}</button>`;
    b.querySelector('button').onclick=ev=>{ev.stopPropagation();
      if(isNight()){y4Close();toast('晚上了，大家都在睡覺，明天再來吧 🌙');return}
      y4Close();go(st)};
    sc.appendChild(b);void b.offsetWidth;b.classList.add('on');tone(660,.06,'sine',.05);
  },wait);
}
if(typeof bindScene==='function'){
  const _bindY4=bindScene;
  bindScene=function(){
    const r=_bindY4.apply(this,arguments);y4Cur=null;
    const svg=$('#scene svg');if(!svg||S.decor)return r;
    const toPt=ev=>{const p=svg.createSVGPoint();p.x=ev.clientX;p.y=ev.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())};
    Object.keys(Y4_GO).forEach(id=>$$(`#scene [data-it="${id}"]`).forEach(el=>el.onclick=ev=>{ev.stopPropagation();
      if(isNight()){toast('晚上了，大家都在睡覺，明天再來吧 🌙');return}
      y4Open(id,el,toPt(ev))}));
    /* 點院子裡其他東西（草地、怪獸、樹）：先收起氣泡，原本的動作照做 */
    svg.addEventListener('click',ev=>{if(!ev.target.closest('[data-it="pond"],[data-it="garden"],[data-it="flowers"]'))y4Close()},true);
    return r};
}
/* 點院子外面的按鈕（導覽列、商店…）也收起氣泡 */
document.addEventListener('pointerdown',ev=>{if(!y4Cur)return;const t=ev.target;
  if(!(t&&t.closest&&t.closest('.y4bub,#scene svg')))y4Close()},true);
