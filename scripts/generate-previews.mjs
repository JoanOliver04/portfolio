import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import sharp from "sharp";

// Only generate files used by the live catalog. Historical screenshot URLs stay available.
const catalogs = await Promise.all(["projects", "developerTools"].map(name =>
  readFile(new URL(`../src/content/${name}.ts`, import.meta.url), "utf8")
));
const sources = new Set([...catalogs.join("\n").matchAll(/"?src"?:\s*"(\/projects\/[^"]+)"/g)].map(match => match[1]));

// Serve the visible part of the Lexora artwork and a high-DPI portrait.
const generated = join("public", "project-previews");
await mkdir(generated, { recursive: true });
await Promise.all([
  sharp("public/profile.jpg").resize(160, 160).webp({ quality: 91 }).toFile(join(generated, "portrait.webp")),
  sharp("public/brighton.jpg").extract({ left: 652, top: 180, width: 548, height: 336 })
    .webp({ quality: 86 }).toFile(join(generated, "brighton.webp")),
]);

const covers = new Set([...catalogs.join("\n").matchAll(/"?thumbnail"?:\s*"(\/project-covers\/[^"]+)"/g)].map(match => match[1]));
for (const src of covers) {
  const dest = join(generated, src.slice("/project-covers/".length));
  await sharp(join("public", src)).resize({ width: 320, withoutEnlargement: true }).webp({ quality: 85 }).toFile(dest);
}

for (const src of sources) {
  const original = join("public", src);
  const dest = join("public", src.replace("/projects/", "/project-previews/"));
  await mkdir(dirname(dest), { recursive: true });
  const input = await readFile(original);
  const metadata = await sharp(input).metadata();
  await Promise.all([480, 960].map(async width => {
    const output = `${dest}.${width}.webp`;
    const preview = await sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality: 85 }).toBuffer();
    const keepSource = metadata.format === "webp" && metadata.width <= width && input.length <= preview.length;
    await writeFile(output, keepSource ? input : preview);
  }));
}
console.log(`Generated responsive WebP previews for ${sources.size} screenshots.`);
