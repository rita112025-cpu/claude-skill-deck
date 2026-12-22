// 由 sync-skills.mjs 產生，不要手動修改。
window.SKILL_DECK = {
  "generatedAt": "2026-12-22",
  "skills": [
    {
      "name": "fe-issue",
      "category": "plan",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "把 PM 需求 Issue 轉成前端技術 Issue 草稿。",
      "when": "貼上 PM issue，或說「需求怎麼拆」「開發任務規劃」時啟動。給 GitLab Issue 網址會自動抓內容。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "fe-arch",
      "category": "plan",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "前端專案的檔案與目錄放置規則。",
      "when": "新增元件、API、hook、頁面，或問「這個檔案該放哪」「要不要抽共用」時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "brainstorming",
      "category": "plan",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "動手前先釐清需求與設計，經討論並取得你同意後才實作。",
      "when": "做新功能、蓋元件、加功能或改行為之前啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "writing-plans",
      "category": "plan",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "有規格的多步驟任務，動手前先寫成可照做的實作計畫。",
      "when": "",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "executing-plans",
      "category": "build",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "在目前 session 自己逐項執行實作計畫，最後做一次整體審查。",
      "when": "",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "impeccable",
      "category": "build",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "設計、審查與打磨前端介面：版面、排版、配色、動效與無障礙。",
      "when": "設計或改善網站、儀表板、元件、表單等前端介面時使用；純後端不適用。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "Apache 2.0",
      "notes": []
    },
    {
      "name": "test-driven-development",
      "category": "build",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "先寫會失敗的測試並看它失敗，再寫最少的程式碼讓它通過。",
      "when": "",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "ui-ux-pro-max",
      "category": "build",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "查詢 UI/UX 風格、配色、字體與規範，用來設計與檢查介面。",
      "when": "設計、建構、審查或修正頁面、元件、設計系統與無障礙等介面時使用。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "developing-with-streamlit",
      "category": "build",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "所有 Streamlit 工作：建立、修改、除錯、美化、主題、效能與部署，也含自訂元件；依已安裝版本載入對應文件。",
      "when": "只要碰到 Streamlit、st.、app.py、快取、fragment、st.components 時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "dwg-to-revit-shell",
      "category": "build",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "只有 DWG 時，建立 Revit 建築外殼草模（樓層、柱、牆、板、梁、門、樓梯等）的流程與 Dynamo 腳本。",
      "when": "說「只有 dwg 能建 revit 嗎」「用 CAD 平面圖建模」「寫 Dynamo 腳本建牆／柱／梁／板」「DWG 轉 Revit 建築結構」時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "design",
      "category": "build",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "綜合設計 skill：品牌識別、Logo、CIP 企業識別、圖示、橫幅、社群圖與 HTML 簡報。",
      "when": "說「設計 logo」「做 CIP」「產生圖示」「社群圖」「品牌識別」時啟動。Logo 與圖示生成會呼叫 Gemini 等外部 AI 服務。",
      "translated": true,
      "source": "nextlevelbuilder/ui-ux-pro-max-skill",
      "sourceUrl": "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
      "installedAt": "2026-12-01",
      "license": "MIT",
      "notes": []
    },
    {
      "name": "design-system",
      "category": "build",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "三層 design token（primitive→semantic→component）、CSS 變數、間距與字級尺度、元件規格。",
      "when": "說「design token」「設計系統」「元件規格」或要做符合品牌規範的簡報時啟動。",
      "translated": true,
      "source": "nextlevelbuilder/ui-ux-pro-max-skill",
      "sourceUrl": "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
      "installedAt": "2026-12-01",
      "license": "MIT",
      "notes": []
    },
    {
      "name": "ui-styling",
      "category": "build",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "用 shadcn/ui（Radix + Tailwind）與 Tailwind CSS 做無障礙介面、主題與深色模式。",
      "when": "做 UI 元件（對話框、下拉選單、表單、表格）、響應式版面、主題色或深色模式時啟動。",
      "translated": true,
      "source": "nextlevelbuilder/ui-ux-pro-max-skill",
      "sourceUrl": "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
      "installedAt": "2026-12-01",
      "license": "MIT",
      "notes": []
    },
    {
      "name": "banner-design",
      "category": "build",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "設計社群、廣告、網站主視覺與印刷用橫幅，提供多種美術方向。",
      "when": "說「設計橫幅」「做 banner」「FB／IG／YouTube 封面」「網站主視覺」時啟動。",
      "translated": true,
      "source": "nextlevelbuilder/ui-ux-pro-max-skill",
      "sourceUrl": "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
      "installedAt": "2026-12-01",
      "license": "MIT",
      "notes": []
    },
    {
      "name": "taste-skill",
      "category": "build",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "反「AI 味」的前端 skill（tasteskill 2.5.1）：平實文案、一屏一段、真實照片與產品 UI，並在瀏覽器中檢查。",
      "when": "做或改公司、產品、SaaS、AI、遊戲網站與著陸頁，或說頁面「看起來很模板」「像 AI 做的」時啟動。指令名稱是 /design-taste-frontend。",
      "translated": true,
      "source": "Leonxlnx/taste-skill",
      "sourceUrl": "https://github.com/Leonxlnx/taste-skill",
      "installedAt": "2026-12-01",
      "license": "",
      "notes": [
        "SKILL.md 裡的 name 是 design-taste-frontend"
      ]
    },
    {
      "name": "clone-website",
      "category": "build",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "把現有網頁重建成可在本機運作的程式碼，還原內容、素材、響應式版面與互動。",
      "when": "說「複製這個網站」「重建這個頁面」「逆向這個 Framer 網站」時啟動。原本是給 ai-website-cloner-template 專案用的，在其他專案可能不完整。",
      "translated": true,
      "source": "JCodesMore/ai-website-cloner-template",
      "sourceUrl": "https://github.com/JCodesMore/ai-website-cloner-template",
      "installedAt": "2026-12-01",
      "license": "",
      "notes": []
    },
    {
      "name": "scroll-world",
      "category": "build",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "用 Higgsfield 生成場景與運鏡，做出捲動時鏡頭連續飛越的 3D 世界著陸頁。",
      "when": "想要「3D 世界」主視覺、捲動電影感或微縮場景著陸頁時啟動。會用 Monid／Higgsfield 付費生成影片，使用前先確認費用。",
      "translated": true,
      "source": "oso95/scroll-world",
      "sourceUrl": "https://github.com/oso95/scroll-world",
      "installedAt": "2026-12-01",
      "license": "",
      "notes": []
    },
    {
      "name": "fe-code-review",
      "category": "verify",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "用規格、標準兩軸審查前端變更，串接內建 /code-review。",
      "when": "說 review、「幫我看一下這個 branch」，或想知道改動會影響到哪裡時啟動。會追 diff 以外的呼叫點副作用。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "agent-browser",
      "category": "verify",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "用 CLI 操作網頁：開頁面、填表單、點按鈕、截圖、擷取資料。",
      "when": "需要與網站互動、測試網頁應用，或自動化瀏覽器任務時使用。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "receiving-code-review",
      "category": "verify",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "收到 code review 意見時先驗證再實作，不盲目照單全收。",
      "when": "",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "requesting-code-review",
      "category": "verify",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "完成任務或 merge 前，派 reviewer 檢查成果是否符合需求。",
      "when": "",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "verification-before-completion",
      "category": "verify",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "宣稱完成、修好或通過之前，先實際跑驗證指令並看到結果。",
      "when": "",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "autocad-batch-plot-pdf",
      "category": "verify",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "用 AutoCAD 的 accoreconsole 批次把資料夾內所有 DWG 出成 PDF，沿用每張圖已存好的版面設定。",
      "when": "說「批次出圖」「所有 dwg 出 pdf」「照 XXX.dwg 已設定好的出圖」時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "fe-mr-generator",
      "category": "mr",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "產生 Merge Request 的標題與描述。",
      "when": "說「幫我產 MR 描述」、整理 branch 變更，或開發完成要推 MR 時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "fe-mr-review",
      "category": "mr",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "AI 先審 GitLab MR，列出要人工確認的項目；也能分析並回覆 review comment。",
      "when": "被指派審 MR，或 MR 上有 review 建議要處理時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "changelog-generator",
      "category": "mr",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "把 git commit 整理成使用者看得懂的更新說明。",
      "when": "要發版、寫 CHANGELOG，或整理這段時間改了什麼時啟動。會分類並濾掉技術細節。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "archify-pr",
      "category": "mr",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "用架構、流程、序列等圖解說明 git 分支、diff、GitHub PR 或 GitLab MR 的變更。",
      "when": "要解說分支或 PR／MR 的變更，或 PR 涉及架構、流程、schema 變動時啟動。需要搭配 archify。",
      "translated": true,
      "source": "tt-a1i/archify",
      "sourceUrl": "https://github.com/tt-a1i/archify",
      "installedAt": "2026-12-01",
      "license": "Apache-2.0",
      "notes": []
    },
    {
      "name": "mcp-builder",
      "category": "ai",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "打造 MCP server 的指南，讓 LLM 透過工具串接外部服務。",
      "when": "要寫 MCP server 串接外部 API 時啟動，Python（FastMCP）或 Node／TypeScript（MCP SDK）都適用。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "Complete terms in LICENSE.txt",
      "notes": []
    },
    {
      "name": "prompt-engineering",
      "category": "ai",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "寫 prompt 的技巧：優化提示、改善 LLM 輸出、設計可重用的 prompt 範本。",
      "when": "撰寫 agent 指令、hook、skill、子代理 prompt，或任何跟 LLM 互動的內容時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "book-to-skill",
      "category": "ai",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "把書或文件（PDF、EPUB 等）轉成 skill，萃取其中的框架與原則。",
      "when": "想研讀一份文件、在工作時套用作者的框架，或從檔案建立可重用知識庫時使用。",
      "translated": true,
      "source": "virgiliojr94/book-to-skill",
      "sourceUrl": "https://github.com/virgiliojr94/book-to-skill",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "writing-skills",
      "category": "ai",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "建立、修改 skill，並在部署前驗證它真的有效。",
      "when": "",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "gen-image",
      "category": "ai",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "用 gen_comfy.py（本機 ComfyUI、SDXL）從文字提示產生圖片。",
      "when": "說「用 ComfyUI 生成…」「畫一張…」時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hf-cli",
      "category": "ai",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "Hugging Face Hub 指令列 hf：下載、上傳與管理模型、資料集、Space、bucket、repo、論文、jobs 等。",
      "when": "提到 hf、huggingface，或要處理 Hugging Face 登入、快取、上傳下載時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "i-have-adhd",
      "category": "chat",
      "manual": true,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "把回覆改成 ADHD 友善的形狀：先給下一步、多步驟編號、每輪重述進度。",
      "when": "打指令後整個 session 持續生效，說「stop adhd mode」關閉。這份是手動複製 skill 資料夾，外掛版原有的 always-on hook 開關沒有一併裝上，要用要另外跑 /plugin marketplace add ayghri/i-have-adhd 正式裝成外掛。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "MIT",
      "notes": []
    },
    {
      "name": "using-superpowers",
      "category": "chat",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "對話開始時先確立規則：只要有 skill 可能適用，回答前先呼叫它。",
      "when": "",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "archify",
      "category": "arch",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "把需求、Mermaid 或程式碼做成可互動的架構、流程、序列、ERD 等 10 類圖表，輸出獨立 HTML；也能分析 repo 架構健康度。",
      "when": "說「畫架構圖」「流程圖」「序列圖」「做成一頁說明」，或要分析 repo 耦合與重構範圍時啟動。",
      "translated": true,
      "source": "tt-a1i/archify",
      "sourceUrl": "https://github.com/tt-a1i/archify",
      "installedAt": "2026-12-01",
      "license": "Apache-2.0",
      "notes": []
    },
    {
      "name": "diagnosing-superpowers",
      "category": "debug2",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "分析 superpowers session 哪裡出錯，每項發現附上紀錄出處。",
      "when": "",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "systematic-debugging",
      "category": "debug2",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "遇到 bug 或測試失敗，先查出根因再修，沒查完不提修正。",
      "when": "",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "autocad-command-line-white-bar",
      "category": "debug2",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "AutoCAD（MEP 2027）圖面中間出現全寬白條、拖不動，或命令列不見了的固定排查與修法。",
      "when": "說「AutoCAD 中間有白條拖不動」「命令列不見」「命令列跑到另一個螢幕」「拔外接螢幕後 AutoCAD 畫面怪怪的」時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "revit-display-driver-error",
      "category": "debug2",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "Revit 跳出「發生視訊驅動程式錯誤」後關閉的排查與修法：先查事件記錄找出是哪張顯示卡逾時，再指定高效能 GPU、更新 Intel 內顯驅動。",
      "when": "說「Revit 視訊驅動程式錯誤」「Revit 顯示錯誤後關閉」「Revit 畫面當掉」「顯示卡驅動逾時」時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "navisworks-model-not-visible",
      "category": "debug2",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "Navisworks 附加或匯入 .nwc/.nwd/.nwf 後看不到模型、位置飄走的固定排查流程。",
      "when": "說「匯進 NWC 卻看不到」「匯入模型找不到」「SIG 離 AR 很遠」「附加後位置不對」「模型沒出現在畫面」時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "dispatching-parallel-agents",
      "category": "collab",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "兩個以上互不相依的任務，各派一個 agent 同時處理再整合。",
      "when": "",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "finishing-a-development-branch",
      "category": "collab",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "測試通過後，列出合併、發 PR、保留等選項並收尾分支。",
      "when": "",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "subagent-driven-development",
      "category": "collab",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "執行計畫時每項任務派新 subagent，逐項審查，最後整體審查。",
      "when": "",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "using-git-worktrees",
      "category": "collab",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "開始功能開發前先確認有隔離工作區，沒有就建立 git worktree。",
      "when": "",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "diagram-design",
      "category": "writing",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "做品牌風格的圖表：架構圖、流程圖、時序圖、ER、時間軸、泳道、甘特、桑基、圖表等，輸出 HTML／SVG／PNG。",
      "when": "要畫架構圖、流程圖或各類資訊圖表時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "MIT",
      "notes": []
    },
    {
      "name": "brand",
      "category": "writing",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "品牌聲調、視覺識別、訊息架構與素材管理，確保品牌一致性。",
      "when": "寫品牌內容、定語氣、做行銷素材、檢查是否符合品牌規範或風格指南時啟動。",
      "translated": true,
      "source": "nextlevelbuilder/ui-ux-pro-max-skill",
      "sourceUrl": "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
      "installedAt": "2026-12-01",
      "license": "",
      "notes": []
    },
    {
      "name": "hyperframes",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "用 HyperFrames（HTML 轉影片）製作、編輯、動畫與渲染任何影片的入口：發表影片、說明片、音樂影片、圖表、字卡、字幕。",
      "when": "要做、改或渲染 HyperFrames 影片時，最先讀這個。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hyperframes-cli",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "HyperFrames 指令列工具用法：建立專案、檢查、預覽、剪時間軸、本機或雲端渲染、發佈，以及建置或渲染失敗時的排除。",
      "when": "要跑 hyperframes 指令，或建置、渲染出錯時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hyperframes-registry",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "約 450 個現成的 HyperFrames 區塊與元件（轉場、疊圖、標題、動態文字、字幕、圖表、地圖、3D、運鏡），安裝後可直接編輯。",
      "when": "要做 CRT、glitch、底片顆粒、圖表等具名效果前先查這裡，不要從頭手刻；也用於 hyperframes add 與目錄。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "media-use",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "為 HyperFrames 影片取得或製作素材：音樂、音效、圖片、圖示、標誌、旁白、虛擬人物、轉錄、去背、調色，並混音。",
      "when": "影片需要配樂、旁白、圖片，或畫面偏暗偏灰、想做風格化時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "figma",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "把 Figma 帶進 HyperFrames 影片：輸出素材、品牌 token、元件，並把畫格重建成動態。",
      "when": "貼上 figma.com 連結，或要用某個 Figma 設計、畫格、標誌、品牌做影片時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "slideshow",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "用 HyperFrames 做可現場簡報的投影片：分段顯示、分支熱點、講者模式與備忘稿，由 hyperframes present 提供。",
      "when": "要的是簡報而不是渲染成影片，或想把現有網頁改成簡報時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "remotion-to-hyperframes",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "把既有影片程式碼或素材移到 HyperFrames，並逐格比對原片驗證；以 Remotion 為主，也支援 Motion Canvas、Lottie、Three.js、p5.js 等。",
      "when": "要移植、轉換或重用用其他工具做的影片時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "blender-explainer-video",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "用 HyperFrames 做 Blender（或其他軟體）的旁白教學短片：分鏡、HTML 場景、中文旁白、燒入字幕與背景音樂，輸出 MP4。",
      "when": "要為某個軟體做教學、介紹或操作影片，並用 HyperFrames 渲染時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "video-shotcraft",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "用鏡頭配方卡與已驗收模板，做電影感產品影片：Remotion、真實頁面截圖、2.5D 運鏡、節奏卡點與聲音設計。",
      "when": "要把前端專案或網頁做成產品宣傳片，或點名 Ink Press 模板、鏡頭卡時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "canopy-part-title",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "HyperFrames 動畫區塊：樹葉掃過畫面並分開，露出標題。1920×1080、12 秒。",
      "when": "要這種葉片揭示標題的片頭時使用。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "code-slice-hero",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "HyperFrames 動畫區塊：拼貼式標題逐格翻轉，在深度場掃過時露出後方標題。1920×1080、8 秒。",
      "when": "要逐格翻轉揭示標題的片頭時使用。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "cuboid-carousel",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "HyperFrames 動畫區塊：一串倒角方塊隨行進波移動，做成內容輪播。1920×1080、約 6.7 秒。",
      "when": "要立體方塊輪播展示多段內容時使用。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "frost-sequence-camera-orbit",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "HyperFrames 動畫區塊：鏡頭環繞冰晶標誌，標誌碎裂後重組為兩段文字再淡出。1920×1080、22.5 秒。",
      "when": "要冰碎裂重組的標誌片頭時使用。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "glass-shard-title",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "HyperFrames 動畫區塊：玻璃碎片穿過霧氣飛入，拼成標題。1920×1080、約 12 秒。",
      "when": "要玻璃碎片拼出標題的片頭時使用。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "orbit-card",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "HyperFrames 動畫區塊：單張功能卡片沿已核可的 Blender 運鏡環繞點陣球體。1920×1080、10 秒。",
      "when": "要卡片環繞球體展示單一功能時使用。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "wireframe-portal-title",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "HyperFrames 動畫區塊：線框傳送門炸開、標題穿出，字母再換成第二句。1920×1080、8 秒。",
      "when": "要線框傳送門換字的片頭時使用。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "remotion-best-practices",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "Remotion 各項 skill 的總入口，依需求導向對應的子 skill。",
      "when": "做 Remotion 影片，不確定該用哪個子 skill 時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "remotion-create",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "建立新的 Remotion 影片專案。",
      "when": "要從零開始一支 Remotion 影片時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "remotion-markup",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "Remotion 的內容、動畫與特效最佳做法。",
      "when": "寫 Remotion 場景、動畫、特效時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "remotion-captions",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "Remotion 的字幕：轉錄、顯示與動畫。",
      "when": "要在 Remotion 影片加字幕或做字幕動畫時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "remotion-maps",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "Remotion 的地圖動畫知識。",
      "when": "要在 Remotion 影片做地圖動畫時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "remotion-multimedia",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "在 Remotion 中用 Mediabunny 處理多媒體。",
      "when": "要在 Remotion 讀寫、轉換音訊或影片檔時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "remotion-interactivity",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "規劃 Remotion 的標記結構，讓影片能被互動操作。",
      "when": "要讓 Remotion 內容可互動時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "remotion-saas",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "用 Remotion 打造應用程式。",
      "when": "要做以 Remotion 為核心的 SaaS 或應用時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "remotion-studio",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "預覽 Remotion 影片（Studio）。",
      "when": "要預覽或調整 Remotion 影片時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "remotion-render",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "匯出（渲染）Remotion 影片。",
      "when": "要把 Remotion 影片輸出成檔案時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "remotion-docs",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "搜尋 Remotion 官方文件。",
      "when": "查 Remotion 的 API 或用法時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "remotion-upgrade",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "升級 Remotion 與相關套件。",
      "when": "要升級 Remotion 版本時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "slides",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "用 Chart.js 與 design token 做策略型 HTML 簡報，含文案公式與簡報結構建議。",
      "when": "要做有圖表、講策略或數據的 HTML 簡報時啟動。",
      "translated": true,
      "source": "nextlevelbuilder/ui-ux-pro-max-skill",
      "sourceUrl": "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
      "installedAt": "2026-12-01",
      "license": "",
      "notes": []
    },
    {
      "name": "frontend-slides",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "從零或由 PPT／PPTX 轉換，做出動畫豐富的單一 HTML 簡報，用視覺探索幫你選風格。",
      "when": "說「做簡報」「PPT 轉網頁」「準備演講或提案投影片」時啟動。",
      "translated": true,
      "source": "zarazhangrui/frontend-slides",
      "sourceUrl": "https://github.com/zarazhangrui/frontend-slides",
      "installedAt": "2026-12-01",
      "license": "",
      "notes": []
    },
    {
      "name": "3d-construction-sequence",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "讓現有的 Three.js 建築或設備模型從結構線框逐步組裝成完成實體，可重播。",
      "when": "想做 3D 建造過程、製作工序或分階段重建動畫時啟動。需要已有 Three.js 場景。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "3d-survey-scan",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "在現有 Three.js 場景加上可重播的掃描光波，沿模型邊線掃過建築、地形或水面。",
      "when": "想要青色掃描線、測量掃描效果時啟動。需要已有 Three.js 場景。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "review-video-scenes",
      "category": "video",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查影片剪輯、粗剪與教學片，找出贅詞、AI 味、不實宣稱、低解析度、畫面重疊等問題，列出附時間碼的修正清單。",
      "when": "說「檢查影片」「看粗剪」「審分鏡」時啟動。修改既有場景前會先請你核准。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "er4-appendix-c-utility-routing",
      "category": "kb",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "汐東捷運業主需求書附錄 C：管線佈設與共同管架施作原則查詢。",
      "when": "",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "scada-basecom-evidence-audit",
      "category": "kb",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "汐東／基隆 SCADA 文件盤點、證據分層與待確認事項查詢。",
      "when": "",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "scada-xdmrt-tk01",
      "category": "kb",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "汐止東湖線 SCADA 送審文件查詢：主控台、設備規格、EMC、電纜光纖。",
      "when": "",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "bim-meeting-minutes",
      "category": "kb",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "把 Whisper 逐字稿整理成 BIM／SCADA 會議紀錄（完整查核版與內部傳閱精簡版），含專有名詞修正、轉 PDF、同步到會議紀錄資料夾。",
      "when": "說「整理會議紀錄」「修正逐字稿」「轉 PDF」「精簡成內部傳閱版」時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "meeting-minutes-template",
      "category": "kb",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "從逐字稿產生會議紀錄 docx，一律套用 MINUTES_TEMPLATE 範本的樣式與多層級編號。",
      "when": "說「用逐字稿生成會議紀錄」「套用會議紀錄範本」時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "xdmrt-pullbox-requirements",
      "category": "kb",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "汐東捷運 SCADA 拉線箱規範查核：連續彎頭數、導線管尺寸、彎曲半徑、箱體材質與 IP、檢修空間、接地、標示，並可追溯原始 PDF 頁碼。",
      "when": "查核拉線箱或接線盒設置，或要追溯規範出處與證據層級時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "scada-upload-register",
      "category": "kb",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "依 SharePoint 截圖更新各站「上傳檔案登記表.xlsx」，含時間換算與版次小寫規則。",
      "when": "說「幫我更新上傳登記表」「登記新上傳的 rvt」「版次改小寫」時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "grill-me",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "資安測試開工前的訪談：一次問一題，把範圍、目標、時間與停止條件問到完整，再產出 scope.md。",
      "when": "測試開始前、範圍或目標還很模糊時啟動；也能用來把新 skill 的構想問清楚。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "bb-methodology",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "漏洞賞金的總流程：五階段工作法加上思考框架，依目前階段導向其他 skill。",
      "when": "開始一次漏洞賞金作業、換目標，或卡住不知道下一步時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "bug-bounty",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "從偵察、範圍確認、漏洞測試、驗證到撰寫回報，引導整個漏洞賞金任務。",
      "when": "進行漏洞賞金任務，或需要一般流程指引時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "bb-local-toolkit",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "完整漏洞賞金流程，另附本機工具、字典檔與 repo 的路徑。",
      "when": "除了流程，還要查 SecLists、ffuf、dalfox 等工具放在本機哪裡時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "redteam-mindset",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "紅隊演練的操作紀律與心態修正，避免太早放棄或誤撤發現。",
      "when": "紅隊演練開始時，或遇到防守嚴密的目標想停手時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "osint-methodology",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "規劃並執行授權範圍內的公開情報蒐集：資產擴展、身分對應、曝險分析與回報。",
      "when": "要為授權的紅隊或外部攻擊面評估做 OSINT 時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "offensive-osint",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "外部偵察的實作工具箱：探測指令、字典檔、正規表示式與搜尋語法。",
      "when": "授權偵察時需要具體指令或查詢語法時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "web2-recon",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "網站偵察流程：子網域列舉、存活主機、網址爬取、目錄探測、JS 分析與持續監控。",
      "when": "開始偵察網站目標，或問資產盤點、子網域列舉時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "recon-scope-triage",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "測試前先判斷偵察結果的歸屬，把目標真正的資產和同名公司的雜訊分開。",
      "when": "偵察結果混入大量同名或不相關資產時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "supply-chain-attack-recon",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "從外部辨識軟體供應鏈風險：相依套件混淆、套件搶名、CI/CD 與映像檔曝露。只做偵察與辨識。",
      "when": "要評估目標的套件、GitHub Actions 或容器映像檔曝險時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "security-arsenal",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "各類漏洞的測試 payload、繞過對照表與字典檔速查。",
      "when": "需要特定漏洞的 payload 或繞過技巧時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "exploit-research",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "把弱點掃描與 CVE 結果轉成有範圍限制、可運作的驗證，並排除誤報。",
      "when": "手上有 Nessus／OpenVAS 結果、CVE 或公開 PoC 需要評估時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "exploit-completion",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "把單一漏洞驗證做到有證據為止：追完每個轉址、逐次比對回應與預期結果。",
      "when": "找到漏洞也寫了 payload，但還沒確認是否成功時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "triage-validation",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "寫報告前用 7 個問題與提交前關卡檢查發現是否成立，附 CVSS 與嚴重度判斷。",
      "when": "準備撰寫任何漏洞報告之前啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "evidence-hygiene",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "漏洞證據的擷取與遮蔽規範：Cookie、個資與 HAR 檔要怎麼處理。",
      "when": "截圖、錄製 PoC 或附上 HAR 檔之前啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "report-writing",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "撰寫漏洞賞金報告：範本、標題與影響寫法、CVSS 3.1 評分與提交前清單。",
      "when": "要寫 HackerOne、Bugcrowd、Intigriti 或 Immunefi 報告時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "bugcrowd-reporting",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "Bugcrowd 專用回報技巧：VRT 分類選擇、嚴重度調整說明與範圍爭議回覆。",
      "when": "要提交到 Bugcrowd 時搭配 report-writing 使用。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "redteam-report-template",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "給客戶看的紅隊報告格式：觀察、說明、影響、建議與 PoC。",
      "when": "紅隊演練要交付正式報告時啟動；不是給漏洞賞金平台用的。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "regression-hunting",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "重測舊目標時比對前後快照，只看新增或變動的部分。",
      "when": "重測以前測過的目標、長期合作案，或問「和上次比有什麼變了」時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "mid-engagement-ir-detection",
      "category": "sec",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "偵測演練期間客戶的修補、外部攻擊者活動與安全狀態變化，並整理成可交付的發現。",
      "when": "進行主動測試，且目標行為中途改變時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-dispatch",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "/hunt 的載入器：辨識目標技術，載入對應的測試 skill 組合。",
      "when": "由 /hunt 自動呼叫，不用自己執行。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-api-misconfig",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 API 設定錯誤：大量賦值、原型污染、HTTP 方法竄改。",
      "when": "測試 API 或帳號更新端點時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-aspnet",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 ASP.NET 專屬問題：ViewState、machineKey、trace.axd 與錯誤頁洩漏。",
      "when": "目標使用 ASP.NET Webforms、WCF 時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-ato",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查帳號接管的 9 種途徑與串連方式。",
      "when": "測試重設密碼、變更 Email、OAuth 綁定等帳號流程時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-auth-bypass",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查登入驗證繞過，含 SAML、SSO 與 JWT 的公開案例。",
      "when": "測試登入與單一登入機制時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-brute-force",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查速率限制缺失或過弱：登入、OTP、重設 token 與帳號列舉。",
      "when": "測試登入、驗證碼或重設密碼端點時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-business-logic",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查商業邏輯漏洞：優惠券疊用、負數數量、價格竄改等。",
      "when": "測試購物車、結帳、優惠或訂閱流程時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-cache-poison",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查網頁快取污染與快取欺騙。",
      "when": "目標使用 CDN 或反向代理快取時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-captcha-bypass",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 CAPTCHA 是否能被省略、重放或繞過，共 6 種模式。",
      "when": "測試有 CAPTCHA 保護的表單時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-cicd",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 CI/CD 漏洞：GitHub Actions 注入、自架 runner、OIDC、Jenkins 與 Terraform state。",
      "when": "目標有公開的 GitHub／GitLab 組織或對外 CI 服務時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-clickjacking",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查點擊劫持，並在真實瀏覽器證明敏感操作可被內嵌觸發。",
      "when": "測試登入、轉帳、帳號設定或授權確認頁時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-cloud-misconfig",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查雲端設定錯誤：公開儲存桶、Lambda、快照與外洩憑證。",
      "when": "目標使用 AWS、GCP 或 Azure 時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-cors",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 CORS 設定錯誤，並證明能跨來源讀到需登入的敏感資料。",
      "when": "測試 API、SPA 或會回傳 CORS 標頭的網站時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-csrf",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 CSRF，含 SameSite、GraphQL 與 OAuth state 等新型變化。",
      "when": "測試會改變狀態的請求時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-deserialization",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查不安全的反序列化：Java、PHP、Python、.NET、Ruby。",
      "when": "目標使用上述語言並接收序列化資料時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-dom",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查前端 DOM 漏洞：DOM Clobbering、postMessage、Service Worker、CSS 注入。",
      "when": "測試前端 JavaScript 較重的網站時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-exceptional-conditions",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "送出異常輸入，檢查系統是否錯誤放行或洩漏內部資訊。",
      "when": "測試任何接受輸入的 API、表單或參數時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-file-upload",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查檔案上傳漏洞：副檔名與檔頭繞過、SVG／DOCX 內嵌攻擊、路徑穿越。",
      "when": "目標有上傳功能時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-fintech-graphql",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查金融類 GraphQL：資金操作、帳本查詢越權、精度與重複扣付問題。",
      "when": "目標是使用 GraphQL 的金融服務時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-forgot-password",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查忘記密碼與帳號救援流程的 5 種缺陷。",
      "when": "測試重設密碼功能時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-graphql",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 GraphQL 越權、SSRF、批次查詢與欄位層級授權缺失。",
      "when": "目標有 GraphQL 端點時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-grpc",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 gRPC：反射列舉、缺少驗證、明文傳輸與轉碼注入。",
      "when": "目標開放 gRPC 服務時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-host-header",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 Host 標頭注入：重設密碼連結污染、快取污染與路由型 SSRF。",
      "when": "測試重設密碼信、反向代理或多網域網站時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-html-injection",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 HTML 注入：可插入標籤但不一定能執行 JavaScript。",
      "when": "測試搜尋結果、個人資料、留言等顯示文字的地方時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-http-smuggling",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 HTTP 請求走私：CL.TE、TE.CL 與 HTTP/2 降級。",
      "when": "目標前端代理與後端伺服器分開時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-idor",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 IDOR：改動物件 ID 就能存取他人資料，整理自 39 份公開報告。",
      "when": "請求中帶有使用者、訂單或文件 ID 時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-jwt-crypto",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 JWT 簽章缺陷：alg:none、金鑰混淆與 kid／jku 注入。",
      "when": "目標用 JWT 做身分驗證時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-k8s",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 Kubernetes 與 Docker：匿名存取、kubelet、etcd、RBAC 與容器逃逸。",
      "when": "目標有對外的 K8s 或 Docker 服務時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-laravel",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 Laravel 專屬問題：除錯模式、Telescope、Ignition 與 .env 外洩。",
      "when": "目標使用 Laravel 時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-ldap",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 LDAP 與 XPath 注入。",
      "when": "目標使用 LDAP／AD 驗證或 XML 資料庫時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-lfi",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查本機／遠端檔案引入與路徑穿越。",
      "when": "參數帶有檔名、路徑或範本名稱時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-llm-ai",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 LLM／AI 功能：提示注入、間接注入、工具濫用與資料外洩。",
      "when": "目標有聊天機器人、AI 助理或 agent 功能時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-mfa-bypass",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 MFA／2FA 繞過的 7 種模式。",
      "when": "目標有兩步驟驗證時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-misc",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "其他不屬於特定類別的漏洞，整理自公開報告。",
      "when": "找不到對應的專門 skill 時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-nextjs",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 Next.js 專屬問題：Server Actions、Middleware 繞過、圖片最佳化 SSRF。",
      "when": "目標使用 Next.js 或 React SSR 框架時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-nodejs",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 Node.js 專屬問題：原型污染、指令注入、範本引擎與路徑穿越。",
      "when": "目標使用 Express、Fastify、NestJS、Koa 時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-nosqli",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 NoSQL 注入：MongoDB、CouchDB、Redis。",
      "when": "目標使用 NoSQL 資料庫或出現相關錯誤訊息時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-ntlm-info",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 NTLM 驗證回應是否洩漏內部網域與主機名稱。",
      "when": "對外的 IIS、SharePoint、Exchange 回應 NTLM／Negotiate 標頭時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-oauth",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 OAuth 漏洞，整理自 22 份公開報告。",
      "when": "目標有第三方登入或 OAuth 授權時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-open-redirect",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查開放式轉址，以及串連 OAuth token 竊取的影響。",
      "when": "網址參數會決定轉址目的地時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-race-condition",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查競態條件：重複兌換、重複扣款與 OTP 驗證競爭。",
      "when": "測試只能執行一次的操作（優惠券、禮物卡、提款）時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-rag-vector",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 RAG 向量資料庫：語料污染、跨租戶查詢與來源資料外洩。",
      "when": "目標有 RAG 或向量搜尋功能時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-rce",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查遠端程式碼執行，整理自 87 份公開報告。",
      "when": "懷疑輸入可能進到指令、程式碼或外部元件執行時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-saml",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 SAML／SSO：簽章包裝、簽章移除、NameID 註解注入等。",
      "when": "目標使用 SAML 單一登入時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-session",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 session 管理：固定攻擊、登出後未失效、Cookie 屬性與 refresh token。",
      "when": "測試登入、登出與變更密碼後的 session 行為時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-shadow-api",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "找出舊版、未記錄或遺忘的 API，並比對新舊版本的防護差異。",
      "when": "目標 API 有多個版本或公開的 OpenAPI 規格時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-sharepoint",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查自架 SharePoint Server：版本洩漏、舊版登入端點與已知 CVE。",
      "when": "目標有自架 SharePoint 時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-source-leak",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查原始碼與建置產物外洩：source map、.git、.env、Swagger 與 JS 內的機密。",
      "when": "每次偵察一開始就先跑。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-spa-api",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "從 SPA 的公開 JS 找出後端 API，再檢查是否缺少授權。",
      "when": "目標是單頁應用程式時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-springboot",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 Spring Boot 專屬問題：Actuator、SpEL、H2 console、Spring4Shell。",
      "when": "目標使用 Spring Boot 時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-sqli",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 SQL 注入，含 ORM、二階注入與時間盲注，整理自 29 份公開報告。",
      "when": "輸入可能進到資料庫查詢時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-ssrf",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 SSRF，含雲端 metadata、DNS rebinding 等案例，整理自 34 份公開報告。",
      "when": "目標會依使用者提供的網址發出請求時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-ssti",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查伺服器端範本注入：Jinja2、Twig、Freemarker、ERB 等。",
      "when": "使用者輸入可能被範本引擎算繪時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-subdomain",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查子網域接管，含 Azure、Zendesk、Vercel、Fastly、S3 等服務特徵。",
      "when": "偵察發現指向已停用服務的 CNAME 時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-tls-network",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 TLS、DNS 與郵件網域設定：HSTS、憑證、SPF／DKIM／DMARC、AXFR。",
      "when": "檢查網域與傳輸層設定時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-websocket",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 WebSocket：跨站劫持、Origin 驗證、訊息層授權。",
      "when": "目標有 ws／wss、socket.io 或 SignalR 即時功能時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-xss",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 XSS，整理自 29 份公開報告。",
      "when": "使用者輸入會顯示在頁面上，且可能執行 JavaScript 時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "hunt-xxe",
      "category": "hunt",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "檢查 XXE，含 SVG、Office 文件、SOAP、SAML 與盲測。",
      "when": "目標會解析 XML 或含 XML 的檔案時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "apk-redteam-pipeline",
      "category": "redteam",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "Android APK 安全測試流程：取得 APK、反編譯、搜尋機密、列舉匯出元件與 Frida 動態分析。",
      "when": "授權測試範圍包含 Android App 時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "ios-redteam-pipeline",
      "category": "redteam",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "iOS App 安全測試流程：取得 IPA、靜態分析、機密擷取、憑證綁定與 URL scheme 檢查。",
      "when": "授權測試範圍包含 iOS App 時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "cloud-iam-deep",
      "category": "redteam",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "AWS、Azure、GCP 的 IAM 權限分析與外部攻擊路徑。",
      "when": "授權測試中取得雲端憑證，或要分析雲端權限時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "m365-entra-attack",
      "category": "redteam",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "Microsoft 365／Entra ID 的紅隊測試：帳號列舉、鎖定機制、條件式存取與登入流程。",
      "when": "授權目標使用 Microsoft 365 或 Entra ID 時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "okta-attack",
      "category": "redteam",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "以 Okta 為身分提供者的紅隊測試：租戶探查、驗證流程、MFA 與管理 API。",
      "when": "授權目標使用 Okta 登入時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "enterprise-vpn-attack",
      "category": "redteam",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "企業 SSL VPN 與遠端存取設備的版本辨識、CVE 對照與設定曝露檢查。",
      "when": "授權目標有 Cisco、Fortinet、Citrix、Palo Alto、Ivanti 等 VPN 設備時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "vmware-vcenter-attack",
      "category": "redteam",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "VMware vSphere／vCenter 的版本辨識、重大 CVE 與設定曝露檢查。",
      "when": "授權目標有對外的 vCenter、ESXi 或相關 VMware 產品時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "web3-audit",
      "category": "redteam",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "智慧合約安全稽核：10 類 DeFi 漏洞、搜尋模式與 Foundry PoC 範本。",
      "when": "稽核 Solidity／Rust 合約，或評估 DeFi 目標是否值得投入時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    },
    {
      "name": "meme-coin-audit",
      "category": "redteam",
      "manual": false,
      "anyProject": true,
      "locations": [
        "~/.claude/skills"
      ],
      "desc": "迷因幣與代幣安全稽核：貔貅盤、隱藏增發、流動性抽走與 Solana 代幣權限。",
      "when": "要檢查代幣合約是否有捲款風險時啟動。",
      "translated": true,
      "source": "手動放置",
      "sourceUrl": "",
      "installedAt": "",
      "license": "",
      "notes": []
    }
  ],
  "categories": [
    {
      "id": "plan",
      "title": "開工前",
      "sub": "需求進來、動手之前：把需求拆成技術 Issue，決定檔案放哪。"
    },
    {
      "id": "build",
      "title": "寫程式時",
      "sub": "寫程式、修 bug 時套用的做法與規則。"
    },
    {
      "id": "verify",
      "title": "交付前",
      "sub": "說「做完了」之前：先審查、用瀏覽器實測，再用實際跑出來的結果證明。"
    },
    {
      "id": "mr",
      "title": "MR 與發版",
      "sub": "開 MR、審 MR，以及整理給人看的更新說明。"
    },
    {
      "id": "ai",
      "title": "AI 工具開發",
      "sub": "寫 MCP server、prompt、skill 這類給 AI 用的東西時。"
    },
    {
      "id": "chat",
      "title": "對話設定",
      "sub": "調整 Claude 回覆方式的開關。"
    },
    {
      "id": "personal",
      "title": "訪談打磨",
      "sub": "用連續追問把一個計畫、設計或決定磨得更扎實。"
    },
    {
      "id": "arch",
      "title": "架構與模組設計",
      "sub": "設計模組介面、找架構可深化的地方、佈線相依檢查工具。"
    },
    {
      "id": "debug2",
      "title": "除錯與事後檢討",
      "sub": "追根因、寫 session 事後報告、分析哪裡跑歪了。"
    },
    {
      "id": "collab",
      "title": "多代理協作與交接",
      "sub": "把工作交給另一個 agent、平行派工、隔離工作區、收尾分支。"
    },
    {
      "id": "writing",
      "title": "寫作與文件",
      "sub": "把素材寫成文章、教材、給 agent 看的文件，或審查文件用字風格。"
    },
    {
      "id": "setup2",
      "title": "環境與工具設置",
      "sub": "一次性把 repo 設定好：pre-commit、git 安全防護、Vercel 帳號、專案初始化。"
    },
    {
      "id": "video",
      "title": "影片與動畫製作",
      "sub": "用 HyperFrames、Remotion 做影片、簡報與動畫片頭，含素材、工具與現成區塊。"
    },
    {
      "id": "kb",
      "title": "專案知識庫",
      "sub": "把捷運／SCADA 專案文件整理成的查詢用知識庫，問到相關主題時才載入對應章節。"
    },
    {
      "id": "sec",
      "title": "資安測試流程與回報",
      "sub": "漏洞賞金與紅隊演練的流程、偵察、驗證與報告。只用在有授權的目標。"
    },
    {
      "id": "hunt",
      "title": "漏洞檢測",
      "sub": "依漏洞類型或網站框架分類的檢測方法。只用在有授權的目標。"
    },
    {
      "id": "redteam",
      "title": "平台與專項資安測試",
      "sub": "手機 App、雲端身分、VPN、虛擬化與智慧合約的專項測試。只用在有授權的目標。"
    },
    {
      "id": "new",
      "title": "新安裝・待分類",
      "sub": "同步時新發現、deck.json 還沒幫它分類的 skill。說明直接取自 SKILL.md 原文。"
    }
  ]
};
