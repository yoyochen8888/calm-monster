# 情緒怪獸家園（calm-monster）— 給 Claude Code 的工作說明

## 專案卡（草稿，請確認後刪掉括號標記）
**目標**：① 危機時，大人拿得出來、看得到降溫和覺察情緒的方法；② 冷靜時，可以一起學習情緒。（2026-12-07 你說的）

**痛點**（只寫一個）：
- 危機時打開 App 了，卻不知道該按哪裡、找不到給大人看的做法。（2026-12-07 你說的；危機在家裡和外出都有，拿 App 的是大人）

**不做**：
1. 不做收集全部、比拼、花很多時間的玩法。（你說過）
2. 一版只做一件事，不一次改多處。（依 CLAUDE.md）
3. 不大改舊檔，新功能開新檔，方便單獨拿掉。（依 CLAUDE.md）

**六步驟**（照痛點排，一版只做一步）：
1. ✅ 按 🆘 先開大人頁，最下面固定「孩子可以了，一起呼吸」（v94，2026-12-07 上線）
2. 量基準：手機鎖著開始計時，到看到大人頁要幾秒、按幾下；iPhone、iPad 各記一次（不用寫程式）
3. ✅ 外出用：`sos.html` 加到 iPhone 主畫面當第二個圖示「先穩住」，一點就是大人頁（v95，待實機測：加主畫面、飛航模式）
4. 在家用：印「冷靜角海報」（右上「👀 給大人」→ 往下捲到「列印」）貼在常發生的地方，危機時看牆上就好（不用寫程式）
5. 驗收：接下來 3 次危機，各在手機備忘錄記一行「拿起手機到看到大人頁幾秒？有沒有照著做？」
6. 2026-12-21 看紀錄：秒數有沒有變短、有沒有用上，再決定下一步（繼續改危機入口，或回到家園、技術待辦）

給 3–12 歲孩子和陪伴大人用的情緒學習小工具。純前端（HTML／CSS／JS，沒有建置工具），GitHub Pages 發布：https://yoyochen8888.github.io/calm-monster/
使用者主要用 iPad，也用 iPhone。使用者說中文（繁體），回覆、註解、介面文字都用繁體中文。

## 每次改版一定要做
1. 新 js／css 加進 `index.html`，**放在正確的載入順序**（見下）；新圖放進 `img/`（或 `pond/assets/`）。
2. 跑 `python3 -I tools/sync_sw.py --bump v94`（換成這版版本號）：自動重產 `sw.js` 的 `CODE`（程式）、`MEDIA`（圖＋內容指紋）兩份離線清單，並把 `sw.js` 的 `VERSION`、`js/backup.js` 的 `APP_VER` 一起改好。**不要手動改清單**；不要的圖直接刪檔、同檔名換圖都要再跑一次。v93 起程式和圖分兩個快取：程式每版整包重抓、圖只抓有變的（`calm-monster-media` 跨版本沿用）。
3. 送 PR 前跑 `python3 -I tools/sync_sw.py --check`，要看到 ✅。
4. 開分支 → 開 PR → 附前後截圖。不要直接推 main。
5. 開 PR、合併都用 REST（`gh pr create` 的 GraphQL 不能用）：
   - 開：`gh api repos/yoyochen8888/calm-monster/pulls -f title=... -f head=分支 -f base=main -f body=...`
   - 合併：`gh api -X PUT repos/yoyochen8888/calm-monster/pulls/N/merge`
   - 使用者已同意由 Claude 直接合併，合併後把成果給使用者看。
6. 一版只做一件事（使用者偏好一版一版做）。

## 載入順序（v111）
程式：data → family → art → icons → core → calm-flow → home → records → games → corners → corners2 → parent → ambient → intro → wish → review → joy → joy2 → clues → adult2 → emo4 → emo8 → emo12 → emo14 → flow2 → co2 → flow3 → solve → games2 → icons2 → ico3d → emo3d → games3 → learn2 → review3 → yard → season → yard2 → yard3 → yard4 → garden3 → crit3d → garden5 → garden4 → print → cansay → words → mediate → weekneed → gamend → motion → sos2 → sos3 → calm3d → backup → main
樣式：tokens → style → clay → corners2 → games2 → games3 → adult2 → flow2 → co2 → flow3 → solve → learn2 → review3 → season → print → cansay → words → mediate → gamend → motion → sos2 → ico3d → yard2 → yard3 → yard4 → garden3 → crit3d → garden4 → calm3d → phone（phone 永遠最後）

