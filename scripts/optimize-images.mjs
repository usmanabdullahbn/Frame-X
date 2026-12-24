import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const ARTIFACT_DIR =
  'C:\\Users\\Shoppydoo.pk\\.gemini\\antigravity\\brain\\cbd8d347-24f3-43f2-aedd-dcafd4f3e4e2';
const OUT_DIR = path.resolve('public/images');

fs.mkdirSync(OUT_DIR, { recursive: true });

const WIDTHS = [480, 800, 1200];

const files = fs
  .readdirSync(ARTIFACT_DIR)
  .filter((f) => /\.(jpg|jpeg|png)$/i.test(f));

if (files.length === 0) {
  console.log('No source images found.');
  process.exit(0);
}

let totalBefore = 0;
let totalAfter = 0;

for (const file of files) {
  // Normalize name: e.g. hero_villa_1798110210287.jpg -> hero-villa
  let baseName = file
    .replace(/_\d+\.(jpg|jpeg|png)$/i, '')
    .replace(/\.(jpg|jpeg|png)$/i, '')
    .replace(/_/g, '-');
  if (baseName.includes('curtain-wall')) baseName = 'alum-facade';

  const srcPath = path.join(ARTIFACT_DIR, file);
  const srcStat = fs.statSync(srcPath);
  totalBefore += srcStat.size;

  for (const width of WIDTHS) {
    const outFile = path.join(OUT_DIR, `${baseName}-${width}.webp`);
    const quality = width === 480 ? 74 : width === 800 ? 78 : 80;

    await sharp(srcPath)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toFile(outFile);

    const outStat = fs.statSync(outFile);
    totalAfter += outStat.size;
    console.log(
      `✓ ${baseName}-${width}.webp  (${(outStat.size / 1024).toFixed(1)} KB)`
    );
  }
}

console.log('\n--- WebP Compression Summary ---');
console.log(`Source images (${files.length}): ${(totalBefore / 1024).toFixed(1)} KB`);
console.log(
  `Optimized WebP variants (${files.length * WIDTHS.length}): ${(totalAfter / 1024).toFixed(1)} KB total`
);
