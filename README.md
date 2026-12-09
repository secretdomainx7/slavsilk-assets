# slavsilk-assets

把 theme 的前端 CSS/JS 放到 GitHub，透過 **jsDelivr CDN** 分發；WordPress 端以一支 `mu-plugin` 改寫載入來源，**CDN 失效時自動回退本地檔案**。

## 架構

```
jsdelivr-assets/
├─ src/                       ← 你唯一手動編輯的地方（原始檔，目錄結構 = theme）
│   ├─ style.css
│   └─ assets/js/*.js          ← 只放有 enqueue 的 4 支（headermobile／index／jquery.custom／light-like）
├─ dist/                      ← GitHub Actions 自動產生（jsDelivr 讀這裡，請勿手改）
├─ scripts/build.mjs          ← 用 esbuild 壓縮 src → dist
├─ scripts/bump-version.mjs   ← 自動將 patch 版號 +1（CI 打 tag 用）
├─ .github/workflows/build.yml← push 後自動 build + bump 版本 + 打 tag
└─ package.json               ← 版本號來源
```

資料流：

```
編輯 src/ → git push → Actions 壓縮到 dist/ → 自動打新 tag → jsDelivr 生效
```

WP 端載入：`https://cdn.jsdelivr.net/gh/<USER>/<REPO>@<tag>/dist/<file>`

---

## 一次性設定（建議：全程用瀏覽器，不碰本機 git）

> 這台電腦的 git 可能已綁定**別的** GitHub 帳號（Windows 憑證管理員會自動沿用）。
> 若你要用**另一個新帳號**，最保險是**所有操作都在 github.com 網頁完成**，完全不執行本機 git，就不會誤用到舊帳號。

### 1. 用新帳號登入並確認信箱

1. 用你要使用的那個帳號登入 https://github.com
2. 右上頭像 → **Settings** → 左側 **Emails**
3. 確認你的信箱旁顯示 **Verified**。若顯示未驗證，按 **Resend verification email** 收信點擊連結。
   （沒驗證會無法建立 repo／push）

### 2. 建立空的 repo

1. 右上 **+** → **New repository**
2. Repository name：`slavsilk-assets`
3. 選 **Public**（jsDelivr 免費服務必須公開）
4. **不要**勾 Add README / .gitignore / license（保持全空）
5. 按 **Create repository**

### 3. 用瀏覽器上傳專案檔案

在剛建立好的 repo 頁面（會顯示 Quick setup）：

1. 點 **uploading an existing file**（或上方 **Add file ▾ → Upload files**）
2. 打開本機 `jsdelivr-assets` 資料夾，**框選「資料夾內的所有項目」**整批拖進網頁。
   要上傳的（共 12 檔，`dist/` 由 Actions 自動產生、**不用上傳**）：
   - `src/`（5 檔：`style.css`、`assets/js/` 4 支）
   - `scripts/`（`build.mjs`、`bump-version.mjs`）
   - `.github/`（`workflows/build.yml`）
   - `package.json`、`package-lock.json`、`.gitignore`
   - ⚠️ **不要**拖 `node_modules/`（很大且不需要）與 `dist/`。
   - ⚠️ 要拖「`jsdelivr-assets` **裡面的內容**」，**不要**拖整個 `jsdelivr-assets` 資料夾，否則 repo 會多一層。
   - 電腦若看不到 `.github`：檔案總管 → 檢視 → 勾「隱藏的項目」。
3. 下方 Commit message 填 `init assets` → 按 **Commit changes**。
4. 若 `.github` 沒上傳成功（少見）：用 **Add file ▾ → Create new file**，
   檔名直接輸入 `.github/workflows/build.yml`，把本機該檔內容貼上後 commit。

### 4. 確認自動流程有跑

1. 點 repo 上方 **Actions** 分頁 → 會看到 `build-assets` 正在執行。
2. 跑完（出現綠色勾）後，repo 根目錄會自動多出 `dist/`，並建立第一個版本 tag（例如 `1.0.1`）。
3. 之後**每次**你在網頁上編輯 `src/` 的檔案並 commit，都會自動重新壓縮、產生 `dist/` 並打新 tag。

---

## 附錄：改用本機 git 推送（可選）

只有在你想用命令列、且確定要用指定帳號時才需要。請**只在這個 repo** 設定身分（不會動到電腦全域設定）：

```powershell
git config user.name  "你的GitHub帳號"
git config user.email "你的GitHub註冊Email"
git config credential.username "你的GitHub帳號"
```

```powershell
git add .
git commit -m "init assets"
git remote add origin https://github.com/<USER>/slavsilk-assets.git
git push -u origin main
```

