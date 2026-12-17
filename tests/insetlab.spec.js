// @ts-check
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const APP_URL = pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href;

/** Open the app and start collecting uncaught page errors. */
async function openApp(page, query = '') {
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  await page.goto(APP_URL + query);
  await expect(page.locator('#roiCount')).toHaveText('3');
  await page.waitForTimeout(200);
  return errors;
}

/** Map coordinates in the main image to client coordinates for a known composite layout. */
async function mainToClient(page, compW, mainX, mainY, lx, ly) {
  const rect = await page.evaluate(() => {
    const r = document.getElementById('stage').getBoundingClientRect();
    return { left: r.left, top: r.top, width: r.width };
  });
  const scale = rect.width / compW;
  return { x: rect.left + (mainX + lx) * scale, y: rect.top + (mainY + ly) * scale };
}

/** Drop a set of procedurally generated PNG files onto the window. */
async function dropSyntheticSet(page, specs) {
  return page.evaluate(async (list) => {
    const files = [];
    for (const s of list) {
      const c = document.createElement('canvas');
      c.width = s.w;
      c.height = s.h;
      const g = c.getContext('2d');
      const grad = g.createLinearGradient(0, 0, s.w, s.h);
      grad.addColorStop(0, s.c1);
      grad.addColorStop(1, s.c2);
      g.fillStyle = grad;
      g.fillRect(0, 0, s.w, s.h);
      g.fillStyle = 'rgba(255,255,255,0.85)';
      g.fillRect(s.w * 0.18, s.h * 0.22, s.w * 0.22, s.h * 0.24);
      g.fillStyle = '#1d2024';
      g.fillRect(s.w * 0.55, s.h * 0.55, s.w * 0.2, s.h * 0.18);
      const blob = await new Promise((resolve) => c.toBlob(resolve, 'image/png'));
      files.push(new File([blob], s.name, { type: 'image/png' }));
    }
    const dt = new DataTransfer();
    files.forEach((f) => dt.items.add(f));
    window.dispatchEvent(new DragEvent('dragenter', { dataTransfer: dt, bubbles: true, cancelable: true }));
    const overlayShown = document.getElementById('dropOverlay').classList.contains('active');
    window.dispatchEvent(new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true }));
    return overlayShown;
  }, specs);
}

test('demo plate loads and exports a single 300 DPI PNG', async ({ page }) => {
  const errors = await openApp(page);

  await expect(page).toHaveTitle(/InsetLab/);
  await expect(page.locator('#groupCount')).toHaveText('1');
  await expect(page.locator('#exportBtnLabel')).toHaveText('导出图像');
  await expect(page.locator('#statusOut')).toHaveText('1228 × 1174 px');
  await expect(page.locator('#syncBadge')).toBeHidden();
  await expect(page.locator('#strokeNum')).toHaveValue('4');

  await page.click('#exportBtn');
  await expect(page.locator('#exportModal')).toBeVisible();
  await expect(page.locator('#exportTitle')).toHaveText('导出论文配图');
  await expect(page.locator('#expScopeField')).toBeHidden();
  await expect(page.locator('#expNameLabel')).toHaveText('文件名');
  await expect(page.locator('#exportFilename')).toHaveValue('示例标板_局部放大');
  await expect(page.locator('#expDims')).toHaveText('1228 × 1174 px');
  await expect(page.locator('#exportConfirmLabel')).toHaveText('导出 PNG');

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.click('#exportConfirm')
  ]);
  expect(download.suggestedFilename()).toBe('示例标板_局部放大.png');
  const filePath = await download.path();
  const buf = fs.readFileSync(filePath);
  expect(buf.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
  expect(buf.readUInt32BE(16)).toBe(1228);
  expect(buf.readUInt32BE(20)).toBe(1174);
  const phys = buf.indexOf(Buffer.from('pHYs'));
  expect(phys).toBeGreaterThan(0);
  expect(buf.readUInt32BE(phys + 4)).toBe(11811); // 300 DPI

  await expect(page.locator('#exportModal')).toBeHidden();
  expect(errors).toEqual([]);
});

