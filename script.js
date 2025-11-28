// 指令資料（含 emoji、別名、用途、情境、範例）
const commands = [
  {
    key: "add",
    name: "git add",
    emoji: "🧺",
    alias: "新增到暫存區",
    desc: "把修改過的檔案加入暫存區（stage），準備被 commit。",
    usecases: [
      "剛完成一個功能或修正一個 bug，想把變更打包。",
      "挑選部分檔案進入同一次 commit。"
    ],
    examples: [
      { label: "加入單一檔案", code: "git add index.html" },
      { label: "加入所有變更", code: "git add ." },
      { label: "加入指定路徑", code: "git add src/components/" }
    ],
    tips: ["搭配 git status 看哪些檔案被加入暫存區。"]
  },
  {
    key: "commit",
    name: "git commit",
    emoji: "📝",
    alias: "建立提交記錄",
    desc: "把暫存區的內容寫入版本歷史，形成一個可回溯的節點。",
    usecases: [
      "將完成的變更用清楚訊息記錄下來。",
      "保持一次 commit 專注在單一主題。"
    ],
    examples: [
      { label: "建立提交", code: "git commit -m \"feat: 新增登入按鈕\"" },
      { label: "附加詳細描述", code: "git commit -m \"fix: 修正 API 錯誤\" -m \"處理 500 錯誤並加上重試機制\"" },
      { label: "修正上一個提交", code: "git commit --amend" }
    ],
    tips: ["訊息建議使用動詞 + 範疇（如 feat/fix/docs）。"]
  },
  {
    key: "push",
    name: "git push",
    emoji: "🚀",
    alias: "推送到遠端",
    desc: "把本地分支的提交推送到遠端（如 GitHub、GitLab）。",
    usecases: [
      "分享你的變更、觸發 CI/CD。",
      "建立或更新遠端分支。"
    ],
    examples: [
      { label: "推送目前分支", code: "git push" },
      { label: "首次推送並設定 upstream", code: "git push -u origin feature/login" },
      { label: "推送所有標籤", code: "git push --tags" }
    ],
    tips: ["若遇到拒絕，先 pull 或 rebase 解決衝突再推送。"]
  },
  {
    key: "pull",
    name: "git pull",
    emoji: "📥",
    alias: "抓取並合併遠端",
    desc: "從遠端抓取更新並合併到目前分支（fetch + merge）。",
    usecases: [
      "在開始工作前同步團隊最新變更。",
      "準備推送前確保沒有落後遠端。"
    ],
    examples: [
      { label: "更新目前分支", code: "git pull" },
      { label: "指定遠端與分支", code: "git pull origin main" }
    ],
    tips: ["想更精準控制，可用 git fetch 之後再決定 merge 或 rebase。"]
  },
  {
    key: "revert",
    name: "git revert",
    emoji: "⏪",
    alias: "建立反向提交",
    desc: "建立一個新的提交來『反做』某個既有提交，保留歷史且安全回滾。",
    usecases: [
      "線上出錯需要快速撤回，但保留紀錄。",
      "避免改寫歷史（比 reset 更安全）。"
    ],
    examples: [
      { label: "回滾指定提交", code: "git revert <commit-hash>" },
      { label: "回滾多個提交", code: "git revert <A>..<B>" }
    ],
    tips: ["若衝突，手動解決後再完成 revert 提交。"]
  },
  {
    key: "checkout",
    name: "git checkout",
    emoji: "🔀",
    alias: "切換分支 / 檔案版本",
    desc: "切換到指定分支或檔案版本（新版 Git 也可用 git switch / git restore）。",
    usecases: [
      "切換到新功能分支工作。",
      "回到某個版本檢視檔案。"
    ],
    examples: [
      { label: "切換分支", code: "git checkout feature/login" },
      { label: "建立並切換新分支", code: "git checkout -b feature/cart" },
      { label: "還原單一檔案到某提交", code: "git checkout <commit> -- path/to/file" }
    ],
    tips: ["若僅切換分支，建議使用 git switch 更直覺。"]
  },
  {
    key: "merge",
    name: "git merge",
    emoji: "🧩",
    alias: "合併分支",
    desc: "把另一個分支的提交合併到目前分支，產生合併提交或快轉（fast-forward）。",
    usecases: [
      "把 feature 分支的成果合併到 main。",
      "整合多人工作的變更。"
    ],
    examples: [
      { label: "合併指定分支", code: "git merge feature/login" },
      { label: "避免快轉（保留合併節點）", code: "git merge --no-ff feature/login" }
    ],
    tips: ["衝突時手動解決，標記為已解決後再 commit 完成合併。"]
  }
];

