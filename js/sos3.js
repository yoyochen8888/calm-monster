/* sos3.js（v140）先穩住常用 3 招：大人選配
   - 按「先穩住」後孩子畫面最多 3 個方法（當下選項越少越好）
   - 第一招固定「呼吸」：大人頁按鈕是「孩子可以了，一起呼吸」、語音也說「我們先一起呼吸」，拿掉會對不起來
   - 另外 1–2 招大人在「給大人」選：抱抱拍拍、擠檸檬、推牆壁、火龍呼吸（每個年齡都能用、不用先選怪獸）
   - 存在 store.sosPick（方法代號陣列）；沒設過、或資料不對，就用預設 ['butterfly','squeeze']（跟 v139 以前一樣）
   - iPhone 主畫面「先穩住」圖示的資料跟 App 分開：沒在那個圖示裡設定，就用預設（設定區有一行提醒）
   - js/calm-flow.js 的 renderAct() 在 S.sos 時叫 sosActs()；拿掉這個檔案就回到固定的呼吸、抱抱拍拍、擠檸檬 */
const SOS_FIX='breathe',SOS_OPT=['butterfly','squeeze','push','dragon'],SOS_DEF=['butterfly','squeeze'];
function sosPick(){
  const p=Array.isArray(store.sosPick)?SOS_OPT.filter(a=>store.sosPick.includes(a)).slice(0,2):[];
  return p.length?p:SOS_DEF.slice()}
function sosActs(){return [SOS_FIX,...sosPick()]}
function renderSosPick(){
  const el=$('#sosPickChips');if(!el)return;const p=sosPick();
  el.innerHTML=`<button class="chip sel sosfix" disabled>${ACT_NAME[SOS_FIX]}（固定）</button>`+
    SOS_OPT.map(a=>`<button class="chip ${p.includes(a)?'sel':''}" data-sosp="${a}" aria-pressed="${p.includes(a)}">${ACT_NAME[a]}</button>`).join('');
  $$('[data-sosp]').forEach(b=>b.onclick=()=>{
    const a=b.dataset.sosp;let q=sosPick();
    if(q.includes(a)){if(q.length<=1){toast('至少留 1 招，加上呼吸一共 2–3 招');return}q=q.filter(x=>x!==a)}
    else{if(q.length>=2){toast('最多 3 招：先取消一個，再選這個');return}q.push(a)}
    store.sosPick=SOS_OPT.filter(x=>q.includes(x));save();renderSosPick()})}
/* 設定區放在「給大人」的「陪伴模式」按鈕後面（危機相關的放在一起） */
(function(){
  const co=$('#openCo');if(!co||$('#sosPickChips'))return;
  co.insertAdjacentHTML('afterend',`<h3>先穩住常用 3 招</h3>
    <p style="font-size:var(--t-fs-s)">按「先穩住」後，孩子畫面最多 3 個方法，選項太多當下反而難選。第一招固定是呼吸，另外選 1–2 招。</p>
    <div class="chips" id="sosPickChips" style="justify-content:flex-start"></div>
    <p style="font-size:var(--t-fs-s);color:var(--t-ink-soft);margin-top:var(--t-sp-2)">iPhone 主畫面上的「先穩住」圖示，資料跟這裡分開：沒在那個圖示裡設定，就用預設的呼吸、抱抱拍拍、擠檸檬。</p>`);
  renderSosPick();
})();
