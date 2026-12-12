import { test, expect } from '@playwright/test';

// Deterministic stand-in: browser tests should not depend on stock-CDN availability.
const image = '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="1200" height="800" fill="#070B1A"/><circle cx="600" cy="400" r="200" fill="#22D3EE"/></svg>';
const pattern = /^https:\/\/images\.(pexels|unsplash)\.com\//;

test.beforeEach(async ({ page }) => {
  await page.route(pattern, route => route.fulfill({ contentType: 'image/svg+xml', body: image }));
});

test('hero retains the interactive orbit and a successfully decoded photograph', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-visual .tech-image')).toHaveAttribute('data-status', 'loaded');
  await expect(page.locator('.hero-photo img')).toHaveAttribute('fetchpriority', 'high');
  await expect(page.locator('.hero-visual .orbit-control')).toHaveCount(4);
  await page.locator('.hero-visual .orbit-control').nth(1).click();
  await expect(page.locator('.hero-visual .orbit-control').nth(1)).toHaveAttribute('aria-pressed', 'true');
});

test('manual stories switch the matching photograph with the keyboard', async ({ page }) => {
  await page.goto('/');
  const carousel = page.locator('.story-card');
  await carousel.scrollIntoViewIfNeeded();
  await carousel.focus();
  await expect(carousel.locator('img')).toHaveAttribute('alt', /JavaScript/);
  await page.keyboard.press('ArrowRight');
  await expect(carousel.locator('img')).toHaveAttribute('alt', /microchips/);
});

test('image failures preserve a labelled, stable service visual', async ({ page }) => {
  await page.unroute(pattern);
  await page.route(pattern, route => route.abort());
  await page.goto('/services/software');
  await page.locator('.detail-art').scrollIntoViewIfNeeded();
  await expect(page.locator('.detail-art .tech-image')).toHaveAttribute('data-status', 'failed');
  await expect(page.locator('.detail-art').getByText('Image unavailable')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('photography layouts work at 360px in both themes', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  for (const path of ['/', '/services', '/academy', '/image-credits']) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('button', { name: 'Switch to light mode' }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  }
});

test('reduced motion disables image zoom and credits disclose editorial use', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/image-credits');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Technology, in focus.');
  await expect(page.getByText(/not photographs of IOTSL facilities/)).toBeVisible();
  await expect(page.getByRole('link', { name: /View original photo/ })).toHaveCount(6);
  await expect(page.locator('.tech-image img').first()).toHaveCSS('transition-duration', '0s');
});
