/* v73 解決辦法卡（2026-11-30，Project〈情緒怪獸-三問規格卡〉第五節）
   - 一套看圖選的「解決辦法」：跟小朋友卡住時、跟大人卡住時（只有自己時沿用現有「下次可以」）
   - 借概念：幼兒問題解決的看圖辦法卡、想出多種辦法和後果；App 裡不寫課程名稱，圖示自己畫
   - 這一版只用在烏龜法第 ④ 步（情緒當下只放 3 張：輪流、用說的、找大人），選的會存進紀錄
   - v74 一起回顧、v75「我可以說」會用同一套卡片
   載入在 flow3.js 後面（要換掉烏龜法） */

/* ---------- 黏土圖示（11 個） ---------- */
Object.assign(CICO,{
  /* 輪流：兩個繞圈的箭頭 */
  turn:C=>`<ellipse cx="32" cy="59" rx="16" ry="2.6" fill="#6E9C8A" opacity=".16"/>
    <path d="M14 32 A18 18 0 0 1 43.6 18.2" fill="none" stroke="#74BFA2" stroke-width="9" stroke-linecap="round"/>
    <path d="M14 32 A18 18 0 0 1 43.6 18.2" fill="none" stroke="${C.v('#A8DCC5',.3,-.08)}" stroke-width="6" stroke-linecap="round"/>
    <path d="M51.5 25.5 L40.5 21.5 L48.5 12.5 Z" fill="${C.g('#A8DCC5',.35,-.12)}" stroke="#74BFA2" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M50 32 A18 18 0 0 1 20.4 45.8" fill="none" stroke="#E3C266" stroke-width="9" stroke-linecap="round"/>
    <path d="M50 32 A18 18 0 0 1 20.4 45.8" fill="none" stroke="${C.v('#FBE3A0',.3,-.08)}" stroke-width="6" stroke-linecap="round"/>
    <path d="M12.5 38.5 L23.5 42.5 L15.5 51.5 Z" fill="${C.g('#FBE3A0',.35,-.12)}" stroke="#E3C266" stroke-width="1.4" stroke-linejoin="round"/>
    <ellipse cx="20" cy="22" rx="3.4" ry="1.5" transform="rotate(-40 20 22)" fill="#fff" opacity=".6"/>`,
  /* 一樣多：兩塊一樣大的餅乾 */
  cookie:C=>`<ellipse cx="32" cy="58" rx="24" ry="2.8" fill="#B98A4E" opacity=".16"/>
    ${[18,46].map(x=>`<circle cx="${x}" cy="38" r="12.5" fill="${C.g('#F3C98B',.42,-.16)}" stroke="#D49A55" stroke-width="1.4"/>
      <circle cx="${x-4}" cy="35" r="1.9" fill="#8A5A3B"/><circle cx="${x+4.5}" cy="37" r="1.7" fill="#8A5A3B"/><circle cx="${x-1}" cy="43" r="1.8" fill="#8A5A3B"/><circle cx="${x+5}" cy="44" r="1.2" fill="#8A5A3B"/>
      <ellipse cx="${x-5}" cy="31" rx="3.6" ry="1.6" transform="rotate(-30 ${x-5} 31)" fill="#fff" opacity=".55"/>`).join('')}
    <rect x="27" y="14" width="10" height="3.4" rx="1.7" fill="${C.v('#A8DCC5',.2,-.1)}" stroke="#74BFA2" stroke-width="1"/>
    <rect x="27" y="20" width="10" height="3.4" rx="1.7" fill="${C.v('#A8DCC5',.2,-.1)}" stroke="#74BFA2" stroke-width="1"/>`,
  /* 一起：兩個牽手的小圓人 */
  hands:C=>`<ellipse cx="32" cy="58" rx="24" ry="2.8" fill="#B98A4E" opacity=".16"/>
    <path d="M24 40 Q32 46 40 40" fill="none" stroke="#E9A985" stroke-width="5.6" stroke-linecap="round"/>
    <path d="M24 40 Q32 46 40 40" fill="none" stroke="#FFD7B8" stroke-width="3.4" stroke-linecap="round"/>
    <rect x="8" y="31" width="18" height="24" rx="9" fill="${C.g('#A8DCC5',.38,-.14)}" stroke="#74BFA2" stroke-width="1.4"/>
    <rect x="38" y="31" width="18" height="24" rx="9" fill="${C.g('#F8B9AE',.38,-.14)}" stroke="#E29486" stroke-width="1.4"/>
    ${[17,47].map(x=>`<circle cx="${x}" cy="21" r="8.5" fill="${C.g('#FFE1C6',.35,-.12)}" stroke="#E9A985" stroke-width="1.3"/>
      <circle cx="${x-3}" cy="21" r="1.3" fill="#5C4A3D"/><circle cx="${x+3}" cy="21" r="1.3" fill="#5C4A3D"/>
      <path d="M${x-2.2} 24.6 q2.2 1.6 4.4 0" fill="none" stroke="#B5705E" stroke-width="1.2" stroke-linecap="round"/>`).join('')}
    <circle cx="32" cy="44.2" r="2.6" fill="#FFD7B8" stroke="#E9A985" stroke-width="1"/>
    <ellipse cx="13" cy="36" rx="2.6" ry="1.3" fill="#fff" opacity=".55"/><ellipse cx="43" cy="36" rx="2.6" ry="1.3" fill="#fff" opacity=".55"/>`,
  /* 交換：兩個相反方向的箭頭 */
  swap:C=>`<ellipse cx="32" cy="58" rx="20" ry="2.6" fill="#B98A4E" opacity=".16"/>
    <rect x="9" y="17" width="34" height="9" rx="4.5" fill="${C.v('#F8B9AE',.3,-.1)}" stroke="#E29486" stroke-width="1.3"/>
    <path d="M41 11 L55 21.5 L41 32 Z" fill="${C.g('#F8B9AE',.35,-.12)}" stroke="#E29486" stroke-width="1.4" stroke-linejoin="round"/>
    <rect x="21" y="38" width="34" height="9" rx="4.5" fill="${C.v('#A8DCC5',.3,-.1)}" stroke="#74BFA2" stroke-width="1.3"/>
    <path d="M23 32 L9 42.5 L23 53 Z" fill="${C.g('#A8DCC5',.35,-.12)}" stroke="#74BFA2" stroke-width="1.4" stroke-linejoin="round"/>
    <ellipse cx="17" cy="19.5" rx="4" ry="1.2" fill="#fff" opacity=".6"/><ellipse cx="33" cy="40.5" rx="4" ry="1.2" fill="#fff" opacity=".6"/>`,
  /* 換一個玩：一顆球 */
  ball:C=>`<ellipse cx="32" cy="58" rx="17" ry="2.8" fill="#B98A4E" opacity=".18"/>
    <circle cx="32" cy="34" r="20" fill="${C.g('#F8B9AE',.42,-.16)}" stroke="#E29486" stroke-width="1.5"/>
    <path d="M13 30 Q32 40 51 30 L51.6 37 Q32 47 12.4 37 Z" fill="${C.v('#FBE3A0',.25,-.08)}" stroke="#E3C266" stroke-width="1.1" stroke-linejoin="round"/>
    <path d="M30 14.2 Q24 34 30 53.8" fill="none" stroke="#E29486" stroke-width="1.2" opacity=".6"/>
    <ellipse cx="24" cy="22" rx="6" ry="3" transform="rotate(-30 24 22)" fill="#fff" opacity=".55"/>`,
  /* 用說的：對話泡泡 */
  talk:C=>`<ellipse cx="30" cy="58" rx="17" ry="2.6" fill="#6E9C8A" opacity=".16"/>
    <path d="M14 10 H50 Q58 10 58 18 V36 Q58 44 50 44 H30 L19 53 L21 44 H14 Q6 44 6 36 V18 Q6 10 14 10 Z" fill="${C.g('#A8DCC5',.4,-.14)}" stroke="#74BFA2" stroke-width="1.5" stroke-linejoin="round"/>
    ${[20,32,44].map(x=>`<circle cx="${x}" cy="27" r="3.4" fill="#FFFCF4" stroke="#74BFA2" stroke-width="1"/>`).join('')}
    <ellipse cx="15" cy="16" rx="4.5" ry="1.8" fill="#fff" opacity=".6"/>`,
  /* 請停下來：舉起的手掌（圓圓的底，不用刺眼的紅） */
  stophand:C=>`<ellipse cx="32" cy="59" rx="17" ry="2.6" fill="#B98A4E" opacity=".16"/>
    <circle cx="32" cy="33" r="24" fill="${C.g('#F8B9AE',.4,-.12)}" stroke="#E29486" stroke-width="1.5"/>
    ${[21,27.5,34,40.5].map((x,i)=>`<rect x="${x}" y="${[18,14,14.5,18][i]}" width="6" height="${[20,23,22,19][i]}" rx="3" fill="${C.g('#FFE1C6',.3,-.1)}" stroke="#E9A985" stroke-width="1.1"/>`).join('')}
    <path d="M47 36 Q51 30 50 27 Q48.5 25 46 27.5 L43 33" fill="${C.g('#FFE1C6',.3,-.1)}" stroke="#E9A985" stroke-width="1.1"/>
    <rect x="20" y="31" width="27" height="17" rx="8" fill="${C.g('#FFE1C6',.32,-.1)}" stroke="#E9A985" stroke-width="1.2"/>
    <ellipse cx="19" cy="20" rx="4.5" ry="2" transform="rotate(-40 19 20)" fill="#fff" opacity=".5"/>`,
  /* 找大人：大人牽著小孩 */
  grownup:C=>`<ellipse cx="32" cy="59" rx="24" ry="2.6" fill="#B98A4E" opacity=".16"/>
    <path d="M27 36 Q34 44 40 41" fill="none" stroke="#E9A985" stroke-width="5" stroke-linecap="round"/>
    <path d="M27 36 Q34 44 40 41" fill="none" stroke="#FFD7B8" stroke-width="3" stroke-linecap="round"/>
    <rect x="9" y="24" width="20" height="32" rx="10" fill="${C.g('#FBE3A0',.38,-.14)}" stroke="#E3C266" stroke-width="1.4"/>
    <circle cx="19" cy="14" r="8.5" fill="${C.g('#FFE1C6',.35,-.12)}" stroke="#E9A985" stroke-width="1.3"/>
    <circle cx="16" cy="14" r="1.3" fill="#5C4A3D"/><circle cx="22" cy="14" r="1.3" fill="#5C4A3D"/><path d="M16.8 17.6 q2.2 1.6 4.4 0" fill="none" stroke="#B5705E" stroke-width="1.2" stroke-linecap="round"/>
    <rect x="39" y="38" width="15" height="18" rx="7.5" fill="${C.g('#A8DCC5',.38,-.14)}" stroke="#74BFA2" stroke-width="1.3"/>
    <circle cx="46.5" cy="31" r="7" fill="${C.g('#FFE1C6',.35,-.12)}" stroke="#E9A985" stroke-width="1.2"/>
    <circle cx="44" cy="31" r="1.1" fill="#5C4A3D"/><circle cx="49" cy="31" r="1.1" fill="#5C4A3D"/><path d="M44.8 34 q1.7 1.3 3.4 0" fill="none" stroke="#B5705E" stroke-width="1.1" stroke-linecap="round"/>
    <circle cx="40" cy="41" r="2.4" fill="#FFD7B8" stroke="#E9A985" stroke-width="1"/>
    <ellipse cx="14" cy="29" rx="2.6" ry="1.3" fill="#fff" opacity=".55"/>`,
  /* 各退一步：兩個箭頭往中間 */
  meet:C=>`<ellipse cx="32" cy="58" rx="22" ry="2.6" fill="#B98A4E" opacity=".16"/>
    <rect x="5" y="28" width="16" height="9" rx="4.5" fill="${C.v('#F8B9AE',.3,-.1)}" stroke="#E29486" stroke-width="1.3"/>
    <path d="M19 22 L29 32.5 L19 43 Z" fill="${C.g('#F8B9AE',.35,-.12)}" stroke="#E29486" stroke-width="1.4" stroke-linejoin="round"/>
    <rect x="43" y="28" width="16" height="9" rx="4.5" fill="${C.v('#A8DCC5',.3,-.1)}" stroke="#74BFA2" stroke-width="1.3"/>
    <path d="M45 22 L35 32.5 L45 43 Z" fill="${C.g('#A8DCC5',.35,-.12)}" stroke="#74BFA2" stroke-width="1.4" stroke-linejoin="round"/>
    <circle cx="32" cy="13" r="5" fill="${C.g('#FBE3A0',.4,-.12)}" stroke="#E3C266" stroke-width="1.2"/>
    <ellipse cx="11" cy="30.5" rx="3" ry="1.1" fill="#fff" opacity=".6"/>`,
  /* 一起訂規則：一張清單 */
  list:C=>`<ellipse cx="32" cy="59" rx="16" ry="2.6" fill="#B98A4E" opacity=".16"/>
    <rect x="13" y="7" width="38" height="49" rx="7" fill="${C.v('#FFFCF4',.2,-.06)}" stroke="#E3D3B8" stroke-width="1.6"/>
    <rect x="25" y="4" width="14" height="7" rx="3.5" fill="${C.g('#B9DDF2',.35,-.12)}" stroke="#8DBFDD" stroke-width="1.2"/>
    ${[20,31,42].map(y=>`<circle cx="21.5" cy="${y}" r="3.6" fill="${C.g('#A8DCC5',.35,-.12)}" stroke="#74BFA2" stroke-width="1"/>
      <path d="M19.6 ${y} l1.4 1.5 l2.6 -2.8" fill="none" stroke="#3F7F68" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="28" y="${y-1.6}" width="17" height="3.2" rx="1.6" fill="#E3D3B8"/>`).join('')}`,
  /* 問問看：問號泡泡 */
  ask:C=>`<ellipse cx="32" cy="58" rx="17" ry="2.6" fill="#B98A4E" opacity=".16"/>
    <path d="M14 10 H50 Q58 10 58 18 V36 Q58 44 50 44 H43 L45 53 L34 44 H14 Q6 44 6 36 V18 Q6 10 14 10 Z" fill="${C.g('#FBE3A0',.4,-.14)}" stroke="#E3C266" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M26 22 Q26 15.5 32 15.5 Q38 15.5 38 21 Q38 24.5 34 26.5 Q32 27.6 32 31" fill="none" stroke="#B88A2E" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="32" cy="37" r="2.2" fill="#B88A2E"/>
    <ellipse cx="15" cy="16" rx="4.5" ry="1.8" fill="#fff" opacity=".6"/>`
});

