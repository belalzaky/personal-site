// Prints /cv to public/Belal-Zaky-CV.pdf. Run it after changing src/data/cv.ts:
//   npm run build && npm run cv   (needs Playwright with Chromium: npx playwright install chromium)
import { preview } from 'astro';
import { chromium } from 'playwright';
const server = await preview({ root: '.', logLevel: 'error' });
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`http://localhost:${server.port}/cv`, { waitUntil: 'networkidle' });
await page.pdf({ path: 'public/Belal-Zaky-CV.pdf', format: 'A4', preferCSSPageSize: true, printBackground: false });
await browser.close();
await server.stop();
