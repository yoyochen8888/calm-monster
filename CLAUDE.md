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

## 檔案地圖
- `js/data.js` 資料與存檔（localStorage `calmMonster`，**key 不能改**）
- 每個 js／css 做什麼、各版技術細節、切圖指令與參數，都在 `docs/技術筆記.md`。**改某個檔案前，先在技術筆記搜尋那個檔名，讀它那一段**（裡面有容易踩雷的規則，例如 ico3d 的樣式要補 `.ico3d`、`EMO3D` 對照表只能在程式載入時改）。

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

## 跟 Antigravity（Gemini）協作
- 需要第二意見（檢查邏輯漏洞、邊界條件）時，**先問使用者**：由使用者在 Antigravity 視窗看，或使用者同意後才由 Claude 執行 `agy`。不要自己呼叫，因為會把檔案送到外部、也會用掉額度。
- `agy -p` 的用法未查證（見 `../03-4-ai-tool-guide/PROGRESS.md`），查證前不要寫成固定流程。
- 生圖不透過 `agy`：照上面「生圖素材」，整理成生圖需求單請使用者貼給 Gemini。
