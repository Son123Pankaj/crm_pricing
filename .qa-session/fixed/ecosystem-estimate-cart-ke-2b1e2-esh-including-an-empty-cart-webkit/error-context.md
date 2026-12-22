# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ecosystem.spec.js >> estimate cart keeps items and billing after refresh, including an empty cart
- Location: test-e2e\ecosystem.spec.js:135:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  getByRole('region', { name: 'Estimate cart' }).locator('.totalprice')
Expected: "$1,000.83"
Received: "$1,646.52"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" getByRole('region', { name: 'Estimate cart' }).locator('.totalprice') with timeout 5000ms
  - waiting for getByRole('region', { name: 'Estimate cart' }).locator('.totalprice')
    13 × locator resolved to <div class="totalprice">$1,646.52</div>
       - unexpected value "$1,646.52"

```

```yaml
- text: $1,646.52
```

# Test source

```ts
  47  |   }
  48  |   await expect(page.getByRole('spinbutton', { name: 'Sales CRM quantity' })).toHaveValue('25');
  49  |   await expect(page.getByRole('link', { name: 'Share on WhatsApp' })).toHaveAttribute('href', /CRM%20Business%20bundle/);
  50  |   await page.getByLabel('Estimate currency', { exact: true }).selectOption('USD');
  51  |   await expect(page.locator('.module-print .totalprice')).toHaveText('$240');
  52  |   await page.getByRole('button', { name: 'View Purchase Model Prices' }).click();
  53  |   await expect(page.getByRole('dialog')).toContainText('$1,080');
  54  |   await page.getByRole('button', { name: 'Request AV-P-1', exact: true }).click();
  55  |   await expect(page.getByRole('dialog')).toContainText('AV-P-1 · one-time purchase $1,080');
  56  | });
  57  | 
  58  | test('mobile menu, theme, video and feature search', async ({ page }) => {
  59  |   await page.setViewportSize({ width: 390, height: 844 });
  60  |   await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  61  |   await page.getByRole('button', { name: 'Open section menu' }).click();
  62  |   await page.getByRole('navigation', { name: 'Mobile Sections Navigation' }).getByRole('link', { name: 'Platforms' }).click();
  63  |   await page.route('https://drive.google.com/**', route => route.fulfill({ body: '', contentType: 'text/html' }));
  64  |   await page.getByRole('button', { name: '▶ Complete Avyukta ecosystem' }).click();
  65  |   const videoDialog = page.getByRole('dialog');
  66  |   await expect(videoDialog.locator('iframe')).toHaveAttribute('src', /drive.google.com.*preview$/);
  67  |   const dialogBox = await videoDialog.boundingBox();
  68  |   expect(dialogBox.x).toBeGreaterThanOrEqual(0);
  69  |   expect(dialogBox.x + dialogBox.width).toBeLessThanOrEqual(391);
  70  |   expect(dialogBox.height).toBeGreaterThanOrEqual(800);
  71  |   await page.getByRole('button', { name: 'Close dialog' }).click();
  72  |   await expect(page.locator('.ecosystem-dialog iframe')).toHaveCount(0);
  73  |   await page.getByRole('button', { name: '▶ Dialer, CRM and task management' }).click();
  74  |   await expect(page.getByRole('dialog').locator('iframe')).toHaveAttribute('src', /youtube-nocookie\.com\/embed\/tK4f87RQKQg\?playsinline=1/);
  75  |   await page.getByRole('button', { name: 'Close player' }).click();
  76  |   await expect(page.locator('.ecosystem-dialog iframe')).toHaveCount(0);
  77  |   await page.getByRole('searchbox', { name: 'Search features' }).fill('blitz');
  78  |   await expect(page.locator('#features')).toContainText('Avyukta Blitz lead enrichment');
  79  |   expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  80  | });
  81  | 
  82  | test('hero promotion slider switches slides cleanly in light, dark and mobile views', async ({ page }) => {
  83  |   await expect(page.locator('#hero')).toContainText('Voice & Chat Agents');
  84  |   await expect(page.locator('.voice-art-img')).toBeVisible();
  85  |   await expect.poll(() => page.locator('.voice-art-img').evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);
  86  | 
  87  |   await page.getByRole('button', { name: 'Next promotion' }).click();
  88  |   await expect(page.locator('#hero')).toContainText('Why Avyukta CRM?');
  89  |   await expect(page.locator('.hero-single-img')).toBeVisible();
  90  | 
  91  |   await page.getByRole('button', { name: 'Inspect hero image', exact: true }).click();
  92  |   await page.keyboard.press('ArrowLeft');
  93  |   await page.keyboard.press('Escape');
  94  |   await expect(page.getByRole('button', { name: 'Inspect hero image', exact: true })).toBeVisible();
  95  | 
  96  |   await page.getByRole('button', { name: 'Show promotion 1, AI Voice & Chat Agents' }).click();
  97  |   await expect(page.locator('#hero')).toContainText('₹5,000');
  98  | 
  99  |   await page.getByRole('button', { name: /FREE.*Live Demo/ }).click();
  100 |   await expect(page.getByLabel('Choose an option')).toHaveValue('Free 15-minute live demo');
  101 |   await expect(page.getByRole('dialog')).toContainText('AI Voice & Chat Agents Live Demo');
  102 |   await page.getByRole('button', { name: 'Close dialog' }).click();
  103 | 
  104 |   await page.setViewportSize({ width: 390, height: 844 });
  105 |   await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  106 |   expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  107 | });
  108 | 
  109 | test('mobile demo form blocks invalid entries and accepts a corrected callback', async ({ page }) => {
  110 |   await page.setViewportSize({ width: 360, height: 800 });
  111 |   await page.evaluate(() => { window.open = url => { window.enquiryUrl = url; }; });
  112 |   await page.getByRole('button', { name: /FREE.*Live Demo/ }).click();
  113 |   const form = page.getByRole('dialog');
  114 |   const submit = form.getByRole('button', { name: 'Continue on WhatsApp' });
  115 |   const name = form.getByLabel('Your name');
  116 |   const phone = form.getByLabel('Callback number');
  117 |   await submit.click();
  118 |   await expect(name).toBeFocused();
  119 |   await name.fill('  ');
  120 |   await phone.fill('9876543210');
  121 |   await submit.click();
  122 |   expect(await name.evaluate(field => field.validity.customError)).toBe(true);
  123 |   await name.fill('Demo User');
  124 |   for (const invalid of ['abc1234', '123456', '12+34+5678', '1234567890123456']) {
  125 |     await phone.fill(invalid);
  126 |     await submit.click();
  127 |     expect(await phone.evaluate(field => field.validity.customError)).toBe(true);
  128 |     expect(await page.evaluate(() => window.enquiryUrl)).toBeUndefined();
  129 |   }
  130 |   await phone.fill('+91 (98765) 43210');
  131 |   await submit.click();
  132 |   expect(decodeURIComponent(await page.evaluate(() => window.enquiryUrl))).toContain('+91 (98765) 43210');
  133 | });
  134 | 
  135 | test('estimate cart keeps items and billing after refresh, including an empty cart', async ({ page }) => {
  136 |   await page.setViewportSize({ width: 390, height: 844 });
  137 |   const cart = page.getByRole('link', { name: /View estimate cart/ });
  138 |   const summary = page.getByRole('region', { name: 'Estimate cart' });
  139 |   await page.getByRole('link', { name: 'Load Business estimate' }).click();
  140 |   await page.locator('.platform-card').filter({ hasText: 'Avyukta Blitz' }).getByRole('link', { name: 'Add to module estimate' }).click();
  141 |   await page.getByRole('spinbutton', { name: 'Avyukta Blitz quantity' }).fill('5');
  142 |   await page.getByRole('button', { name: 'Increase Avyukta Blitz quantity' }).click();
  143 |   await page.getByLabel('Billing period', { exact: true }).selectOption('.95');
  144 |   await page.getByLabel('Estimate currency', { exact: true }).selectOption('USD');
  145 |   await page.getByLabel('Include estimated 18% GST').check();
  146 |   await page.reload();
> 147 |   await expect(cart).toHaveAccessibleName('View estimate cart, 2 selected modules');
      |                                                ^ Error: expect(locator).toHaveText(expected) failed
  148 |   await expect(summary.locator('.totalprice')).toHaveText('$1,000.83');
  149 |   await expect(summary).toContainText('CRM Business bundle');
  150 |   await expect(page.getByRole('spinbutton', { name: 'Avyukta Blitz quantity' })).toHaveValue('6');
  151 |   for (const nextTheme of ['dark', 'light']) {
  152 |     await page.getByRole('button', { name: 'Switch to ' + nextTheme + ' mode' }).click();
  153 |     await cart.click();
  154 |     await expect(summary.locator('.totalprice')).toBeInViewport();
  155 |     await expect(page.locator('.fcw-mobile-wrap')).toBeHidden();
  156 |     await expect(page.locator('#topBtn')).toBeHidden();
  157 |     await summary.getByRole('button', { name: 'Open email draft' }).click({ trial: true });
  158 |   }
  159 |   await page.getByRole('checkbox', { name: 'Sales CRM', exact: true }).uncheck();
  160 |   await page.getByRole('checkbox', { name: 'Avyukta Blitz', exact: true }).uncheck();
  161 |   await page.reload();
  162 |   await expect(cart).toHaveAccessibleName('View estimate cart, 0 selected modules');
  163 |   await expect(summary.locator('.totalprice')).toHaveText('$0');
  164 | });
  165 | 
```