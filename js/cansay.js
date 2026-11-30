/* v75「我可以說」卡（2026-11-30，Project〈情緒怪獸-三問規格卡〉第七節）
   - 全螢幕：大圖示＋一句話＋自動唸。孩子把手機或 iPad 轉給大人看就好，不用開口
   - 內容是「現在需要什麼」和替代行動（請停下來、我需要幫忙、喝口水再回來……）
   - 入口：🆘 冷靜完之後、冷靜流程結果頁、怪獸頁的工具箱；列印包加一頁可以剪下來的卡
   - 冷靜時會用到：畫面不彈、不閃
   載入在 review3.js 後面（用到 solve.js、review3.js 的圖示） */

const CAN_SAY={
  young:[['我要抱抱','hug'],['我想要你陪我','grownup'],['我想安靜一下，你在旁邊','tent'],['我還想玩','blocks'],['請停下來','stophand'],['我需要幫忙','hand']],
  mid:[['我想要有人陪我','hug'],['我想自己靜一靜','tent'],['我還沒玩完','blocks'],['我想輪流','turn'],['請停，我不喜歡','stophand'],['我需要幫忙','hand'],['我要喝口水再回來','cup'],['我想要你聽我說','ear']],
  old:[['我想要有人陪','hug'],['我需要一點空間','tent'],['我現在不想說，冷靜了再說','talk'],['我想要公平','cookie'],['請停，我不喜歡','stophand'],['我需要幫忙','hand'],['我要喝口水再回來','cup'],['我想被聽懂','ear']]
};
const CAN_SAY_ADULT='孩子拿這張給你看，先回一句「好，我知道了」，不追問原因。做不到的也先回應：「你還想玩，我知道了。」再說清楚可以怎樣：「再玩一次就收。」用完就把手機收起來。常用的卡可以印出來放在冷靜角，比一直開手機好。';
function canSayList(){return CAN_SAY[S.age||'mid']||CAN_SAY.mid}
const canSayBtn=(label='💬 我可以說')=>`<button class="chip cansay-btn" data-cansay>${label}</button>`;

/* ---------- 全螢幕卡片 ---------- */
function openCanSay(i=0){const L=canSayList();let k=Math.max(0,Math.min(i,L.length-1));
  let box=$('#canSay');if(!box){box=document.createElement('div');box.id='canSay';box.className='cansay';box.setAttribute('role','dialog');box.setAttribute('aria-label','我可以說');document.body.appendChild(box)}
  const draw=()=>{const [t,ico]=L[k];
    box.innerHTML=`<div class="cs-card">
      <button class="cs-x" id="csX" aria-label="關閉">✕</button>
      <p class="cs-tip">把這張給大人看</p>
      <div class="cs-ico">${clayIcon(ico,170)}</div>
      <p class="cs-t">${t}</p>
      <div class="row cs-row"><button class="btn ghost" id="csSpeak">🔊 再唸一次</button><button class="btn" id="csNext">換一張</button></div>
      <div class="cs-thumbs">${L.map(([tt,ic],j)=>`<button class="cs-th ${j===k?'on':''}" data-csi="${j}" aria-label="${tt}">${clayIcon(ic,40)}</button>`).join('')}</div>
      <details class="adultbox cs-adult"><summary>👀 給大人</summary><p>${CAN_SAY_ADULT}</p></details>
    </div>`;
    $('#csX').onclick=closeCanSay;
    $('#csSpeak').onclick=()=>speak(t);
    $('#csNext').onclick=()=>{k=(k+1)%L.length;tone(560,.08);draw();speak(L[k][0])};
    box.querySelectorAll('[data-csi]').forEach(b=>b.onclick=()=>{k=+b.dataset.csi;tone(560,.08);draw();speak(L[k][0])})};
  draw();document.body.classList.add('cs-open');box.classList.add('on');speak(L[k][0])}
function closeCanSay(){const box=$('#canSay');if(box)box.classList.remove('on');document.body.classList.remove('cs-open')}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-cansay]');if(b){e.preventDefault();openCanSay(0)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCanSay()});

/* ---------- 入口 1：🆘 冷靜完、回來選怪獸的時候 ---------- */
(()=>{const old=renderMonsters;renderMonsters=function(){old.apply(this,arguments);
  const r=$('#csSos');if(r)r.remove();
  if(S.sos&&S.sosDone)$('#monHint').insertAdjacentHTML('afterend',`<div class="row cansay-row" id="csSos">${canSayBtn('💬 我可以說：把卡片給大人看')}</div>`)}})();

/* ---------- 入口 2：冷靜流程結果頁 ---------- */
(()=>{const sec=document.querySelector('[data-step="7"]'),row=$('#restart')&&$('#restart').closest('.row');
  if(sec&&row&&!$('#csWin'))row.insertAdjacentHTML('beforebegin',`<div class="row cansay-row" id="csWin">${canSayBtn()}</div>`)})();

/* ---------- 入口 3：怪獸頁的工具箱 ---------- */
(()=>{const old=toolboxHtml;toolboxHtml=function(){return old.apply(this,arguments)+`<div class="row cansay-row" style="justify-content:flex-start">${canSayBtn()}</div>`}})();

/* ---------- 列印：一頁可以剪下來的「我可以說」卡 ---------- */
function canSayPrintHtml(){const L=canSayList();
  return `<div class="pr-page pr-cansay">
    <header class="pr-head small"><h1>我可以說</h1><p>剪下來，放在冷靜角或孩子拿得到的地方。說不出口的時候，拿一張給大人看</p></header>
    <div class="pr-cs-grid n${L.length}">${L.map(([t,ic])=>`<div class="pr-cs"><i>${clayIcon(ic,96)}</i><b>${t}</b></div>`).join('')}</div>
    <p class="pr-cs-adult">👀 給大人：${CAN_SAY_ADULT}</p>
  </div>`}
(()=>{const old=renderPrintPick;renderPrintPick=function(){old.apply(this,arguments);const box=$('#printPick');if(!box)return;
  const rows=box.querySelectorAll('.row');const last=rows[rows.length-1];
  const html=`<p class="pr-tip" style="margin-top:12px">「我可以說」卡（依孩子的年齡，一頁 ${canSayList().length} 張，剪下來用）：</p>
    <div class="row" style="justify-content:flex-start;margin-top:6px"><button class="btn small" id="prCanSay">🖨️ 列印「我可以說」卡</button></div>`;
  if(last)last.insertAdjacentHTML('afterend',html);else box.insertAdjacentHTML('beforeend',html);
  $('#prCanSay').onclick=()=>doPrint(canSayPrintHtml())}})();
