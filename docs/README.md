# 手绘走廊 · portfolio-3d

一条手绘的三维走廊，四扇门通向关于 / 在做 / 作品 / 联系。

- **没有任何引擎依赖**：一个 WebGL2 片元着色器做光线求交，一个 8.7KB 的 `corridor.js` 负责相机、点击命中与面板。
- 门的位置只有一处定义（`DOOR_Z`），着色器与点击命中都从它生成——不会再出现"看得见点不到"。
- 纸纹、铅笔排线、暗角全部在着色器里算，没有贴图请求。
- 渲染不出来时页面会自己说明原因（WebGL2 缺失 / 着色器编译失败）。

线上：<https://0x101008.github.io/portfolio-3d/>

## 为什么重写

上一版用 `@react-three/fiber` + 原作者的 221 个手绘素材；字体格式不兼容导致 `<Suspense>` 永久挂起（draw calls = 0，页面纯白却无报错）。判断"白屏"的唯一可靠方式是数 WebGL draw calls 与看像素分布，而不是看 canvas 是否存在。

## 本地

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000/
```
