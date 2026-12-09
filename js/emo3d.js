/* v80：畫面上的 emoji 換成 3D 黏土圖示
   做法：只改「畫面上顯示的文字」，資料（紀錄、心情、匯出文字）裡的 emoji 不動
   - 一開始掃一次整頁，之後用 MutationObserver 處理新畫出來的內容
   - 不碰：輸入框、按鈕上的 aria-label、svg、canvas、script/style
   - 對照表只放意思清楚的；🌙、✨、🐾、🔴🟡🟢 這類沒有對應圖示的留著
   載入在 ico3d.js 後面 */
const EMO3D={/* v86 */'🐿':'squirrel','🦔':'hedgehog','🦌':'deer','🦉':'owl','🐸':'frog','🦆':'duck','🦦':'otter','🦀':'crab','🐚':'hermit','🐙':'octopus','🐬':'dolphin','🐋':'whale','🌙':'moon','✨':'sparkle','🐾':'paw','🍄':'mushroom','⭐':'star','🌟':'star','★':'star','👀':'adult','🔊':'speak','🔈':'speak','💬':'talk','🖨':'print','🏠':'home','🆘':'sos',
  '🤝':'handshake','🫧':'bubbles','🩹':'bandage','🔍':'magnify','🔎':'magnify','🌱':'sprout','📋':'list','✋':'stophand','🐢':'turtle',
  '🚦':'tlight','☁':'cloud','🌧':'rain','🌀':'wind','🌬':'wind','☀':'sun','🌈':'rainbow','🌋':'volcano','🔥':'campfire','🍋':'lemon',
  '🐌':'snail','🌸':'flower','🌷':'flower','🤗':'hug','🥤':'cup','💛':'heart','❤':'heart','💗':'heart','🧡':'heart',
  '🔭':'scope','🌲':'pine','🌳':'pine','🪷':'lotus','🌊':'wave','🌿':'leaf','🍃':'leaf','🦋':'butterfly','🐟':'fish','🐠':'fish',
  '🐰':'rabbit','🐇':'rabbit','🪨':'stone','🏁':'flag','🃏':'cards','🎟':'ticket','🎫':'ticket','🫙':'jar','🎁':'gift','🧰':'toolbox',
  '⏰':'clock','⏱':'clock','🕐':'clock','✅':'check','✔':'check','📖':'dex','📚':'dex','🛒':'shop','🧱':'games',
  '😊':'m_happy','😄':'m_happy','😌':'m_calm','😢':'m_sad','😠':'m_angry','😟':'m_worry','😎':'m_proud','🎉':'m_proud',
  /* v125 首頁 🪄 布置、📒 紀錄、📅 練習表（給大人抽屜的 📒📅 一起換）、靜靜看 🔇 聲音關、猜猜是誰 🫀 身體 */
  '🪄':'wand','📒':'notebook','📅':'calendar','🔇':'mute','🫀':'heartbeat',
  /* v132：親子遊戲庫「顏色球接球」、商店兌換／家園的帳篷 */
  '⚽':'ball','⛺':'tent',
  /* v135：猜猜是誰三類線索（🙂 臉、🫀 身體、🏃 想做的事）全部 3D；🎭 臉譜配對／角色扮演／沒關係小舞台；🛡 ☂ 🏮 徽章與家園小角落（後面的 FE0F 由 EMO3D_RX 吃掉） */
  '🙂':'face_clue','🏃':'run_clue','🎭':'drama','🛡':'shield','☂':'umbrella','🏮':'lantern'};
const EMO3D_RX=new RegExp('('+Object.keys(EMO3D).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\\uFE0F?','gu');
/* 遊戲按鈕的標題由 icons2.js 的 paintGames() 自己處理（它會刪掉開頭的 emoji），這裡不要先動 */
const EMO3D_SKIP0='input,textarea,select,option,script,style,svg,canvas,[contenteditable],.no-emo3d';
/* 每次都讀最新的 GAME_ICO（learn2.js 之後才加 gHand） */
function emo3dSkip(){return EMO3D_SKIP0+(typeof GAME_ICO==='object'?','+Object.keys(GAME_ICO).map(id=>'#'+id+' > b').join(','):'')}
function emo3dImg(f){return `<img class="ico3d emo3d" src="img/ico/${f}.webp" alt="" aria-hidden="true" draggable="false" decoding="async">`}
function emo3dText(t){
  const s=t.nodeValue;if(!s||!EMO3D_RX.test(s)){EMO3D_RX.lastIndex=0;return}EMO3D_RX.lastIndex=0;
  const p=t.parentElement;if(!p||p.closest(emo3dSkip()))return;
  const esc=x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  let html='',last=0;s.replace(EMO3D_RX,(m,e,i)=>{html+=esc(s.slice(last,i))+emo3dImg(EMO3D[e]);last=i+m.length;return m});
  html+=esc(s.slice(last));
  const span=document.createElement('span');span.className='emo3dwrap';span.innerHTML=html;t.replaceWith(span)}
function emo3dScan(root){if(!root)return;
  if(root.nodeType===3){emo3dText(root);return}
  if(root.nodeType!==1||root.closest&&root.closest(emo3dSkip()))return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const list=[];let n;while((n=w.nextNode()))list.push(n);list.forEach(emo3dText)}
(function(){
  if(typeof ICO3D==='undefined')return;
  const start=()=>{emo3dScan(document.body);
    new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')emo3dText(m.target);else m.addedNodes.forEach(emo3dScan)}})
      .observe(document.body,{childList:true,subtree:true,characterData:true})};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
