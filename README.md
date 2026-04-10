# Claude Code 源码学习

这是一个 **publish-only** 的 `mdBook` 仓库，用于 GitHub Pages 发布与协作维护。

## 仓库内容

- `book/`
  - `book.toml`
  - `src/`
  - `theme/`
  - `mermaid-init.js`
  - `mermaid.min.js`
- `.github/workflows/pages.yml`

这个仓库只保留 `mdBook` 发布相关内容，不包含原始参考书稿、生成脚本、测试和内部工作状态。

## 本地预览

安装工具：

```bash
cargo install mdbook --version 0.5.2 --locked
cargo install mdbook-mermaid --version 0.17.0 --locked
```

安装 Mermaid 资源并构建：

```bash
mdbook-mermaid install book
mdbook build book
```

构建产物位于：

```text
book/book/html
```

## GitHub Pages 发布

仓库已包含 GitHub Pages workflow：

- `.github/workflows/pages.yml`

首次使用时，在仓库设置中启用：

1. `Settings`
2. `Pages`
3. `Build and deployment`
4. `Source = GitHub Actions`

之后向 `main` 分支推送即可自动发布。