/* ---------- 卡片資料：y＝3–5 歲、m＝6–8 歲、o＝9–12 歲；空字串＝這個年齡不用 ---------- */
const SOLVE_CARD={
  turn:{y:'輪流',m:'輪流玩',o:'說好先後，輪流',ico:'turn'},
  timer:{y:'用計時器',m:'用計時器輪流',o:'用計時器，時間到換人',ico:'clock'},
  split:{y:'一人一半',m:'分成一樣多',o:'',ico:'cookie'},
  together:{y:'一起玩',m:'想一個一起玩的方法',o:'想一個兩邊都可以的玩法',ico:'hands'},
  trade:{y:'',m:'',o:'交換',ico:'swap'},
  other:{y:'',m:'先玩別的',o:'先做別的事',ico:'ball'},
  say:{y:'用說的',m:'說出我想要的',o:'好好說出我想要的',ico:'talk'},
  stop:{y:'說「請停下來」',m:'說「請停，我不喜歡」',o:'說「請停，我不喜歡」',ico:'stophand'},
  adult:{y:'找大人幫忙',m:'找大人幫忙',o:'請大人幫忙一起想',ico:'grownup'},
  compromise:{y:'',m:'',o:'各退一步',ico:'meet'},
  rule:{y:'',m:'',o:'一起訂規則，例如每人 10 分鐘',ico:'list'},
  ask:{y:'問：「可以再玩一次嗎？」',m:'問：「可以再 5 分鐘嗎？」',o:'跟大人商量時間',ico:'ask'},
  plan:{y:'約好下次什麼時候玩',m:'約好下次什麼時候',o:'約好下次什麼時候',ico:'today'},
  break:{y:'',m:'先離開，喝口水再回來',o:'先離開，喝口水再回來',ico:'cup'}
};
/* 跟誰卡住：kid＝小朋友（兄弟姊妹也算）、adult＝大人；只有自己時沿用 famOf(emo).plans */
const SOLVE_SET={
  kid:{young:['turn','timer','split','together','stop','adult'],
       mid:['turn','timer','split','together','other','say','stop','adult'],
       old:['turn','timer','together','trade','other','say','stop','adult','compromise','rule']},
  adult:{young:['ask','plan'],mid:['say','ask','plan','break'],old:['say','ask','plan','rule']}
};
/* 依孩子說的「我原本想要」先出哪兩張（3–5 歲只出這兩張；6 歲以上排最前面） */
const NEED_TO_SOLVE={keep:['turn','timer'],turn:['turn','timer'],fair:['split','turn'],join:['together','say'],self:['say','adult'],
  look:['say','adult'],close:['say','adult'],heard:['say','adult'],trust:['say','adult'],space:['break','say'],rest:['break','say']};