test('click-to-add, style edits, undo and delete work', async ({ page }) => {
  const errors = await openApp(page);

  const p = await mainToClient(page, 1228, 14, 14, 250, 640);
  await page.mouse.click(p.x, p.y);

  await expect(page.locator('#roiCount')).toHaveText('4');
  await expect(page.locator('#propTitle')).toHaveText('局部放大 04');
  await expect(page.locator('#inpW')).toHaveValue('96');
  await expect(page.locator('#inpH')).toHaveValue('96');
  await expect(page.locator('#strokeNum')).toHaveValue('4');
  await expect(page.locator('#statusOut')).toHaveText('1629 × 1272 px');

  await page.click('.swatch[data-color="#1F6FEB"]');
  await expect(page.locator('#colorHex')).toHaveText('#1F6FEB');

  await page.fill('#strokeNum', '12');
  await page.locator('#strokeNum').press('Enter');
  await page.fill('#zoomNum', '3.5');
  await page.locator('#zoomNum').press('Enter');
  await expect(page.locator('#panelDims')).toHaveText('面板 336 × 336 px');

  // Blur the number input so Ctrl+Z triggers the app-level history.
  await page.click('#docChip');
  await page.keyboard.press('Control+z');
  await expect(page.locator('#zoomNum')).toHaveValue('4.09');
  await expect(page.locator('#colorHex')).toHaveText('#1F6FEB');

  await page.keyboard.press('Delete');
  await expect(page.locator('#roiCount')).toHaveText('3');
  await page.keyboard.press('Control+z');
  await expect(page.locator('#roiCount')).toHaveText('4');

  expect(errors).toEqual([]);
});

test('drag-to-draw creates a custom-sized region', async ({ page }) => {
  const errors = await openApp(page);

  const a = await mainToClient(page, 1228, 14, 14, 150, 80);
  const b = await mainToClient(page, 1228, 14, 14, 270, 180);
  await page.mouse.move(a.x, a.y);
  await page.mouse.down();
  await page.mouse.move(b.x, b.y, { steps: 8 });
  await page.mouse.up();

  await expect(page.locator('#roiCount')).toHaveText('4');
  await expect(page.locator('#propTitle')).toHaveText('局部放大 04');
  await expect(page.locator('#inpW')).toHaveValue('120');
  await expect(page.locator('#inpH')).toHaveValue('100');

  expect(errors).toEqual([]);
});

test('comparison set shares one layout, maps resolution and exports a ZIP', async ({ page }) => {
  const errors = await openApp(page);

  const overlayShown = await dropSyntheticSet(page, [
    { name: 'alpha.png', w: 800, h: 500, c1: '#264653', c2: '#e9c46a' },
    { name: 'beta.png', w: 600, h: 375, c1: '#2a9d8f', c2: '#e76f51' }
  ]);
  expect(overlayShown).toBe(true);

  await expect(page.locator('#groupCount')).toHaveText('2');
  await expect(page.locator('#docName')).toHaveText('alpha');
  await expect(page.locator('#roiCount')).toHaveText('0');
  await expect(page.locator('#exportBtnLabel')).toHaveText('批量导出');
  await expect(page.locator('#exportBtnCount')).toHaveText('2');
  await expect(page.locator('#syncBadge')).toBeVisible();
  await expect(page.locator('.group-item')).toHaveCount(2);

  // Create a box on alpha (800×500, margin 6): click local (200, 150) -> 80×80 at (160, 110).
  const p = await mainToClient(page, 812, 6, 6, 200, 150);
  await page.mouse.click(p.x, p.y);
  await expect(page.locator('#roiCount')).toHaveText('1');
  await expect(page.locator('#inpX')).toHaveValue('160');
  await expect(page.locator('#inpY')).toHaveValue('110');
  await expect(page.locator('#inpW')).toHaveValue('80');
  await expect(page.locator('#inpH')).toHaveValue('80');
  await expect(page.locator('#strokeNum')).toHaveValue('4');

  // Switch to beta (600×375 = 0.75× of alpha): the same box is mapped proportionally.
  await page.click('.group-item[data-idx="1"]');
  await expect(page.locator('#docName')).toHaveText('beta');
  await expect(page.locator('#docGroup')).toHaveText('2/2');
  await expect(page.locator('#statusMain')).toHaveText('600 × 375 px');
  await expect(page.locator('#inpX')).toHaveValue('120');
  await expect(page.locator('#inpY')).toHaveValue('83');
  await expect(page.locator('#inpW')).toHaveValue('60');
  await expect(page.locator('#inpH')).toHaveValue('60');
  await expect(page.locator('#strokeNum')).toHaveValue('3');

  // Batch export: transparent PNG, 600 DPI, packed as ZIP.
  await page.click('#exportBtn');
  await expect(page.locator('#exportModal')).toBeVisible();
  await expect(page.locator('#exportTitle')).toHaveText('批量导出论文配图');
  await expect(page.locator('#expScopeField')).toBeVisible();
  await expect(page.locator('#expNameLabel')).toHaveText('压缩包名称');
  await expect(page.locator('#exportFilename')).toHaveValue('alpha_等2张_局部放大');
  await expect(page.locator('#exportConfirmLabel')).toHaveText('导出 2 张 · ZIP');

  await page.click('#expBgSeg button[data-bg="transparent"]');
  await page.selectOption('#exportDpi', '600');
  await expect(page.locator('#expError')).toBeHidden();

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.click('#exportConfirm')
  ]);
  expect(download.suggestedFilename()).toBe('alpha_等2张_局部放大.zip');
  const buf = fs.readFileSync(await download.path());

  // ZIP local file header + both member names (stored uncompressed, UTF-8 flag).
  expect(buf.subarray(0, 4).toString('hex')).toBe('504b0304');
  expect(buf.includes(Buffer.from('alpha_局部放大.png'))).toBe(true);
  expect(buf.includes(Buffer.from('beta_局部放大.png'))).toBe(true);

  // Two embedded PNGs with 600 DPI pHYs chunks (23622 px/m) and transparent corners.
  const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const physChunks = [];
  let at = 0;
  while ((at = buf.indexOf(Buffer.from('pHYs'), at)) !== -1) {
    physChunks.push(buf.readUInt32BE(at + 4));
    at += 4;
  }
  expect(physChunks).toEqual([23622, 23622]);
  expect(buf.indexOf(pngSig)).toBeGreaterThan(0);
  expect(buf.lastIndexOf(pngSig)).toBeGreaterThan(buf.indexOf(pngSig));

  await expect(page.locator('#exportModal')).toBeHidden();
  expect(errors).toEqual([]);
});

