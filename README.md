# 无尽公路

网页、抖音手机端和电脑端从同一份 `src/` 构建。玩法、3D 渲染、界面和素材数据共享。画布按视口重排，鼠标和触摸共用界面绘制时生成的命中区域。

## 修改位置

| 路径 | 内容 |
|---|---|
| `src/main/` | 游戏数据、战斗、回放、菜单与音频 |
| `src/gpu/` | 3D 渲染、战斗演示及渲染入口 |
| `src/shared/` | 界面和渲染共用的视口算法与翻译词表 |
| `src/ui/` | 自适应画布界面、点按、拖动与屏幕合成 |
| `src/data/` | 共享素材索引 |
| `platform/browser.js` | 浏览器本地存档 |
| `platform/douyin/` | 手机端宿主 SDK、场景入口及两端共用的运行素材 |

## 构建与打包

游戏版本只在 `VERSION` 修改。网页和抖音构建会读取同一版本；抖音小站的草稿包编号由平台在上传时分配。

- `python build.py web` 生成 `dist/`。用静态服务器打开，同一个地址支持桌面和手机浏览器。
- `python build.py douyin` 生成 `dist-douyin/`。传给抖音小站CLI 的 `pack` 可生成手机包。
- `douyin-interact-bridge-cli pack-pc dist` 直接从 `dist/` 生成抖音小站电脑包。
- `python build.py all` 一次生成两份产物。可加 `--output-root` 指定产物目录。

工程由 2026-12-25 从自有打包成品恢复。原始资源与历史归档可用于追溯，日常修改集中在 `src/`。