- 前兩行決定 commit 的作者身分（要用新帳號的信箱才會正確歸屬到新帳號）。
- 第三行讓 push 登入視窗帶入正確帳號，避免憑證管理員自動帶入舊帳號。
- 若 push 時仍自動帶入舊帳號：控制台 → 使用者帳戶 → 認證管理員 → Windows 認證 → 刪除 `git:https://github.com`，再 push 即會重新詢問。

---

## 日常更新流程（含 style.css）

**方式一：在瀏覽器改（沿用新帳號，最簡單）**

1. 在 repo 點進 `src/style.css`（或其他 `src/` 檔案）
2. 點右上鉛筆 **Edit** → 改內容 → 下方 Commit message 填 `update style` → **Commit changes**
3. Actions 自動壓縮、更新 `dist/`、bump 版本並打新 tag → 網站約 1 小時內生效

**方式二：本機改好再推（需附錄的本機 git 設定）**

1. 編輯 `src/` 內的檔案（例如 `src/style.css`）
2. commit + push：

```powershell
git add .
git commit -m "update style"
git push
```

3. Actions 會自動壓縮、更新 `dist/`、bump 版本並打上新 tag。
4. 網站端約 1 小時內自動切換到新 tag（見下方「版本與快取」）。

> 不需要手動改任何版本號或 WP 程式。

---

## WordPress 端設定

把 `wp-jsdelivr-assets.php` 放到 `wp-content/mu-plugins/`（本專案已備於 `mu-plugins/`），並確認檔案開頭：

```php
define( 'JSD_GH_USER', 'YOUR_GITHUB_USERNAME' );  // ← 改成你的 GitHub 帳號
define( 'JSD_GH_REPO', 'slavsilk-assets' );       // ← 改成你的 repo 名稱
```

生效後，前台這幾個檔案會改從 CDN 載入：`style.css`、`headermobile.js`、`index.js`、`jquery.custom.js`、`light-like.js`。
要再加檔案：在 `jsd_asset_map()` 增加一行，並把檔案放進 `src/` 對應路徑即可。

---

## 版本與快取（重點）

- jsDelivr 對**固定 tag** 是**永久快取**，所以更新一定要產生**新 tag**（本流程會自動做）。
- WP 端預設 `JSD_AUTO_LATEST = true`：透過 jsDelivr API 查最新 tag，結果以 transient 快取 **1 小時**。
  - 因此 push 後約 **1 小時內**站上會自動換到新 tag。
  - 想**立即生效**：清掉快取即可 —— `wp transient delete jsd_latest_tag`（或關閉 `JSD_AUTO_LATEST` 改固定版號後自己 bump）。
- 查 API 失敗（或 repo 尚未有 tag）時，回退用 `JSD_FALLBACK_TAG`，不會影響網站。

## CDN 入口與失效回退機制

**載入順序備援鏈**（正常情況只走第一個，後面只是保險）：

```
cdn.jsdelivr.net（主）→ gcore.jsdelivr.net（備援，中國大陸較常可用）→ 本地 theme 檔
```

- 標籤輸出時會帶 `onerror`：只有**前一個來源載入失敗**時，瀏覽器才試下一個（正常情況**零額外請求**、不讀本地）。
- 例子（主 CDN 失敗才試 gcore，再失敗才回退本地）：
  ```html
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/USER/REPO@1.0.1/dist/style.css"
        onerror="this.onerror=function(){this.onerror=null;this.href='https://site/wp-content/themes/slavsilk/style.css';};this.href='https://gcore.jsdelivr.net/gh/USER/REPO@1.0.1/dist/style.css';">
  ```
- 前提：本地 theme 檔案必須存在（即 theme 仍保有那些檔案），回退才有東西可抓。

**要改入口順序**：改 `JSD_CDN_HOSTS`（逗號分隔，第一個是主入口），例如：

```php
define( 'JSD_CDN_HOSTS', 'gcore.jsdelivr.net,cdn.jsdelivr.net' ); // 客群以中國大陸為主時可把 gcore 調到第一
```

> 背景：這些都是同一家 jsDelivr 的不同入口網域。`cdn.jsdelivr.net` 是多 CDN 自動調度（台灣/美/歐最快）；`fastly`/`gcore`/`testingcf` 是單一供應商。中國大陸的 `cdn.jsdelivr.net` 常被 DNS 污染而不通，換入口網域可繞過，但沒有哪個入口有 100% 保證（都是時好時壞）。

## 注意事項

- 若啟用本工具，請**關閉 LiteSpeed Cache 的 CSS/JS Minify**，避免重複壓縮造成衝突。
- repo 必須 **Public**，jsDelivr 才能讀取。
- `dist/` 由 Actions 產生，勿手動編輯。