const AGE_KEY={young:'y',mid:'m',old:'o'};
function solveText(k,age){const c=SOLVE_CARD[k];if(!c)return '';return c[AGE_KEY[age||S.age||'mid']]||c.m||c.y||c.o}
/* 只留這個年齡有的卡 */
function solveFor(keys,age){return keys.filter(k=>SOLVE_CARD[k]&&solveText(k,age)&&SOLVE_CARD[k][AGE_KEY[age||S.age||'mid']])}

/* ---------- 卡片元件：大圖示＋字，點了會唸出來 ----------
   keys：卡片 key；opt.sel：已選的 key（或陣列）；opt.size：圖示大小；opt.attr：data 屬性名稱 */
function solveCards(keys,opt={}){const age=opt.age||S.age||'mid',attr=opt.attr||'sv',size=opt.size||56;
  const sel=[].concat(opt.sel||[]);
  return `<div class="scards n${Math.min(keys.length,4)}">${keys.map(k=>`<button class="pick scard ${sel.includes(k)?'sel':''}" data-${attr}="${k}">
    <i class="scico">${clayIcon(SOLVE_CARD[k].ico,size)}</i><b>${solveText(k,age)}</b></button>`).join('')}</div>`}
function bindSolveCards(root,onPick,attr='sv'){const R=root||document;
  R.querySelectorAll(`[data-${attr}]`).forEach(b=>b.onclick=()=>{
    R.querySelectorAll(`[data-${attr}]`).forEach(x=>x.classList.toggle('sel',x===b));
    tone(620,.12);speak(b.querySelector('b').textContent);onPick&&onPick(b.dataset[attr])})}

