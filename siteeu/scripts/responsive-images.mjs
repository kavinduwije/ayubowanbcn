// Creates smaller WebP copies of large photos so phones download ~640px images
// instead of 1600–2000px originals, and writes the srcset manifest used by lib/images.ts.
// Safe to re-run: existing variants are kept. Runs automatically before `npm run build`.
import { readdir, writeFile, access } from 'node:fs/promises';
import sharp from 'sharp';

const dir = 'public/images';
const widths = [640, 1200];
const manifest = {};
const isVariant = name => /-\d{3,4}\.webp$/.test(name);
for (const name of (await readdir(dir)).filter(name => name.endsWith('.webp') && !isVariant(name)).sort()) {
  const file = `${dir}/${name}`;
  const { width } = await sharp(file).metadata();
  const entries = [];
  for (const target of widths.filter(target => target < width * 0.85)) {
    const out = file.replace(/\.webp$/, `-${target}.webp`);
    if (!await access(out).then(() => true, () => false)) await sharp(file).resize({ width: target }).webp({ quality: 74 }).toFile(out);
    entries.push([target, `/images/${name.replace(/\.webp$/, `-${target}.webp`)}`]);
  }
  if (entries.length) manifest[`/images/${name}`] = [...entries, [width, `/images/${name}`]];
}
await writeFile('lib/responsive-images.json', `${JSON.stringify(manifest, null, 1)}\n`);
console.log(`Responsive images ready for ${Object.keys(manifest).length} photos.`);
