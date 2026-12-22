# Claude Skill 盤點台

這台電腦實際安裝的 Claude Code skill 清單。清單不是手寫的，是 `sync-skills.mjs` 掃描本機後產生的，所以之後裝了新 skill，跑一次腳本就會更新。

線上版：<https://rita112025-cpu.github.io/claude-skill-deck/>，可搜尋、可篩選，點一下就能複製指令。

## 裝了新 skill 之後

1. 在這個 repo 的根目錄執行 `node sync-skills.mjs`
2. 看輸出：會列出新增、移除，以及還沒有中文說明的 skill
3. （可選）在 `deck.json` 的 `skills` 補上 `category`、`desc`、`when`，再跑一次步驟 1
4. `git add -A`、`git commit`、`git push`，GitHub Pages 通常 1～2 分鐘後更新

只想檢查網站和本機是否一致：`node sync-skills.mjs --check`，不一致時結束碼為 1。

自動檢查：`node sync-skills.mjs --hook` 是給 Claude Code 的 SessionStart hook 用的，一致時不輸出任何東西，不一致時會在 session 開頭提醒。這台電腦已經在 `~/.claude/settings.json` 設定好，每次開新 session 或接續舊 session 都會跑一次。

需要 Node.js 18 以上，不用安裝任何套件。

## 掃描範圍

| 位置 | 網站上的範圍標示 |
|---|---|
| `~/.claude/skills` | 任何專案 |
| `deck.json` 的 `projectRoots`（預設 `D:/*`）底下各專案的 `.claude/skills` | 限該專案 |
| 用 `/plugin install` 裝的外掛（讀 `~/.claude/plugins/installed_plugins.json`） | 任何專案；指令會帶外掛名稱，例如 `/i-have-adhd:i-have-adhd` |

不列入：桌面版內建的外掛（anthropic-skills、pdf-viewer 等）、Claude Code 內建指令，以及沒有 `SKILL.md` 的資料夾（例如 `~/.claude/skills/_shared`）。

專案放在別的磁碟或資料夾，就把路徑加進 `deck.json` 的 `projectRoots`。路徑可以用 `*`，例如 `C:/work/*`。

## 檔案

| 檔案 | 用途 |
|---|---|
| `index.html` | 網站本體 |
| `skills-data.js` | 網站資料，由腳本產生，不要手改 |
| `deck.json` | 掃描路徑、分類、中文說明 |
| `sync-skills.mjs` | 同步腳本 |
| `skills/multi-session-opord/` | 自製 skill 的原始檔備份；這台電腦沒裝，所以不在清單上 |

## 清單

<!-- skills:start -->

共 174 個（手動 1、自動 173），2026-12-22 同步。這一段由 `sync-skills.mjs` 產生，不要手動修改。

### 開工前（4）

| 指令 | 觸發 | 範圍 | 用途 | 來源 |
|---|---|---|---|---|
| `/fe-issue` | 自動 | 任何專案 | 把 PM 需求 Issue 轉成前端技術 Issue 草稿。 | 手動放置 |
| `/fe-arch` | 自動 | 任何專案 | 前端專案的檔案與目錄放置規則。 | 手動放置 |
| `/brainstorming` | 自動 | 任何專案 | 動手前先釐清需求與設計，經討論並取得你同意後才實作。 | 手動放置 |
| `/writing-plans` | 自動 | 任何專案 | 有規格的多步驟任務，動手前先寫成可照做的實作計畫。 | 手動放置 |

### 寫程式時（13）

