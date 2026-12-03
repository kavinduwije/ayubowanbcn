// Export the existing vector brand mark into stable, crawler-friendly icon URLs.
import sharp from "sharp";
import { readFile, writeFile, mkdir } from "node:fs/promises";
const root = new URL("../public/", import.meta.url);
const svg = await readFile(new URL("favicon.svg", root));
const png = size => sharp(svg).resize(size, size).png().toBuffer();
await mkdir(new URL("brand/", root), { recursive: true });
await writeFile(new URL("favicon.png", root), await png(96));
await writeFile(new URL("apple-touch-icon.png", root), await png(180));
await writeFile(new URL("brand/ayubowan-symbol.png", root), await png(512));
// ICO directory followed by PNG-compressed images, including a 48px search icon.
const sizes = [16, 32, 48, 64, 96, 256];
const images = await Promise.all(sizes.map(png));
const directory = Buffer.alloc(6 + sizes.length * 16);
directory.writeUInt16LE(1, 2);
directory.writeUInt16LE(sizes.length, 4);
let offset = directory.length;
sizes.forEach((size, i) => {
  const entry = 6 + i * 16;
  directory[entry] = size === 256 ? 0 : size;
  directory[entry + 1] = size === 256 ? 0 : size;
  directory.writeUInt16LE(1, entry + 4);
  directory.writeUInt16LE(32, entry + 6);
  directory.writeUInt32LE(images[i].length, entry + 8);
  directory.writeUInt32LE(offset, entry + 12);
  offset += images[i].length;
});
await writeFile(new URL("favicon.ico", root), Buffer.concat([directory, ...images]));
console.log("Exported PNG, ICO, Apple touch icon and organization logo from favicon.svg.");
