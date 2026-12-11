import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
const publicDir = resolve('public');
let count = 0;
const missing = [];
function check(url, base = publicDir) {
  if (/^(data:|https?:|#)/.test(url)) return;
  const clean = decodeURIComponent(url.split(/[?#]/)[0]);
  const path = clean.startsWith('/') ? join(publicDir, clean) : resolve(base, clean);
  count++;
  if (!existsSync(path)) missing.push({url,base});
}
for (const file of readdirSync('public/legacy/css')) {
  const path = resolve('public/legacy/css',file);
  const css = readFileSync(path,'utf8');
  for (const match of css.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/g)) check(match[2],dirname(path));
}
const data = JSON.parse(readFileSync('data/source.json','utf8'));
function visit(value) {
  if (typeof value === 'string' && value.startsWith('/legacy/')) check(value);
  else if (Array.isArray(value)) value.forEach(visit);
  else if (value && typeof value === 'object') Object.values(value).forEach(visit);
}
visit(data);
check('/brand/logo.png'); check('/brand/favicon.png');
if (missing.length) { console.error(JSON.stringify(missing,null,2)); process.exitCode=1; }
else console.log(`PASS: ${count} local asset references resolve; no missing image/font/CSS dependencies.`);