test('export dialog traps focus, restores it and closes with Escape', async ({ page }) => {
  const errors = await openApp(page);

  await page.click('#exportBtn');
  await expect(page.locator('#exportModal')).toBeVisible();
  await expect(page.locator('#exportFilename')).toBeFocused();

  await page.keyboard.press('Shift+Tab');
  await expect(page.locator('#exportClose')).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.locator('#exportConfirm')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#exportClose')).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(page.locator('#exportModal')).toBeHidden();
  await expect(page.locator('#exportBtn')).toBeFocused();

  await page.keyboard.press('Control+s');
  await expect(page.locator('#exportModal')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#exportModal')).toBeHidden();

  expect(errors).toEqual([]);
});

test('language switch translates the UI, keeps edits and persists', async ({ page }) => {
  const errors = await openApp(page);

  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
  await expect(page.locator('#exportBtnLabel')).toHaveText('导出图像');

  // Create and style a region before switching languages.
  const p = await mainToClient(page, 1228, 14, 14, 250, 640);
  await page.mouse.click(p.x, p.y);
  await page.click('.swatch[data-color="#1F6FEB"]');
  await expect(page.locator('#propTitle')).toHaveText('局部放大 04');

  await page.click('#langSeg button[data-lang="en"]');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page).toHaveTitle('InsetLab · Demo Plate');
  await expect(page.locator('#docName')).toHaveText('Demo Plate');
  await expect(page.locator('#exportBtnLabel')).toHaveText('Export');
  await expect(page.locator('#groupHint')).toHaveText('Add images to this set to apply the current boxes and layout to all of them.');
  await expect(page.locator('.insp-tab[data-tab="layout"]')).toHaveText('Layout & Output');
  await expect(page.locator('#propTitle')).toHaveText('Zoom 04');
  await expect(page.locator('#roiCount')).toHaveText('4');
  await expect(page.locator('#colorHex')).toHaveText('#1F6FEB');
  await expect(page.locator('.swatch[data-color="#D9382C"]')).toHaveAttribute('title', 'Vermilion #D9382C');
  await expect(page.locator('#langSeg button[data-lang="en"]')).toHaveClass(/active/);

  await page.click('#exportBtn');
  await expect(page.locator('#exportTitle')).toHaveText('Export Figure');
  await expect(page.locator('#expNameLabel')).toHaveText('File Name');
  await expect(page.locator('#exportFilename')).toHaveValue('Demo Plate_inset');
  await expect(page.locator('#exportConfirmLabel')).toHaveText('Export PNG');
  await page.keyboard.press('Escape');
  await expect(page.locator('#exportModal')).toBeHidden();

  // The choice survives a reload.
  await page.reload();
  await expect(page.locator('#roiCount')).toHaveText('3');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('#exportBtnLabel')).toHaveText('Export');
  await page.click('#exportBtn');
  await expect(page.locator('#exportFilename')).toHaveValue('Demo Plate_inset');
  await page.keyboard.press('Escape');
  await expect(page.locator('#exportModal')).toBeHidden();

  // Switching back restores the Chinese interface.
  await page.click('#langSeg button[data-lang="zh"]');
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
  await expect(page).toHaveTitle('InsetLab · 示例标板');
  await expect(page.locator('#exportBtnLabel')).toHaveText('导出图像');
  await expect(page.locator('#groupHint')).toHaveText('添加同组图片，当前提取框与版面自动套用到全部。');
  await expect(page.locator('#propTitle')).toHaveText('局部放大 01');

  // ?lang=en overrides the stored preference; a bare URL uses it again.
  await page.goto(APP_URL + '?lang=en');
  await expect(page.locator('#roiCount')).toHaveText('3');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('#exportBtnLabel')).toHaveText('Export');
  await page.goto(APP_URL);
  await expect(page.locator('#roiCount')).toHaveText('3');
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
  await expect(page.locator('#exportBtnLabel')).toHaveText('导出图像');

  expect(errors).toEqual([]);
});

