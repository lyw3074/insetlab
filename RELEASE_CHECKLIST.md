# Release checklist — InsetLab v1.1.1

`v1.1.0` adds the Simplified Chinese / English interface switch; `v1.1.1` sets the default box stroke width to a fixed 4 px.

## Repository contents (verified)

- [x] Clean, standalone repository with `index.html` (single-file tool) and enhanced page metadata (description, favicon, theme color, Open Graph title/description).
- [x] `LICENSE` (MIT, "InsetLab Contributors"), `.gitignore`, `.gitattributes`, `CHANGELOG.md`.
- [x] Bilingual documentation: `README.md` (English) and `README.zh-CN.md` (简体中文), including the interface-language section.
- [x] `CONTRIBUTING.md`, issue templates, and this release checklist.
- [x] Bilingual interface (`中 / EN` switch, `localStorage` persistence, `?lang=en` / `?lang=zh` override, language-aware demo plate and default export names).
- [x] Screenshots and social preview generated only from the built-in demo plate and synthetic demo images:
  - `docs/screenshot-main.png` / `docs/screenshot-main-en.png`
  - `docs/screenshot-group.png` / `docs/screenshot-group-en.png`
  - `docs/screenshot-export.png` / `docs/screenshot-export-en.png`
  - `docs/social-preview.png` (1280 × 640)
- [x] Playwright smoke tests (7 tests) passing locally, including language switching and English exports.
- [x] GitHub Actions CI workflow (`.github/workflows/ci.yml`).
- [x] `package-lock.json` generated for reproducible `npm ci`, resolving packages from the public npm registry.
- [x] Git repository initialized with `main`, initial `v1.0.0` commit/tag, the `v1.1.0` feature commit/tag, and the `v1.1.1` stroke-default fix commit/tag.
- [x] No paper images, thesis files or local scratch artifacts are tracked. `.gitignore` excludes `.demo-work/` and local test-plate exports.

## Publishing a release (maintainers)

### 1. First release only: create the GitHub repository

Create an empty public repository named **`insetlab`** (no README, no `.gitignore`, no license — they already exist here).

- Suggested description:
  > Zero-dependency browser tool for publication-ready zoomed inset figures, with shared layouts for comparison sets and DPI-tagged PNG/JPG/ZIP export.
- Suggested topics:
  `academic-writing`, `paper-figures`, `scientific-visualization`, `image-tool`, `inset`, `zoom`, `canvas`, `vanilla-js`, `single-file`, `no-dependency`

### 2. Push the code and tags

```bash
git remote add origin https://github.com/lyw3074/insetlab.git
git push -u origin main
git push origin --tags
```

With the GitHub CLI (`gh auth login` required):

```bash
gh repo create lyw3074/insetlab --public --source=. --remote=origin --push
git push origin --tags
```

Check that the CI workflow finishes green in the **Actions** tab.

### 3. Enable GitHub Pages

1. Repository **Settings → Pages**.
2. **Source:** Deploy from a branch.
3. **Branch:** `main`, folder `/ (root)` → **Save**.
4. Wait for deployment, then open `https://lyw3074.github.io/insetlab/` and verify:
   - the demo plate loads,
   - importing an image works,
   - the **中 / EN** language switch works and survives a reload (also check `?lang=en`),
   - single export and batch ZIP download work.
5. The live URL is already referenced in `README.md` / `README.zh-CN.md`. Also add it to the repository **Website** field (top-right of the repo page).

### 4. Polish the repository page

- [ ] **Settings → General → Social preview:** upload `docs/social-preview.png`.
- [ ] **Issues:** enabled (issue templates are already in `.github/ISSUE_TEMPLATE/`).
- [ ] **Discussions:** optional.
- [ ] Confirm the repository **About** section shows the description, website and topics.
- [ ] Optional: **Settings → Branches** → protect `main` and require the CI check before merging.

### 5. Publish the release

1. Open **Releases → Draft a new release** (or `gh release create v1.1.1 --title "InsetLab v1.1.1" --notes-file <notes>`).
2. Choose tag **`v1.1.1`** (already created locally and pushed in step 2).
3. Title: `InsetLab v1.1.1`.
4. Copy the `1.1.1` section from `CHANGELOG.md` into the release notes.
5. Publish the release. (Keep the existing `v1.0.0` / `v1.1.0` releases if you already published them.)

### 6. Optional follow-ups

- [ ] Announce with the live demo link, e.g. lab groups, 知乎 / 小红书 / V2EX / 少数派, or relevant awesome lists. Use only the built-in demo plate or synthetic images in public posts.
- [ ] Mention the bilingual interface in posts aimed at international users, and link to `?lang=en`.
- [ ] Add `CODE_OF_CONDUCT.md` if the project starts receiving community contributions.
- [ ] Update `README` roadmap checkboxes as features land.

## Notes

- **License holder:** `LICENSE` currently reads `Copyright (c) 2026 InsetLab Contributors`. If you prefer your name or handle, edit `LICENSE` in a separate commit.
- **No paper images included:** keep screenshots, issues and test fixtures limited to the built-in procedural demo plate or synthetic images.
- **Dependency hygiene:** the runtime has zero dependencies; `@playwright/test` is the only development dependency and must stay in `devDependencies`.