// 建立側邊選單
const listEl = document.getElementById("commandList");
const detailEl = document.getElementById("detail");
const searchEl = document.getElementById("search");

function renderList(filter = "") {
  listEl.innerHTML = "";
  const q = filter.trim().toLowerCase();
  const filtered = commands.filter(c =>
    c.key.includes(q) ||
    c.name.toLowerCase().includes(q) ||
    c.alias.toLowerCase().includes(q) ||
    c.desc.toLowerCase().includes(q)
  );
  filtered.forEach((c, idx) => {
    const item = document.createElement("div");
    item.className = "command-item";
    item.innerHTML = `
      <div class="left">
        <span class="emoji">${c.emoji}</span>
        <div>
          <div class="name">${c.name}</div>
          <div class="alias">${c.alias}</div>
        </div>
      </div>
      <span class="badge">${idx + 1}</span>
    `;
    item.addEventListener("click", () => {
      document.querySelectorAll(".command-item").forEach(el => el.classList.remove("active"));
      item.classList.add("active");
      renderDetail(c);
    });
    listEl.appendChild(item);
  });
  if (filtered.length) {
    const firstItem = listEl.firstChild;
    firstItem.classList.add("active");
    renderDetail(filtered[0]);
  } else {
    detailEl.innerHTML = `<p>找不到符合「${filter}」的指令，試試其他關鍵字吧！</p>`;
  }
}

function renderDetail(cmd) {
  const usecasesHtml = cmd.usecases.map(u => `<li><strong>情境：</strong>${u}</li>`).join("");
  const examplesHtml = cmd.examples.map(e => `
    <div class="section">
      <h3>${e.label}</h3>
      <div class="code"><pre><span class="prompt">$</span> ${e.code}</pre></div>
    </div>
  `).join("");
  const tipsHtml = cmd.tips.map(t => `<div class="tip">💡 ${t}</div>`).join("");

  detailEl.innerHTML = `
    <h2>${cmd.name} ${cmd.emoji}</h2>
    <p>${cmd.desc}</p>
    <ul>${usecasesHtml}</ul>
    ${examplesHtml}
    ${tipsHtml}
  `;
}

// 搜尋事件
searchEl.addEventListener("input", (e) => {
  renderList(e.target.value);
});

// 初始渲染
renderList("");

