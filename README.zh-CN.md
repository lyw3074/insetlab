<p align="center">
  <img src="docs/social-preview.png" alt="InsetLab — 浏览器中的论文局部放大图工具" width="100%">
</p>

<h1 align="center">InsetLab</h1>

<p align="center">
  <strong>在浏览器中制作论文级局部放大图。</strong><br>
  框选一次，整组对比图共用同一套版面；导出带 DPI 元数据的 PNG/JPG，或一键打包 ZIP。
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-1D2024?style=flat-square" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/runtime-zero%20dependencies-1D2024?style=flat-square" alt="零运行时依赖">
  <img src="https://img.shields.io/badge/distribution-single%20HTML%20file-D23C2E?style=flat-square" alt="单 HTML 文件">
  <img src="https://img.shields.io/badge/build-none-1D2024?style=flat-square" alt="无需构建">
  <img src="https://img.shields.io/badge/PRs-welcome-1D2024?style=flat-square" alt="欢迎 PR">
</p>

<p align="center">
  <a href="README.md">English</a> · <strong>简体中文</strong>
</p>

<p align="center">
  <a href="https://lyw3074.github.io/insetlab/"><img src="https://img.shields.io/badge/%E5%9C%A8%E7%BA%BF%E4%BD%93%E9%AA%8C-%E6%B5%8F%E8%A7%88%E5%99%A8%E7%9B%B4%E6%8E%A5%E6%89%93%E5%BC%80-D23C2E?style=flat-square" alt="在线体验"></a>
</p>

---

## 为什么做 InsetLab

论文中经常需要“主图 + 若干局部放大面板”的配图。用通用图像软件制作时，需要反复量坐标、拼面板、留边距；如果是一组对比图（原图、基线、去雾/复原结果……），每张图都要重复同样的操作，既繁琐又容易出现细微不一致。

**InsetLab** 专为这个流程设计：

- **单 HTML 文件，零运行时依赖**：用 Chrome 或 Edge 直接打开 `index.html` 即可离线使用。
- **实时合成预览**：主图上的彩色提取框与下方/右侧的放大面板所见即所得。
- **同组对比图共享配置**：多张图作为一组导入，只调一次提取框和版面，全组自动适用；不同分辨率按比例映射。
- **中英文界面切换**：右上角一键切换 简体中文 / English，选择会记住；也可用 `?lang=en` / `?lang=zh` 临时指定。
- **批量 ZIP 导出**：每张成员按自己的原始像素分辨率合成，打包成 ZIP 下载。
- **面向论文排版**：无损 PNG / 高质量 JPG、可透明背景、1×–4× 输出倍率，并写入 150/300/600 DPI 元数据。
- **本地优先、保护未发表图像**：所有处理都在浏览器内完成，不上传、不联网、无统计与外部字体。

<p align="center">
  <img src="docs/screenshot-main.png" alt="InsetLab 编辑器与内置程序化分辨率测试标板" width="100%">
</p>

<p align="center"><sub>内置程序化示例标板（1200 × 800）——由浏览器实时生成，不包含任何第三方图片。</sub></p>

---

## 功能特性

### 单图制作

- 在主图上**单击**即可在点击位置创建一个默认方框；**按住拖拽**可框选任意大小的矩形。
- 拖动方框移动位置，拖动八个控制点缩放，或在右侧直接输入像素级 X / Y / 宽 / 高。
- 每个区域可独立设置：颜色（8 个常用色 + 系统取色器）、框线粗细、放大倍数（1×–12×）、面板顺序。
- 支持复制、删除、调整顺序、撤销/重做、方向键微调（1 px，`Shift` 为 10 px）。
- **同步至全部**、**铺满主图宽度/高度**：自动计算统一放大倍数，让放大面板恰好铺满主图。
- 版面：**下方横排**（与常见论文配图一致）或**右侧竖排**。
- 可调画布留白、面板间隔、主图与面板间距。
- 可选面板编号（`A B C`、`a b c`、`1 2 3` 或不显示），编号位于面板**外侧上方**，不遮挡放大内容。
- 背景可选白色或透明。

### 同组对比图

- 顶部“导入图片”支持**一次多选**成组；也可先导入一张，再用左侧“同组图片”的 **+** 按钮随时追加。
- 点击组内任意图片即可切换预览；提取框、颜色、线宽、放大倍数与版面为**全组共用**。
- 分辨率不同的成员会**按比例映射**：坐标、线宽、留白、间距、编号字号都会按各自尺寸换算；未编辑的字段保留基准值，反复切换不会产生累计舍入误差。
- 撤销/重做记录以基准图坐标保存，切换成员后仍可正确撤销。
- 批量导出时逐张按各自像素合成，并打包为 ZIP。

<p align="center">
  <img src="docs/screenshot-group.png" alt="同组对比图：三张合成演示图共用一套版面，中间图片分辨率不同并按 0.88× 映射" width="100%">
