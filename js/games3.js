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
