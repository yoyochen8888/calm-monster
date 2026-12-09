/* v74 一起回顧改成三問（2026-11-30，Project〈情緒怪獸-三問規格卡〉第三、四、六節）
   ① 身體／心裡覺得怎樣 → ② 我原本想要什麼 →（有別人時）他可能想要什麼 → ③ 怎麼做讓事情變好一點
   - 開頭由大人選「這件事跟誰有關」（只有我自己／小朋友／大人），孩子不用多答一題
   - 需求卡依怪獸家族挑；換位問「想要什麼」，不問「怎麼想」（不同欲望是最早懂的）
   - 解決辦法用 v73 的卡片；只有自己時沿用現有「下次可以」
   - 每題都可以跳過；3–5 歲有「先到這裡」
   - 不為道歉、和好另外加星星（回顧本身 +10 照舊）
   載入在 review.js、learn2.js、solve.js 後面 */

/* ---------- 黏土圖示（13 個） ---------- */
const _face=(C,x,y,r,mouth='smile')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${C.g('#FFE1C6',.35,-.12)}" stroke="#E9A985" stroke-width="1.3"/>
  <circle cx="${x-r*.36}" cy="${y-r*.05}" r="${r*.13}" fill="#5C4A3D"/><circle cx="${x+r*.36}" cy="${y-r*.05}" r="${r*.13}" fill="#5C4A3D"/>
  ${mouth==='smile'?`<path d="M${x-r*.25} ${y+r*.38} q${r*.25} ${r*.2} ${r*.5} 0" fill="none" stroke="#B5705E" stroke-width="1.3" stroke-linecap="round"/>`:
    mouth==='o'?`<ellipse cx="${x}" cy="${y+r*.42}" rx="${r*.13}" ry="${r*.17}" fill="#B5705E"/>`:
    `<path d="M${x-r*.25} ${y+r*.48} q${r*.25} -${r*.2} ${r*.5} 0" fill="none" stroke="#B5705E" stroke-width="1.3" stroke-linecap="round"/>`}`;
Object.assign(CICO,{
  /* 還想玩：疊起來的積木 */
  blocks:C=>`<ellipse cx="32" cy="58" rx="24" ry="2.8" fill="#B98A4E" opacity=".16"/>
    <rect x="8" y="36" width="22" height="20" rx="5" fill="${C.g('#A8DCC5',.38,-.14)}" stroke="#74BFA2" stroke-width="1.4"/>
    <rect x="34" y="36" width="22" height="20" rx="5" fill="${C.g('#F8B9AE',.38,-.14)}" stroke="#E29486" stroke-width="1.4"/>
    <rect x="21" y="14" width="22" height="20" rx="5" fill="${C.g('#FBE3A0',.38,-.14)}" stroke="#E3C266" stroke-width="1.4"/>
    <circle cx="19" cy="46" r="4" fill="none" stroke="#FFFCF4" stroke-width="2.2" opacity=".9"/>
    <path d="M41 50 L45 42 L49 50 Z" fill="none" stroke="#FFFCF4" stroke-width="2.2" stroke-linejoin="round" opacity=".9"/>
    <path d="M32 19 l1.6 3.4 3.7.4 -2.8 2.5.8 3.6 -3.3 -1.9 -3.3 1.9.8 -3.6 -2.8 -2.5 3.7 -.4 Z" fill="#FFFCF4" opacity=".9"/>
    <ellipse cx="13" cy="39.5" rx="3" ry="1.3" fill="#fff" opacity=".55"/>`,
  /* 我想自己來：小人舉起一隻手，旁邊一顆小星星 */
  raise:C=>`<ellipse cx="30" cy="59" rx="16" ry="2.6" fill="#B98A4E" opacity=".16"/>
    <path d="M38 36 Q44 26 45 16" fill="none" stroke="#E9A985" stroke-width="6.4" stroke-linecap="round"/>
    <path d="M38 36 Q44 26 45 16" fill="none" stroke="#FFD7B8" stroke-width="4.2" stroke-linecap="round"/>
    <circle cx="45" cy="14" r="3.6" fill="#FFD7B8" stroke="#E9A985" stroke-width="1.1"/>
    <rect x="18" y="34" width="22" height="23" rx="11" fill="${C.g('#B9DDF2',.38,-.14)}" stroke="#8DBFDD" stroke-width="1.4"/>
    ${_face(C,29,25,10)}
    <path d="M53 6 l1.5 3.2 3.5.4 -2.6 2.3.7 3.4 -3.1 -1.8 -3.1 1.8.7 -3.4 -2.6 -2.3 3.5 -.4 Z" fill="${C.g('#FFD166',.4,-.1)}" stroke="#E3B040" stroke-width=".9" stroke-linejoin="round"/>`,
  /* 想被注意：小人站在柔和的光裡 */
  spot:C=>`<ellipse cx="32" cy="57" rx="22" ry="4" fill="#FBE3A0" opacity=".7"/>
    <path d="M26 6 H38 L54 56 H10 Z" fill="${C.lin('spl',[[0,'#FFF6DA'],[1,'#FBE3A0']])}" opacity=".75"/>
    <rect x="24" y="2" width="16" height="8" rx="4" fill="${C.g('#D9CCEF',.35,-.12)}" stroke="#B6A3D9" stroke-width="1.2"/>
    <rect x="22" y="37" width="20" height="19" rx="10" fill="${C.g('#F8B9AE',.38,-.14)}" stroke="#E29486" stroke-width="1.4"/>
    ${_face(C,32,29,9)}`,
  /* 想被聽懂：耳朵＋聲音 */
  ear:C=>`<ellipse cx="30" cy="59" rx="15" ry="2.6" fill="#B98A4E" opacity=".16"/>
    <path d="M22 12 C34 6 46 14 44 28 C43 36 36 38 35 46 C34 54 24 56 20 50" fill="${C.g('#FFE1C6',.38,-.12)}" stroke="#E9A985" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M27 20 C34 16 39 22 37 28 C36 32 31 32 31 37" fill="none" stroke="#E9A985" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M10 26 q-4 6 0 12" fill="none" stroke="#74BFA2" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M4 22 q-6 10 0 20" fill="none" stroke="#A8DCC5" stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cx="30" cy="13" rx="4" ry="1.6" fill="#fff" opacity=".55"/>`,
  /* 想被相信：一顆打了勾的心 */
  pinky:C=>`<ellipse cx="32" cy="58" rx="18" ry="3" fill="#6E9C8A" opacity=".16"/>
    <path d="M32 52 C14 40 8 29 13.5 19.5 C18.5 11 28.5 12.5 32 20 C35.5 12.5 45.5 11 50.5 19.5 C56 29 50 40 32 52 Z" fill="${C.g('#A8DCC5',.45,-.14)}" stroke="#74BFA2" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M22.5 31 L29.5 38 L42 25.5" fill="none" stroke="#3F7F68" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M22.5 31 L29.5 38 L42 25.5" fill="none" stroke="#FFFCF4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="20" cy="20" rx="4.5" ry="2.4" transform="rotate(-30 20 20)" fill="#fff" opacity=".55"/>`,
  /* 想要安心：小房子 */
  house:C=>`<ellipse cx="32" cy="58" rx="22" ry="2.8" fill="#B98A4E" opacity=".16"/>
    <rect x="12" y="28" width="40" height="28" rx="5" fill="${C.g('#FBE3A0',.38,-.12)}" stroke="#E3C266" stroke-width="1.5"/>
    <path d="M6 31 L32 8 L58 31 Q59 34 56 34 L8 34 Q5 34 6 31 Z" fill="${C.g('#F8B9AE',.4,-.14)}" stroke="#E29486" stroke-width="1.5" stroke-linejoin="round"/>
    <rect x="27" y="40" width="11" height="16" rx="5.5" fill="${C.g('#C99A6B',.3,-.12)}" stroke="#A97B50" stroke-width="1.2"/>
    <rect x="16" y="38" width="8" height="8" rx="2" fill="${C.v('#B9DDF2',.3,-.05)}" stroke="#8DBFDD" stroke-width="1"/>
    <path d="M44 42 C41 38.5 37 41 40 44 L44 47 L48 44 C51 41 47 38.5 44 42 Z" fill="#F8B9AE" stroke="#E29486" stroke-width=".8"/>
    <ellipse cx="22" cy="22" rx="5" ry="1.8" transform="rotate(-38 22 22)" fill="#fff" opacity=".55"/>`,
  /* 想休息：軟軟的枕頭 */
  pillow:C=>`<ellipse cx="32" cy="57" rx="24" ry="2.8" fill="#7B7290" opacity=".16"/>
    <path d="M8 30 Q6 20 14 20 Q32 16 50 20 Q58 20 56 30 Q58 44 50 48 Q32 52 14 48 Q6 44 8 30 Z" fill="${C.g('#D9CCEF',.42,-.14)}" stroke="#B6A3D9" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M18 34 Q32 38 46 34" fill="none" stroke="#B6A3D9" stroke-width="1.2" opacity=".7"/>
    <ellipse cx="18" cy="25" rx="5" ry="2" fill="#fff" opacity=".6"/>
    <text x="44" y="15" font-size="10" font-weight="700" fill="#9C88C9" font-family="sans-serif">z</text>
    <text x="51" y="9" font-size="7" font-weight="700" fill="#B6A3D9" font-family="sans-serif">z</text>`,
  /* 想要自己的空間：小帳篷 */
  tent:C=>`<ellipse cx="32" cy="58" rx="25" ry="2.8" fill="#6E9C8A" opacity=".18"/>
    <path d="M32 9 L57 55 Q58 57 55 57 H9 Q6 57 7 55 Z" fill="${C.g('#A8DCC5',.4,-.16)}" stroke="#74BFA2" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M32 26 L42 57 H22 Z" fill="${C.v('#7DBFA3',.1,-.15)}" stroke="#74BFA2" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M32 26 L25 57" stroke="#E6F5EE" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M32 9 V3 L41 6 L32 9" fill="#F8B9AE" stroke="#E29486" stroke-width="1" stroke-linejoin="round"/>
    <ellipse cx="23" cy="30" rx="2" ry="6" transform="rotate(28 23 30)" fill="#fff" opacity=".45"/>`,
  /* 不想被笑：雙手遮住臉 */
  cover:C=>`<ellipse cx="32" cy="59" rx="18" ry="2.6" fill="#B98A4E" opacity=".16"/>
    <circle cx="32" cy="32" r="20" fill="${C.g('#FFE1C6',.35,-.12)}" stroke="#E9A985" stroke-width="1.4"/>
    <circle cx="19" cy="40" r="4.5" fill="#FF9A8A" opacity=".5"/><circle cx="45" cy="40" r="4.5" fill="#FF9A8A" opacity=".5"/>
    <path d="M28 45 q4 -2 8 0" fill="none" stroke="#B5705E" stroke-width="1.4" stroke-linecap="round"/>
    <rect x="12" y="20" width="18" height="15" rx="7" fill="${C.g('#FFD7B8',.35,-.1)}" stroke="#E9A985" stroke-width="1.3" transform="rotate(-12 21 27)"/>
    <rect x="34" y="20" width="18" height="15" rx="7" fill="${C.g('#FFD7B8',.35,-.1)}" stroke="#E9A985" stroke-width="1.3" transform="rotate(12 43 27)"/>
    <ellipse cx="25" cy="15" rx="5" ry="2" fill="#fff" opacity=".5"/>`,
  /* 身體：拳頭握緊 */
  fist:C=>`<ellipse cx="32" cy="59" rx="16" ry="2.6" fill="#B98A4E" opacity=".16"/>
    <rect x="22" y="44" width="20" height="13" rx="5" fill="${C.v('#FFD7B8',.2,-.1)}" stroke="#E9A985" stroke-width="1.2"/>
    <rect x="14" y="18" width="36" height="30" rx="12" fill="${C.g('#FFD7B8',.38,-.12)}" stroke="#E9A985" stroke-width="1.4"/>
    ${[17,25,33,41].map(x=>`<rect x="${x}" y="15" width="8" height="12" rx="4" fill="${C.g('#FFE1C6',.35,-.1)}" stroke="#E9A985" stroke-width="1.1"/>`).join('')}
    <path d="M14 34 Q22 30 30 35" fill="none" stroke="#E9A985" stroke-width="5" stroke-linecap="round"/>
    <path d="M14 34 Q22 30 30 35" fill="none" stroke="#FFE1C6" stroke-width="3" stroke-linecap="round"/>
    <path d="M6 14 l4 3 M8 8 l2 5 M56 12 l-4 4 M58 20 l-5 1" stroke="#F26B5B" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>`,
  /* 身體：臉熱熱的 */
  hotface:C=>`<ellipse cx="32" cy="59" rx="16" ry="2.6" fill="#B98A4E" opacity=".16"/>
    ${_face(C,32,36,19,'flat')}
    <circle cx="20" cy="42" r="5.5" fill="#F26B5B" opacity=".35"/><circle cx="44" cy="42" r="5.5" fill="#F26B5B" opacity=".35"/>
    ${[22,32,42].map(x=>`<path d="M${x} 13 q-3 -3 0 -6 q3 -3 0 -6" fill="none" stroke="#F8B9AE" stroke-width="2.2" stroke-linecap="round"/>`).join('')}`,
  /* 身體：想哭 */
  tears:C=>`<ellipse cx="32" cy="59" rx="16" ry="2.6" fill="#B98A4E" opacity=".16"/>
    ${_face(C,32,32,19,'sad')}
    <path d="M23 36 Q21 42 23 45 Q25 47 27 45 Q28 42 23 36 Z" fill="${C.g('#B9DDF2',.4,-.1)}" stroke="#8DBFDD" stroke-width="1"/>
    <path d="M42 37 Q40 43 42 46 Q44 48 46 46 Q47 43 42 37 Z" fill="${C.g('#B9DDF2',.4,-.1)}" stroke="#8DBFDD" stroke-width="1"/>
    <ellipse cx="24" cy="18" rx="5" ry="2" fill="#fff" opacity=".5"/>`,
  /* 身體：肚子怪怪的 */
  tummy:C=>`<ellipse cx="32" cy="59" rx="18" ry="2.6" fill="#B98A4E" opacity=".16"/>
    <rect x="14" y="24" width="36" height="33" rx="16" fill="${C.g('#B9DDF2',.38,-.14)}" stroke="#8DBFDD" stroke-width="1.4"/>
    ${_face(C,32,16,11,'flat')}
    <path d="M22 37 q2.5 -3 5 0 t5 0 t5 0 t5 0" fill="none" stroke="#7C93B5" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M24 50 q2 -2.4 4 0 t4 0 t4 0 t4 0" fill="none" stroke="#7C93B5" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
    <path d="M14 36 Q18 45 25 44" fill="none" stroke="#E9A985" stroke-width="5" stroke-linecap="round"/>
    <path d="M14 36 Q18 45 25 44" fill="none" stroke="#FFD7B8" stroke-width="3" stroke-linecap="round"/>
    <path d="M50 36 Q46 45 39 44" fill="none" stroke="#E9A985" stroke-width="5" stroke-linecap="round"/>
    <path d="M50 36 Q46 45 39 44" fill="none" stroke="#FFD7B8" stroke-width="3" stroke-linecap="round"/>`
});

