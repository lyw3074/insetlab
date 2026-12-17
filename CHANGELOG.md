# Changelog

All notable changes to InsetLab are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.1] - 2026-12-17

### Changed

- **Default box stroke width is now a fixed 4 px** for the demo plate and for newly created regions on an image (previously the demo plate used 6 px and new regions scaled with image size, e.g. 8 px on a 2400 × 1600 image). Existing regions in a comparison set still map stroke width proportionally across member resolutions.

## [1.1.0] - 2026-12-17

### Added

- **Bilingual interface (简体中文 / English)**: a compact `中 / EN` switch at the right end of the top bar translates every static label, tooltip, ARIA label, toast, inspector summary, error message and export-dialog string. The preference is stored in `localStorage` (`insetlab.lang`); `?lang=en` / `?lang=zh` in the URL overrides it for a visit.
- Language-aware defaults: the procedural demo plate subtitle, sample name, colour swatch names and untouched export filenames follow the active language (`Demo Plate_inset`, `alpha_and_2_more_inset.zip` in English; `示例标板_局部放大`, `alpha_等3张_局部放大.zip` in Chinese). Custom filenames and all edits, regions, layout and undo history are preserved when switching.
- English README screenshots (`docs/screenshot-main-en.png`, `docs/screenshot-group-en.png`, `docs/screenshot-export-en.png`).
- Two Playwright tests covering language switching, edit preservation, `localStorage` persistence, `?lang=` override and English single/batch export naming.

### Changed

- Top bar tightens spacing below 1080 px so the language switch fits beside Undo/Redo, Import and Batch Export without overlapping the document chip.
- Inspector title and centre readout truncate with an ellipsis when space is tight.
- Documentation (README, README.zh-CN, CONTRIBUTING, release checklist) updated for the bilingual interface and v1.1.0.

## [1.0.0] - 2026-12-17

First public release.

### Added

- **Single-file, zero-dependency editor** for publication-ready zoomed inset figures.
- **Interactive ROI editing** on the main image: click to create, drag to draw, drag to move, eight resize handles, numeric position/size fields, duplicate, delete, reorder, undo/redo.
- **Per-region styling**: 8 curated colours + custom colour picker, adjustable line width, magnifications from 1× to 12×, sync-to-all and fill-width/fill-height helpers.
- **Layout engine**: panels below (row) or to the right (column), configurable margins and gaps, automatic centring, optional panel labels (A/B/C, a/b/c, 1/2/3) placed outside the panels so no image detail is covered, white or transparent background.
- **Comparison sets**: import multiple images as one group, append more images later, switch between members, remove members. One shared set of boxes and layout settings applies to every member; coordinates, stroke width, spacing and label size are mapped proportionally when member resolutions differ, without cumulative rounding drift.
- **Batch export**: compose every group member at its own resolution and download a ZIP archive with one figure per member (`<original-name>_局部放大.png/.jpg`). Duplicate names are de-duplicated automatically.
- **High-quality export**: PNG (lossless, optional transparency) or JPEG (quality 95), 1×–4× output scale, 150/300/600 DPI metadata written into PNG `pHYs` and JPEG JFIF density fields, with output-size guards.
- **Import options**: file picker (multi-select), drag & drop (multiple files form a comparison set), and `Ctrl+V` paste from the clipboard.
- **Built-in procedural demo plate** (1200×800 resolution test target) generated in-browser; no external images or assets are bundled.
- **Privacy by design**: all image processing stays in the local browser; no uploads, analytics or network requests.
- **Public test suite and CI**: Playwright smoke tests and a GitHub Actions workflow.
