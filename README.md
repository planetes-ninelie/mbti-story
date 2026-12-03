# 安谧与提艾

在桌面或移动浏览器中扮演 16 名角色之一，阅读剧情、选择行动并解锁结局。项目使用 Vue 3 和 TypeScript，以 [HTML Demo](docs/安谧与提艾.html) 为内容基准。

## 启动项目

使用 Node.js 20.19+（20.x）或 22.12+，以及 npm 10+。

```sh
npm ci
npm run dev
```

打开终端输出的本地地址，选择角色并开始故事。刷新游玩页会回到当前角色的开场。用同一局域网的手机查看时，运行 `npm run dev -- --host 0.0.0.0`，并打开终端显示的 Network 地址。

## 更新剧本

更新 Demo 中的数据后，运行 `npm run story:generate`，再运行 `npm test` 检查生成结果。生成脚本只读取指定的剧情、角色和素材字面量，不执行 Demo。不要直接编辑 `src/views/story/data/` 中的生成文件。游玩状态由剧情页持有，不保存在浏览器存储中。

## 检查与构建

```sh
npm run format:check
npm test
npm run build
npm run preview
```

`npm test` 使用 Node.js 22.18+ 的 TypeScript 类型剥离。浏览器冒烟测试需要已安装的 Playwright 和 Chromium；启动开发服务后，用 `PLAYWRIGHT_MODULE` 指定 Playwright 入口，执行 `npm run test:browser`，可用 `STORY_URL` 指定预览地址。

`npm run build` 先做类型检查，再生成 `dist/`。默认部署在域名根路径；部署到子目录时，参考 `.env.example`，在 `.env.production.local` 设置 `VITE_BASE_URL=/mbti-story/` 后重新构建。瓶的剧情地址形如 `/mbti-story/#/play/vessel`，不需要为应用子路由配置服务端回退。

## 部署到 GitHub Pages

首次部署前，在 GitHub 仓库的 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**。之后每次向 `master` 分支推送，工作流会安装依赖、运行测试并构建，将 `dist/` 发布到 GitHub Pages。工作流从 Pages 配置读取站点路径，无需另设 `VITE_BASE_URL`。

在仓库的 **Actions** 页面查看 **Deploy to GitHub Pages** 运行结果；测试、构建和部署成功后，可通过运行详情中的部署链接访问站点。也可以在该工作流页面选择 `master` 分支并手动运行。

本项目面向现代桌面和移动浏览器，不包含原生桥接或旧 WebView 降级构建。图片沿用 Demo 外链，配音取决于设备语音支持；图片或音频不可用不阻断剧情。
