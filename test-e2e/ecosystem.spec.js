import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
});

test('catalogue selection, module pricing, exports and sharing agree', async ({ page }) => {
  test.setTimeout(90_000);
  await page.getByRole('button', { name: 'AI & HR (5)' }).click();
  await expect(page.locator('.platform-card')).toHaveCount(5);
  await page.locator('.platform-card').filter({ hasText: 'Avyukta Blitz' }).getByRole('link', { name: 'Add to module estimate' }).click();
  await expect(page.getByRole('checkbox', { name: 'Avyukta Blitz' })).toBeChecked();
  await page.getByRole('button', { name: 'HR & hiring' }).click();
  await page.getByRole('combobox', { name: 'Billing period', exact: true }).selectOption('.95');
  await page.getByLabel('Include estimated 18% GST').check();
  const print = page.locator('.module-print');
  await expect(print).toContainText('₹36,993');
  const csvReady = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export CSV' }).click();
  const csv = await readFile(await (await csvReady).path(), 'utf8');
  expect(csv).toContain('₹36,993');
  expect(csv).toContain('Avyukta LMS');
  expect(decodeURIComponent(await page.getByRole('link', { name: 'Share on WhatsApp' }).getAttribute('href'))).toContain('₹36,993');
  const pdfReady = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download module PDF' }).click();
  const pdf = await readFile(await (await pdfReady).path());
  expect(pdf.subarray(0, 5).toString()).toBe('%PDF-');
  await page.getByRole('button', { name: 'Request sandbox or demo' }).click();
  await expect(page.getByRole('dialog')).toContainText('₹36,993');
  await page.getByLabel('Your name').fill('Demo User');
  await page.getByLabel('Callback number').fill('1234567890');
  await page.evaluate(() => { window.open = url => { window.enquiryUrl = url; }; });
  await page.getByRole('button', { name: 'Continue on WhatsApp' }).click();
  expect(decodeURIComponent(await page.evaluate(() => window.enquiryUrl))).toContain('Demo User');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('legacy stack calculator is hidden and bundle handoff updates module calculator and purchase models', async ({ page }) => {
  await expect(page.locator('#pdf-zone')).toHaveCount(0);
  await page.getByRole('link', { name: 'Load Business estimate' }).click();
  await expect(page.getByRole('spinbutton', { name: 'Sales CRM quantity' })).toHaveValue('25');
  await expect(page.locator('.module-print .totalprice')).toHaveText('₹30,000');
  await page.getByLabel('Estimate currency', { exact: true }).selectOption('USD');
  await expect(page.locator('.module-print .totalprice')).toHaveText('$360');
  await page.getByRole('button', { name: 'View Purchase Model Prices' }).click();
  await expect(page.getByRole('dialog')).toContainText('$1,080');
  await page.getByRole('button', { name: 'Request AV-P-1', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('AV-P-1 · one-time purchase $1,080');
});

test('mobile menu, theme, video and feature search', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await page.getByRole('button', { name: 'Open section menu' }).click();
  await page.getByRole('navigation', { name: 'Mobile Sections Navigation' }).getByRole('link', { name: 'Platforms' }).click();
  await page.route('https://drive.google.com/**', route => route.fulfill({ body: '', contentType: 'text/html' }));
  await page.getByRole('button', { name: '▶ Complete Avyukta ecosystem' }).click();
  const videoDialog = page.getByRole('dialog');
  await expect(videoDialog.locator('iframe')).toHaveAttribute('src', /drive.google.com.*preview$/);
  const dialogBox = await videoDialog.boundingBox();
  expect(dialogBox.x).toBeGreaterThanOrEqual(0);
  expect(dialogBox.x + dialogBox.width).toBeLessThanOrEqual(391);
  expect(dialogBox.height).toBeGreaterThanOrEqual(800);
  await page.getByRole('button', { name: 'Close dialog' }).click();
  await expect(page.locator('.ecosystem-dialog iframe')).toHaveCount(0);
  await page.getByRole('button', { name: '▶ Dialer, CRM and task management' }).click();
  await expect(page.getByRole('dialog').locator('iframe')).toHaveAttribute('src', /youtube-nocookie\.com\/embed\/tK4f87RQKQg\?playsinline=1/);
  await page.getByRole('button', { name: 'Close player' }).click();
  await expect(page.locator('.ecosystem-dialog iframe')).toHaveCount(0);
  await page.getByRole('searchbox', { name: 'Search features' }).fill('blitz');
  await expect(page.locator('#features')).toContainText('Avyukta Blitz lead enrichment');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('hero promotion slider switches slides cleanly in light, dark and mobile views', async ({ page }) => {
  await expect(page.locator('#hero')).toContainText('Voice & Chat Agents');
  await expect(page.locator('.voice-art-img')).toBeVisible();
  await expect.poll(() => page.locator('.voice-art-img').evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);

  await page.getByRole('button', { name: 'Next promotion' }).click();
  await expect(page.locator('#hero')).toContainText('Why Avyukta CRM?');
  await expect(page.locator('.hero-single-img')).toBeVisible();

  await page.getByRole('button', { name: 'Show promotion 1, AI Voice & Chat Agents' }).click();
  await expect(page.locator('#hero')).toContainText('₹5,000');

  await page.getByRole('button', { name: /FREE.*Live Demo/ }).click();
  await expect(page.getByRole('dialog')).toContainText('AI Voice & Chat Agents Live Demo');
  await page.getByRole('button', { name: 'Close dialog' }).click();

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
