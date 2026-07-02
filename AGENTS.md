# AGENTS.md — CINEASTE 影匠 作品集

## 项目概要

Vite + React 18 静态作品集站，电影暗黑风（`#050505` + `#C9A84C`），全中文。

## 命令

```sh
npm run dev      # 开发服务器 -> http://localhost:5173
npm run build    # 生产构建 -> dist/
npm run preview  # 预览构建产物
```

无 lint/typecheck/test。

## 路由

| 路径 | 页面 | 说明 |
|------|------|------|
| `/` | Home | 品牌展示 + 个人介绍卡 + 联系卡 + "开始观看"按钮 |
| `/works` | Works | Framer Motion 水平滚动作品墙 |

## 数据与内容

- 作品数据：`src/data/works.js`，每个作品包含 `title` `category` `year` `description` `duration` `cover` `videoUrl`
- 封面图片：当前使用 `https://picsum.photos/seed/{keyword}/640/360` 占位，替换为真实图片即可
- 视频：外链嵌入（B站/YouTube），不支持本地视频文件
- B站嵌入格式：`https://player.bilibili.com/player.html?bvid=BVxxx`
- iframe 必须加 `sandbox="allow-scripts allow-same-origin allow-presentation"` 防止 B站跳转父页面

## 样式约定

- CSS 变量定义在 `src/index.css` `:root` 中（`--gold`, `--bg-primary` 等）
- 全站使用 Cinzel（英文）+ Noto Serif SC（中文）作为展示字体，Inter（正文）
- 所有颜色、间距、阴影使用 CSS 变量，不硬编码

## 结构

```
src/
├── main.jsx          # 入口，BrowserRouter
├── App.jsx           # 路由 + AnimatePresence 页面过渡
├── index.css         # 全局样式、CSS 变量、胶片颗粒叠加
├── data/works.js     # 作品数据（唯一数据源）
├── components/
│   └── Navbar.jsx    # 导航栏（滚动渐隐背景）
└── pages/
    ├── Home.jsx      # 首页布局
    └── Works.jsx     # 横向滚动作品页 + 视频播放模态框
```

## 注意事项

- 添加作品：在 `src/data/works.js` 中追加条目，确保 `id` 唯一，`cover` 和 `videoUrl` 可为空
- 新建页面需在 `App.jsx` 的 `<Routes>` 中注册，并在 `Navbar.jsx` 的 `navItems` 中添加导航项
- 页面切换动画由 `AnimatePresence` 控制，每个页面组件需要 `initial`/`animate`/`exit` 属性