- 後面的檔案用「覆蓋或包住前面的函式」的方式加功能（例如 `const _old=renderX; renderX=function(){...}`）。新功能優先開新檔，不大改舊檔，方便單獨拿掉。
- learn2 用到 icons2 的 `GAME_ICO`，要放在 icons2 後面。
- review3 包住 review.js、learn2.js 的 `renderReview`，也用 solve.js 的卡片，要放在三個後面。
- cansay 包住 print.js 的 `renderPrintPick`、calm-flow 的 `renderMonsters`、clues 的 `toolboxHtml`，要放在 print 後面。
- words 包住 adult2 的 `renderAdultCue`、`renderParent`，覆寫 clues 的 `adultFive()`，放在 cansay 後面。
- mediate 包住 review3 的 `renderReview`、加 print.js 的 `PRINT_CASES.grab`、放進 learn2 的 `#helpDrawer` 後面，所以放在最後面（backup 前）。
- garden5 要在 garden4 前面（garden4 包住的 `renderGarden` 才是 garden5 的新版）。
- emo4 要在 adult2 後面，emo8 在 emo4 後面，emo12 在 emo8 後面，emo14 在 emo12 後面。

## 檔案地圖（重點）
- `js/data.js` 資料與存檔（localStorage `calmMonster`）；`js/family.js` 怪獸家族、方法、給大人卡片
- `js/calm-flow.js` 冷靜流程；`js/flow2.js`、`js/flow3.js` 新方法（推牆、噴火龍、蝸牛、烏龜法）
- `js/adult2.js` 大人話術 `LVSAY`、`renderParent()`；`js/emo4.js` 捨不得／委屈／嫉妒／擔心、`js/emo8.js` 害羞／孤單／做不到／壓力、`js/emo12.js` 內疚／尷尬／不服氣／興奮過頭、`js/emo14.js` 生氣／難過（含 `FAM.hot.plans` 說法）的特有應對（`tell`、`pro`）
- `js/solve.js` 解決辦法卡（`SOLVE_CARD`、`SOLVE_SET`、`solveCards()`），烏龜法第 ④ 步用它並存進紀錄 `l.solve`（v73）
- `js/review3.js` 一起回顧三問（v74）：大人選跟誰有關 → 身體 → 我原本想要（`NEED_CARD`、`NEED_BY_FAM`）→ 換位 → 一起想辦法；存在 `l.rv` 的 `who`、`need`、`other`、`solve`、`guess`
- `js/cansay.js`「我可以說」卡（v75）：全螢幕大圖＋一句話，`openCanSay()`；入口在 🆘 冷靜完、結果頁、工具箱，任何 `[data-cansay]` 按鈕都會打開；列印包有一頁
- `js/words.js` 大人的話（v76）：提示列輪替 `CUE_SWAP`（`store.cueIdx`）、`SAY_SWAP` 補三組、回顧五句話
- `js/mediate.js` 兩個孩子吵起來：四步（v77）：`mediateHtml()`；給大人抽屜、回顧換位（跟小朋友）、列印情境卡 `grab`
- `js/weekneed.js` 週摘要加「我原本想要」、用過的辦法、跟小朋友有關的次數（v78），包住 `reviewHtml`、`reviewText`
- `js/clues.js` 三條線索、詞彙、工具箱、猜猜是誰、三小步
- `js/wish.js` 願望罐（v23，在首頁「今天」裡）：v134 罐子換成 3D 圖 `img/ico/wish_0–3.webp`（0 顆空罐、未滿一半、一半以上、裝滿綁蝴蝶結＋`.jar.full` 微光）；`jarSvg()` 名稱沿用、改回傳 `<img>`，高度照舊 size×1.15。原圖 `_生圖參考/圖示/wish_jars.png`，`canvas_cut.py --key g --box 四等分 --scale 0.3956 --fit 216,300 --anchor bottom --erode 6`
- `js/co2.js` 陪伴模式；`js/learn2.js` 學習區、求助（v136 手掌小腦袋的手換成 3D 軟陶圖 `img/calm/hand_{open,thumb,fold,flip}.webp`：`handPics()` 四張疊放，`css/learn2.css` 照 `.handstage.s-{動作}` 淡入淡出，新的先淡入、舊的晚 0.3 秒才淡掉；四張同倍率 0.587、以手腕對齊切成 368×460，原圖 `_生圖參考/圖示/hand_brain.png`；圖例手指圓點改 `--t-mint-d`）；`js/print.js` 列印測試包
- `js/yard.js` 2.5D 院子與主角；`js/season.js` 四季；`js/corners.js`、`js/corners2.js` 小角落；`pond/` 全螢幕軟陶魚池
- `js/icons.js`、`js/icons2.js` 自己畫的黏土圖示（`CICO`、`clayIcon()`）
- `js/ico3d.js`（v79）3D 黏土圖示：包住 `clayIcon()`，`img/ico/{名稱}.webp` 有就用圖（`ICO3D`、`ICO3D_ALIAS`）；冷靜流程大圖會動的（推牆、營火、烏龜縮頭）維持程式畫；底部導覽、上方按鈕、🆘 也換。新圖示用 `python3 -I tools/icon_cut.py` 切。**原本寫 `xxx svg{width…}` 的樣式，要在 `css/ico3d.css` 補一條 `.ico3d` 的**。v124 加 18 個（回顧身體 `fist`／`hotface`／`tears`／`tummy`、想要什麼、我可以說、解決辦法卡；`tent` 從程式畫的換成圖）：這台 Mac 沒有 Pillow，`icon_cut.py` 跑不動，改用 `canvas_cut.py` 一格一格切——原圖先用 `sips -s format png` 轉 PNG（Gemini 給的是 TIFF），每格 `--key g --box x0,0,x1,1 --fit 128,128 --anchor center --pad 0.064 --erode 3 --minfrac 0.00008`，加 `--h 128`（橫的改 `--w 128`）；`--minfrac` 要調低，不然聲波、箭頭這種分開的小零件會被丟掉
- `js/games3.js`、`css/games3.css`（v84 起）小遊戲場景換成生成圖：跑道 `img/scene/track.webp`、走路的烏龜 `turtlewalk`；泡泡池塘 `bubblepond`（v85）、安靜觀察森林／池塘／海邊 `forest`、`pondside`、`sea`（v86，改 `WSCENES` 的 bg、拿掉 deco）都在 `img/scene/`。記憶翻牌牌背 `img/game/cardback.webp`（v83，在 games2.css）。v131 顏色泡泡換成 3D 軟陶泡泡 `img/game/bub_{angry,sad,defiant,stuck,scared}.webp`：`js/games3.js` 看到 `#cbPond` 新泡泡就照 `--bc` 補 `data-k`，圖和左右搖（`b3sway`）在 `::before`；戳破小點 `.bpop b` 改成有亮點的小水珠。v144 安靜觀察前景遮罩：`img/scene/watch_fg_{forest,pond,sea}.webp`（Gemini 給的 16:9 透明底，保留畫布只縮成 1100 寬）；`js/games3.js` 包住 `renderWatch()`，觀察時在 `#wScene` 放 `.wfg`（`.fl`／`.fr` 兩半各自貼齊左右下角、高 80%、靠中間那側淡出；手機場景接近正方形，照背景 cover 放會裁掉兩側）；前景在小動物前面（z-index：`.crit` 1、`.wfg` 2、呼吸圈／取景框／閃光 3）、不擋點擊；小動物出現時第一次讀前景圖算每欄最上緣，落在前景後面的往上挪到臉露出來（約六成）；`.crit.peek` 出現時從下面 18px 滑上來（減少動態沒有 `.peek`）
- `js/gamend.js`（v82）小遊戲共通結束卡：包住 `gameReward()`，記憶翻牌、烏龜兔子石頭、顏色泡泡、猜猜是誰玩完跳同一張卡（主角＋描述＋星星＋再玩一次／回遊戲區）；新遊戲加進 `GEND`
- `js/sos2.js`、`css/sos2.css`（v91）「先穩住」（原 🆘 馬上冷靜）大人版：包住 `renderAct()`，S.sos 時在孩子畫面下方加「孩子還不要？」→ 全螢幕大人頁 `openSos2()`（安全、你先慢下來、只說一句 `SOS2_SAY`、依年齡陪 `SOS2_AGE`、先不要、再邀請、找專業）；第一次用說明 `store.sosSeen`；規格見 Project〈SOS大人版規格卡〉。**v94 起按 🆘 先開大人頁**（包住 `#sos` 的 onclick，`S.sos` 時 `openSos2()`），最下面固定「孩子可以了，一起呼吸」（`.sos2bar`），按了才到孩子畫面並唸；第一次用的說明拿掉。**v117 起孩子畫面的給大人條（`js/flow3.js` 的 `#sosAdult`）收成一行**：`<details class="adultbox sosadult">`「👀 給大人：先做這三件事」，放在「我好一點了」下面（`#actAdult` 前面，跟一般情緒的給大人卡同一個位置），「孩子還不要？大人看這裡 ›」（`#sos2Open`）接在收合卡外面一直看得到
- `sos.html`、`sos.webmanifest`、`icons/sos-192.png`（v95）外出用的第二個主畫面圖示「先穩住」：設定檔起始網址 `./?sos`；`js/sos2.js` 最下面看到 `?sos` 就不跳新手說明、自動按 🆘 開大人頁；網址保留 `?sos`（背景被收掉重新載入還是大人頁），只有自動換版那次（`cmUpdated`）不跳；還沒選年齡就離開會先到選年齡。iOS 每個主畫面圖示的資料分開，這個圖示裡沒有年齡、主角、紀錄。`tools/sync_sw.py` 的 CODE 固定加這兩個檔
- `js/sos3.js`（v140）先穩住常用 3 招：孩子畫面最多 3 個方法，第一招固定呼吸（大人頁「孩子可以了，一起呼吸」、語音都接呼吸），另外 1–2 招大人在「給大人」（`#openCo` 後面插入 `#sosPickChips`）從抱抱拍拍／擠檸檬／推牆壁／火龍呼吸選，存 `store.sosPick`（沒設或資料不對就用預設 `butterfly`、`squeeze`）；`js/calm-flow.js` 的 `renderAct()` 在 `S.sos` 時叫 `sosActs()`。主畫面「先穩住」圖示資料分開，沒在那裡設就是預設
- `js/yard2.js`、`css/yard2.css`（v97）院子微生態：包住 `scene()`，花叢／灌木／蕨類依自己的位置固定地翻轉、0.86–1.14 倍、微調色調（`#y2f1–3` 濾鏡）、搖擺錯開；包住 `bindScene()`，白天才有季節葉子飄過（冬天有雪就不飄，最多 4 片）、有池塘時水面偶爾一圈波紋（點池塘旁草地也會）、鳥屋／長椅偶爾停一隻小鳥，主角走近就飛走。`RM`、晚上、布置模式、換到別的畫面都停；同時最多 6 個；不計分、不收集
- `js/yard3.js`、`css/yard3.css`（v101）院子家具與碰頭：包住 `bindScene()`，晃來晃去要決定下一步前約 15% 改去長椅右邊（`Y3_BENCH`）休息 6–9 秒（`rest`＋閉眼一下）或池塘邊（用 `yFix`）看水 5–7 秒＋一圈波紋；那裡有人就不去。長椅有人時把 `Y2_PERCH[1]` 換成鳥屋（小鳥只停鳥屋），小鳥停長椅時角色不去。兩個角色走到 36 以內各跳一下、一個冒小泡泡（`Y3_BUB` 💛🎵✨💧 輪替，1.8 秒淡掉）＋笑，全院 12 秒一次、同一對要先分開。泡泡掛 `#y2fx` 算 `Y2_MAX`；`RM`、晚上、布置、離開家園都停
- `js/yard4.js`、`css/yard4.css`（v141）家園點兩下才進去（防誤觸）：包住 `bindScene()`，池塘／菜園／花叢第 1 下主角走到旁邊（`y4Spot()`：池塘左前、菜園右邊、花叢在點的地方旁邊，用 `yFix`；`_busy` 擋住晃來晃去），東西上方浮出 HTML 氣泡按鈕 `.y4bub`（「🐟 進池塘」「🌷 進菜園」，花叢也進菜園），第 2 下點氣泡才 `go()`；點院子別處（svg 捕捉階段）或院子外面（document pointerdown）就收起，再點同一個東西氣泡留著。晚上照舊跳提示、布置模式不動、減少動態主角不走直接出氣泡；`#scene` 加 `position:relative`。池塘是另一頁（`pond/index.html?mode=home`）
- `js/garden3.js`、`css/garden3.css`（v98）菜園 2.5D 紙娃娃分層：覆寫 `gardenSvg()` 與院子 `yGardenCrops()`，底圖 `img/garden/bg.jpg`、沿用 `img/y_garden.webp`＋季節蘋果樹＋花叢、6 格木框依 `store.crop` 與成長階段貼 `img/garden/c_*.png`（種子／小芽／葉叢／紅蘿蔔／番茄／玉米），保留 `#soil` 濕土漸深、`data-leaf` 摸葉彈跳、`.pour` 下雨雲與 `#drops`
- `js/crit3d.js`、`css/crit3d.css`（v99）院子、菜園小生物換 3D 軟陶圖 `img/crit/`：覆寫 `yAmbient()`（白天蝴蝶，晚上螢火蟲照舊）、`y2Bird()`、`g2Bfly()`、`g3Bee()`、`g3Sign()`（v99 從 garden3.js 抽出）；蝴蝶、蜜蜂兩格圖輪流換（`.cr-a`／`.cr-b`），小鳥飛來、飛走用 `bird_fly`。原圖 Gemini 3×3 九宮格綠幕，切圖用 Mac 內建 Swift（系統 Python 沒有 Pillow），輸出 PNG
- `js/garden4.js`、`css/garden4.css`（v100）菜園怪獸訪客：包住 `renderGarden()`（每次重畫決定訪客：已搬進家園的怪獸隨機 1 隻、沒有就主角，約 75% 會來；菜長好要分享時不放）、`gardenSvg()`（訪客插在 `#drops` 前）、`go()`（離開清計時器）。三種樣子：`watch` 看澆花（菜園 `.pour` 時笑＋跳一下，澆完或點牠冒 `G4_SAY` 一句，2.5 秒淡掉）、`stroll` 慢慢經過（15 秒，點了停 0.8 秒）、`nap` 打盹（鎖閉眼、呼吸、Zz，點了不醒）。`RM` 時 stroll 改 watch、不動；晚上一律 nap。只有身體一小塊（`.g4-hit`）能點，不擋作物、小牌子。`motion.js` 的 `MV_AREA` 加了 `[data-step="25"]`
- `js/garden5.js`（v103）菜園 6 格各種各的菜：`store.plots`（長度 6，每格 `null` 或 `{k,st}`），`g5Plots()` 第一次用到時從舊的 `store.crop` 複製到 6 格；`store.crop` 不刪，`g5Sync()` 每次同步成「長最大的那格」，所以 home.js 小工作文字、garden4 訪客、art.js 不用改。覆寫 garden3 的 `g3Crops()`（v103 從 gardenSvg 抽出）、`yGardenCrops()`，整個重寫 `renderGarden()`（澆水照 corners.js 原本寫法）：6 歲以上先點空格（虛線框，`G5.sel`）再選種子、3–5 歲一點種滿空格；澆水有種的各格 +1；長好的格子先分享、其他繼續長；還沒長好的格子角落有小作物記號。`parent.js`「全部長好」也設 plots。v104：home.js 小工作那行用 `g5Names(g5Ready())` 列出全部長好的菜（「番茄、玉米和紅蘿蔔」）
- `js/joy2.js`（v90）正向夥伴「有多開心」：包住 `friend()`（`opt.mood` 1–4 用 `img/joy_{k}1–4.webp`）、`renderJoy()`（選完夥伴先選有多開心，6 歲以上），紀錄存 `sz`；圖用 `variant_cut.py --full --pad` 切
- `js/motion.js`、`css/motion.css`（v87）角色動態：`MOTION` 表列出哪些圖有表情圖；畫面上出現 `<image href="img/X.webp">` 就自動疊上 `img/motion/X_{表情}.webp`（主角只疊身體那張）；眨眼、東張西望、寶寶醒來、被點會笑、走到怪獸旁揮手、結束卡歡呼、晚上閉眼。只在家園、圖鑑、怪獸介紹、結束卡（`MV_AREA`），冷靜流程不放。新角色的表情圖做好後加進 `MOTION` 和 `sw.js`。主角穿衣服的版本：臉從 `hero_{type}` 的表情圖對齊貼到 `hero_{type}{1-4}`（揮手、歡呼只有衣服 1）
- 角色動態試看頁：`docs/motion-preview.html`、表情圖 `img/motion/`（`{原圖名}_{blink|smile|wave|look|cheer|open}.webp`，跟原圖同大小、只有變的地方不同），用 `python3 -I tools/variant_cut.py 原圖 生成圖 輸出` 切。主角一次切完用 `python3 -I tools/hero_variants.py 類型 生成圖資料夾 --face 有表情的衣服編號 [--base1 衣服1參考圖的原圖]`（v88 小兔子：`--face 2 --base1 img/hero_rabbit.webp`；v89 小熊／小狗／小貓／小狐狸：`--face 1 --base1 img/hero_{類型}.webp`）：會切舉手兩格（`wave`、`wave2`，輪流換＝揮手）、歡呼，把閉眼／笑／看旁邊的臉對齊貼到其他衣服；舉手的圖左右各多留 0.35 倍寬，`js/motion.js` 的 `MV_WIDE` 要加上這個主角。v89 起五個主角、14 隻怪獸都有表情圖（小熊眼睛是小圓點，沒有 look；內疚寶寶本來睜眼，沒有 open）；Gemini 生的圖順序偶爾會亂（v89 捨不得），切之前先逐張對過。v102 起 5 隻正向夥伴 `joy_{k}g1–g4` 也有（開心 g1、感恩、安心用 `open`，其他 `blink`／`smile`；`joy_{k}0`、`joy_{k}1–4` 不放）；v102 的生成圖角色比參考圖大、有的不是正方形，要先補成正方形、自動對齊縮放位移，再給 `variant_cut.py`
- `js/emo3d.js`（v80）畫面上的 emoji 自動換成 3D 圖示（`EMO3D` 對照表、MutationObserver）；只改畫面，資料裡的 emoji 不動。**有程式會讀畫面文字再改的地方要加進 `emo3dSkip()`**（例如遊戲按鈕標題 `GAME_ICO`）；不想被換的元素加 `.no-emo3d`。v125 加 🪄 wand、📒 notebook、📅 calendar、🔇 mute、🫀 heartbeat（首頁小按鈕、給大人抽屜、靜靜看、猜猜是誰）；v132 加 ⚽ ball、⛺ tent。v135 加 🙂 face_clue、🏃 run_clue（猜猜是誰三類線索全部 3D）、🎭 drama、🛡 shield、☂ umbrella、🏮 lantern（遊戲庫臉譜、角色扮演、大人頁「先確保安全」、徽章與小角落）；`css/ico3d.css` 補 `.clue i .emo3dwrap{font-size:inherit}`（`.clue span` 會把包圖的 span 縮成 16px）。親子遊戲庫剩 🥁🪞🎈🎵🐻🛋 6 張卡是系統 Emoji。**對照表只能在程式載入時改**：`EMO3D_RX` 是開頁時用對照表組好的，事後刪對照會變破圖
- `css/calm3d.css`（v108）冷靜流程畫面變安靜，只改樣式、範圍只限 `#actArea`：呼吸球和方塊呼吸用怪獸色淡成三成＋柔光、球裡的花放大；戳泡泡拿掉 games2 的天空草地和飄雲、「啵！」只淡掉；紅綠燈暖木盒＋燈上「停／吸／想」字；蝴蝶抱亮起不放大。v109 擠檸檬：`img/calm/lemon.webp` 用 `.lemon::before` 放在按鈕後面（按鈕裡的字會被程式換掉，所以圖不放進按鈕裡），進度改成 `::after` 外圈環（`--p`），按住 4 秒慢慢擠扁。v111 烏龜法：`js/calm3d.js` 包住 `clayIcon()`（在 ico3d 外層），`CALM3D` 表列的大圖（150 以上）換成 `img/calm/` 兩張圖疊在一起（`.c3pic` 的 `.c3f0`、`.c3f1`）；烏龜 `turtle_out`／`turtle_in` 用同一個比例、殼頂對齊切（原圖兩隻殼頂差 1013,20 像素），縮殼時下層先出現、上層再淡掉，殼不會變透明。v112 推牆：`wallpush` 一張牆＋手（`.pushpic.on` 時慢慢縮到 0.96＋淡暖光）；`ico3d.js` 的 `ICO3D_ANIM` 故意留著，拿掉 calm3d.js 時大圖會回到程式畫的動畫版。v113 火龍呼吸：`fire_logs`（木柴＋石頭圈）＋`fire_flame` 兩層同尺寸，火焰 `transform-origin:50% 63.8%`（木柴堆中間）照 `--f` 縮小，`.blow`／`.out` 比例和秒數跟舊版 `.flame` 一樣；營火、推牆在 `.actpic` 固定高度裡放寬成 190×170。冷靜流程 8 個畫面到 v113 全部換完。v118 骨架統一（`css/calm3d.css` 最後一段）：呼吸、蝴蝶抱、陪雨的舞台都高 280（螢幕高 760 以下 236）、同樣圓角底框；`#bc` 和〔開始〕包進 `.actslot`（同一格疊放，按開始後換成計數，下面不跳）；`#bStart` 改淺色、「我好一點了」一律薄荷綠（蓋掉 clay.css:205）；手機寬度 `#actHint` 留兩行高；蝴蝶抱計數「第 X / 24 次」，陪雨不顯示計數。v126 陪雨雨滴（`css/calm3d.css` 最後一段）：細線改成圓潤半透明小水滴（難過怪獸色混卡片色＋亮點），退到雲和怪獸後面，淡入、落到舞台下方前淡出（`c3rain`／矮螢幕 `c3rainS`）。v127 3–5 歲呼吸（花／泡泡）v137 起換成**吹蒲公英**：`js/calm3d.js` 包住 `actBreathe()`，3–5 歲和先穩住（`S.sos`，不分年齡）不叫原本的程式，自己畫舞台（`.breath-box.dl`：`.dlglow` 完成微光、`.dlhalo` 怪獸色光環、`.dlplant` 蒲公英 `img/calm/dandelion_full.webp`、`.dlseeds`）、自己跑 `dlRun()`：吸 3 秒 `.dlin`（光環 1.6 倍、蒲公英 1.05 倍左傾 3 度）、吐 5 秒 `.dlout`（`dlSeeds()` 用 Web Animations 從頭的右上半邊飄出 6–8 顆 `dandelion_seed.webp`，轉著往右上淡出）、5 次後 `.dldone` 暖黃微光＋結語並唸出；文字都在 `DL_SAY`；減少動態時不縮放不傾斜、種子停在頭外面只淡入淡出。6–8 歲氣球、9–12 歲方塊照舊。v138 親子遊戲時間「情緒 3 分鐘」（`js/games.js`，`#rDl`）也換成同一套蒲公英：v137 樣式範圍改成 `:is(#actArea,#rBody)`，那邊舞台高 200、`--ph:140px`、補奶油色圓角框（種子飄到邊緣不會看到切線），做 3 次、飄種子叫 `dlSeeds()`；習慣清單 3–5 歲「吹泡泡呼吸」改「蒲公英呼吸」（5 個字才放得進一行）。原圖是使用者給的透明底圖（`_生圖參考/冷靜流程/蒲公英_生成.webp`、`蒲公英種子_生成.webp`），只裁透明邊、縮成高 360／100 轉 webp（`canvas_cut.py` 只會綠幕，這次用暫用腳本在 Chromium 畫布裁切）。v128 蝴蝶抱：`.wings::after` 換成軟陶身體 `img/calm/butterfly_body.webp`（翅膀在後面）；`js/calm3d.js` 包住 `actButterfly()` 把「左／右」包成翅膀下的 `.b3tag` 徽章；亮起那邊 `::before` 用 `rotate` 微傾 5 度。v139 蝴蝶抱改名**抱抱拍拍**（`ACT_NAME.butterfly`、語音、說明「雙手抱自己，跟著翅膀左拍、右拍」、圖鑑兩句、列印說明；存檔代號仍是 `butterfly`）；`css/calm3d.css` v139 段：亮起那邊翅膀 `c3flapL`／`c3flapR` 以靠身體那側為軸 rotateY 24 度＋1.03 倍、1 秒搧一次（透視在 `.wing`，`#wr` 外層包 `scaleX(-1)`），身體拍的時候 `:has(.wing.on)` 上下浮 3px；減少動態不搧不浮。v129 擠檸檬：`js/calm3d.js` 包住 `actSqueeze()`，`#lemon` 包進 `.lmwrap`（水滴 `.lmdrop`、檸檬水 `img/calm/lemonade.webp`、星星都在裡面，按鈕換字不會洗掉）；看到按鈕字變「完成」就加 `.lmdone`、換說明句 `LEMON_DONE` 並唸出來。v130 陪雨雲景（只改樣式）：天空用 `--m-sad` 漸層，放晴時 `.rainbox::before` 暖金層淡入；`.rainbox::after` 兩朵遠雲 `raincloud_back` 慢慢飄（`c3drift`）；`.raincloud` 把字藏起來，`::before` 主雨雲 `raincloud_main`、`::after` 太陽雲 `suncloud` 在 `.sunny` 時交叉淡換（程式換成的 🌤️ 看不到）。v110 蝴蝶抱：`img/calm/wing.webp`（左翅膀）用 `.wing::before` 放、`#wr::before` 用 `scaleX(-1)` 鏡像，`.wings::after` 是中間的小身體（`order:1`），亮起只加柔光、沒亮的淡一點。Gemini 原圖在 `_生圖參考/冷靜流程/`（不進 repo），切好的圖放 `img/calm/`。系統 Python 沒有 Pillow，去背轉 webp 用 `tools/canvas_cut.py`（Playwright 開 Chromium，在畫布裡去背、存 webp；`--peek` 另存三種底色的邊緣檢查圖；檔頭有 v109–v113 每張圖用過的指令）；Gemini 原圖邊緣會帶背景色反光，2000px 原圖要 `--erode 6–7`。系統 python3 沒有 Playwright，用 `~/.venvs/playwright/bin/python` 跑