/* ---------- 需求卡「我原本想要」：y＝3–5 歲、m＝6–8 歲、o＝9–12 歲 ---------- */
const NEED_CARD={
  keep:{y:'我還想玩',m:'我還沒玩完',o:'我還沒用完，想先做完',ico:'blocks'},
  turn:{y:'',m:'我想輪到我',o:'我想要輪流',ico:'turn',ice:'覺得不公平'},
  self:{y:'我想自己來',m:'我想自己決定',o:'我想自己決定',ico:'raise',ice:'想自己決定'},
  fair:{y:'我想要一樣多',m:'我想要公平',o:'我想要公平',ico:'cookie',ice:'覺得不公平'},
  join:{y:'',m:'我想一起玩',o:'我想加入大家',ico:'hands'},
  look:{y:'我想要你看看我',m:'我想要有人注意我',o:'我想被重視',ico:'spot',ice:'想要被陪'},
  close:{y:'我想要你陪我',m:'我想要有人陪',o:'我想要有人陪',ico:'hug',ice:'想要被陪'},
  heard:{y:'我想要你聽我說',m:'我想讓你聽懂我',o:'我想被聽懂',ico:'ear',ice:'想被聽懂'},
  trust:{y:'我想要你相信我',m:'我想要你相信我',o:'我想被相信',ico:'pinky',ice:'想被聽懂'},
  safe:{y:'我想要你在旁邊',m:'我想要安心',o:'我想知道接下來會怎樣',ico:'house',ice:'擔心、害怕'},
  can:{y:'我想要做到',m:'我想要做到',o:'我想把事情做好',ico:'flag',ice:'事情太難'},
  help:{y:'我想要人幫我',m:'我想要有人幫忙',o:'我想要有人幫忙',ico:'grownup'},
  slow:{y:'我想先看看',m:'我想慢慢來',o:'我想要多一點時間準備',ico:'snail',ice:'轉換太突然'},
  rest:{y:'',m:'',o:'我想休息',ico:'pillow',ice:'累了'},
  space:{y:'',m:'',o:'我想要自己的空間',ico:'tent',ice:'太吵、太擠'},
  fix:{y:'我想把事情變好',m:'我想把事情補好',o:'我想彌補',ico:'mend'},
  forgive:{y:'我想要你還是愛我',m:'我想被原諒',o:'我想被原諒',ico:'heart'},
  nolaugh:{y:'',m:'我不想被笑',o:'我不想被笑',ico:'cover'}
};
const NEED_BY_FAM={
  hot:{young:['keep','self','fair','look'],mid:['keep','turn','self','fair','join','look'],old:['keep','self','fair','join','look','heard','space']},
  comfort:{young:['close','heard','trust','keep'],mid:['close','heard','trust','keep','help'],old:['close','heard','trust','keep','join','space']},
  safe:{young:['safe','can','help','close'],mid:['safe','can','help','slow','close'],old:['safe','can','help','slow','rest','space']},
  repair:{young:['fix','forgive','help','close'],mid:['fix','forgive','nolaugh','help','heard'],old:['fix','forgive','nolaugh','heard','space','help']}
};
/* 換位：跟小朋友（3–5 歲只出兩張） */
const OTHER_KID={
  keep:{y:'他也想玩',m:'他還沒玩完',o:'他也想先用完',ico:'blocks'},
  join:{y:'他想跟你一起玩',m:'他想跟大家一起玩',o:'他想加入',ico:'hands'},
  turn:{y:'',m:'他想輪到他',o:'他想要輪流',ico:'turn'},
  self:{y:'',m:'他想自己決定',o:'他想自己決定',ico:'raise'},
  fair:{y:'',m:'他想要公平',o:'他想要公平',ico:'cookie'},
  look:{y:'',m:'他想要大人注意他',o:'他想被重視',ico:'spot'},
  heard:{y:'',m:'他想讓別人聽懂他',o:'他想被聽懂',ico:'ear'},
  space:{y:'',m:'',o:'他想要自己的空間',ico:'tent'}
};
const OTHER_KID_ORDER={young:['keep','join'],mid:['keep','turn','self','fair','join','look','heard'],old:['keep','turn','self','fair','join','look','heard','space']};
/* 換位：跟大人 */
const OTHER_ADULT={
  safe:{y:'想要你安全',m:'想要你安全',o:'想要你安全',ico:'house'},
  body:{y:'想要你身體好',m:'想要你睡飽、吃飽',o:'想要你身體顧好',ico:'heart'},
  time:{y:'',m:'想要準時',o:'想要準時',ico:'clock'},
  fair:{y:'',m:'想要大家都公平',o:'想要大家都公平',ico:'cookie'},
  tired:{y:'',m:'大人也累了',o:'大人也累了、心急',ico:'pillow'},
  promise:{y:'',m:'',o:'想守住說好的事',ico:'list'}
};
const OTHER_ADULT_ORDER=['safe','body','time','fair','tired','promise'];
/* 3–5 歲回顧的身體圖 */
const RV_BODY_Y=[['fist','拳頭握緊'],['hotface','臉熱熱的'],['tears','想哭'],['tummy','肚子怪怪的']];
const RV_WHO=[['self','只有我自己'],['kid','小朋友（兄弟姊妹也算）'],['adult','大人']];