</p>

<p align="center"><sub>同组演示（合成示意图，非真实论文数据）：一套版面三张图共用，1400 × 788 的成员按 0.88× 映射。</sub></p>

### 导出

<p align="center">
  <img src="docs/screenshot-export.png" alt="批量导出弹窗：导出范围、压缩包名称、倍率、格式、DPI 与背景" width="100%">
</p>

| 选项 | 说明 |
|---|---|
| 导出范围 | 当前图片，或同组全部 N 张（ZIP） |
| 格式 | PNG（无损，可选透明背景）或 JPG（质量 95，白底） |
| 输出倍率 | 1× / 2× / 3× / 4× |
| 分辨率标记 | 150 / 300 / 600 DPI，写入 PNG `pHYs` 或 JPEG JFIF 密度字段 |
| 批量命名 | 中文界面为 `<原文件名>_局部放大.<扩展名>`，英文界面为 `<原文件名>_inset.<扩展名>`；重名自动追加 `_2`、`_3`…… |
| ZIP 名称 | 中文界面默认 `<首张图名>_等N张_局部放大.zip`，英文界面默认 `<首张图名>_and_<N-1>_more_inset.zip`，均可修改 |
| 安全限制 | 单张超过 12000 px 或 6400 万像素时禁止导出；批量合计超过约 2.2 亿像素时提示降低倍率 |

> **关于 DPI 与倍率：** DPI 是写入文件的打印分辨率元数据。1× 直接使用原图像素尺寸；2×–4× 会对整张合成图重采样，但不会产生新的源图细节。放大面板本质上是对原图像素的局部放大。

---

## 快速开始