## 設計原則（改文字和畫面前先對照）
- **鼓勵用描述的，不用評價的**：工具自己不說「好棒、好乖、好聰明、了不起、好厲害、好孩子、好專心、好認真、很善良」。這些字只能出現在「盡量避免」的說明裡。
- 不貼標籤、不叫停或貶低情緒、不威脅、不隔離、不承諾效果；腦科學只當比喻。
- 時間要具體（「點心後」「等我忙完這件事」），不說模糊的「等一下」。
- 認出情緒一律說「可能會」，不說「一定會」。
- App 裡不寫研究或課程名稱；不用四色區、不用現成 SEL 課程的名稱、配色、角色。
- **不新增怪獸**：新情緒詞用「也可以這樣說」「從小到大」帶。
- 年齡分層：3–5 歲流程最短，新步驟和詞彙先只給 6 歲以上。
- 情緒當下畫面越少越好，一個畫面一個主要動作；孩子層大圖短句自動唸，大人層 👀 收合。
- 兩種動態：平常畫面和小遊戲可以 Q 彈；**冷靜流程不彈、不閃**。
- 不黏著：沒有連續天數、不會枯萎、晚上休息、每日星星上限；小生命只是偶遇、不能收集；家園不放直接跳進練習的按鈕。
- 外觀：動森式療癒、圓潤、有厚度的黏土感。色彩：奶油底 #FDFBF7、卡片 #FFFCF4、字 #5C4A3D、提示字 #756353；薄荷 #A8DCC5、鵝黃 #FBE3A0、珊瑚 #F8B9AE；不用純黑純白。不用品牌、不模仿現有角色。

