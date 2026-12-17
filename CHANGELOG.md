# Changelog

All notable changes to InsetLab are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
