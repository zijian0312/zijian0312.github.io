# zijian0312.github.io

简洁、响应式的个人学术主页（纯 HTML / CSS / JS，无需构建步骤，推送到 GitHub 即可通过 GitHub Pages 自动上线）。

## 目录结构

```text
.
├── index.html          # 主页内容（修改个人信息、论文、经历都在这里）
├── style.css           # 样式与浅色/深色主题
├── script.js           # 主题切换、论文筛选与 BibTeX 一键复制
└── assets/
    └── avatar.svg      # 占位头像（可替换为 avatar.jpg，并放入 CV.pdf）
```

## 快速自定义

1. **个人信息与头像**：编辑 `index.html` 中的姓名、学校、简介与社交链接；将你的证件照/生活照放到 `assets/avatar.jpg`，并把 `index.html` 里的 `assets/avatar.svg` 改为 `assets/avatar.jpg`。
2. **简历 (CV)**：将简历 PDF 放到 `assets/CV.pdf`。
3. **论文与动态**：在 `index.html` 的 `#news` 与 `#publications` 区块中增删条目。给 `<article class="pub-item" data-selected="true">` 设置 `data-selected="true"` 可将其归入 `Selected` 筛选。

## 本地预览与发布

本地可直接双击打开 `index.html`，或运行：

```bash
python3 -m http.server 8000
```

然后访问 `http://localhost:8000`。确认无误后推送到 GitHub：

```bash
git add .
git commit -m "Initialize personal academic homepage"
git push -u origin main
```

随后在 GitHub 仓库的 **Settings → Pages** 中确认 Source 为 `main` 分支根目录，稍等片刻即可访问 `https://zijian0312.github.io`。