1. **在线体验：** 直接打开[在线 Demo](https://lyw3074.github.io/insetlab/)（所有处理都在浏览器本地完成）。
2. 或下载 / 克隆本仓库，用较新版本的 **Chrome / Edge** 打开 **`index.html`**（直接双击即可）。

页面默认展示程序化示例标板。点击右上角 **“导入图片”** 载入自己的图片，或直接在示例上体验。顶栏最右侧的 **中 / EN** 可随时切换界面语言。

运行时不需要构建、不需要服务器、不需要安装依赖，也不需要联网。

```bash
git clone https://github.com/lyw3074/insetlab.git
cd insetlab
# 用浏览器打开 index.html
```

---

## 使用方法

### 单张图片

1. 点击 **“导入图片”** 选择图片。
2. 在主图空白处**单击**放置默认方框，或按住**拖拽**框选区域。
3. 在右侧调整位置、尺寸、颜色、线宽与放大倍数。
4. 在 **“版面与输出”** 中设置下方/右侧排版、留白、间距、编号与背景。
5. 点击 **“导出图像”**，选择格式、倍率、DPI、背景后导出。

### 同组对比图

1. 点击 **“导入图片”** 一次选中多张图片成组；或先导入一张，再用左侧 **“同组图片”** 面板的 **+** 按钮追加更多图片。
2. 在任意一张成员图上调整提取框与版面——配置全组共用，立即生效。
3. 点击组内其他图片核对映射后的方框与放大面板。分辨率不同的成员会在列表显示 `映射 0.88×` 之类的提示。
4. 点击右上角 **“批量导出”**，保持 **“同组全部 N 张（ZIP）”**，选择导出选项后下载压缩包。

> 提示：如果在示例标板状态下通过 **+** 添加真实图片，示例标板会被新图片替换，不会混入对比组。

### 界面语言

- 默认显示简体中文。点击顶栏最右侧的 **EN** 切换为英文，点击 **中** 切回中文。
- 选择会保存在 `localStorage`（`insetlab.lang`），下次打开自动恢复。在网址后加 `?lang=en` 或 `?lang=zh` 可临时指定语言，不改变已保存的偏好。
- 切换语言会同步更新静态界面、悬浮提示、Toast 提示、属性面板摘要与导出弹窗，但**不会重置**提取框、样式、版面、撤销历史或已导入的图片。英文界面下对应按钮为 **Import / Export / Batch Export / Layout & Output** 等。
- 示例标板副标题、示例名称、色板名称以及未被手动修改的默认导出文件名会跟随语言变化（中文：`示例标板_局部放大`、`alpha_等3张_局部放大`；英文：`Demo Plate_inset`、`alpha_and_2_more_inset`）；手动输入的文件名保持不变。

### 快捷键

| 快捷键 | 功能 |
|---|---|
| `Ctrl+O` / `Cmd+O` | 导入新的一组图片 |
| `Ctrl+S` / `Cmd+S` | 打开导出弹窗 |
| `Ctrl+Z` | 撤销 |
| `Ctrl+Shift+Z` 或 `Ctrl+Y` | 重做 |
| `Ctrl+D` | 复制选中区域 |
| `Delete` / `Backspace` | 删除选中区域 |
| 方向键 | 移动选中区域 1 px |
| `Shift` + 方向键 | 移动选中区域 10 px |
| `Esc` | 停止当前拖拽 / 取消选中 |
| `0` | 合成图适应窗口 |
| `+` / `-` | 缩放预览视图 |
| `Ctrl` + 滚轮 | 以鼠标位置为中心缩放预览视图 |

数字输入框聚焦时，`Ctrl+Z` 作用于输入框文字本身；按 `Enter` 或点击别处让输入框失焦后，撤销才会作用于画布操作。

---

## 隐私说明

- 图片解码、合成、PNG/JPG 编码、元数据写入与 ZIP 打包全部在**本地浏览器**中完成。
- 没有后端、没有统计、没有遥测、没有远程字体、没有第三方脚本。
- 导入的图片以 Object URL 形式保存在内存中，替换或移出同组时释放。
- 导出文件通过 Blob 在本地生成下载，不会上传到任何服务器。

---

## 浏览器支持与已知限制

- **推荐环境：** 较新的桌面版 Chrome 或 Edge。界面按桌面宽度 1024 px 起设计，已在 1440×900、1366×768、1280×720、1024×768 下检查。
- Firefox 与 Safari 未正式测试；v1.1.0 不面向手机竖屏。
- 界面支持简体中文与英文，可在顶栏右侧切换；文档提供中英文双语。
- 放大面板保持原提取框的宽高比；当前仅支持下方横排与右侧竖排，自定义网格 / 自由摆放面板在路线图中。
- 放大基于原图像素，不包含超分辨率重建。
- 大图受浏览器 Canvas 内存上限约束，因此内置了导出尺寸与批量总像素保护。
- 暂不支持工程保存 / 加载（JSON 预设复用）。

---

## 部署在线 Demo（GitHub Pages）

本仓库是根目录含 `index.html` 的纯静态站点：

1. 将仓库推送到 GitHub（具体步骤见 [`RELEASE_CHECKLIST.md`](RELEASE_CHECKLIST.md)）。
2. 打开仓库 **Settings → Pages**，Source 选择 **Deploy from a branch**，分支 `main`，目录 `/ (root)`，保存。
3. 稍等片刻即可通过 `https://lyw3074.github.io/insetlab/` 访问。
4. 将该地址填入仓库右侧 **Website**，并补充到本 README 顶部。

无需额外的部署工作流；`.github/workflows/ci.yml` 仅用于运行冒烟测试。

---

## 开发与测试

运行时只有一个文件：

```text
index.html      # 页面结构 + CSS + Canvas 2D 合成渲染 + 导出 / ZIP 工具
```

测试依赖仅用于开发期：

```bash
npm install
npx playwright install chromium     # 或复用本机已安装的 Chrome（见下）
npm test
```

复用本机 Chrome、无需下载 Chromium：

```bash
# macOS / Linux
PW_CHANNEL=chrome npm test

# Windows PowerShell
$env:PW_CHANNEL = "chrome"; npm test
```

`tests/insetlab.spec.js` 中的冒烟测试覆盖：

- 示例标板加载与 300 DPI 单张 PNG 导出（校验尺寸与 `pHYs` 块）；
- 点击新增方框、样式修改、撤销与删除；
- 拖拽绘制自定义尺寸区域；
- 同组导入、跨分辨率比例映射、透明背景 600 DPI 批量 ZIP 导出；
- 导出弹窗的焦点循环、Esc 关闭与焦点恢复；
- 中英文切换：界面文案翻译、编辑内容保留、`localStorage` 持久化、`?lang=` 覆盖、英文单张 PNG 与英文命名的批量 ZIP 导出。

更多手工检查项与贡献规范见 [`CONTRIBUTING.md`](CONTRIBUTING.md)。

---

## 路线图

- [ ] 更多面板版式（2×2 网格、自定义位置、可拖动面板）
- [ ] 保存 / 加载可复用的版面预设（JSON）
- [x] 中英文界面切换
- [ ] 更多导出格式（TIFF、PDF、SVG 包装）
- [ ] 扩充自动化测试（边界场景、不同宽高比、大图保护）
- [ ] 期刊风格预设（线宽、编号字体、间距）

如果你的论文配图流程有 InsetLab 处理不好的具体场景，欢迎带示例草图提 Feature Request。

---

## 参与贡献

欢迎提交 Bug、文档修订、测试与聚焦的功能改进。请先阅读 [`CONTRIBUTING.md`](CONTRIBUTING.md)。

**请勿上传未发表的论文图片、期刊插图或任何没有授权的第三方素材。** Issue、截图与测试请使用内置程序化示例标板或合成图片。

---

## 开源协议

[MIT](LICENSE) © 2026 InsetLab Contributors。

内置示例标板由浏览器程序化生成，不包含第三方图片；README 截图仅使用示例标板与合成演示图。
