/* v79：3D 黏土圖示（使用者用 Gemini 生成 60 個，Claude 用 tools/icon_cut.py 去背，存在 img/ico/）
   做法：包住 clayIcon()——有 3D 圖就用圖，沒有就用原本程式畫的（少一張也不會壞）
   例外：冷靜流程大圖裡會動的（烏龜縮頭、推牆、營火）不用這裡的圖：v111–v113 起由 calm3d.js 換成冷靜流程專用的軟陶圖；
   ICO3D_ANIM 留著，拿掉 calm3d.js 時會回到程式畫的動畫版
   也把底部導覽、上方按鈕、回家園、🆘 換成 3D 圖示
   載入在 icons2.js 後面 */
const ICO3D=new Set([/* v86 安靜觀察小動物與其他 */'squirrel','hedgehog','deer','owl','frog','duck','otter','crab','hermit','octopus','dolphin','whale','moon','sparkle','paw','mushroom','home','calm','games','shop','dex','star','adult','sos','speak','talk','print','back',
  'm_happy','m_calm','m_sad','m_angry','m_worry','m_proud','volcano','rain','wind','sun','cloud','rainbow',
  'campfire','turtle','wallpush','tlight','bubbles','lemon','snail','flower','hug','pillow','cup','stophand',
  'magnify','cards','rabbit','stone','flag','scope','pine','lotus','wave','leaf','butterfly','fish',
  'ticket','jar','gift','chest','bandage','toolbox','clock','list','heart','handshake','check','sprout',
  /* v124 事後回顧（身體、想要什麼、換位）、我可以說、解決辦法卡；tent 原本程式畫的帳篷也換掉（院子、商店的帳篷不是走這裡） */
  'fist','hotface','tears','tummy','grownup','tent','raise','cookie','spot','hand','ear','turn',
  'hands','swap','ball','meet','ask','pinky',
  /* v125 回顧「不想被笑」cover；其他五個給 emo3d.js 的 Emoji 用（🪄📒📅🔇🫀） */
  'cover','wand','notebook','calendar','mute','heartbeat',
  /* v135 給 emo3d.js 的 Emoji 用：猜猜是誰「臉」🙂、「想做的事」🏃；🎭 臉譜／小舞台、🛡️ 盾牌、☂️ 雨傘、🏮 燈籠（徽章、家園小角落、大人頁「先確保安全」） */
  'face_clue','run_clue','drama','shield','umbrella','lantern']);
/* 原本程式圖示的名稱 → 3D 圖示檔名 */
/* v121：首頁「開心的事」→ sparkle、「今天」→ list，三張大卡都是 3D（解決辦法卡「約好下次什麼時候」也用 today，一起變 list） */
const ICO3D_ALIAS={house:'home',blocks:'games',breeze:'wind',mend:'bandage',joy:'sparkle',today:'list'};
/* 大圖會動的，不換 */
const ICO3D_ANIM={wallpush:150,campfire:150};
function ico3dName(n){const f=ICO3D_ALIAS[n]||n;return ICO3D.has(f)?f:''}
function ico3d(n,size=56,cls=''){const f=ico3dName(n);if(!f)return '';
  return `<img class="cico ico3d ${cls}" src="img/ico/${f}.webp" width="${size}" height="${size}" alt="" aria-hidden="true" draggable="false" decoding="async">`}
(function(){
  if(typeof clayIcon!=='function')return;
  const _clay=clayIcon;
  clayIcon=function(name,size=56){
    if(ICO3D_ANIM[name]&&size>=ICO3D_ANIM[name])return _clay(name,size);
    return ico3d(name,size)||_clay(name,size)};
})();
/* 底部導覽：10 家園、1 冷靜站、17 遊戲、11 商店、9 圖鑑 */
const NAV3D={10:'home',1:'calm',17:'games',11:'shop',9:'dex'};
function paintNav3d(){document.querySelectorAll('.tabbar [data-tab]').forEach(b=>{const f=NAV3D[+b.dataset.tab];if(!f)return;
  const old=b.querySelector('.navico');const img=ico3d(f,30,'navico');if(!img)return;
  if(old)old.outerHTML=img;else b.insertAdjacentHTML('afterbegin',img)})}
if(typeof navIcons==='function'){const _nav=navIcons;navIcons=function(){_nav.apply(this,arguments);paintNav3d()}}
/* 上方按鈕：把開頭的 emoji 換成 3D 圖示（文字留著） */
function swapLeadEmoji(sel,f,size){const el=document.querySelector(sel);if(!el||el.querySelector('.ico3d'))return;
  const tn=[...el.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(!tn)return;
  const m=tn.textContent.match(/^\s*([\p{Extended_Pictographic}⭐☀-➿]️?)\s*/u);if(!m)return;
  tn.textContent=tn.textContent.slice(m[0].length);el.insertAdjacentHTML('afterbegin',ico3d(f,size,'btnico'))}
function paintHeader3d(){
  swapLeadEmoji('#openDex','star',22);swapLeadEmoji('#openParent','adult',22);swapLeadEmoji('#navHome','home',20);
  const sos=document.querySelector('#sos span[aria-hidden]');if(sos&&!sos.querySelector('.ico3d'))sos.innerHTML=ico3d('sos',30,'sosico');
  paintNav3d()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',paintHeader3d);else paintHeader3d();