// 下載 zip：動態打包三檔案
document.getElementById("downloadBtn").addEventListener("click", async () => {
  // 簡易版：使用 Blob + URL 建立 zip-like（實際為 .txt 提供三檔案內容）
  // 若要真正 zip，建議引入 JSZip。這裡提供無外部依賴的替代方案。
  const files = [
    { name: "index.html", content: document.documentElement.outerHTML },
    { name: "styles.css", content: getStylesContent() },
    { name: "script.js", content: getScriptContent() },
  ];

  const bundle = files.map(f =>
    `=== ${f.name} ===\n\n${f.content}\n\n`
  ).join("\n-----\n");
  const blob = new Blob([bundle], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "git-cute-web-bundle.txt";
  a.click();
  URL.revokeObjectURL(url);
});

function getStylesContent() {
  // 直接寫入與 styles.css 相同內容（也可改為從 <link> 抓取）
  return `:root {
  --bg: #fffdf8;
  --card: #ffffff;
  --text: #3b3b3b;
  --muted: #777777;
  --brand: #ff6fb0;
  --accent: #7aa9ff;
  --accent-2: #7de1c1;
  --accent-3: #ffd46b;
  --border: #f1e9df;
  --shadow: 0 8px 24px rgba(0,0,0,0.08);
}
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; background: var(--bg); color: var(--text); font-family: "Inter", "Noto Sans TC", system-ui, -apple-system, "Segoe UI", Arial, sans-serif; }
.site-header { position: sticky; top: 0; z-index: 10; background: linear-gradient(90deg, #ffe7f1, #e6f0ff); border-bottom: 1px solid var(--border); padding: 16px 24px; }
.brand { display: flex; align-items: center; gap: 12px; }
.brand .logo { font-size: 28px; }
.site-header h1 { margin: 0; font-size: 22px; letter-spacing: 0.5px; color: #2d2d2d; }
.tagline { margin: 6px 0 0; color: var(--muted); }
.container { display: grid; grid-template-columns: 280px 1fr; gap: 20px; max-width: 1100px; margin: 24px auto; padding: 0 16px; }
.sidebar { position: sticky; top: 84px; align-self: start; display: flex; flex-direction: column; gap: 16px; }
.search-box input { width: 100%; padding: 12px 14px; border: 1px solid var(--border); border-radius: 12px; background: var(--card); outline: none; transition: box-shadow 0.2s; }
.search-box input:focus { box-shadow: var(--shadow); }
.command-list { background: var(--card); border: 1px solid var(--border); border-radius: 16px; box-shadow: var(--shadow); padding: 8px; }
.command-item { display: flex; align-items: center; justify-content: space-between; padding: 12px 12px; border-radius: 12px; cursor: pointer; transition: background 0.2s, transform 0.05s; }
.command-item:hover { background: #f7faff; }
.command-item.active { background: #eef5ff; border: 1px dashed #cfe0ff; }
.command-item .left { display: flex; align-items: center; gap: 10px; }
.command-item .emoji { font-size: 20px; }
.command-item .name { font-weight: 600; }
.command-item .alias { color: var(--muted); font-size: 13px; }
.content .intro, #detail { background: var(--card); border: 1px solid var(--border); border-radius: 16px; box-shadow: var(--shadow); padding: 18px; }
.content .intro { margin-bottom: 14px; }
h2, h3 { margin: 10px 0; }
.section { margin-top: 12px; border-left: 4px solid #e6f0ff; padding-left: 12px; }
.code { background: #0f172a; color: #e6edf3; border-radius: 12px; padding: 14px; overflow-x: auto; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace; box-shadow: 0 6px 16px rgba(15, 23, 42, 0.35); }
.code pre { margin: 0; }
.code .prompt { color: #7aa9ff; }
.kbd { display: inline-block; background: #f6f8fa; border: 1px solid #e1e4e8; border-radius: 6px; padding: 2px 6px; font-size: 12px; }
.btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 14px; border-radius: 12px; border: none; cursor: pointer; font-weight: 600; transition: transform 0.05s, box-shadow 0.2s, background 0.2s; }
.btn:active { transform: translateY(1px); }
.btn.primary { background: var(--brand); color: white; box-shadow: var(--shadow); }
.btn.primary:hover { background: #ff589f; }
.btn.secondary { background: #eef5ff; color: #274472; }
.site-footer { text-align: center; color: var(--muted); padding: 24px 16px 40px; }
.badge { display: inline-block; background: #fff7db; border: 1px solid #ffe8a3; border-radius: 999px; padding: 4px 10px; font-size: 12px; color: #8a6a00; }
.tip { background: #f0fff7; border: 1px solid #d6ffe8; color: #216f52; border-radius: 12px; padding: 10px 12px; margin-top: 10px; }`;
}

function getScriptContent() {
  // 回傳與本檔案相同的內容（簡化示例）
  return `${document.currentScript.textContent}`;
}
