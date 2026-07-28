# 梁宇的个人作品集

使用 Vite、React 18 与 Framer Motion 构建的视频剪辑及影视后期个人作品集。

## 本地开发

```bash
npm install
npm run dev
```

## 生产构建

```bash
npm run build
```

构建产物位于 `dist` 目录。

## Cloudflare Pages 部署

在 Cloudflare Pages 中连接本 GitHub 仓库，并使用以下设置：

- Framework preset：Vite
- Build command：`npm run build`
- Build output directory：`dist`
- Root directory：`/`
- Node.js version：20 或更高

`public/_redirects` 已为 `/works` 与 `/about` 配置 SPA 回退，因此直接打开或刷新子页面也能正常显示。
