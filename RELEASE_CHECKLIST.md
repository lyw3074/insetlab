# Release checklist — InsetLab v1.0.0

This repository was prepared locally in `E:/projects/insetlab` (outside the thesis repository, so no paper images or `.workbuddy/` files are included). The remaining steps require your GitHub account.

## Already done locally

- [x] Clean, standalone repository with `index.html` (single-file tool) and enhanced page metadata (description, favicon, theme color, Open Graph title/description).
- [x] `LICENSE` (MIT, "InsetLab Contributors"), `.gitignore`, `.gitattributes`, `CHANGELOG.md`.
- [x] Bilingual documentation: `README.md` (English) and `README.zh-CN.md` (简体中文).
- [x] `CONTRIBUTING.md`, issue templates, and this release checklist.
- [x] Screenshots and social preview generated only from the built-in demo plate and synthetic demo images:
  - `docs/screenshot-main.png`
  - `docs/screenshot-group.png`
  - `docs/screenshot-export.png`
  - `docs/social-preview.png` (1280 × 640)
- [x] Playwright smoke tests (5 tests) passing locally.
- [x] GitHub Actions CI workflow (`.github/workflows/ci.yml`).
- [x] `package-lock.json` generated for reproducible `npm ci`.
- [x] Git repository initialized, initial commit created, and `v1.0.0` tag created.

## 1. Create the GitHub repository

Create an empty public repository named **`insetlab`** (no README, no `.gitignore`, no license — they already exist here).

- Suggested description:
  > Zero-dependency browser tool for publication-ready zoomed inset figures, with shared layouts for comparison sets and DPI-tagged PNG/JPG/ZIP export.
- Suggested topics:
  `academic-writing`, `paper-figures`, `scientific-visualization`, `image-tool`, `inset`, `zoom`, `canvas`, `vanilla-js`, `single-file`, `no-dependency`

## 2. Push the code and tag

```bash
cd E:/projects/insetlab
git remote add origin git@github.com:<your-username>/insetlab.git
git push -u origin main
git push origin v1.0.0
```

If you use HTTPS instead of SSH, use `https://github.com/<your-username>/insetlab.git`.

Check that the CI workflow finishes green in the **Actions** tab.

## 3. Enable GitHub Pages

1. Repository **Settings → Pages**.
2. **Source:** Deploy from a branch.
3. **Branch:** `main`, folder `/ (root)` → **Save**.
4. Wait for deployment, then open `https://<your-username>.github.io/insetlab/` and verify:
   - the demo plate loads,
   - importing an image works,
   - single export and batch ZIP download work.
5. Add the live URL:
   - to the repository **Website** field (top-right of the repo page),
   - to the top of `README.md` and `README.zh-CN.md` (a "Live demo" line / badge),
   - then commit and push:

```bash
git add README.md README.zh-CN.md
git commit -m "docs: add live demo link"
git push
```

## 4. Polish the repository page

- [ ] **Settings → General → Social preview:** upload `docs/social-preview.png`.
- [ ] **Issues:** enabled (issue templates are already in `.github/ISSUE_TEMPLATE/`).
- [ ] **Discussions:** optional.
- [ ] Confirm the repository **About** section shows the description, website and topics.
- [ ] Optional: **Settings → Branches** → protect `main` and require the CI check before merging.

## 5. Publish the release

1. Open **Releases → Draft a new release**.
2. Choose tag **`v1.0.0`** (already pushed).
3. Title: `InsetLab v1.0.0`.
4. Copy the `1.0.0` section from `CHANGELOG.md` into the release notes.
5. Publish the release.

## 6. Optional follow-ups

- [ ] Announce with the live demo link, e.g. lab groups, 知乎 / 小红书 / V2EX / 少数派, or relevant awesome lists. Use only the built-in demo plate or synthetic images in public posts.
- [ ] Add an English UI / i18n PR if you want to reach international users.
- [ ] Add CODE_OF_CONDUCT.md if the project starts receiving community contributions.
- [ ] Update `README` roadmap checkboxes as features land.

## Notes

- **License holder:** `LICENSE` currently reads `Copyright (c) 2026 InsetLab Contributors`. If you prefer your name or handle, edit `LICENSE` and amend the initial commit (or make a separate commit) before pushing.
- **No paper images included:** the release directory intentionally contains no `C02-*.png`, `C01-*`, `D01-*`, thesis `.docx/.pdf` files or `.workbuddy/` artifacts. Keep it that way when adding screenshots or test fixtures.
- **Demo URL placeholder:** `README.md` / `README.zh-CN.md` intentionally do not contain a fake live-demo link; add the real GitHub Pages URL after step 3.
