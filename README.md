# 《安谧与提艾》

一部 9:16 古风互动小说。十六名角色各有三章个人主线。两次早期选择决定接下来向谁取证、怎样与对方通信，也会改变结局后的见闻。最后一次选择决定角色的归宿。

## 游玩

打开构建产物中的 **安谧与提艾.html** 即可离线游玩。移动或分发时，请让 HTML 与同目录的 `media/` 一起移动。网页部署入口是同目录的 `index.html`。

在选角页点击头像进入该角色的视角。轻触一次可显示完整句子，再次轻触推进。剧情左上角可返回，右上角的「声」「乐」分别控制语音和配乐。刷新页面会回到所选角色的开场。

## 本地开发与构建

推荐 Node.js 22.18+ 与 npm 10+。在项目目录运行：

```sh
npm ci
npm run dev
```

```sh
npm test
npm run build
npm run preview
```

构建同时产出网页和可直接从文件系统打开的 HTML。子目录部署时，可在 `.env.production.local` 中设置 `VITE_BASE_URL=/mbti-story/`。GitHub Pages 工作流会读取站点路径并设置该变量。

`npm run test:browser` 启动已构建网页的本地预览，同时验证断网环境下的文件入口。需要 Playwright 与 Chromium，可用 `PLAYWRIGHT_MODULE` 指定本机的 Playwright 入口。用 `STORY_SCREENSHOTS` 保留截图。

## 剧本与素材

原始角色参考保存在 [HTML Demo](docs/安谧与提艾.html)。生成器只解析 Demo 中的字面量。角色介绍、场景、对白、分支和结局在 [scripts/story](scripts/story/) 维护，修改后运行 `npm run story:generate`。两种入口共用同一套剧本、状态和播放逻辑。

[public/media](public/media/) 包含游戏实际使用的场景、彩色透明立绘、表情、头像、配乐和逐句普通话录音。立绘与表情由 AI 根据参考形象重绘，头像从对应版本单独裁切。六首场景配乐使用实录古琴、古筝和洞箫单音，以及竹笛、琵琶和堂鼓的合成音色。谱面和编曲见 `scripts/story/music.py`，使用 NumPy、SciPy 和仓库内的单音素材即可离线重新渲染。录音的作者、授权与加工说明随游戏分发。[配乐署名](public/media/music/CREDITS.txt)

配音采用本地 Qwen3-TTS VoiceDesign。需要重录新增台词时，在支持 Metal 的 Mac 上准备本地模型及安装了 `mlx-audio`、`lameenc` 的 Python 环境，然后执行：

```sh
python scripts/story/render-voice.py /path/to/Qwen3-TTS-12Hz-1.7B-VoiceDesign-4bit
```

音轨按说话人、语气和台词定位。脚本会跳过已完成的文件，可中断后续录。游玩时直接播放随包 MP3，录音播放失败时才尝试设备已安装的本地中文语音。
