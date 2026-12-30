# 秋天落叶随风飘扬动效 · Autumn Leaves in the Wind (Remotion)

基于 [Remotion](https://www.remotion.dev/) 构建的 **1080×1080 / 12 秒 / 30fps** 纯程序化插画动效短片，遵循 [`vibe-motion`](https://github.com/vibe-motion/create-vibe-motion) 的分层目录结构（`motion/` 场景源码 + `remotion/` 渲染壳层 + `scripts/` 辅助脚本）。

> Inspired by **“秋天落叶随风飘扬动效”** on [Motionface](https://motionface.cc/?recording=836d722b-2ad6-4283-b271-8a72afbcb46d) (`836d722b-2ad6-4283-b271-8a72afbcb46d`).

## 视觉与动效复刻分析

| 维度 | 参考原片特征 | 本项目程序化实现 |
| --- | --- | --- |
| 画幅与时长 | 720×1280（9:16 竖屏），约 5.08s | **1080×1080（1:1 方形）**，**12.0s / 360 帧 @ 30fps** |
| 墙面与光影 | 暖奶油色灰泥肌理墙、左上树影斑驳、细微竖向墙缝 | SVG `feTurbulence` + `feDiffuseLighting` 灰泥浮雕与柔化色块、动态摇曳斑驳树影、边缘暗角 |
| 建筑立面 | 古典门廊线脚、上方裸露砖墙、琥珀色木门窗、橱窗拼贴画作 | 手绘微扰动裸露砖缝、齿状檐口、壁柱、蜂蜜柚木门窗、橱窗微缩黑白画框与玻璃反光 |
| 树干与树冠 | 曲折深褐树干紧贴门左拱过砖墙，浓密红→橙→金风吹冠层 | ~760 片分层手绘银杏/枫叶/花瓣叶形笔触，按离主干距离施加行波滞后摆动与墙面投影 |
| 落叶景深 | 贴墙清晰落叶 + 门廊中景落叶 + 镜头前大虚化前景叶 | 三层景深粒子流（185 片带墙面投影的远景叶 + 88 片中景主叶 + 24 片高斯虚化前景叶） |
| 人物编排 | 赭黄大衣女孩侧身走近、抬头伸手接住飘落的秋叶 | 0–2.2s 轻步走到人行道视点；2.2–8.6s 抬头抬臂迎风，围巾、裙摆与发丝随阵风曲线波动 |
| 镜头节奏 | 随风渐强轻微推镜右移 | 平滑推镜（`1.00 → 1.062`）配合三段阵风包络，尾声轻柔回落 |
| 声音设计 | 舒缓氛围钢琴与秋风感 | `scripts/generate-audio.py` 纯 Python 标准库合成 12s 立体声弱音钢琴与随风起伏的环境风声 |

## 项目结构（`vibe-motion` 风格）

```text
autumn-leaves-wind-remotion/
├── motion/
│   ├── composition-id.js          # Composition ID: AutumnLeavesWind
│   ├── config.js                  # 默认布局与动画参数（可直接在 Studio 调整）
│   ├── timeline.js                # 阵风包络、累计风速积分、镜头与人物姿态编排
│   ├── palette.js                 # 灰泥/砖石/木门/秋叶色带/大衣配色表
│   ├── random.js                  # 确定性 mulberry32 伪随机数与缓动工具
│   ├── plugin.js                  # vibe-motion 插件描述对象
│   ├── project.js                 # ACTIVE_COMPOSITION 配置导出
│   ├── Scene.jsx                  # 主场景合成（含 SVG 景深分层与音频）
│   └── layers/
│       ├── PlasterWall.jsx        # 暖色灰泥纹理墙与动态树影
│       ├── DoorwayFacade.jsx      # 古典门廊、裸露砖墙与橱窗画作
│       ├── AutumnTree.jsx         # 盘曲树干、760 片动态冠层与根部叶堆
│       ├── GirlFigure.jsx         # 赭黄大衣女孩骨骼姿态与随风摆动
│       ├── SwirlingLeaves.jsx     # 三层景深伪 3D 翻转落叶系统
│       └── AtmosphericOverlays.jsx# 金色尘粒、柔光、暗角与可选标题水印
├── remotion/
│   ├── index.jsx                  # Remotion 入口 registerRoot
│   ├── CompositionRoot.jsx        # 注册 1080×1080 Composition
│   └── VideoComposition.jsx       # 参数透传壳层
├── public/
│   └── audio/
│       └── autumn-wind-piano.wav  # 合成的 12s 立体声环境配乐
├── scripts/
│   ├── generate-audio.py          # 复现音频生成脚本（仅需 Python 3 标准库）
│   └── render.mjs                 # 自动探测本机 Chrome 的 MP4 渲染脚本
├── remotion.config.js
├── package.json
├── package-lock.json
└── README.md
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动 Remotion Studio 实时预览

```bash
npm run dev
# 或
npm run studio
```

### 3. 查看已注册的 Composition

```bash
npm run compositions
```

### 4. 渲染完整 1080×1080 MP4 视频

```bash
npm run render
# 默认输出：out/autumn-leaves-wind.mp4（H.264 / yuv420p / CRF 18 / 30fps / 12s）
```

如需自定义输出路径或帧范围：

```bash
node scripts/render.mjs out/custom.mp4 AutumnLeavesWind --frames=0-149
```

如需渲染单帧静帧预览：

```bash
npm run still
```

### 5. 重新生成配乐音频（可选）

```bash
npm run audio
```

## 可调参数（Props）

在 `motion/config.js` 或 Remotion Studio 侧栏中可实时调整：

- `windStrength`（默认 `1.0`）：整体阵风强度系数
- `leafDensity`（默认 `1.0`）：三层飘落秋叶密度倍率
- `seed`（默认 `20261230`）：确定性随机种子，修改后可获得全新的砖缝、画作与落叶排布
- `enableAudio`（默认 `true`）：是否启用合成钢琴与秋风配乐
- `showTitleOverlay`（默认 `false`）：是否在右上角显示极简标题水印（默认关闭以保持纯插画画面）
- `titleText` / `subtitleText`：标题与副标题文案

## License

MIT
