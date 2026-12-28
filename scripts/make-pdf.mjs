// Prints the built page to public/darek-szyca-cv.pdf, using the print styles.
import { copyFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { preview } from 'astro';

const server = await preview({ root: '.', server: { port: 4329 } });
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto('http://localhost:4329/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: 'public/darek-szyca-cv.pdf', preferCSSPageSize: true, printBackground: true, tagged: true });
  await copyFile('public/darek-szyca-cv.pdf', 'dist/darek-szyca-cv.pdf');
  console.log('Wrote public/darek-szyca-cv.pdf');
} finally {
  await browser.close();
  await server.stop();
}
