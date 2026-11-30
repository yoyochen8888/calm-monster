/* v76 大人的話（2026-11-30，Project〈情緒怪獸-第5批規格卡〉第四節，規格卡編號 v77，依上線順序改成 v76）
   - 依據（只借概念）：否定、貶低情緒的回應和孩子之後的擔心、難過關聯比較明顯，支持性回應的關聯很小
     → 「先把否定的話收起來」放在最前面；回顧時用「什麼、怎麼」延伸提問、把情緒和原因連起來
   - 1. 冷靜流程的大人提示列：每次輪替一組「先不要說／可以改說」（🆘 不加）
   - 2. 給大人區「常見說法，換成這樣說」補上三組（逼道歉、要大的讓、當裁判），修掉「等一下」
   - 3. 一起回顧「可以問的五句話」：第 3 句改成問「想要」，小字加延伸提問的做法
   載入在 cansay.js 後面 */

const CUE_SWAP=[
  ['不要哭了','你可以哭，我在這裡。'],
  ['這有什麼好氣的','這件事讓你好生氣。'],
  ['你再這樣我就……','我不會讓你打人。我們先到旁邊。'],
  ['快跟他說對不起','等你們都冷靜了，我們再一起想辦法。'],
  ['你是哥哥／姊姊，要讓他','你們兩個都想玩，我們來想辦法。'],
  ['是誰先動手的？','我看到你們兩個都好生氣。']
];

/* 每次進冷靜流程換下一組 */
(()=>{const rf=resetFlow;resetFlow=function(){rf();store.cueIdx=((store.cueIdx||0)+1)%CUE_SWAP.length}})();
(()=>{const old=renderAdultCue;renderAdultCue=function(){old.apply(this,arguments);
  const box=$('#adultCue .adultcue');if(!box||box.classList.contains('amin')||box.querySelector('.cueswap'))return;
  const [a,b]=CUE_SWAP[(store.cueIdx||0)%CUE_SWAP.length];
  box.insertAdjacentHTML('beforeend',`<span class="cueswap">先不要說<s>「${a}」</s>，可以說<b>「${b}」</b></span>`)}})();

/* 給大人區：常見說法換成這樣說 */
SAY_SWAP[1][2]='「你可以哭，我陪你。等你哭完，我們再一起想辦法。」';
SAY_SWAP.push(
  ['逼孩子道歉','「快跟他說對不起！」','「等你們都冷靜了，我們再一起想辦法。」'],
  ['要大的讓','「你是哥哥／姊姊，要讓他」','「你們兩個都想玩，我們來想辦法。」'],
  ['急著當裁判','「是誰先動手的？」','「我看到你們兩個都好生氣。」']);
(()=>{const old=renderParent;renderParent=function(){old.apply(this,arguments);
  const sb=$('#pBody .swapbox .swaps');if(sb&&!$('#pBody .swapnote'))sb.insertAdjacentHTML('beforebegin','<p class="swapnote">先把否定情緒的話收起來，比找到完美的安慰話更重要。</p>')}})();

/* 一起回顧：聊的時候可以問的五句話 */
adultFive=function(){return `<details class="adultbox"><summary>👀 給大人：聊的時候可以問的五句話</summary>
  <p>1. 那時候，你感覺到什麼？</p><p>2. 身體有什麼訊號？</p><p>3. 別人那時候可能想要什麼？</p><p>4. 有哪些安全的辦法？</p><p>5. 我們可以怎麼把關係修好？</p>
  <p class="note">不用五句都問。用「什麼、怎麼」來問；孩子說了，就再接著問一句。可以幫他把情緒和原因連起來：「你很失望，因為積木倒了。」孩子答不出來時，大人先說自己的版本。</p></details>`};
