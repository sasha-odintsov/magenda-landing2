import { chromium } from 'playwright';
const b = await chromium.launch({args:['--no-sandbox']});
const p = await b.newPage();
await p.goto('file:///sessions/charming-loving-mendel/mnt/outputs/index.html');
await p.fill('#phone','5551234567');
await p.dispatchEvent('#phone','input');
const v = await p.inputValue('#phone');
console.log('PHONE_VALUE:', v);
await b.close();
