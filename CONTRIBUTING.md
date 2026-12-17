# Contributing to InsetLab

Thanks for considering a contribution! InsetLab is intentionally small: one HTML file, no runtime dependencies, no build step. Please keep that spirit in mind.

## Ways to help

- **Bug reports** with exact reproduction steps, browser version and image sizes.
- **Feature requests** that solve a concrete paper-figure workflow problem. Open an issue before sending a large pull request.
- **Documentation fixes** (both `README.md` and `README.zh-CN.md`).
- **Smoke tests** that cover user-visible behaviour.

## Ground rules

- Do **not** commit paper images, journal figures, screenshots containing unpublished results, or third-party assets you do not have rights to. Use the built-in procedural demo plate or synthetic images.
- Keep the runtime zero-dependency and offline-first. The page must work when opened directly via `file://`.
- Avoid adding network requests, analytics, trackers or remote fonts.
- Preserve the existing visual language (warm neutral surfaces, vermilion accent, compact instrument-like controls).
- Keep all edits accessible: keyboard focus states, labels, tooltips and sensible hit targets.

## Development setup

Runtime: none. Open `index.html` in Chrome or Edge.

For the test suite (development only):

```bash
npm install
npx playwright install chromium   # or reuse installed Chrome: PW_CHANNEL=chrome npm test
npm test
```

On Windows PowerShell, set the environment variable separately if you want to reuse installed Chrome:

```powershell
$env:PW_CHANNEL = "chrome"; npm test
```

## Manual checks before opening a pull request

1. Open `index.html` directly and verify the built-in demo plate renders.
2. Create, move and resize a region; change colour, line width and magnification; undo/redo.
3. Switch between bottom row and right column layouts; toggle labels and transparent background.
4. Import a single image and a comparison set (multi-select, drag & drop or paste).
5. Edit one image in a comparison set, switch members and confirm the shared layout maps proportionally.
6. Export a single PNG, a single JPG, and a batch ZIP (PNG + JPG, 1× and 2×, transparent background).
7. Switch the interface language with **中 / EN**, reload to confirm persistence, and check that the export dialog, toasts and dynamic summaries are translated.
8. Confirm no console errors and that the page still works offline.

## Code layout

Everything lives in `index.html`:

- CSS design tokens and UI styles in `<style>`.
- A small set of DOM-rendered controls plus a Canvas 2D composite renderer in `<script>`.
- Interface strings live in the `I18N` dictionary (`zh` and `en` packs) near the top of the script. Static markup uses `data-i18n`, `data-i18n-title`, `data-i18n-aria` and `data-i18n-placeholder` attributes; generated copy calls `t(key, vars)`. Keep both packs in sync and never hard-code user-facing text outside `I18N`.
- Comparison-set configuration is stored in a reference coordinate space (first image of the group) and mapped per member resolution; history snapshots are stored in reference coordinates so undo/redo survives member switching.
- Export helpers: PNG `pHYs` injection, JPEG JFIF density patching, and a store-mode ZIP writer.

## Commit messages

Conventional Commits are preferred, for example:

- `feat: add 2×2 panel grid layout`
- `fix: keep selection when switching comparison members`
- `docs: clarify DPI metadata in Chinese README`

## Pull requests

- Keep changes focused; one feature or fix per PR when possible.
- Update both READMEs and `CHANGELOG.md` if behaviour changes.
- Add or update smoke tests when touching import, layout, comparison-set or export logic.
- Describe what you tested and attach a screenshot for visual changes.

By contributing, you agree that your contributions are licensed under the MIT License.
