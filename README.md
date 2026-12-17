<p align="center">
  <img src="docs/social-preview.png" alt="InsetLab — publication-ready zoomed inset figures in the browser" width="100%">
</p>

<h1 align="center">InsetLab</h1>

<p align="center">
  <strong>Publication-ready zoomed inset figures, straight from your browser.</strong><br>
  Frame once. Apply the same layout to an entire comparison set. Export DPI-tagged PNG/JPG or a batch ZIP.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-1D2024?style=flat-square" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/runtime-zero%20dependencies-1D2024?style=flat-square" alt="Zero runtime dependencies">
  <img src="https://img.shields.io/badge/distribution-single%20HTML%20file-D23C2E?style=flat-square" alt="Single HTML file">
  <img src="https://img.shields.io/badge/build-none-1D2024?style=flat-square" alt="No build step">
  <img src="https://img.shields.io/badge/PRs-welcome-1D2024?style=flat-square" alt="PRs welcome">
</p>

<p align="center">
  <strong>English</strong> · <a href="README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <a href="https://lyw3074.github.io/insetlab/"><img src="https://img.shields.io/badge/live%20demo-open%20in%20browser-D23C2E?style=flat-square" alt="Live demo"></a>
</p>

## Demo video

45-second walkthrough (Chinese narration with captions): import a comparison set, frame three regions, switch resolutions, batch-export a ZIP.



https://github.com/user-attachments/assets/2146c6e3-2e69-4cf8-ada3-b99a44f66a40



---

## Why InsetLab

Papers and theses often need a main figure with highlighted regions plus magnified detail panels underneath. Doing this in a general image editor is repetitive, and doing it for a comparison set (input, baseline, restored, …) usually means repeating the same crop coordinates and spacing on every image.

**InsetLab** is a small, local-first tool built for that workflow:

- **One HTML file, zero runtime dependencies** — open `index.html` in Chrome or Edge and work offline.
- **Live composite preview** — coloured boxes on the main image and the magnified panels are rendered exactly as they will be exported.
- **Comparison sets** — import several images as one group, tune boxes and layout once, and apply the same configuration to every member. Different resolutions are mapped proportionally.
- **Bilingual interface** — switch between 简体中文 and English from the top bar; the choice is remembered, and `?lang=en` / `?lang=zh` overrides it for a visit.
- **Batch ZIP export** — compose every member at its own resolution and download a ready-to-use archive.
- **Publication-oriented output** — lossless PNG or high-quality JPG, optional transparent background, 1×–4× output scale, and 150/300/600 DPI metadata written into the files.
- **Private by design** — images are processed in the browser; nothing is uploaded, and the page makes no network requests.

<p align="center">
  <img src="docs/screenshot-main-en.png" alt="InsetLab editor in English with the built-in procedural resolution test plate" width="100%">
</p>

<p align="center"><sub>The built-in procedural demo plate (1200 × 800) in the English interface — generated in the browser, no bundled third-party images.</sub></p>

---

## Features

### Single-figure workflow

- Click on the main image to create a default square region, or drag to draw a custom rectangle.
- Drag a region to move it; use eight handles to resize it; or type exact pixel values.
- Per region: colour (8 curated swatches + custom picker), stroke width, magnification (1×–12×), and order in the panel row.
- Duplicate, delete, reorder, undo/redo, arrow-key nudging (1 px, or 10 px with `Shift`).
- **Sync magnification to all** and **fill main width/height** helpers.
- Layout options: panels **below** the main image (row) or **to the right** (column).
- Adjustable canvas margin, gap between panels and gap between the main image and panels.
- Optional panel labels (`A B C`, `a b c`, `1 2 3`, or none) placed **above** each panel so they never cover image detail.
- White or transparent background.

### Comparison sets

- Import multiple images at once from the file picker, drag & drop, or append them later from the **Comparison Set** panel (`+`).
- Click any member to switch the preview. Boxes, colours, line widths, magnification and layout are **shared by the whole set**.
- Members with different resolutions are mapped proportionally: coordinates, stroke width, margins, gaps and label size are scaled to each image. Unedited fields keep their reference values, so repeated switching does not accumulate rounding drift.
- Undo/redo works across member switches because history is stored in the reference coordinate space.
- Batch export composes every member using its own pixels and packs the results into a ZIP archive.

