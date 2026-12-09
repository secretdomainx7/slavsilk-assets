// 將 src/ 下的 CSS/JS 壓縮後輸出到 dist/（目錄結構與 src 相同），
// 其餘檔案（字型等）原樣複製，讓 CSS 內的相對 url() 在 CDN 上仍可正確解析。
import { build } from 'esbuild';
import { readdirSync, statSync, mkdirSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';

const SRC = 'src';
const DIST = 'dist';
const isCode = (f) => /\.(css|js)$/i.test(f);

if (existsSync(DIST)) rmSync(DIST, { recursive: true, force: true });

const walk = (dir, acc = []) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    statSync(full).isDirectory() ? walk(full, acc) : acc.push(full);
  }
  return acc;
};

const files = walk(SRC);
const code = files.filter(isCode);
const others = files.filter((f) => !isCode(f));

if (code.length) {
  await build({
    entryPoints: code,
    outdir: DIST,
    outbase: SRC,
    minify: true,
    logLevel: 'warning',
  });
}

for (const f of others) {
  const dest = join(DIST, relative(SRC, f));
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(f, dest);
}

console.log(`built: ${code.length} minified, ${others.length} copied -> ${DIST}/`);
