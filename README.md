# 0x101008 · 纸上工作室

[进入工作室](https://0x101008.github.io/portfolio-3d/) · 点击双门，滚动或滑动浏览走廊。右上角的地图可以直达关于、画廊、工作室和联系房间。左下角作品索引不依赖 WebGL。

作品：[相遇模拟器](https://0x101008.github.io/multiverse/) · [她没有完整的一生](https://0x101008.github.io/she-life/) · [时光信笺介绍](https://0x101008.github.io/sticker/) · [速写本](https://0x101008.github.io/portfolio/)

场景代码基于 [Tomasz Szmajda 的 portfolio-itom](https://github.com/ITomPoland/portfolio-itom)，保留 MIT LICENSE。纸门、猫、地图及房间插图为本站重新绘制，项目图片来自上述公开作品。上游个人素材不在其代码授权内。字体 Cabin Sketch、Inter、Fredericka the Great、Rubik Scribble 遵循 SIL OFL。

开发：Node 22+，`npm ci && npm run dev`。发布目录为 `docs/`，用 `npm run build -- --outDir docs` 更新。验收需本机 Chromium 及 puppeteer-core：`node checks/browser.cjs https://0x101008.github.io/portfolio-3d/`。脚本通过实际点击保存 14 张场景截图及报告。
