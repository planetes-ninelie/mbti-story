# MBTI Story

桌面和移动浏览器共用的 Vue 3 + TypeScript 前端。当前包含首页、语言设置示例和未找到页面，不包含 MBTI 业务功能。

## 启动项目

使用 Node.js 20.19+（20.x）或 22.12+，以及 npm 10+。

```sh
npm ci
npm run dev
```

打开终端输出的本地地址，进入「设置」切换语言。当前语言仅在页面运行期间保留。用同一局域网的手机查看时，运行 `npm run dev -- --host 0.0.0.0`，并打开终端显示的 Network 地址。

## 添加页面

- 在 `src/views/<module>/` 按业务模块组织页面、模块内组件和组合式函数。
- 在 `src/router/index.ts` 注册路由，用动态 `import()` 加载页面。跨模块公共组件放在 `src/components/`，真实接口接入时在 `src/api/` 按业务归类。
- 跨页面共享业务状态放在 `src/stores/`，文案放在 `src/locale/`。用 `@/` 引用 `src/` 下的模块。
- 全局样式在 `src/assets/main.css`；组件样式使用 scoped SCSS。Tailwind CSS 用于工具类，Vant 组件按需引入对应样式。

## 检查与构建

```sh
npm run format:check
npm run build
npm run preview
```

`npm run build` 先做类型检查，再生成 `dist/`。默认部署在域名根路径；部署到子目录时，参考 `.env.example`，在 `.env.production.local` 设置 `VITE_BASE_URL=/mbti-story/` 后重新构建。使用 Hash 路由，设置页地址形如 `/mbti-story/#/settings`，不需要为应用子路由配置服务端回退。

本项目面向现代桌面和移动浏览器，不包含原生桥接或旧 WebView 降级构建。
