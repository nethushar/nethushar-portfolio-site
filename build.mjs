import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import { dirname } from 'node:path';

if (process.env.VERCEL_ENV !== 'preview' ||
    (process.env.VERCEL_TARGET_ENV && process.env.VERCEL_TARGET_ENV !== 'preview')) {
  throw new Error('This package is for a Vercel Preview build only. No site files written.');
}
const payload = readFileSync('portfolio.bin');
if (createHash('sha256').update(payload).digest('hex') !== '15804c897ffc30e77c427059e8228faf87e86b01fb108110178e71f9df97cd25') {
  throw new Error('The portfolio archive is incomplete or changed.');
}
const files = JSON.parse(gunzipSync(payload).toString('utf8'));
for (const [path, content] of Object.entries(files)) {
  if (!/^(?:[a-z]+\/)?[a-zA-Z0-9_-]+\.[a-z0-9]+$/.test(path)) throw new Error('Invalid path.');
  mkdirSync(dirname('public/' + path), {recursive:true});
  writeFileSync('public/' + path, Buffer.from(content,'base64'));
}
console.log('Prepared ' + Object.keys(files).length + ' files for preview.');
