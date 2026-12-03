import { mkdir, copyFile, readFile } from 'node:fs/promises';
const out = new URL('./www/', import.meta.url);
await mkdir(out, { recursive: true });
const assets = ['index.html','taste-ui.css','toss-ui.css','work-ui.js','login-ui.js','fix-ui.js'];
for (const file of assets) await copyFile(new URL('../'+file, import.meta.url), new URL(file,out));
const html = await readFile(new URL('index.html',out),'utf8');
if (!/<head[\s>]/i.test(html)) throw new Error('Missing head');
console.log('Web assets copied. Native API/auth integration remains required.');
