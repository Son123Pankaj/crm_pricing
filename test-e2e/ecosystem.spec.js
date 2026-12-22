import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

const enquiryEndpoint = 'https://formsubmit.co/pankaj.thapak2002@gmail.com';

test.beforeEach(async ({ page }) => {
  await page.route('https://formsubmit.co/**', route => route.fulfill({ contentType: 'text/html', body: '<p>Submission received</p>' }));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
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
  await page.getByRole('button', { name: 'Send estimate enquiry' }).click();
  await expect(page.getByRole('dialog')).toContainText('₹36,993');
  await page.getByLabel('Your name').fill('Demo User');
  await page.getByLabel('Callback number').fill('1234567890');
  await page.getByLabel('Email (optional)').fill('demo@example.com');
  const submitted = page.waitForRequest(enquiryEndpoint);
  await page.getByRole('button', { name: 'Send enquiry' }).click();
  const request = await submitted;
  expect(request.method()).toBe('POST');
  const fields = new URLSearchParams(request.postData());
  expect(Object.fromEntries(fields)).toMatchObject({
    name: 'Demo User', phone: '1234567890', email: 'demo@example.com', offer: 'Module estimate'
  });
  for (const detail of ['Avyukta LMS', '3 months', 'Estimated GST', 'Period total (INR)', '₹36,993']) {
    expect(fields.get('Enquiry details')).toContain(detail);
  }
});

test('legacy stack calculator is hidden and bundle handoff updates module calculator and purchase models', async ({ page }) => {
  await expect(page.locator('#pdf-zone')).toHaveCount(0);
  for (const [plan, amount] of [['Starter', '₹7,000'], ['Growth', '₹12,000'], ['Business', '₹20,000']]) {
    await page.getByRole('link', { name: 'Load ' + plan + ' estimate' }).click();
    await expect(page.locator('.module-print .totalprice')).toHaveText(amount);
    await expect(page.locator('.module-print')).toContainText('CRM ' + plan + ' bundle');
  }
  await expect(page.getByRole('spinbutton', { name: 'Sales CRM quantity' })).toHaveValue('25');
  await expect(page.getByRole('link', { name: 'Share on WhatsApp' })).toHaveAttribute('href', /CRM%20Business%20bundle/);
  await page.getByLabel('Estimate currency', { exact: true }).selectOption('USD');
  await expect(page.locator('.module-print .totalprice')).toHaveText('$240');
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

  await page.getByRole('button', { name: 'Inspect hero image', exact: true }).click();
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Inspect hero image', exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Show promotion 1, AI Voice & Chat Agents' }).click();
  await expect(page.locator('#hero')).toContainText('₹5,000');

  await page.getByRole('button', { name: /FREE.*Live Demo/ }).click();
  await expect(page.getByLabel('Choose an option')).toHaveValue('Free 15-minute live demo');
  await expect(page.getByRole('dialog')).toContainText('AI Voice & Chat Agents Live Demo');
  await page.getByRole('button', { name: 'Close dialog' }).click();

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('mobile demo form blocks invalid entries and accepts a corrected callback', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const submissions = [];
  page.on('request', request => {
    if (request.url() === enquiryEndpoint) submissions.push(request);
  });
  await page.getByRole('button', { name: /FREE.*Live Demo/ }).click();
  const form = page.getByRole('dialog');
  const submit = form.getByRole('button', { name: 'Send enquiry' });
  const name = form.getByLabel('Your name');
  const phone = form.getByLabel('Callback number');
  await submit.click();
  await expect(name).toBeFocused();
  await name.fill('  ');
  await phone.fill('9876543210');
  await submit.click();
  expect(await name.evaluate(field => field.validity.customError)).toBe(true);
  await name.fill('Demo User');
  for (const invalid of ['abc1234', '123456', '12+34+5678', '1234567890123456']) {
    await phone.fill(invalid);
    await submit.click();
    expect(await phone.evaluate(field => field.validity.customError)).toBe(true);
    expect(submissions).toHaveLength(0);
  }
  await phone.fill('+91 (98765) 43210');
  await form.getByLabel('Email (optional)').fill('invalid-address');
  await submit.click();
  await expect(form.getByLabel('Email (optional)')).toBeFocused();
  expect(submissions).toHaveLength(0);
  await form.getByLabel('Email (optional)').fill('');
  await submit.click();
  await expect.poll(() => submissions.length).toBe(1);
  expect(Object.fromEntries(new URLSearchParams(submissions[0].postData()))).toMatchObject({
    name: 'Demo User', phone: '+91 (98765) 43210', offer: 'Free 15-minute live demo',
    'Enquiry details': 'AI Voice & Chat Agents Live Demo'
  });
});

test('estimate cart keeps items and billing after refresh, including an empty cart', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const cart = page.getByRole('link', { name: /View estimate cart/ });
  const summary = page.getByRole('region', { name: 'Estimate cart' });
  await page.getByRole('link', { name: 'Load Business estimate' }).click();
  await page.locator('.platform-card').filter({ hasText: 'Avyukta Blitz' }).getByRole('link', { name: 'Add to module estimate' }).click();
  await page.getByRole('spinbutton', { name: 'Avyukta Blitz quantity' }).fill('5');
  await page.getByRole('button', { name: 'Increase Avyukta Blitz quantity' }).click();
  await page.getByLabel('Billing period', { exact: true }).selectOption('.95');
  await page.getByLabel('Estimate currency', { exact: true }).selectOption('USD');
  await page.getByLabel('Include estimated 18% GST').check();
  await page.reload();
  await expect(cart).toHaveAccessibleName('View estimate cart, 2 selected modules');
  await expect(summary.locator('.totalprice')).toHaveText('$1,000.83');
  await expect(summary).toContainText('CRM Business bundle');
  await expect(page.getByRole('spinbutton', { name: 'Avyukta Blitz quantity' })).toHaveValue('6');
  for (const nextTheme of ['dark', 'light']) {
    await page.getByRole('button', { name: 'Switch to ' + nextTheme + ' mode' }).click();
    await cart.click();
    await expect(summary.locator('.totalprice')).toBeInViewport();
    await expect(page.locator('.fcw-mobile-wrap')).toBeHidden();
    await expect(page.locator('#topBtn')).toBeHidden();
    await summary.getByRole('button', { name: 'Send estimate enquiry' }).click({ trial: true });
  }
  await page.getByRole('checkbox', { name: 'Sales CRM', exact: true }).uncheck();
  await page.getByRole('checkbox', { name: 'Avyukta Blitz', exact: true }).uncheck();
  await page.reload();
  await expect(cart).toHaveAccessibleName('View estimate cart, 0 selected modules');
  await expect(summary.locator('.totalprice')).toHaveText('$0');
});
