#!/usr/bin/env node
/**
 * Export all wireframes to PNG at 1366×768.
 * Usage: npm install playwright && npx playwright install chromium && node export-screenshots.mjs
 */
import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, 'exports');

const screens = [
  { dir: 'screens', file: '01-companion-collapsed.html', out: '01-companion-collapsed.png' },
  { dir: 'screens', file: '02-companion-overview.html', out: '02-companion-overview.png' },
  { dir: 'screens', file: '03-companion-deep-dive.html', out: '03-companion-deep-dive.png' },
  { dir: 'screens', file: '04-calibration-modal.html', out: '04-calibration-modal.png' },
  { dir: 'screens/edge', file: '01-conflicting-sources.html', out: 'edge-01-conflicting-sources.png' },
  { dir: 'screens/edge', file: '02-incomplete-reasoning.html', out: 'edge-02-incomplete-reasoning.png' },
  { dir: 'screens/edge', file: '03-overconfident-response.html', out: 'edge-03-overconfident-response.png' },
  { dir: 'screens/edge', file: '04-domain-expertise.html', out: 'edge-04-domain-expertise.png' },
];

fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });

for (const { dir, file, out } of screens) {
  const url = `file://${path.join(__dirname, dir, file)}`;
  await page.goto(url, { waitUntil: 'load' });
  await page.screenshot({
    path: path.join(outDir, out),
    clip: { x: 0, y: 0, width: 1366, height: 768 },
  });
  console.log('Wrote', out);
}

await browser.close();
console.log('Done → balsamiq/exports/*.png');
