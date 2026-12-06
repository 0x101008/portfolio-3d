# 0x101008 · 手绘三维作品集

一条手绘的 3D 走廊：四扇门通向四个房间（关于 / 作品 / 在工作 / 联系），纸撕转场、漂浮显示器、成就与声音面板。

线上：<https://0x101008.github.io/portfolio-3d/>

## 技术

- Vite + React 19 + `@react-three/fiber` + `three r182` + GSAP
- 全部素材（纸纹、木地板、铅笔线、门、相框、显示器贴图）**由脚本程序化生成**，见 `scripts/gen-assets.py`
- 字体：Cabin Sketch / Fredericka the Great / Rubik Scribble（SIL OFL，随仓库附 `fonts/`）

## 来源与致谢

引擎骨架来自开源项目 [ITomPoland/portfolio-itom](https://github.com/ITomPoland/portfolio-itom)（MIT，作者 Tomasz "ITom" Szmajda）。
本仓库做了这些替换与改造：

- 内容层：Sanity CMS → 本地静态数据（`src/components/canvas/rooms/Studio/contentData.js`）
- 素材层：原作者的手绘贴图与第三方音效 **全部移除**，改为程序化生成的纸笔风格素材
- 移除 PostHog 埋点；标题/描述/无障碍文案/联系链接改成本站自己的
- 部署：GitHub Pages（`main` 分支 `/docs` 目录）

## 本地开发

```bash
npm ci
npm run dev            # http://localhost:5173/portfolio-3d/
npm run build          # 输出到 docs/
```

## 许可

- 本站内容与自产素材：MIT
- 引擎代码：MIT（见 `LICENSE`，保留原作者版权声明）
- 字体：SIL Open Font License

## 生成素材

```bash
python3 scripts/gen-assets.py     # 需要 Pillow；会重写 public/textures/**
```

