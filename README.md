# Campus Founder

[打开校园创业模拟器](https://deveason.github.io/campus-founder/) · [普通清晰度离线包](https://github.com/DevEason/campus-founder/releases/latest/download/Campus-Founder-Standard.zip) · [完整清晰度离线包](https://github.com/DevEason/campus-founder/releases/latest/download/Campus-Founder-Full.zip)

你会多花 10 元，把自己的店名写上餐厅菜单吗？用 100 元在南科大试开三天卷饼店。先试只租厨房，再让连锁餐厅用自己的店名卖。最后换上你的招牌，看看搬到另一家店后，谁还会来找你。

![Campus Founder on the SUSTech campus](presentation/scenes/01.png)

## 一张地图，两种玩法

- **自由游玩**。拖动摊位选址，比较早中晚的客流与回本线。切换合作方式，再决定是否开卖。
- **引导**。点顶部按钮或按 H 开关讲解。方向键推进或回看。在地图上点击“海报”和“第二页”可展开或收起。[两页 PPT](presentation/Campus-Founder.pptx) 和 [场景实图](presentation/scenes/) 可另行下载。F 全屏，A 两分钟定时演示，K 收起二维码，Q 放大。
- **同一局**。切换玩法保留营业进度。各设备独立模拟。自由调整过店铺或备货量后，提示随当前经营数据变化。引导中按 Home 从标准案例重新开始。
- 金额、客流、订单和关注均为教学模拟，不代表真实交易。构想源于课堂阅读 *Food Business 2.0: Accelerating the Entrepreneur*。

## [快捷键说明](https://deveason.github.io/campus-founder/#shortcuts)

点击右上角的问号，或按 `?`、`/`、`F1` 打开。面板会先显示当前场景，可以切到另一组查看。按 Esc 收起并继续。

| 场景 | 按键 | 操作 |
| --- | --- | --- |
| 经营 | 1、2、3 | 选择早、中、晚场 |
| 经营 | 空格或 Enter | 执行当前主要操作 |
| 经营 | R | 收摊后重试 |
| 地图 | 0、+、− | 切换全图与柜台、放大、缩小 |
| 地图 | C、L、F | 三维校园、切换语言、全屏 |
| 讲解 | H、A | 切换引导、开始或暂停自动演示 |
| 讲解 | ←、→ 或 PgUp、PgDn | 上一步、下一步 |
| 讲解 | P、T、V | 海报、第二页、分镜 |
| 讲解 | K、Q | 收起或展开二维码、放大或还原二维码 |
| 讲解 | Home | 从开场重新讲解 |

## 三维校园

点相机，或[直接看校园](https://deveason.github.io/campus-founder/#campus)。普通清晰度保留原始校园三维重建、植被、地形、明暗与碰撞，优先保证移动流畅。完整清晰度会额外加载附近的立面、精细植被和材质。选择清晰度之后才下载三维数据，实际流量取决于游览范围。需要 WebGL 2 和 DecompressionStream。

| 操作 | 电脑 | 手机 |
| --- | --- | --- |
| 平移 | WASD 或方向键 | 左侧摇杆 |
| 升降 | Enter 上升，Shift 下降 | 右侧升降按钮 |
| 调速 | 滑杆、减号与加号按钮，或方括号键 | 滑杆和两端按钮 |
| 视角 | 拖动转向，滚轮缩放 | 拖动转向，双指缩放 |

默认 48 米/秒，可在 6 至 120 米/秒之间调节。切换到环绕模式后点左上角地名选择视角。在可经营地点点“在此开店”回到当前游戏。

## 离线运行

先下载和解压上方任一 ZIP。需要电脑上已安装 Python 3.9+ 或 Node.js 18+。Windows 双击 Start-Windows.cmd。macOS / Linux 进入解压目录后运行 `sh Start.sh`。保留本地服务窗口。网站与模型均可离线运行。二维码和外部链接需要互联网。

## Build and maintain

This is a bilingual noncommercial class project. The repository includes the web source, prepared map and model data, speaker-controlled opening animation, static slides and scene images. The two modes share one simulation and camera. The presentation controls never request a separate game.

Run these commands at the repository root with Node.js 18+.

```sh
npm ci
npm run build
npm run serve
```

The static site is in [docs](docs/). To serve the checked-in build without npm, use `python serve.py --open`. To produce both zip downloads use `python distribute.py` after building. The single-file simulator in release/Campus-Founder.html plays offline and uses the hosted 3D campus for the optional flight. The ZIP editions include the 3D files locally.

- [Game and data](src/wx/miniprogram/lib/) · [Web controls](src/unified/) · [Kiosk animation](src/stage/)
- [3D integration](src/campus/) · [Adapted viewer source](src/walk/public/js/) · [Model assets](docs/campus/assets/) · [Tile offsets](src/campus/packs.json)
- [Class poster](presentation/Poster.png) · [Reading notes](presentation/Reading.png) · [QR](presentation/Campus-Founder-QR.png)

GitHub Pages serves main /docs. All runtime files use relative paths. If the project moves, update the public URL, QR code, poster links, static slide archive and release links together. There is no server-side game state. The optional worksheet photo stays in the browser.

## Credits

The 3D experience adapts [SUSTech Campus Walk](https://github.com/sustech-campus/sustech-campus-walk), © 2026 SUSTech Campus Walk contributors. Code under Apache 2.0, original model, artwork and screenshots under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Adaptations include packed files for streaming, building orbit, flight controls, selectable detail levels and location handoff to the simulator.

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). See [third-party notices and license texts](docs/campus/credits.txt), [map credits](licenses/Campus-Map.md) and [licenses](licenses/). No university endorsement. Not for navigation.
