/* v91：「先穩住」（原 🆘 馬上冷靜）大人版：孩子還不要跟著做的時候，大人怎麼陪。
   規格：Project〈情緒怪獸-SOS大人版規格卡〉。依據：第 3 級先共同調節、句子越短越好、少說否定的話、不用螢幕安撫。
   - 孩子畫面（一起呼吸）照舊；上方藍色大人框加「孩子還不要？大人看這裡」→ 打開一頁給大人看（不自動唸、沒有動畫）
   - 第一次用時出現一句說明（store.sosSeen）
   v96：介面（Gemini 建議）：「1 先顧安全」暖紅、只說一句撐滿整行、順序改成 步驟→再邀請→先陪著→先不要做的事→找專業→底部按鈕；樣式在 css/sos2.css 最下面
   v94：危機時拿 App 的是大人，所以按 🆘 先開這一頁（大人先看）；最下面固定一顆「孩子可以了，一起呼吸」，按了才到孩子的呼吸畫面並唸給孩子聽
   - 藍色框的「孩子還不要？大人看這裡」照舊，可以再打開；第一次用的說明拿掉（這頁自己就是說明）
   - 只想回到 v91 的順序：拿掉最下面「v94：按 🆘 先開大人頁」那一段
   - 拿掉這個檔案和 css/sos2.css 就回到 v90（按鈕名稱在 index.html） */
const SOS2_SAY=['我在這裡。','你很生氣，我陪你。','想哭就哭，我在旁邊。','我不會讓你打人，也會保護你。','你想要抱抱，還是我坐在這裡？'];
const SOS2_AGE={
  young:'靠近一點，抱抱他或坐在旁邊。自己慢慢呼吸給他看，不要求他跟。',
  mid:'坐在一步遠的地方，讓他看得到你。給兩個選擇就好。',
  old:'「我在旁邊，你需要我就叫我。」留一點空間給他（是他選的，不是把他關起來）。'};
const SOS2_NOT=['問「為什麼」、講道理','說「不要哭了」「有什麼好生氣的」','數到三、威脅（「再這樣就不帶你出去」）','說「不理你了」然後走開','拿平板或影片讓他安靜下來'];

function sos2Html(){const age=S.age||'mid',i=(S.sos2i||0)%SOS2_SAY.length;
  return `<div class="sos2in" role="dialog" aria-label="先穩住：大人先看這頁">
    <button class="sos2x" id="sos2X" aria-label="關閉，回到孩子的呼吸畫面">✕</button>
    <p class="sos2h">先穩住：大人先看這頁</p>
    <p class="sos2sub">孩子還不想跟著做也沒關係，先顧好安全、陪著就好。</p>
    <div class="sos2step"><i>1</i><div><b>先顧安全</b><span>有人可能受傷時，先把人或東西移開；需要時擋住他的手。</span></div></div>
    <div class="sos2step"><i>2</i><div><b>你先慢下來</b><span>吸一口氣、蹲低、聲音放小放慢。孩子比較容易跟著你的速度慢下來。</span></div></div>
    <div class="sos2step"><i>3</i><div><b>只說一句</b><button class="sos2say" id="sos2Say">「${SOS2_SAY[i]}」<small>點一下換一句</small></button></div></div>
    <div class="sos2step"><i>4</i><div><b>這樣陪</b><span>${SOS2_AGE[age]||SOS2_AGE.mid}<br>關掉電視、把聲音調小，或一起移到安靜一點的地方（大人一起去）。</span></div></div>
    <div class="sos2again"><b>再邀請一次</b><span>他的身體看起來鬆一點了（哭聲變小、會看你），再說：「我在這裡呼吸，你想加入就來。」</span></div>
    <div class="row sos2btns"><button class="btn ghost" id="sos2Stay">先陪著就好</button></div>
    <details class="sos2not"><summary>先不要做的事</summary><ul>${SOS2_NOT.map(x=>`<li>${x}</li>`).join('')}</ul></details>
    <details class="sos2pro"><summary>什麼時候找專業</summary><p>幾乎每天好幾次、一次很久，或常常傷到自己或別人 → 兒童心智科、臨床心理師。</p></details>
    <div class="sos2bar"><button class="btn sos2go" id="sos2Go">孩子可以了，一起呼吸</button></div>
  </div>`}