const _ak=()=>AGE_KEY[S.age||'mid'];
function cardTxt(c){return c?(c[_ak()]||''):''}
/* 「我」「你」對調：我還想玩 → 你還想玩；我想要你陪我 → 你想要我陪你 */
function youSay(t){return t.replace(/[我你]/g,c=>c==='我'?'你':'我')}
function needTxt(k){return k==='idk'?'我也不知道':cardTxt(NEED_CARD[k])}
function otherTxt(who,k){if(k==='idk')return '我不知道';return cardTxt((who==='adult'?OTHER_ADULT:OTHER_KID)[k])}
function needsFor(emo){const f=NEED_BY_FAM[EMO_FAM[emo]||'hot']||NEED_BY_FAM.hot;return (f[S.age||'mid']||f.mid).filter(k=>cardTxt(NEED_CARD[k]))}

/* 通用的看圖卡片（跟解決辦法卡同一個樣子） */
function picCards(items,sel,attr,size=56){const S2=[].concat(sel||[]);
  return `<div class="scards n${Math.min(items.length,4)}">${items.map(([k,t,ico])=>`<button class="pick scard ${S2.includes(k)?'sel':''}" data-${attr}="${k}">
    <i class="scico">${clayIcon(ico,size)}</i><b>${t}</b></button>`).join('')}</div>`}
