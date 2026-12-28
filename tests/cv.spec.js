import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { parse } from 'yaml';

const cv = parse(readFileSync('src/data/cv.yaml', 'utf8'));

test('shows the headline, current role and every certificate', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(cv.headline);
  await expect(page.getByRole('heading', { name: cv.experience[0].roles[0].title })).toBeVisible();
  for (const { name } of cv.certificates) {
    await expect(page.getByText(name, { exact: true })).toBeVisible();
  }
});

test('loads without errors or failed requests', async ({ page }) => {
  const problems = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => message.type() === 'error' && problems.push(message.text()));
  page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
  await page.goto('/', { waitUntil: 'networkidle' });
  expect(problems).toEqual([]);
});

test('menu links lead to existing sections', async ({ page }) => {
  await page.goto('/');
  const targets = await page
    .getByRole('navigation')
    .getByRole('link')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
  expect(targets.length).toBeGreaterThan(0);
  for (const target of targets) await expect(page.locator(target)).toHaveCount(1);
});

test('files the page refers to exist', async ({ page, request }) => {
  await page.goto('/');
  const pdf = await request.get(
    await page.getByRole('link', { name: 'Download CV as PDF' }).getAttribute('href')
  );
  expect(pdf.ok()).toBe(true);
  expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-');

  const image = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect((await request.get(new URL(image).pathname)).ok()).toBe(true);
});

test('email link uses the public address', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Email me' })).toHaveAttribute(
    'href',
    `mailto:${cv.contact.email}`
  );
});

for (const width of [320, 390, 768, 1280]) {
  test(`does not scroll sideways at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const extra = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(extra).toBe(0);
  });
}

for (const path of ['/', '/404.html']) {
  test(`${path} has no accessibility violations`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);
  });
}