test('English UI exports a single PNG and an English-named batch ZIP', async ({ page }) => {
  const errors = await openApp(page, '?lang=en');

  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('#exportBtnLabel')).toHaveText('Export');

  await page.click('#exportBtn');
  await expect(page.locator('#exportTitle')).toHaveText('Export Figure');
  await expect(page.locator('#exportFilename')).toHaveValue('Demo Plate_inset');
  await expect(page.locator('#exportConfirmLabel')).toHaveText('Export PNG');
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.click('#exportConfirm')
  ]);
  expect(download.suggestedFilename()).toBe('Demo Plate_inset.png');
  const png = fs.readFileSync(await download.path());
  expect(png.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
  expect(png.readUInt32BE(16)).toBe(1228);
  expect(png.readUInt32BE(20)).toBe(1174);
  await expect(page.locator('#exportModal')).toBeHidden();

  const overlayShown = await dropSyntheticSet(page, [
    { name: 'alpha.png', w: 800, h: 500, c1: '#264653', c2: '#e9c46a' },
    { name: 'beta.png', w: 600, h: 375, c1: '#2a9d8f', c2: '#e76f51' }
  ]);
  expect(overlayShown).toBe(true);
  await expect(page.locator('#groupCount')).toHaveText('2');
  await expect(page.locator('#exportBtnLabel')).toHaveText('Batch Export');
  await expect(page.locator('#exportBtnCount')).toHaveText('2');
  await expect(page.locator('#syncBadge')).toHaveText('Set sync · 2 images');
  await expect(page.locator('#groupHint')).toHaveText('All images share one set of boxes and layout; switching only changes the preview.');

  await page.click('#exportBtn');
  await expect(page.locator('#exportTitle')).toHaveText('Batch Export Figures');
  await expect(page.locator('#expNameLabel')).toHaveText('ZIP Name');
  await expect(page.locator('#exportFilename')).toHaveValue('alpha_and_1_more_inset');
  await expect(page.locator('#exportConfirmLabel')).toHaveText('Export 2 · ZIP');
  await expect(page.locator('#expDims')).toContainText('2 images');
  const [zipDownload] = await Promise.all([
    page.waitForEvent('download'),
    page.click('#exportConfirm')
  ]);
  expect(zipDownload.suggestedFilename()).toBe('alpha_and_1_more_inset.zip');
  const zip = fs.readFileSync(await zipDownload.path());
  expect(zip.includes(Buffer.from('alpha_inset.png'))).toBe(true);
  expect(zip.includes(Buffer.from('beta_inset.png'))).toBe(true);
  await expect(page.locator('#exportModal')).toBeHidden();

  expect(errors).toEqual([]);
});