<p align="center">
  <img src="docs/screenshot-group-en.png" alt="Comparison set with three synthetic demo images sharing one layout; the middle image has a different resolution and is mapped proportionally" width="100%">
</p>

<p align="center"><sub>Comparison set demo in the English interface (synthetic images, not real data). One layout, three images; the 1400 × 788 member is mapped at 0.88×.</sub></p>

### Export

<p align="center">
  <img src="docs/screenshot-export-en.png" alt="Batch export dialog with scope, filename, output scale, format, DPI and background options" width="100%">
</p>

| Option | Details |
|---|---|
| Scope | Current image, or all members of a comparison set (ZIP) |
| Format | PNG (lossless, optional transparency) or JPG (quality 95, white background) |
| Output scale | 1×, 2×, 3×, 4× |
| DPI metadata | 150, 300, 600 DPI — written as PNG `pHYs` or JPEG JFIF density fields |
| Batch naming | ZIP contains `<original-name>_inset.<ext>` in English (`<original-name>_局部放大.<ext>` in Chinese); duplicate names receive `_2`, `_3`, … |
| ZIP name | Defaults to `<first-image>_and_<N-1>_more_inset.zip` in English (`<first-image>_等N张_局部放大.zip` in Chinese); editable |
| Safety guard | Blocks exports over 12,000 px on a side or 64 MP per image; batch exports over ~220 MP total are blocked |

> **Note on DPI and scaling:** DPI is stored as file metadata. 1× export uses the source pixel dimensions directly; 2×–4× resamples the whole composite and does not create new source detail. Magnified panels are crops of the original pixels at the chosen magnification.

---

## Quick start

