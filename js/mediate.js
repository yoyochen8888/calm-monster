/* v77 兩個孩子吵起來：四步（2026-11-30，Project〈情緒怪獸-第5批規格卡〉第五節，規格卡編號 v78）
   - 依據（只借概念、自己改寫）：父母學調解的隨機對照試驗（5–10 歲手足）；四步＝說好規則 → 說出問題 → 聽每個人的想法 → 孩子提出並同意辦法
   - 大人不選邊、不偏心、不替孩子決定；同一個孩子一直欺負另一個、力量差很多時不適合調解，直接保護
   - 放在：給大人抽屜（「什麼時候找專業協助」下面）、一起回顧選「小朋友」時的換位題、列印情境卡「兩個孩子搶東西」
   載入在 words.js 後面（要包住 review3 的 renderReview、加 print.js 的情境卡） */

function mediateHtml(open){return `<details class="adultbox medbox" ${open?'open':''}><summary>👀 兩個孩子吵起來時：四步</summary>
  <p class="medsafe">先看安全：有人在打、在受傷，先分開。四步等大家比較冷靜再做。</p>
  <ol class="medsteps">
    <li><b>說好規則</b>「一個人說，一個人聽。我不當裁判，我幫你們想辦法。」</li>
    <li><b>說出問題</b>「你們兩個都想要那台車。」只說事情，不說誰對誰錯。</li>
    <li><b>輪流說</b>問每個人「你想要什麼？」，再問「你覺得他想要什麼？」大人用一句話說回去。</li>
    <li><b>一起想辦法</b>讓孩子先提；小的孩子，大人可以給兩個選項。兩個人都說好才算，然後陪他們做。</li>
  </ol>
  <p><b>盡量避免</b>：選邊站；「你是哥哥／姊姊，要讓他」；替他們決定；比較（「你看妹妹多乖」）；對被打的孩子說「誰叫你去惹他」。</p>
  <p class="medno"><b>這四步不適合用在</b>：同一個孩子一直欺負另一個，或兩個人年紀、力氣差很多的時候。這時大人直接制止、保護被欺負的孩子，相信他說的話；常常發生就找兒童心理專業。</p>
</details>`}

/* 給大人抽屜：放在「什麼時候找專業協助」下面 */
(()=>{const h=$('#helpDrawer');if(h&&!$('#medDrawer')){const x=document.createElement('div');x.id='medDrawer';x.innerHTML=mediateHtml();h.after(x)}})();

/* 一起回顧：跟小朋友有關時，換位那題多一個 👀 */
(()=>{const old=renderReview;renderReview=function(){old.apply(this,arguments);const R=S.rv;
  if(!R||R.who!=='kid'||!R.seq||R.seq[R.i-1]!==7||$('#rvArea .medbox,#rvAfter .medbox'))return;
  /* v122：提示字搬到按鈕列下面的 #rvAfter，四步卡跟著放在它前面 */
  const note=$('#rvAfter .note')||$('#rvArea .note');const html=mediateHtml();
  if(note)note.insertAdjacentHTML('beforebegin',html);else $('#rvArea').insertAdjacentHTML('beforeend',html)}})();

/* 列印情境卡：兩個孩子搶東西 */
PRINT_CASES.grab={t:'兩個孩子搶東西',mon:'defiant',
  pre:['說好哪些是「我的寶貝」、哪些大家一起玩','先一起練習用計時器輪流'],
  say:['「先停，我不會讓任何人受傷。」','「你們兩個都想要那台車。」','「一個人說，一個人聽，我們來想辦法。」'],
  after:['問每個人「你想要什麼？」「你覺得他想要什麼？」','讓孩子提辦法，兩個人都同意才算，再陪他們做'],
  no:'不選邊站、不說「你是哥哥要讓」、不替他們決定。一直是同一個孩子被欺負時，直接保護，不用調解。'};
if(!PRINT_CASE_KEYS.includes('grab'))PRINT_CASE_KEYS.push('grab');
/* 手足弄壞東西：先補救，孩子願意了再說對不起（對不起是選項，不是要求） */
PRINT_CASES.sib.after[0]='先一起補救（一起重蓋）；孩子願意了，再陪他說對不起';
