/* v82：小遊戲共通結束卡（記憶翻牌、烏龜兔子石頭、顏色泡泡、猜猜是誰）
   每個遊戲玩完都跳出同一種卡：主角＋描述剛剛做了什麼＋星星＋「再玩一次／回遊戲區」。
   規則和星星都沒變；只包住 gameReward()，拿掉這個檔案就回到原本的樣子。
   鼓勵用描述的：只說孩子做了什麼，不說「好棒」。 */
const GEND={
  memory:{ico:'cards',again:()=>renderMemory(true),text:()=>{const M=S.mem,hn=store.hero?store.hero.name:'主角';
    if(M.mode==='coop')return {say:`你們一起翻了 ${M.moves} 次，把牌全部找到了。你們有輪流，也有一起找。`};
    const sc=`你找到 ${M.score.kid} 對，${hn}找到 ${M.score.hero} 對。`;
    if(M.score.kid>M.score.hero)return {say:sc,hero:`我輸了，有點可惜……但是跟你玩很開心！`};
    if(M.score.kid<M.score.hero)return {say:sc,hero:`你很想贏，輸了有點不服氣對不對？我們先吹一口氣～呼～。有時候贏、有時候輸，可以說「再玩一次」。`,calm:true};
    return {say:sc+'兩個人找到的一樣多。'}}},
  tr:{ico:'flag',again:()=>renderTR(),text:()=>{const T=S.tr;
    return {say:`跑到終點了。石頭的時候定住了 ${T.stoneOk} 次。`+(T.stoneTap?'下次試試看，石頭的時候一次都不動。':'石頭的時候，你的手一次都沒有動。')}}},
  color:{ico:'bubbles',again:()=>{renderCB();$('#cbStart').click()},text:()=>({say:`你戳到 ${S.cb.goal} 顆指定顏色的泡泡，其他顏色的有放過去。`})},
  guess:{ico:'magnify',again:()=>{S.gs={mode:S.gs.mode,n:0};gsNew();renderGuess()},text:()=>({say:S.gs.mode==='who'
    ?`你從臉、身體、想做的事，認出了 ${GS_ROUNDS} 隻怪獸。`:`你想了 ${GS_ROUNDS} 種陪朋友的方法。`})}
};
function gendIco(n,size){return typeof ico3d==='function'?ico3d(n,size):''}
function closeGameEnd(){const b=document.getElementById('gendBg');if(b)b.remove()}
function showGameEnd(id,label,first){const g=GEND[id];if(!g)return;closeGameEnd();
  const t=g.text();
  const who=store.hero?hero(store.hero.type,104,{}):'';
  const hn=store.hero?store.hero.name:'主角';
  const star=first?`<p class="gend-star">${gendIco('star',30)}拿到 3 顆星星</p>`
    :`<p class="gend-star gend-done">今天已經拿過這個遊戲的星星了，想玩可以再玩</p>`;
  const bg=document.createElement('div');bg.id='gendBg';bg.className='gend-bg';
  bg.innerHTML=`<div class="gend" role="dialog" aria-label="${label}完成">
    <div class="gend-top">${gendIco(g.ico,40)}<b>${label}　完成了</b></div>
    <div class="gend-hero">${who}</div>
    ${t.hero?`<div class="gend-say"><small>${hn}</small>${t.hero}</div>`:''}
    <p class="gend-what">${t.say}</p>
    ${star}
    <div class="gend-row"><button class="btn" id="gendAgain">再玩一次</button><button class="btn ghost" id="gendBack">回遊戲區</button></div>
    ${t.calm?'<button class="btn small ghost gend-calm" id="gendCalm">去冷靜站</button>':''}
  </div>`;
  document.body.appendChild(bg);
  $('#gendAgain').onclick=()=>{closeGameEnd();stopAct&&stopAct();g.again()};
  $('#gendBack').onclick=()=>{closeGameEnd();stopAct&&stopAct();go(17,true)};
  const c=$('#gendCalm');if(c)c.onclick=()=>{closeGameEnd();startFlow()};
  if(id==='memory'){const m=$('#memMsg');if(m)m.style.display='none'}
  speak&&speak(t.say.replace(/[0-9]+/g,n=>n));
}
(function(){if(typeof gameReward!=='function')return;const _gr=gameReward;
  gameReward=function(id,label){
    if(!GEND[id])return _gr.apply(this,arguments);
    const first=store.gameDay[id]!==today();
    const _t=toast;toast=function(){};   /* 拿到星星、「今天已經拿過」都寫在卡片上，不另外跳提示 */
    try{_gr.apply(this,arguments)}finally{toast=_t}
    setTimeout(()=>showGameEnd(id,label,first),id==='guess'?60:650)};
})();
