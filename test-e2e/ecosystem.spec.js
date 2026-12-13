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

test('bundle handoff, original calculator and purchase models', async ({ page }) => {
  await expect(page.locator('#finalPrice')).toHaveText('₹7,000');
  await page.getByRole('link', { name: 'Load Business estimate' }).click();
  await expect(page.getByLabel('Number of seats')).toHaveValue('25');
  await expect(page.locator('#finalPrice')).toHaveText('₹20,000');
  await page.getByLabel('Currency', { exact: true }).selectOption('USD');
  await expect(page.locator('#finalPrice')).toHaveText('$240');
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
  await expect(page.getByRole('dialog').locator('iframe')).toHaveAttribute('src', /drive.google.com.*preview$/);
  await page.getByRole('button', { name: 'Close dialog' }).click();
  await expect(page.locator('.ecosystem-dialog iframe')).toHaveCount(0);
  await page.getByRole('searchbox', { name: 'Search features' }).fill('blitz');
  await expect(page.locator('#features')).toContainText('Avyukta Blitz lead enrichment');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
