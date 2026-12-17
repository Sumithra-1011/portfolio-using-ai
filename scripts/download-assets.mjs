// Downloads every Figma asset listed in src/data/assets.js into public/assets.
// NOTE: Figma's temporary asset URLs expire ~7 days after they were generated.
// If a download fails with 403/404, re-run the Figma export and update ASSET_BASE.
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { ASSET_BASE, FILES } from '../src/data/assets.js';

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/assets');
await mkdir(out, { recursive: true });

let failed = 0;
for (const [key, [file, hash]] of Object.entries(FILES)) {
  const dest = path.join(out, file);
  if (existsSync(dest)) { console.log(`skip   ${file}`); continue; }
  try {
    const res = await fetch(`${ASSET_BASE}/${hash}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(dest, Buffer.from(await res.arrayBuffer()));
    console.log(`saved  ${file}`);
  } catch (err) {
    failed++;
    console.error(`FAILED ${key} (${file}): ${err.message}`);
  }
}
console.log(failed ? `\n${failed} asset(s) failed.` : '\nAll assets downloaded.');
process.exit(failed ? 1 : 0);
