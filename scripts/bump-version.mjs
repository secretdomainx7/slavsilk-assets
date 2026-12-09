// 將 package.json（與 package-lock.json 若有）的 patch 版號 +1，並印出新版號。
// 供 GitHub Actions 打 tag 使用。
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const next = (v) => {
  const [a, b, c] = v.split('.').map(Number);
  return [a, b, c + 1].join('.');
};

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const nv = next(pkg.version);
pkg.version = nv;
writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');

if (existsSync('package-lock.json')) {
  const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
  lock.version = nv;
  if (lock.packages && lock.packages['']) lock.packages[''].version = nv;
  writeFileSync('package-lock.json', JSON.stringify(lock, null, 2) + '\n');
}

console.log(nv);
