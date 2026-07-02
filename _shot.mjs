import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage({ deviceScaleFactor: 2 });
await p.goto('file://' + process.cwd() + '/_mockgen.html');
await p.waitForTimeout(800);
const el = await p.$('#capture');
await el.screenshot({ path: 'dashboard-mockup.png', omitBackground: true });
await b.close();
console.log('done');