## 樣式基準（v67 起）
- `css/tokens.css` 是全站設計基準（顏色、怪獸色、圓角 4 階、字級 6 階、間距、黏土光影、動態曲線），最先載入
- **新的樣式一律用 `var(--t-…)`／`var(--m-…)`，不要新增寫死的色碼、圓角、字級**；改舊樣式時順手換成變數
- 預覽：`docs/style-sample.html`（線上 /docs/style-sample.html）
- 角色圖：照 `docs/角色規格.md`；新圖用 `tools/cutout.py` 去背裁切、`tools/tone.py` 調到同一個色調
- 四區專屬樣式已換成 tokens（v69 冷靜流程、v70 大人區、v71 小遊戲、v72 家園），用 `python3 tools/apply_tokens.py 區域`（保守：顏色完全相同才換、圓角差 4px／字級差 0.06rem 內才收斂、孩子看的大字不縮）
- v81 全站共用元件（`.btn`、`.chip`、`.pick`、`.card`、`.cell`、導覽列）換成 tokens；`style.css`、`clay.css` 的舊變數名（`--ink`、`--mint`、`--paper`…）都改成指向 `--t-…`，**數值只在 `tokens.css` 改**。卡片、選擇卡、導覽列圓角統一 `--t-r-l`（iPad 原本 32px，跟手機一樣變 26px）
- 換完要用 Playwright 前後截圖逐像素比對（記得 `S.forceNight=false`、先設好 `store.hero`）
- 用 `/style-check` 檢查