/* ---------- 烏龜法：第 ④ 步改成看圖選（同樣三個辦法），選的存進紀錄 ---------- */
const TURTLE_SOLVE=['turn','say','adult'];
actTurtle=function(){
  const e=EMO[S.emo]||EMO.angry;const feel='我'+(e.feel||'好生氣').split('，')[0]+'！';
  actSpeech='烏龜法。先說出你的感覺，心裡想：停！然後像烏龜一樣縮進殼裡，抱住自己，深呼吸三次。冷靜了，再慢慢探出頭，想一個辦法。';
  $('#actHint').textContent='說出感覺 → 想「停！」→ 縮進殼裡深呼吸 3 次 → 探出頭想辦法';
  $('#actArea').innerHTML=`<div class="actpic turtlepic" id="pic">${clayIcon('tuck',180)}<b class="tstop" id="tStop">停！</b></div>
    <div class="tsteps">${['說感覺','想停','縮進殼','探出頭'].map((t,i)=>`<i data-ts="${i}"><b>${i+1}</b>${t}</i>`).join('')}</div>
    <div class="breath-word" id="bw">① 先說出來：「${feel}」</div><div class="count" id="bc"></div>
    <div class="row"><button class="btn" id="tNext">說好了</button></div><div id="tIdeas"></div>`;
  const B=$('#tNext'),pic=$('#pic');
  const mark=i=>$$('.tsteps i').forEach((x,k)=>{x.classList.toggle('on',k===i);x.classList.toggle('done',k<i)});
  mark(0);
  B.onclick=()=>{tone(520,.12);mark(1);pic.classList.add('stop');$('#bw').textContent='② 心裡想：停！手腳先停下來';
    B.textContent='停好了';B.onclick=tuck};
  const tuck=()=>{tone(440,.12);mark(2);pic.classList.remove('stop');pic.classList.add('in');B.style.display='none';
    $('#bw').textContent='③ 縮進殼裡：雙手抱住自己';let k=0;
    const go3=()=>{if(!$('#bw'))return;
      if(k>=3){$('#bc').textContent='';out();return}
      $('#bc').textContent=`深呼吸 ${k+1} / 3`;$('#bw').textContent='在殼裡慢慢吸氣～';tone(392,.4,'sine',.05);
      later(()=>{if(!$('#bw'))return;$('#bw').textContent='慢慢吐氣～';tone(330,.5,'sine',.05);k++;later(go3,4500)},3500)};
    later(go3,1800)};
  const out=()=>{mark(3);pic.classList.remove('in');chime();
    $('#bw').textContent='④ 慢慢探出頭，想一個辦法：';
    const box=$('#tIdeas');
    box.innerHTML=solveCards(TURTLE_SOLVE,{sel:S.solve&&S.solve.k,size:52})+`<p class="hint">想好了，就按下面的「我好一點了」</p>`;
    bindSolveCards(box,k=>{S.solve={k,t:solveText(k),via:'turtle'}})};
};