1. **Try it in your browser:** open the [live demo](https://lyw3074.github.io/insetlab/) — no installation needed (processed entirely in your browser).
2. Or download or clone this repository and open **`index.html`** in a recent Chrome or Edge — double-clicking the file is enough.

InsetLab opens with a procedural demo plate. Click **Import** (导入图片) to load your own image(s), or keep playing with the demo. Use the **中 / EN** switch at the far right of the top bar to change the interface language.

No build step, no server, no package installation, and no internet connection are required at runtime.

```bash
git clone https://github.com/lyw3074/insetlab.git
cd insetlab
# open index.html in your browser
```

---

## How to use

### Single image

1. Click **Import** (导入图片) to choose an image.
2. Click an empty spot on the main image to place a default box, or drag to draw one.
3. Adjust position, size, colour, line width and magnification in the right panel.
4. Use **Layout & Output** (版面与输出) to choose bottom/right layout, margins, labels and background.
5. Click **Export** (导出图像), choose format, scale, DPI and background, then export.

### Comparison set

1. Click **Import** (导入图片) and select several images at once, or import one image first and use the **+** button in the left **Image Set** (同组图片) panel to append more.
2. Tune boxes and layout on any member — the configuration is shared immediately.
3. Click another member to verify the mapped boxes and panels. Members with a different resolution show a `mapped 0.88×` (映射 0.88×) note in the list.
4. Click **Batch Export** (批量导出), keep **All N in set (ZIP)** (同组全部 N 张（ZIP）), adjust export options, and download the archive.

> Tip: if you start from the demo plate and add real images via **+**, the demo plate is replaced by your images instead of being kept in the group.

### Interface language

- The interface starts in Simplified Chinese. Click **EN** at the far right of the top bar to switch to English, or **中** to switch back.
- The choice is stored in `localStorage` (`insetlab.lang`) and restored on the next visit. Add `?lang=en` or `?lang=zh` to the URL to override it for a visit without changing the saved preference.
- Switching language translates the static UI, tooltips, toasts, inspector summaries and the export dialog. It does **not** reset your regions, styles, layout, history or images.
- The demo plate subtitle, sample name, swatch names and untouched default export filenames follow the active language (`Demo Plate_inset`, `alpha_and_2_more_inset` in English; `示例标板_局部放大`, `alpha_等3张_局部放大` in Chinese). Custom filenames you typed are kept as-is.

### Keyboard shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl+O` / `Cmd+O` | Import a new set of images |
| `Ctrl+S` / `Cmd+S` | Open the export dialog |
| `Ctrl+Z` | Undo |
| `Ctrl+Shift+Z` or `Ctrl+Y` | Redo |
| `Ctrl+D` | Duplicate selected region |
| `Delete` / `Backspace` | Delete selected region |
| Arrow keys | Move selected region by 1 px |
| `Shift` + arrow keys | Move selected region by 10 px |
| `Esc` | Stop the current drag / deselect region |
| `0` | Fit composite to window |
| `+` / `-` | Zoom the preview view |
| `Ctrl` + mouse wheel | Zoom the preview view around the pointer |

While a number input is focused, `Ctrl+Z` applies to the text field itself. Blur the field (click elsewhere or press `Enter`) to undo canvas edits.

---

## Privacy

- All decoding, compositing, PNG/JPG encoding, metadata writing and ZIP creation happen **locally in your browser**.
- There is no backend, no analytics, no telemetry, no remote fonts, and no third-party script.
- Imported images are held in memory as object URLs and are released when replaced or removed.
- The exported files are generated as Blob downloads; nothing is stored on a server.

---

## Browser support and limitations

- **Recommended:** recent desktop Chrome or Edge. The layout is designed for desktop widths from 1024 px upward and was verified at 1440×900, 1366×768, 1280×720 and 1024×768.
- Firefox and Safari are not officially tested. Mobile/touch-first layouts are out of scope for v1.1.0.
- The interface supports Simplified Chinese and English (switch in the top bar); the READMEs are bilingual.
- Panels preserve the aspect ratio of their regions. Available layouts are bottom row and right column; custom grids / free panel placement are on the roadmap.
- Magnification enlarges existing pixels; InsetLab does not perform super-resolution.
- Large images are supported subject to browser canvas limits, which is why output-size guards are enforced.
- Project save/load (reusable JSON presets) is not implemented yet.

---

## Deploying a live demo (GitHub Pages)

The repository is a static site with `index.html` at the root:

1. Push the repository to GitHub (see [`RELEASE_CHECKLIST.md`](RELEASE_CHECKLIST.md)).
2. In **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
3. Your demo will be available at `https://lyw3074.github.io/insetlab/`.
4. Add that URL to the repository **Website** field and to the top of this README.

No GitHub Actions deployment step is required; the workflow in `.github/workflows/ci.yml` only runs the smoke tests.

---

## Development and testing

The runtime is a single file:

```text
index.html      # markup + CSS + Canvas 2D renderer + export/ZIP helpers
```

Development dependencies exist only for automated testing:

```bash
npm install
npx playwright install chromium     # or reuse installed Chrome (see below)
npm test
```

To reuse an installed Chrome instead of downloading Chromium:

```bash
# macOS / Linux
PW_CHANNEL=chrome npm test

# Windows PowerShell
$env:PW_CHANNEL = "chrome"; npm test
```

The smoke suite in `tests/insetlab.spec.js` covers:

- demo plate load and 300 DPI PNG export (dimensions + `pHYs` chunk),
- click-to-add, property edits, undo and delete,
- drag-to-draw custom regions,
- comparison-set import, proportional resolution mapping, transparent 600 DPI batch ZIP export,
- export dialog focus trap, Escape handling and focus restore,
- language switching: translated UI, edits preserved, `localStorage` persistence, `?lang=` override, English single PNG and English-named batch ZIP.

Two procedural demo-plate PNGs for manual checks live in `tests/fixtures/`: `测试标板_标准_1200x800.png` (1200 × 800) and `测试标板_高清_2400x1600.png` (2400 × 1600).

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for manual checks and contribution guidelines.

---

## Roadmap

- [ ] Additional panel layouts (2×2 grid, custom positions, draggable panels)
- [ ] Save/load reusable layout presets (JSON)
- [x] Bilingual interface (简体中文 / English)
- [ ] More export formats (TIFF, PDF, SVG wrapper)
- [ ] Expanded automated coverage (edge cases, different aspect ratios, large-image guards)
- [ ] Optional journal-style presets (line widths, label fonts, spacing)

Have a concrete paper-figure workflow that InsetLab does not handle well? Open a feature request with an example layout sketch.

---

## Contributing

Contributions are welcome — bug reports, documentation fixes, tests and focused features. Please read [`CONTRIBUTING.md`](CONTRIBUTING.md) first.

**Please do not upload unpublished paper images, journal figures, or any third-party assets you do not have rights to.** Use the built-in procedural demo plate or synthetic images in issues, screenshots and tests.

---

## License

[MIT](LICENSE) © 2026 lyw3074.

The built-in demo plate is generated procedurally in the browser and contains no third-party images. The README screenshots use the demo plate and synthetic demo images only.