## 測試
- `python3 -m http.server` ＋ Playwright（Chromium）。Playwright 腳本用 `~/.venvs/playwright/bin/python` 跑（系統 python3 沒有 Playwright；2026-12-09 使用者同意裝的固定環境，playwright 1.60.0，瀏覽器在 `~/Library/Caches/ms-playwright`）。不要另外再裝套件，要裝先問使用者。尺寸：iPad 820×1180、iPhone 390×844、iPhone SE 375×667；版面改動加測 360×740。
- 晚上測試先設 `S.forceNight=false`。
- 整頁截圖（full_page）會把固定導覽列疊在中間，用一般截圖＋捲動。
- 測試環境載不到網路字型（粉圓體），字型看起來不同是正常的。
- `./?sos`（資料全空、有資料都要測）：不跳新手說明、直接是大人頁；資料全空時「✕ 先離開」要到選年齡；設了 `sessionStorage.cmUpdated` 不跳大人頁；`sos.html` 模擬從主畫面打開（`navigator.standalone=true`）要自動轉到大人頁；離線也要打得開。
- 🆘「先穩住」：按下去先出大人頁，「孩子可以了，一起呼吸」在每種尺寸的第一個畫面都要看得到（固定在底部）；按了之後孩子畫面的「開始」和「我好一點了」在 390×844 第一個畫面要看得到（v117 起呼吸、蝴蝶抱、擠檸檬三個都要）。