/* 新的一次冷靜流程，清掉上次選的辦法 */
(()=>{const rf=resetFlow;resetFlow=function(){rf();S.solve=null}})();

/* 結束時把選的辦法寫進這一筆紀錄 */
(()=>{const fin=$('#finish').onclick;$('#finish').onclick=function(){
  const sv=S.solve;fin.apply(this,arguments);
  if(sv&&store.log[0]&&!store.log[0].solve){store.log[0].solve=sv;save()}}})();

/* ---------- 情緒紀錄：顯示「烏龜法想到：＿＿」 ---------- */
function solveLine(l){return l&&l.solve&&l.solve.t?`${l.solve.via==='turtle'?'烏龜法想到':'想到的辦法'}：${l.solve.t}`:''}
(()=>{const rl=renderLog;renderLog=function(){rl.apply(this,arguments);
  $$('#logList .logitem').forEach(el=>{const b=el.querySelector('[data-rv]');if(!b)return;
    const l=store.log.find(x=>x.t===+b.dataset.rv);const s=solveLine(l);if(!s||el.querySelector('.svline'))return;
    const d=document.createElement('div');d.className='svline';d.textContent=s;
    const anchor=el.querySelector('.rvdone')||b;el.insertBefore(d,anchor)})}})();
(()=>{const lt=logAsText;logAsText=function(){let t=lt.apply(this,arguments);if(!t)return t;
  logRange().forEach(l=>{const s=solveLine(l);if(!s)return;
    const head=`${fmtT(l.t)}｜${EMO[l.emo].name} ${l.lv0}→${l.lv2}`;
    t=t.split('\n').map(line=>line.startsWith(head)&&!line.includes(s)?line+'｜'+s:line).join('\n')});
  return t}})();