const idkBtn=(attr,on,label='我也不知道')=>`<div class="rvidk"><button class="chip ${on?'sel':''}" data-${attr}="idk">${label}</button></div>`;

/* ---------- 題目順序：依年齡和「跟誰」 ----------
   1 發生什麼、2 身體（文字）、3 下次可以、4 想法偵探（review.js 原有）
   5 身體（3–5 歲看圖）、6 我原本想要、7 換位、8 一起想辦法 */
function seq3(R){const o=R.who&&R.who!=='self',end=o?[7,8]:[3];
  return S.age==='young'?[5,6,...end]:S.age==='old'?[1,6,4,...end]:[2,6,...end]}

/* 依需求挑解決辦法 */
function solveList(R,l){const who=R.who==='adult'?'adult':'kid',age=S.age||'mid';
  const all=solveFor(SOLVE_SET[who][age]||[],age);
  const pri=(who==='adult'?['ask','plan']:(NEED_TO_SOLVE[R.need]||['turn','adult'])).filter(k=>all.includes(k));
  let list=[...pri,...all.filter(k=>!pri.includes(k))];
  if(age==='young')list=list.slice(0,2);
  return list}
function repairList(l){if(!(l.repair||EMO_FAM[l.emo]==='repair'))return [];
  const r=(REPAIRS[S.age||'mid']||[]).slice();const i=r.indexOf('說對不起');if(i>=0){r.splice(i,1);r.push('說對不起')}return r}