## 生圖素材
2026-12-10 起分工（Nano Banana 3）：
- **Gemini／Antigravity**：用 @情緒怪獸軟陶 風格產**原生透明底 PNG**（或拆好的透明圖層），必要時 2–3 格角色定格影格。
- **Claude Code**：轉檔接圖、CSS／JS 動效、互動防呆、存檔設定、`sync_sw.py`、390×844 截圖驗收。
- 收到透明底圖：只裁掉多餘透明邊、縮成需要的尺寸轉 webp 放進 `img/`，不用去背（`tools/canvas_cut.py` 只會綠幕，透明圖用 Chromium 畫布裁切，做法見 v137 紀錄）。
- 實作或截圖時發現缺圖層、或適合補 2–3 格定格動畫：**不要用 CSS 硬畫**，整理成「給 Gemini（Nano Banana 3）的生圖需求單」（檔名、用途、比例／尺寸、透明底或分層），請使用者貼給 Gemini。用現成圖做旋轉、縮放、淡入淡出可以。
- 舊的綠幕多格表：背景綠 #00FF00（綠色物件用洋紅 #FF00FF）、沒有影子，用 `canvas_cut.py` 去背；角色圖上方偶爾有模糊殘影頭，去背時丟掉。

## 詳細紀錄
版本紀錄與每版改了什麼在 claude.ai Project「03-1 情緒怪獸」的〈情緒怪獸冷靜站-專案說明〉與〈情緒怪獸-Notion資料優化規劃〉。

## 外部子代理協作規範（Antigravity CLI）
本機已就緒 Google Antigravity CLI（`agy`）。在以下情境中，請使用 Bash 工具執行 `agy -p "<具體提示詞>"` 呼叫 Gemini 協助：
- **第二意見（Code Review）：** 完成重要功能或重構後，執行 `agy -p "@檔案路徑 請檢查此檔案的邏輯漏洞與邊界條件"` 取得審核建議。
- **長文本與跨檔案摘要：** 需要快速整理大量資料或文件時，交給 `agy -p` 摘要後再整合。
- **圖片素材生成：** 需要生成配圖或素材時，透過 `agy -p` 協助產出。