| 指令 | 觸發 | 範圍 | 用途 | 來源 |
|---|---|---|---|---|
| `/executing-plans` | 自動 | 任何專案 | 在目前 session 自己逐項執行實作計畫，最後做一次整體審查。 | 手動放置 |
| `/impeccable` | 自動 | 任何專案 | 設計、審查與打磨前端介面：版面、排版、配色、動效與無障礙。 | 手動放置 |
| `/test-driven-development` | 自動 | 任何專案 | 先寫會失敗的測試並看它失敗，再寫最少的程式碼讓它通過。 | 手動放置 |
| `/ui-ux-pro-max` | 自動 | 任何專案 | 查詢 UI/UX 風格、配色、字體與規範，用來設計與檢查介面。 | 手動放置 |
| `/developing-with-streamlit` | 自動 | 任何專案 | 所有 Streamlit 工作：建立、修改、除錯、美化、主題、效能與部署，也含自訂元件；依已安裝版本載入對應文件。 | 手動放置 |
| `/dwg-to-revit-shell` | 自動 | 任何專案 | 只有 DWG 時，建立 Revit 建築外殼草模（樓層、柱、牆、板、梁、門、樓梯等）的流程與 Dynamo 腳本。 | 手動放置 |
| `/design` | 自動 | 任何專案 | 綜合設計 skill：品牌識別、Logo、CIP 企業識別、圖示、橫幅、社群圖與 HTML 簡報。 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |
| `/design-system` | 自動 | 任何專案 | 三層 design token（primitive→semantic→component）、CSS 變數、間距與字級尺度、元件規格。 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |
| `/ui-styling` | 自動 | 任何專案 | 用 shadcn/ui（Radix + Tailwind）與 Tailwind CSS 做無障礙介面、主題與深色模式。 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |
| `/banner-design` | 自動 | 任何專案 | 設計社群、廣告、網站主視覺與印刷用橫幅，提供多種美術方向。 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |
| `/taste-skill` | 自動 | 任何專案 | 反「AI 味」的前端 skill（tasteskill 2.5.1）：平實文案、一屏一段、真實照片與產品 UI，並在瀏覽器中檢查。 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) |
| `/clone-website` | 自動 | 任何專案 | 把現有網頁重建成可在本機運作的程式碼，還原內容、素材、響應式版面與互動。 | [JCodesMore/ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) |
| `/scroll-world` | 自動 | 任何專案 | 用 Higgsfield 生成場景與運鏡，做出捲動時鏡頭連續飛越的 3D 世界著陸頁。 | [oso95/scroll-world](https://github.com/oso95/scroll-world) |

### 交付前（6）

| 指令 | 觸發 | 範圍 | 用途 | 來源 |
|---|---|---|---|---|
| `/fe-code-review` | 自動 | 任何專案 | 用規格、標準兩軸審查前端變更，串接內建 /code-review。 | 手動放置 |
| `/agent-browser` | 自動 | 任何專案 | 用 CLI 操作網頁：開頁面、填表單、點按鈕、截圖、擷取資料。 | 手動放置 |
| `/receiving-code-review` | 自動 | 任何專案 | 收到 code review 意見時先驗證再實作，不盲目照單全收。 | 手動放置 |
| `/requesting-code-review` | 自動 | 任何專案 | 完成任務或 merge 前，派 reviewer 檢查成果是否符合需求。 | 手動放置 |
| `/verification-before-completion` | 自動 | 任何專案 | 宣稱完成、修好或通過之前，先實際跑驗證指令並看到結果。 | 手動放置 |
| `/autocad-batch-plot-pdf` | 自動 | 任何專案 | 用 AutoCAD 的 accoreconsole 批次把資料夾內所有 DWG 出成 PDF，沿用每張圖已存好的版面設定。 | 手動放置 |

### MR 與發版（4）

| 指令 | 觸發 | 範圍 | 用途 | 來源 |
|---|---|---|---|---|
| `/fe-mr-generator` | 自動 | 任何專案 | 產生 Merge Request 的標題與描述。 | 手動放置 |
| `/fe-mr-review` | 自動 | 任何專案 | AI 先審 GitLab MR，列出要人工確認的項目；也能分析並回覆 review comment。 | 手動放置 |
| `/changelog-generator` | 自動 | 任何專案 | 把 git commit 整理成使用者看得懂的更新說明。 | 手動放置 |
| `/archify-pr` | 自動 | 任何專案 | 用架構、流程、序列等圖解說明 git 分支、diff、GitHub PR 或 GitLab MR 的變更。 | [tt-a1i/archify](https://github.com/tt-a1i/archify) |

### AI 工具開發（6）

| 指令 | 觸發 | 範圍 | 用途 | 來源 |
|---|---|---|---|---|
| `/mcp-builder` | 自動 | 任何專案 | 打造 MCP server 的指南，讓 LLM 透過工具串接外部服務。 | 手動放置 |
| `/prompt-engineering` | 自動 | 任何專案 | 寫 prompt 的技巧：優化提示、改善 LLM 輸出、設計可重用的 prompt 範本。 | 手動放置 |
| `/book-to-skill` | 自動 | 任何專案 | 把書或文件（PDF、EPUB 等）轉成 skill，萃取其中的框架與原則。 | [virgiliojr94/book-to-skill](https://github.com/virgiliojr94/book-to-skill) |
| `/writing-skills` | 自動 | 任何專案 | 建立、修改 skill，並在部署前驗證它真的有效。 | 手動放置 |
| `/gen-image` | 自動 | 任何專案 | 用 gen_comfy.py（本機 ComfyUI、SDXL）從文字提示產生圖片。 | 手動放置 |
| `/hf-cli` | 自動 | 任何專案 | Hugging Face Hub 指令列 hf：下載、上傳與管理模型、資料集、Space、bucket、repo、論文、jobs 等。 | 手動放置 |

### 對話設定（2）

| 指令 | 觸發 | 範圍 | 用途 | 來源 |
|---|---|---|---|---|
| `/i-have-adhd` | 手動 | 任何專案 | 把回覆改成 ADHD 友善的形狀：先給下一步、多步驟編號、每輪重述進度。 | 手動放置 |
| `/using-superpowers` | 自動 | 任何專案 | 對話開始時先確立規則：只要有 skill 可能適用，回答前先呼叫它。 | 手動放置 |

### 架構與模組設計（1）

| 指令 | 觸發 | 範圍 | 用途 | 來源 |
|---|---|---|---|---|
| `/archify` | 自動 | 任何專案 | 把需求、Mermaid 或程式碼做成可互動的架構、流程、序列、ERD 等 10 類圖表，輸出獨立 HTML；也能分析 repo 架構健康度。 | [tt-a1i/archify](https://github.com/tt-a1i/archify) |

### 除錯與事後檢討（5）

| 指令 | 觸發 | 範圍 | 用途 | 來源 |
|---|---|---|---|---|
| `/diagnosing-superpowers` | 自動 | 任何專案 | 分析 superpowers session 哪裡出錯，每項發現附上紀錄出處。 | 手動放置 |
| `/systematic-debugging` | 自動 | 任何專案 | 遇到 bug 或測試失敗，先查出根因再修，沒查完不提修正。 | 手動放置 |
| `/autocad-command-line-white-bar` | 自動 | 任何專案 | AutoCAD（MEP 2027）圖面中間出現全寬白條、拖不動，或命令列不見了的固定排查與修法。 | 手動放置 |
| `/revit-display-driver-error` | 自動 | 任何專案 | Revit 跳出「發生視訊驅動程式錯誤」後關閉的排查與修法：先查事件記錄找出是哪張顯示卡逾時，再指定高效能 GPU、更新 Intel 內顯驅動。 | 手動放置 |
| `/navisworks-model-not-visible` | 自動 | 任何專案 | Navisworks 附加或匯入 .nwc/.nwd/.nwf 後看不到模型、位置飄走的固定排查流程。 | 手動放置 |

### 多代理協作與交接（4）

| 指令 | 觸發 | 範圍 | 用途 | 來源 |
|---|---|---|---|---|
| `/dispatching-parallel-agents` | 自動 | 任何專案 | 兩個以上互不相依的任務，各派一個 agent 同時處理再整合。 | 手動放置 |
| `/finishing-a-development-branch` | 自動 | 任何專案 | 測試通過後，列出合併、發 PR、保留等選項並收尾分支。 | 手動放置 |
| `/subagent-driven-development` | 自動 | 任何專案 | 執行計畫時每項任務派新 subagent，逐項審查，最後整體審查。 | 手動放置 |
| `/using-git-worktrees` | 自動 | 任何專案 | 開始功能開發前先確認有隔離工作區，沒有就建立 git worktree。 | 手動放置 |

### 寫作與文件（2）

| 指令 | 觸發 | 範圍 | 用途 | 來源 |
|---|---|---|---|---|
| `/diagram-design` | 自動 | 任何專案 | 做品牌風格的圖表：架構圖、流程圖、時序圖、ER、時間軸、泳道、甘特、桑基、圖表等，輸出 HTML／SVG／PNG。 | 手動放置 |
| `/brand` | 自動 | 任何專案 | 品牌聲調、視覺識別、訊息架構與素材管理，確保品牌一致性。 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |

### 影片與動畫製作（33）

| 指令 | 觸發 | 範圍 | 用途 | 來源 |
|---|---|---|---|---|
| `/hyperframes` | 自動 | 任何專案 | 用 HyperFrames（HTML 轉影片）製作、編輯、動畫與渲染任何影片的入口：發表影片、說明片、音樂影片、圖表、字卡、字幕。 | 手動放置 |
| `/hyperframes-cli` | 自動 | 任何專案 | HyperFrames 指令列工具用法：建立專案、檢查、預覽、剪時間軸、本機或雲端渲染、發佈，以及建置或渲染失敗時的排除。 | 手動放置 |
| `/hyperframes-registry` | 自動 | 任何專案 | 約 450 個現成的 HyperFrames 區塊與元件（轉場、疊圖、標題、動態文字、字幕、圖表、地圖、3D、運鏡），安裝後可直接編輯。 | 手動放置 |
| `/media-use` | 自動 | 任何專案 | 為 HyperFrames 影片取得或製作素材：音樂、音效、圖片、圖示、標誌、旁白、虛擬人物、轉錄、去背、調色，並混音。 | 手動放置 |
| `/figma` | 自動 | 任何專案 | 把 Figma 帶進 HyperFrames 影片：輸出素材、品牌 token、元件，並把畫格重建成動態。 | 手動放置 |
| `/slideshow` | 自動 | 任何專案 | 用 HyperFrames 做可現場簡報的投影片：分段顯示、分支熱點、講者模式與備忘稿，由 hyperframes present 提供。 | 手動放置 |
| `/remotion-to-hyperframes` | 自動 | 任何專案 | 把既有影片程式碼或素材移到 HyperFrames，並逐格比對原片驗證；以 Remotion 為主，也支援 Motion Canvas、Lottie、Three.js、p5.js 等。 | 手動放置 |
| `/blender-explainer-video` | 自動 | 任何專案 | 用 HyperFrames 做 Blender（或其他軟體）的旁白教學短片：分鏡、HTML 場景、中文旁白、燒入字幕與背景音樂，輸出 MP4。 | 手動放置 |
| `/video-shotcraft` | 自動 | 任何專案 | 用鏡頭配方卡與已驗收模板，做電影感產品影片：Remotion、真實頁面截圖、2.5D 運鏡、節奏卡點與聲音設計。 | 手動放置 |
| `/canopy-part-title` | 自動 | 任何專案 | HyperFrames 動畫區塊：樹葉掃過畫面並分開，露出標題。1920×1080、12 秒。 | 手動放置 |
| `/code-slice-hero` | 自動 | 任何專案 | HyperFrames 動畫區塊：拼貼式標題逐格翻轉，在深度場掃過時露出後方標題。1920×1080、8 秒。 | 手動放置 |
| `/cuboid-carousel` | 自動 | 任何專案 | HyperFrames 動畫區塊：一串倒角方塊隨行進波移動，做成內容輪播。1920×1080、約 6.7 秒。 | 手動放置 |
| `/frost-sequence-camera-orbit` | 自動 | 任何專案 | HyperFrames 動畫區塊：鏡頭環繞冰晶標誌，標誌碎裂後重組為兩段文字再淡出。1920×1080、22.5 秒。 | 手動放置 |
| `/glass-shard-title` | 自動 | 任何專案 | HyperFrames 動畫區塊：玻璃碎片穿過霧氣飛入，拼成標題。1920×1080、約 12 秒。 | 手動放置 |
| `/orbit-card` | 自動 | 任何專案 | HyperFrames 動畫區塊：單張功能卡片沿已核可的 Blender 運鏡環繞點陣球體。1920×1080、10 秒。 | 手動放置 |
| `/wireframe-portal-title` | 自動 | 任何專案 | HyperFrames 動畫區塊：線框傳送門炸開、標題穿出，字母再換成第二句。1920×1080、8 秒。 | 手動放置 |
| `/remotion-best-practices` | 自動 | 任何專案 | Remotion 各項 skill 的總入口，依需求導向對應的子 skill。 | 手動放置 |
| `/remotion-create` | 自動 | 任何專案 | 建立新的 Remotion 影片專案。 | 手動放置 |
| `/remotion-markup` | 自動 | 任何專案 | Remotion 的內容、動畫與特效最佳做法。 | 手動放置 |
| `/remotion-captions` | 自動 | 任何專案 | Remotion 的字幕：轉錄、顯示與動畫。 | 手動放置 |
| `/remotion-maps` | 自動 | 任何專案 | Remotion 的地圖動畫知識。 | 手動放置 |
| `/remotion-multimedia` | 自動 | 任何專案 | 在 Remotion 中用 Mediabunny 處理多媒體。 | 手動放置 |
| `/remotion-interactivity` | 自動 | 任何專案 | 規劃 Remotion 的標記結構，讓影片能被互動操作。 | 手動放置 |
| `/remotion-saas` | 自動 | 任何專案 | 用 Remotion 打造應用程式。 | 手動放置 |
| `/remotion-studio` | 自動 | 任何專案 | 預覽 Remotion 影片（Studio）。 | 手動放置 |
| `/remotion-render` | 自動 | 任何專案 | 匯出（渲染）Remotion 影片。 | 手動放置 |
| `/remotion-docs` | 自動 | 任何專案 | 搜尋 Remotion 官方文件。 | 手動放置 |
| `/remotion-upgrade` | 自動 | 任何專案 | 升級 Remotion 與相關套件。 | 手動放置 |
| `/slides` | 自動 | 任何專案 | 用 Chart.js 與 design token 做策略型 HTML 簡報，含文案公式與簡報結構建議。 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |
| `/frontend-slides` | 自動 | 任何專案 | 從零或由 PPT／PPTX 轉換，做出動畫豐富的單一 HTML 簡報，用視覺探索幫你選風格。 | [zarazhangrui/frontend-slides](https://github.com/zarazhangrui/frontend-slides) |
| `/3d-construction-sequence` | 自動 | 任何專案 | 讓現有的 Three.js 建築或設備模型從結構線框逐步組裝成完成實體，可重播。 | 手動放置 |
| `/3d-survey-scan` | 自動 | 任何專案 | 在現有 Three.js 場景加上可重播的掃描光波，沿模型邊線掃過建築、地形或水面。 | 手動放置 |
| `/review-video-scenes` | 自動 | 任何專案 | 檢查影片剪輯、粗剪與教學片，找出贅詞、AI 味、不實宣稱、低解析度、畫面重疊等問題，列出附時間碼的修正清單。 | 手動放置 |

### 專案知識庫（7）

| 指令 | 觸發 | 範圍 | 用途 | 來源 |
|---|---|---|---|---|
| `/er4-appendix-c-utility-routing` | 自動 | 任何專案 | 汐東捷運業主需求書附錄 C：管線佈設與共同管架施作原則查詢。 | 手動放置 |
| `/scada-basecom-evidence-audit` | 自動 | 任何專案 | 汐東／基隆 SCADA 文件盤點、證據分層與待確認事項查詢。 | 手動放置 |
| `/scada-xdmrt-tk01` | 自動 | 任何專案 | 汐止東湖線 SCADA 送審文件查詢：主控台、設備規格、EMC、電纜光纖。 | 手動放置 |
| `/bim-meeting-minutes` | 自動 | 任何專案 | 把 Whisper 逐字稿整理成 BIM／SCADA 會議紀錄（完整查核版與內部傳閱精簡版），含專有名詞修正、轉 PDF、同步到會議紀錄資料夾。 | 手動放置 |
| `/meeting-minutes-template` | 自動 | 任何專案 | 從逐字稿產生會議紀錄 docx，一律套用 MINUTES_TEMPLATE 範本的樣式與多層級編號。 | 手動放置 |
| `/xdmrt-pullbox-requirements` | 自動 | 任何專案 | 汐東捷運 SCADA 拉線箱規範查核：連續彎頭數、導線管尺寸、彎曲半徑、箱體材質與 IP、檢修空間、接地、標示，並可追溯原始 PDF 頁碼。 | 手動放置 |
| `/scada-upload-register` | 自動 | 任何專案 | 依 SharePoint 截圖更新各站「上傳檔案登記表.xlsx」，含時間換算與版次小寫規則。 | 手動放置 |

### 資安測試流程與回報（20）

| 指令 | 觸發 | 範圍 | 用途 | 來源 |
|---|---|---|---|---|
| `/grill-me` | 自動 | 任何專案 | 資安測試開工前的訪談：一次問一題，把範圍、目標、時間與停止條件問到完整，再產出 scope.md。 | 手動放置 |
| `/bb-methodology` | 自動 | 任何專案 | 漏洞賞金的總流程：五階段工作法加上思考框架，依目前階段導向其他 skill。 | 手動放置 |
| `/bug-bounty` | 自動 | 任何專案 | 從偵察、範圍確認、漏洞測試、驗證到撰寫回報，引導整個漏洞賞金任務。 | 手動放置 |
| `/bb-local-toolkit` | 自動 | 任何專案 | 完整漏洞賞金流程，另附本機工具、字典檔與 repo 的路徑。 | 手動放置 |
| `/redteam-mindset` | 自動 | 任何專案 | 紅隊演練的操作紀律與心態修正，避免太早放棄或誤撤發現。 | 手動放置 |
| `/osint-methodology` | 自動 | 任何專案 | 規劃並執行授權範圍內的公開情報蒐集：資產擴展、身分對應、曝險分析與回報。 | 手動放置 |
| `/offensive-osint` | 自動 | 任何專案 | 外部偵察的實作工具箱：探測指令、字典檔、正規表示式與搜尋語法。 | 手動放置 |
| `/web2-recon` | 自動 | 任何專案 | 網站偵察流程：子網域列舉、存活主機、網址爬取、目錄探測、JS 分析與持續監控。 | 手動放置 |
| `/recon-scope-triage` | 自動 | 任何專案 | 測試前先判斷偵察結果的歸屬，把目標真正的資產和同名公司的雜訊分開。 | 手動放置 |
| `/supply-chain-attack-recon` | 自動 | 任何專案 | 從外部辨識軟體供應鏈風險：相依套件混淆、套件搶名、CI/CD 與映像檔曝露。只做偵察與辨識。 | 手動放置 |
| `/security-arsenal` | 自動 | 任何專案 | 各類漏洞的測試 payload、繞過對照表與字典檔速查。 | 手動放置 |
| `/exploit-research` | 自動 | 任何專案 | 把弱點掃描與 CVE 結果轉成有範圍限制、可運作的驗證，並排除誤報。 | 手動放置 |
| `/exploit-completion` | 自動 | 任何專案 | 把單一漏洞驗證做到有證據為止：追完每個轉址、逐次比對回應與預期結果。 | 手動放置 |
| `/triage-validation` | 自動 | 任何專案 | 寫報告前用 7 個問題與提交前關卡檢查發現是否成立，附 CVSS 與嚴重度判斷。 | 手動放置 |
| `/evidence-hygiene` | 自動 | 任何專案 | 漏洞證據的擷取與遮蔽規範：Cookie、個資與 HAR 檔要怎麼處理。 | 手動放置 |
| `/report-writing` | 自動 | 任何專案 | 撰寫漏洞賞金報告：範本、標題與影響寫法、CVSS 3.1 評分與提交前清單。 | 手動放置 |
| `/bugcrowd-reporting` | 自動 | 任何專案 | Bugcrowd 專用回報技巧：VRT 分類選擇、嚴重度調整說明與範圍爭議回覆。 | 手動放置 |
| `/redteam-report-template` | 自動 | 任何專案 | 給客戶看的紅隊報告格式：觀察、說明、影響、建議與 PoC。 | 手動放置 |
| `/regression-hunting` | 自動 | 任何專案 | 重測舊目標時比對前後快照，只看新增或變動的部分。 | 手動放置 |
| `/mid-engagement-ir-detection` | 自動 | 任何專案 | 偵測演練期間客戶的修補、外部攻擊者活動與安全狀態變化，並整理成可交付的發現。 | 手動放置 |

### 漏洞檢測（58）

| 指令 | 觸發 | 範圍 | 用途 | 來源 |
|---|---|---|---|---|
| `/hunt-dispatch` | 自動 | 任何專案 | /hunt 的載入器：辨識目標技術，載入對應的測試 skill 組合。 | 手動放置 |
| `/hunt-api-misconfig` | 自動 | 任何專案 | 檢查 API 設定錯誤：大量賦值、原型污染、HTTP 方法竄改。 | 手動放置 |
| `/hunt-aspnet` | 自動 | 任何專案 | 檢查 ASP.NET 專屬問題：ViewState、machineKey、trace.axd 與錯誤頁洩漏。 | 手動放置 |
| `/hunt-ato` | 自動 | 任何專案 | 檢查帳號接管的 9 種途徑與串連方式。 | 手動放置 |
| `/hunt-auth-bypass` | 自動 | 任何專案 | 檢查登入驗證繞過，含 SAML、SSO 與 JWT 的公開案例。 | 手動放置 |
| `/hunt-brute-force` | 自動 | 任何專案 | 檢查速率限制缺失或過弱：登入、OTP、重設 token 與帳號列舉。 | 手動放置 |
| `/hunt-business-logic` | 自動 | 任何專案 | 檢查商業邏輯漏洞：優惠券疊用、負數數量、價格竄改等。 | 手動放置 |
| `/hunt-cache-poison` | 自動 | 任何專案 | 檢查網頁快取污染與快取欺騙。 | 手動放置 |
| `/hunt-captcha-bypass` | 自動 | 任何專案 | 檢查 CAPTCHA 是否能被省略、重放或繞過，共 6 種模式。 | 手動放置 |
| `/hunt-cicd` | 自動 | 任何專案 | 檢查 CI/CD 漏洞：GitHub Actions 注入、自架 runner、OIDC、Jenkins 與 Terraform state。 | 手動放置 |
| `/hunt-clickjacking` | 自動 | 任何專案 | 檢查點擊劫持，並在真實瀏覽器證明敏感操作可被內嵌觸發。 | 手動放置 |
| `/hunt-cloud-misconfig` | 自動 | 任何專案 | 檢查雲端設定錯誤：公開儲存桶、Lambda、快照與外洩憑證。 | 手動放置 |
| `/hunt-cors` | 自動 | 任何專案 | 檢查 CORS 設定錯誤，並證明能跨來源讀到需登入的敏感資料。 | 手動放置 |
| `/hunt-csrf` | 自動 | 任何專案 | 檢查 CSRF，含 SameSite、GraphQL 與 OAuth state 等新型變化。 | 手動放置 |
| `/hunt-deserialization` | 自動 | 任何專案 | 檢查不安全的反序列化：Java、PHP、Python、.NET、Ruby。 | 手動放置 |
| `/hunt-dom` | 自動 | 任何專案 | 檢查前端 DOM 漏洞：DOM Clobbering、postMessage、Service Worker、CSS 注入。 | 手動放置 |
| `/hunt-exceptional-conditions` | 自動 | 任何專案 | 送出異常輸入，檢查系統是否錯誤放行或洩漏內部資訊。 | 手動放置 |
| `/hunt-file-upload` | 自動 | 任何專案 | 檢查檔案上傳漏洞：副檔名與檔頭繞過、SVG／DOCX 內嵌攻擊、路徑穿越。 | 手動放置 |
| `/hunt-fintech-graphql` | 自動 | 任何專案 | 檢查金融類 GraphQL：資金操作、帳本查詢越權、精度與重複扣付問題。 | 手動放置 |
| `/hunt-forgot-password` | 自動 | 任何專案 | 檢查忘記密碼與帳號救援流程的 5 種缺陷。 | 手動放置 |
| `/hunt-graphql` | 自動 | 任何專案 | 檢查 GraphQL 越權、SSRF、批次查詢與欄位層級授權缺失。 | 手動放置 |
| `/hunt-grpc` | 自動 | 任何專案 | 檢查 gRPC：反射列舉、缺少驗證、明文傳輸與轉碼注入。 | 手動放置 |
| `/hunt-host-header` | 自動 | 任何專案 | 檢查 Host 標頭注入：重設密碼連結污染、快取污染與路由型 SSRF。 | 手動放置 |
| `/hunt-html-injection` | 自動 | 任何專案 | 檢查 HTML 注入：可插入標籤但不一定能執行 JavaScript。 | 手動放置 |
| `/hunt-http-smuggling` | 自動 | 任何專案 | 檢查 HTTP 請求走私：CL.TE、TE.CL 與 HTTP/2 降級。 | 手動放置 |
| `/hunt-idor` | 自動 | 任何專案 | 檢查 IDOR：改動物件 ID 就能存取他人資料，整理自 39 份公開報告。 | 手動放置 |
| `/hunt-jwt-crypto` | 自動 | 任何專案 | 檢查 JWT 簽章缺陷：alg:none、金鑰混淆與 kid／jku 注入。 | 手動放置 |
| `/hunt-k8s` | 自動 | 任何專案 | 檢查 Kubernetes 與 Docker：匿名存取、kubelet、etcd、RBAC 與容器逃逸。 | 手動放置 |
| `/hunt-laravel` | 自動 | 任何專案 | 檢查 Laravel 專屬問題：除錯模式、Telescope、Ignition 與 .env 外洩。 | 手動放置 |
| `/hunt-ldap` | 自動 | 任何專案 | 檢查 LDAP 與 XPath 注入。 | 手動放置 |
| `/hunt-lfi` | 自動 | 任何專案 | 檢查本機／遠端檔案引入與路徑穿越。 | 手動放置 |
| `/hunt-llm-ai` | 自動 | 任何專案 | 檢查 LLM／AI 功能：提示注入、間接注入、工具濫用與資料外洩。 | 手動放置 |
| `/hunt-mfa-bypass` | 自動 | 任何專案 | 檢查 MFA／2FA 繞過的 7 種模式。 | 手動放置 |
| `/hunt-misc` | 自動 | 任何專案 | 其他不屬於特定類別的漏洞，整理自公開報告。 | 手動放置 |
| `/hunt-nextjs` | 自動 | 任何專案 | 檢查 Next.js 專屬問題：Server Actions、Middleware 繞過、圖片最佳化 SSRF。 | 手動放置 |
| `/hunt-nodejs` | 自動 | 任何專案 | 檢查 Node.js 專屬問題：原型污染、指令注入、範本引擎與路徑穿越。 | 手動放置 |
| `/hunt-nosqli` | 自動 | 任何專案 | 檢查 NoSQL 注入：MongoDB、CouchDB、Redis。 | 手動放置 |
| `/hunt-ntlm-info` | 自動 | 任何專案 | 檢查 NTLM 驗證回應是否洩漏內部網域與主機名稱。 | 手動放置 |
| `/hunt-oauth` | 自動 | 任何專案 | 檢查 OAuth 漏洞，整理自 22 份公開報告。 | 手動放置 |
| `/hunt-open-redirect` | 自動 | 任何專案 | 檢查開放式轉址，以及串連 OAuth token 竊取的影響。 | 手動放置 |
| `/hunt-race-condition` | 自動 | 任何專案 | 檢查競態條件：重複兌換、重複扣款與 OTP 驗證競爭。 | 手動放置 |
| `/hunt-rag-vector` | 自動 | 任何專案 | 檢查 RAG 向量資料庫：語料污染、跨租戶查詢與來源資料外洩。 | 手動放置 |
| `/hunt-rce` | 自動 | 任何專案 | 檢查遠端程式碼執行，整理自 87 份公開報告。 | 手動放置 |
| `/hunt-saml` | 自動 | 任何專案 | 檢查 SAML／SSO：簽章包裝、簽章移除、NameID 註解注入等。 | 手動放置 |
| `/hunt-session` | 自動 | 任何專案 | 檢查 session 管理：固定攻擊、登出後未失效、Cookie 屬性與 refresh token。 | 手動放置 |
| `/hunt-shadow-api` | 自動 | 任何專案 | 找出舊版、未記錄或遺忘的 API，並比對新舊版本的防護差異。 | 手動放置 |
| `/hunt-sharepoint` | 自動 | 任何專案 | 檢查自架 SharePoint Server：版本洩漏、舊版登入端點與已知 CVE。 | 手動放置 |
| `/hunt-source-leak` | 自動 | 任何專案 | 檢查原始碼與建置產物外洩：source map、.git、.env、Swagger 與 JS 內的機密。 | 手動放置 |
| `/hunt-spa-api` | 自動 | 任何專案 | 從 SPA 的公開 JS 找出後端 API，再檢查是否缺少授權。 | 手動放置 |
| `/hunt-springboot` | 自動 | 任何專案 | 檢查 Spring Boot 專屬問題：Actuator、SpEL、H2 console、Spring4Shell。 | 手動放置 |
| `/hunt-sqli` | 自動 | 任何專案 | 檢查 SQL 注入，含 ORM、二階注入與時間盲注，整理自 29 份公開報告。 | 手動放置 |
| `/hunt-ssrf` | 自動 | 任何專案 | 檢查 SSRF，含雲端 metadata、DNS rebinding 等案例，整理自 34 份公開報告。 | 手動放置 |
| `/hunt-ssti` | 自動 | 任何專案 | 檢查伺服器端範本注入：Jinja2、Twig、Freemarker、ERB 等。 | 手動放置 |
| `/hunt-subdomain` | 自動 | 任何專案 | 檢查子網域接管，含 Azure、Zendesk、Vercel、Fastly、S3 等服務特徵。 | 手動放置 |
| `/hunt-tls-network` | 自動 | 任何專案 | 檢查 TLS、DNS 與郵件網域設定：HSTS、憑證、SPF／DKIM／DMARC、AXFR。 | 手動放置 |
| `/hunt-websocket` | 自動 | 任何專案 | 檢查 WebSocket：跨站劫持、Origin 驗證、訊息層授權。 | 手動放置 |
| `/hunt-xss` | 自動 | 任何專案 | 檢查 XSS，整理自 29 份公開報告。 | 手動放置 |
| `/hunt-xxe` | 自動 | 任何專案 | 檢查 XXE，含 SVG、Office 文件、SOAP、SAML 與盲測。 | 手動放置 |

### 平台與專項資安測試（9）

| 指令 | 觸發 | 範圍 | 用途 | 來源 |
|---|---|---|---|---|
| `/apk-redteam-pipeline` | 自動 | 任何專案 | Android APK 安全測試流程：取得 APK、反編譯、搜尋機密、列舉匯出元件與 Frida 動態分析。 | 手動放置 |
| `/ios-redteam-pipeline` | 自動 | 任何專案 | iOS App 安全測試流程：取得 IPA、靜態分析、機密擷取、憑證綁定與 URL scheme 檢查。 | 手動放置 |
| `/cloud-iam-deep` | 自動 | 任何專案 | AWS、Azure、GCP 的 IAM 權限分析與外部攻擊路徑。 | 手動放置 |
| `/m365-entra-attack` | 自動 | 任何專案 | Microsoft 365／Entra ID 的紅隊測試：帳號列舉、鎖定機制、條件式存取與登入流程。 | 手動放置 |
| `/okta-attack` | 自動 | 任何專案 | 以 Okta 為身分提供者的紅隊測試：租戶探查、驗證流程、MFA 與管理 API。 | 手動放置 |
| `/enterprise-vpn-attack` | 自動 | 任何專案 | 企業 SSL VPN 與遠端存取設備的版本辨識、CVE 對照與設定曝露檢查。 | 手動放置 |
| `/vmware-vcenter-attack` | 自動 | 任何專案 | VMware vSphere／vCenter 的版本辨識、重大 CVE 與設定曝露檢查。 | 手動放置 |
| `/web3-audit` | 自動 | 任何專案 | 智慧合約安全稽核：10 類 DeFi 漏洞、搜尋模式與 Foundry PoC 範本。 | 手動放置 |
| `/meme-coin-audit` | 自動 | 任何專案 | 迷因幣與代幣安全稽核：貔貅盤、隱藏增發、流動性抽走與 Solana 代幣權限。 | 手動放置 |

<!-- skills:end -->