/* ---------- 畫新的四種題目 ---------- */
function renderRv3(R,l,q0){const e=EMO[l.emo],A=$('#rvArea'),nav=$('#rvNav'),young=S.age==='young';
  let title='',hint='',say='',adult='',next='下一題';
  if(q0===5){title='那時候，身體哪裡不一樣？';hint='可以選好幾個，不知道也可以';say=title;
    A.innerHTML=picCards(RV_BODY_Y.map(([ico,t])=>[t,t,ico]),R.body,'rv5',64)+idkBtn('rv5',R.body.includes('不知道'),'不知道');
    $$('[data-rv5]').forEach(b=>b.onclick=()=>{const c=b.dataset.rv5==='idk'?'不知道':b.dataset.rv5,k=R.body.indexOf(c);
      k>=0?R.body.splice(k,1):R.body.push(c);tone(600,.1);if(k<0&&c!=='不知道')speak(c);renderReview()})}
  if(q0===6){title=young?'你那時候想要什麼？':S.age==='old'?'那時候，你原本希望怎樣？':'你原本想要什麼？';
    hint=young?'選一張，不知道也可以':S.age==='old'?'選最接近的一個，也可以選「我也不知道」':'選一個最像的';
    say=young?'你那時候，想要什麼？選一張就好。':title;
    A.innerHTML=picCards(needsFor(l.emo).map(k=>[k,needTxt(k),NEED_CARD[k].ico]),R.need,'rv6')+idkBtn('rv6',R.need==='idk')+
      (R.need?`<div class="sentence rvback">${R.need==='idk'?'沒關係，不知道也可以。':`原來那時候${youSay(needTxt(R.need))}。`}</div>`:'');
    adult='孩子選的可能跟你猜的不一樣，先相信他選的。選「我也不知道」也沒關係，你可以猜一個問他：「是不是你還沒玩完？」他點頭或搖頭都可以。';
    $$('[data-rv6]').forEach(b=>b.onclick=()=>{const k=b.dataset.rv6;R.need=R.need===k?'':k;tone(620,.12);
      if(R.need)speak(R.need==='idk'?'沒關係，不知道也可以。':`原來那時候${youSay(needTxt(R.need))}。`);renderReview()})}
  if(q0===7){const ad=R.who==='adult';
    if(ad){title='那時候，大人可能想要什麼？';hint='猜猜看，不知道也可以';
      const ks=OTHER_ADULT_ORDER.filter(k=>cardTxt(OTHER_ADULT[k]));
      A.innerHTML=picCards(ks.map(k=>[k,otherTxt('adult',k),OTHER_ADULT[k].ico]),R.other,'rv7')+idkBtn('rv7',R.other==='idk','我不知道');
      adult='這題不是要孩子認錯。可以接一句你真正的理由，例如「我是擔心你睡不夠」。如果那時候你也說了重話，這時候可以先道歉：「剛剛我太大聲了，對不起。」'}
    else{title=young?'他是不是也想要……？':'那他呢？他可能想要什麼？';hint='猜猜看，不知道也可以';
      const ks=OTHER_KID_ORDER[S.age||'mid'].filter(k=>cardTxt(OTHER_KID[k]));
      A.innerHTML=picCards(ks.map(k=>[k,otherTxt('kid',k),OTHER_KID[k].ico]),R.other,'rv7')+idkBtn('rv7',R.other==='idk','我不知道');
      adult='先讓孩子把自己想要的說完，才問這題。他說不知道就停，不要接「所以你也要想想別人」。'}
    say=title;
    /* 6 歲以上：把兩邊想要的放在一起看 */
    let line='';
    if(!young&&!ad&&R.other&&R.other!=='idk'&&R.need&&R.need!=='idk'){
      const o=otherTxt('kid',R.other);
      line=R.need===R.other?`你們兩個想要的一樣，都${o.replace(/^他也?/,'')}。`:`${youSay(needTxt(R.need))}，${o}。有沒有辦法，兩個人都顧到一點？`}
    if(line)A.insertAdjacentHTML('beforeend',`<div class="sentence rvback">${line}</div>`);
    next=R.other?'下一題':'跳過這題';
    $$('[data-rv7]').forEach(b=>b.onclick=()=>{const k=b.dataset.rv7,t=b.textContent.trim();R.other=R.other===k?'':k;tone(620,.12);renderReview();
      if(R.other){const s=$('#rvArea .rvback');speak(s?s.textContent:t)}})}
  if(q0===8){title=young?'怎麼做，會變好一點？':S.age==='old'?'有什麼辦法，可以讓兩邊都好一點？':'可以怎麼做，讓事情變好一點？';
    hint=young?'選一個':S.age==='old'?'選一個':'選一個想試試看的';say=title;
    const list=solveList(R,l),rep=repairList(l),sv=R.solve||[];
    A.innerHTML=solveCards(list,{sel:sv[0],attr:'rv8'})+
      (rep.length?`<p class="hint rvrep">也可以把事情補好：</p><div class="chips">${rep.map(t=>`<button class="chip ${sv[0]==='rp:'+t?'sel':''}" data-rv8="rp:${t}">${t}</button>`).join('')}</div>`:'');
    /* 9–12 歲：想後果、第二個辦法 */
    if(S.age==='old'&&sv[0]){const G=R.who==='adult'?['兩邊都可以','大人可能還是不同意','試試看才知道']:['兩邊都可以','他可能還是不開心','試試看才知道'];
      A.insertAdjacentHTML('beforeend',`<p class="hint rvrep">這樣做，可能會怎樣？</p><div class="chips">${G.map(g=>`<button class="chip ${R.guess===g?'sel':''}" data-rvg="${g}">${g}</button>`).join('')}</div>`);
      if(R.guess===G[1])A.insertAdjacentHTML('beforeend',`<p class="hint rvrep">那第二個辦法是？</p><div class="chips">${list.filter(k=>k!==sv[0]).map(k=>`<button class="chip ${sv[1]===k?'sel':''}" data-rv9="${k}">${solveText(k)}</button>`).join('')}</div>`)}
    adult='讓孩子選，你最多補兩個。下次真的遇到時，提醒一次就好：「上次你想到可以用計時器。」不要拿卡片命令他「你去輪流」。說對不起是其中一個選項，不用要求；孩子願意了，再陪他去說。';
    $$('[data-rv8]').forEach(b=>b.onclick=()=>{const k=b.dataset.rv8;R.solve=sv[0]===k?[]:[k];R.guess='';tone(620,.12);if(R.solve[0])speak(rvSolveTxt(k));renderReview()});
    $$('[data-rvg]').forEach(b=>b.onclick=()=>{R.guess=R.guess===b.dataset.rvg?'':b.dataset.rvg;if(R.guess!=='他可能還是不開心'&&R.guess!=='大人可能還是不同意')R.solve=R.solve.slice(0,1);tone(600,.1);renderReview()});
    $$('[data-rv9]').forEach(b=>b.onclick=()=>{const k=b.dataset.rv9;R.solve=[R.solve[0],R.solve[1]===k?'':k].filter(Boolean);tone(620,.12);speak(rvSolveTxt(k));renderReview()})}
  $('#rvTitle').textContent=title;$('#rvHint').textContent=hint;
  /* v122：「👀 給大人」和提示字放到按鈕列下面（#rvAfter，跟 v117 先穩住的給大人卡同一個位置），
     iPhone 一打開就看得到「下一題」，展開給大人也不會把按鈕擠下去；每次重畫由下面的包裝先拿掉 */
  const afterHtml=(adult?`<details class="adultbox"><summary>👀 給大人</summary><p>${adult}</p></details>`:'')+
    '<p class="note" style="text-align:center;margin-top:10px">不想選也沒關係，可以直接按下一題。</p>';
  const last=R.i===R.seq.length;
  nav.innerHTML=(R.i>1?`<button class="btn ghost" id="rvBack">上一題</button>`:'')+`<button class="speak" id="rvSpeak">🔊 唸給我聽</button>`+
    `<button class="btn" id="rvNext">${last?'完成':next}</button>`;
  /* v122：「先到這裡」放在按鈕列上面（以前在下面，iPhone 一打開會被底部導覽列切到） */
  if(young&&!last)nav.insertAdjacentHTML('beforebegin',`<div class="rvstop" id="rvStopRow"><button class="chip" id="rvStop">先到這裡</button></div>`);
  nav.insertAdjacentHTML('afterend',`<div id="rvAfter">${afterHtml}</div>`);
  $('#rvSpeak').onclick=()=>speak(say||title);
  $('#rvNext').onclick=()=>{R.i++;renderReview();window.scrollTo({top:0,behavior:'smooth'})};
  const bk=$('#rvBack');if(bk)bk.onclick=()=>{R.i--;renderReview()};
  const st=$('#rvStop');if(st)st.onclick=()=>{R.i=R.seq.length+1;renderReview();window.scrollTo({top:0,behavior:'smooth'})};
  /* 3–5 歲：每一題第一次出現時自動唸 */
  if(young){R.said=R.said||{};if(!R.said[R.i]){R.said[R.i]=1;speak(say||title)}}
}
function rvSolveTxt(k){return !k?'':k.startsWith('rp:')?k.slice(3):solveText(k)}

