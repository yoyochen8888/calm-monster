/* v78 週摘要加上「我原本想要」（2026-11-30，Project〈情緒怪獸-第5批規格卡〉第六節，規格卡編號 v79）
   - 給孩子看：說出了自己原本想要的（最多 3 個，不重複）
   - 給大人看：最常出現的「我原本想要」、用過的辦法（一起回顧＋烏龜法）、跟小朋友有關的次數（2 次以上才提醒四步）
   - 只列有的，不比較、不扣分；匯出文字也加上
   載入在 mediate.js 後面 */

function weekNeed(off){const w=weekData(off),L=w.L;
  const needs=L.filter(l=>l.rv&&l.rv.need&&l.rv.need!=='idk').map(l=>l.rv.need);
  const cnt={};needs.forEach(k=>cnt[k]=(cnt[k]||0)+1);
  const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];
  const uniq=[...new Set(needs)].slice(0,3).map(k=>needTxt(k)).filter(Boolean);
  /* 用 key 去重複（烏龜法的「輪流」和回顧的「輪流玩」算同一個） */
  const sv=[];L.forEach(l=>{if(l.rv&&l.rv.solve)l.rv.solve.forEach(k=>k&&sv.push(k));if(l.solve&&l.solve.k)sv.push(l.solve.k)});
  const ways=[...new Set(sv)].map(rvSolveTxt).filter(Boolean).slice(0,4);
  const kid=L.filter(l=>l.rv&&l.rv.who==='kid').length;
  return {uniq,top:top?[needTxt(top[0]),top[1]]:null,ways,kid}}

(()=>{const old=reviewHtml;reviewHtml=function(off){const h=old.apply(this,arguments);const N=weekNeed(off);
  if(!N.uniq.length&&!N.ways.length&&N.kid<2)return h;
  const t=document.createElement('template');t.innerHTML=h;
  const kidUl=t.content.querySelector('.rv-kid .rv-list'),adUl=t.content.querySelector('.rv-adult .rv-list');
  const li=html=>{const x=document.createElement('li');x.innerHTML=html;return x};
  if(kidUl&&N.uniq.length)kidUl.appendChild(li(`說出了自己原本想要的：${N.uniq.map(x=>`<b>${esc(x)}</b>`).join('、')}`));
  if(adUl){
    if(N.top)adUl.appendChild(li(`孩子說的「我原本想要」：最常是<b>${esc(N.top[0])}</b>（${N.top[1]} 次）`));
    if(N.ways.length)adUl.appendChild(li(`用過的辦法：${N.ways.map(esc).join('、')}`));
    if(N.kid>=2)adUl.appendChild(li(`這週有 <b>${N.kid}</b> 次是跟小朋友（兄弟姊妹）有關，可以看看給大人裡的「兩個孩子吵起來：四步」`));}
  return t.innerHTML}})();

(()=>{const old=reviewText;reviewText=function(off){let t=old.apply(this,arguments);const N=weekNeed(off);
  const add=[N.top?`孩子說的「我原本想要」：最常是${N.top[0]}（${N.top[1]} 次）`:'',N.ways.length?`用過的辦法：${N.ways.join('、')}`:''].filter(Boolean);
  if(!add.length||!t)return t;
  return t.replace(/\n每天：/,'\n'+add.join('\n')+'\n每天：')}})();