function openSos2(){let o=$('#sos2');if(!o){o=document.createElement('div');o.id='sos2';o.className='sos2';document.body.appendChild(o)}
  const draw=()=>{o.innerHTML=sos2Html();
    /* v94：只換這一句，不整頁重畫（大人展開的「先不要做的事」不會被收起來） */
    $('#sos2Say').onclick=function(){S.sos2i=((S.sos2i||0)+1)%SOS2_SAY.length;this.innerHTML=`「${SOS2_SAY[S.sos2i]}」<small>點一下換一句</small>`};
    /* v94：打開大人頁時孩子畫面的活動已經停下，關掉時重新排好；按「一起呼吸」換回呼吸，才唸給孩子聽 */
    $('#sos2X').onclick=()=>{closeSos2();renderAct()};
    $('#sos2Go').onclick=()=>{closeSos2();S.act='breathe';renderAct();speak('沒關係，我在這裡。我們先一起呼吸。')};
    $('#sos2Stay').onclick=()=>{o.scrollTop=0}};
  draw();o.hidden=false;o.scrollTop=0;document.body.classList.add('sos2open');
  /* v94：大人在看的時候，孩子畫面的活動、提示音、語音都先停下 */
  if(typeof stopAct==='function')stopAct();
  if(typeof speechSynthesis!=='undefined')try{speechSynthesis.cancel()}catch(e){}}
function closeSos2(){const o=$('#sos2');if(o)o.hidden=true;document.body.classList.remove('sos2open')}

const _renderActSos2=renderAct;
renderAct=function(){_renderActSos2.apply(this,arguments);
  if(!S.sos){closeSos2();return}
  /* v117：給大人條收合了，這個連結放在收合卡外面，收著也看得到 */
  const box=$('#sosAdult');if(!box||!box.querySelector('.sosadult'))return;
  box.insertAdjacentHTML('beforeend','<button class="sos2link" id="sos2Open">孩子還不要？大人看這裡 ›</button>');
  $('#sos2Open').onclick=openSos2};
/* 離開冷靜流程就收起來 */
const _goSos2=go;go=function(){closeSos2();return _goSos2.apply(this,arguments)};

/* v94：按 🆘 先開大人頁。危機時拿 App 的是大人；孩子可以了，再按最下面的「一起呼吸」。
   只包 🆘 的按鈕（parent.js）：已經在冷靜流程中、選好怪獸的不算「先穩住」（S.sos 是 false），不開 */
const _sosClickV94=$('#sos').onclick;
/* 原本按 🆘 會先唸一句、又馬上被換頁停掉（iOS 可能漏出半個字），所以按的當下先不唸；孩子可以了再唸 */
/* v120：孩子畫面那邊（go(3)、renderAct 任一層）出錯時，以前程式停在這裡、大人頁不會出現；
   現在先把錯誤攔下來（只記在主控台，危機中不跳訊息給大人），照樣開大人頁。
   parent.js 在設 S.sos=true 之前只有 ac()（自己有防護）和 resetFlow()（只清變數），不會先出錯 */
$('#sos').onclick=function(){const sp=speak;speak=function(){};
  try{_sosClickV94.apply(this,arguments)}catch(e){console.error('先穩住：孩子畫面出錯，照樣開大人頁',e)}finally{speak=sp}
  if(S.sos)openSos2()};

/* v95：?sos 直達。從主畫面的「先穩住」圖示打開（sos.webmanifest 的起始網址是 ./?sos），或任何帶 ?sos 的網址：
   - 這次開頁不跳新手說明（只是這次不叫，不寫進存檔）；iOS 每個主畫面圖示的資料分開，這個圖示裡可能沒有年齡、主角
   - 開頁做完（main.js 之後）自動按 🆘 → 直接是大人頁；年齡沒設定時 🆘 本來就用 6–8 歲
   - 網址保留 ?sos：iPhone 把背景的 App 收掉再重新載入時，還是回到大人頁；只有自動換版那次重新整理（backup.js 留的 cmUpdated）不跳
   - 還沒選年齡就離開（✕ 先離開、回家園）→ 先到選年齡，照新使用者的順序走，不會卡在選主角
   拿掉這一段（和 sos.html、sos.webmanifest、icons/sos-192.png）就回到 v94 */
if(/[?&]sos(=|&|$)/.test(location.search)){
  const _introV95=typeof showIntro==='function'?showIntro:null;
  if(_introV95)showIntro=function(){};
  const _goV95=go;go=function(n){const a=[].slice.call(arguments);if(n===10&&!store.age)a[0]=0;return _goV95.apply(this,a)};
  document.addEventListener('DOMContentLoaded',()=>{
    if(_introV95)showIntro=_introV95;
    let upd=false;try{upd=!!sessionStorage.getItem('cmUpdated')}catch(e){}
    if(!upd)$('#sos').click()});
}