/* ---------- 包住 renderReview ---------- */
(()=>{const old=renderReview;
renderReview=function(){const sr=$('#rvStopRow');if(sr)sr.remove();const ra=$('#rvAfter');if(ra)ra.remove();const R=S.rv;if(!R)return old.apply(this,arguments);
  const l=store.log.find(x=>x.t===R.t);if(!l)return old.apply(this,arguments);
  R.who=R.who||'self';R.body=R.body||[];R.solve=R.solve||[];
  R.seq=seq3(R);
  const seq=R.seq,q0=R.i>=1&&R.i<=seq.length?seq[R.i-1]:0;
  /* 新題目自己畫 */
  if([5,6,7,8].includes(q0)){
    $('#rvDots').innerHTML=seq.map((_,i)=>`<i class="${R.i===i+1?'on':''}"></i>`).join('');$('#rvDots').style.visibility='visible';
    renderRv3(R,l,q0);return}
  /* 辦法同時當作「下次可以」 */
  if(R.who!=='self'&&R.solve[0])R.plan=rvSolveTxt(R.solve[0]);
  const done=R.i>seq.length;
  /* 完成前：孩子選的需求先帶進大人冰山（大人還沒自己填的時候） */
  if(done&&R.need&&NEED_CARD[R.need]&&NEED_CARD[R.need].ice&&(!l.ice||l.ice.auto))
    l.ice={beh:'',under:[NEED_CARD[R.need].ice],src:'孩子自己說的',adj:'',t:Date.now(),auto:1};
  const snap={who:R.who,need:R.need||'',other:R.other||'',solve:(R.solve||[]).slice(),guess:R.guess||''};
  old.apply(this,arguments);
  if(R.i===0){/* 開頭：大人選跟誰有關 */
    const box=$('#rvArea .gdetail');
    const html=`<div class="rvwho"><b>這件事跟誰有關？</b><small>（不確定就選「只有我自己」）</small>
      <div class="chips">${RV_WHO.map(([k,t])=>`<button class="chip ${R.who===k?'sel':''}" data-who="${k}">${t}</button>`).join('')}</div>
      ${S.age==='young'?'<small>3–5 歲的孩子沒興趣了，按「先到這裡」就好，回顧不用做完。</small>':''}</div>`;
    if(box)box.insertAdjacentHTML('afterend',html);else $('#rvArea').insertAdjacentHTML('beforeend',html);
    if(S.age==='mid'&&l.cause)$('#rvArea .rvgood').insertAdjacentHTML('afterend',`<p class="hint" style="text-align:center">那時候：${l.cause}</p>`);
    $$('[data-who]').forEach(b=>b.onclick=()=>{R.who=b.dataset.who;R.other='';R.solve=[];R.guess='';tone(600,.1);renderReview()});
    return}
  if(done&&l.rv&&l.rv.t){Object.assign(l.rv,snap);save();
    const g=$('#rvArea .rvgood');if(g&&(snap.need||snap.solve[0])){const e=EMO[l.emo];
      const nd=snap.need&&snap.need!=='idk'?`「${needTxt(snap.need)}」`:'',s2=rvSolveTxt(snap.solve[1]);
      const s1=snap.who==='self'?(l.rv.plan||''):rvSolveTxt(snap.solve[0]);
      const end=x=>/[」？]$/.test(x)?x:x+'。',way=snap.who==='self'?'下次可以先試試：':(S.age==='young'?'也選了一個辦法：':'也想到一個辦法：');
      let t=`${e.name}來，不是你的錯。`;
      if(S.age==='old'&&s1)t+=(nd?`你說出了${nd}。`:'')+`你想到的辦法：${end(s1)}`+(s2?`備用：${end(s2)}下次遇到，可以先試第一個。`:'');
      else if(nd&&s1)t+=`你說出了${nd}，${way}${end(s1)}`;
      else if(nd)t+=`你說出了${nd}。`;
      else if(s1)t+=`${way.replace(/^也/,'你')}${end(s1)}`;
      g.textContent=t}}
}})();

