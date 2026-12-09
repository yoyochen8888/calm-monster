/* v84 起：小遊戲場景換成生成的 3D 黏土圖（素材見 Project〈小遊戲場景指令包〉）
   只改看起來的樣子，規則和星星都沒變；拿掉這個檔案（和 css/games3.css）就回到 v83。 */

/* ---------- 烏龜兔子石頭：跑道是生成的場景，烏龜換成「頭伸出來、往前走」的圖 ---------- */
if(typeof ICO3D!=='undefined')ICO3D.add('turtlewalk');
if(typeof trCmdHtml==='function'){
  const TR_ICO=k=>k==='turtle'?'turtlewalk':k;
  trCmdHtml=function(cmd){return `<span class="trcmd">${gIcon(TR_ICO(cmd),54)}<b>${TR_WORD[cmd]||''}</b></span>`};
  const _rt=renderTR;renderTR=function(){_rt.apply(this,arguments);
    const L=$('#trLegend');if(L)L.querySelectorAll('.trleg-turtle').forEach(e=>{const c=e.querySelector('.cico');if(c)c.outerHTML=gIcon('turtlewalk',34)})};
}

/* ---------- 安靜觀察：森林、池塘、海邊換成生成場景（v86） ----------
   小動物的 emoji 由 emo3d.js 自動換成 3D 圖；場景的小裝飾（雲、樹、花）已經畫在圖裡，拿掉。 */
if(typeof WSCENES==='object'){
  const SC={forest:'forest',pond:'pondside',sea:'sea'};
  Object.entries(SC).forEach(([k,f])=>{if(WSCENES[k]){WSCENES[k].bg=`url(img/scene/${f}.webp) center/cover no-repeat`;WSCENES[k].deco=[]}});
}

/* ---------- v131 顏色泡泡：泡泡換成 3D 軟陶圖（img/game/bub_{怪獸}.webp），會輕輕左右搖 ----------
   泡泡是 games.js 在 #cbPond 裡一顆一顆生出來的，只帶顏色（--bc）：這裡看到新泡泡就照顏色補上 data-k，
   圖和搖擺都在 css/games3.css（::before），規則、計分、戳破判斷都不動；拿掉這段（和 games3.css 的 v131 段）就回到 v130 */
(function(){
  if(typeof EMO!=='object')return;
  const BUB3D=['angry','sad','defiant','stuck','scared'],byColor={};
  BUB3D.forEach(k=>{if(EMO[k])byColor[EMO[k].color.toLowerCase()]=k});
  const tag=b=>{if(!b.classList||!b.classList.contains('bub')||b.dataset.k)return;
    const k=byColor[(b.style.getPropertyValue('--bc')||'').trim().toLowerCase()];if(!k)return;
    b.dataset.k=k;b.style.setProperty('--sw',(-Math.random()*2.6).toFixed(2)+'s')};
  const start=()=>{const p=document.getElementById('cbPond');if(!p)return;
    new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(tag))).observe(p,{childList:true})};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