/* 再回顧一次：把上次選的帶回來 */
(()=>{const old=startReview;startReview=function(t){old.apply(this,arguments);const R=S.rv;if(!R)return;
  const l=store.log.find(x=>x.t===R.t);const r=l&&l.rv||{};
  Object.assign(R,{who:r.who||'self',need:r.need||'',other:r.other||'',solve:(r.solve||[]).slice(),guess:r.guess||''})}})();

/* 冰山：孩子選的自動帶入時先收起來，不佔畫面 */
(()=>{const old=iceHtml;iceHtml=function(l){const h=old.apply(this,arguments);return l.ice&&l.ice.auto?h.replace('<details class="adultbox icebox" open>','<details class="adultbox icebox">'):h}})();

/* 情緒紀錄、匯出文字：加上想要、換位、辦法 */
(()=>{const old=rvLine;rvLine=function(l){let a=old.apply(this,arguments);const r=l&&l.rv;if(!r||!r.t)return a;
  const add=[r.who==='kid'?'跟小朋友':r.who==='adult'?'跟大人':'',
    r.need?`想要：${needTxt(r.need)}`:'',
    r.other?`${r.who==='adult'?'大人':'他'}可能${r.other==='idk'?'：不知道':otherTxt(r.who,r.other).replace(/^他/,'')}`:'',
    r.solve&&r.solve[1]?`備用辦法：${rvSolveTxt(r.solve[1])}`:''].filter(Boolean).join('；');
  if(!add)return a;return a&&a!=='已回顧'?add+'；'+a:add}})();
