import { copyFile, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

// One-time static export. The portfolio never needs a runtime image service.
const portrait = (await readFile("public/profile.jpg")).toString("base64");
const icon = await readFile("src/app/icon.svg");
for (const size of [180, 192, 512]) {
  const name = size === 180 ? "src/app/apple-icon.png" : `public/icon-${size}.png`;
  await sharp(icon, { density: 600 }).resize(size).png().toFile(name);
}
// Fallback for clients that request /favicon.ico directly. One 48px RGBA PNG.
const favicon = await sharp(icon).resize(48).png().toBuffer();
const directory = Buffer.from([0, 0, 1, 0, 1, 0, 48, 48, 0, 0, 1, 0, 32, 0, 0, 0, 0, 0, 22, 0, 0, 0]);
directory.writeUInt32LE(favicon.length, 14);
await writeFile("public/favicon.ico", Buffer.concat([directory, favicon]));

for (const lang of ["es", "en"]) {
  const es = lang === "es";
  const bg = es ? "#e1f0ee" : "#0b2026";
  const ink = es ? "#102e35" : "#f7f9f6";
  const muted = es ? "#486166" : "#b8c6c7";
  const accent = es ? "#ff7038" : "#ff8854";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630">
    <rect width="1200" height="630" fill="${bg}"/>
    <g transform="translate(67 65) scale(1.55)" fill="none" stroke="${ink}" stroke-width="8">
      <path d="M24 2v19a10 10 0 0 1-20 0"/>
      <circle cx="48" cy="18" r="13"/>
      <circle cx="48" cy="18" r="4.7" fill="${accent}" stroke="none"/>
    </g>
    <clipPath id="portrait"><circle cx="980" cy="258" r="152"/></clipPath>
    <image clip-path="url(#portrait)" x="828" y="106" width="304" height="304" xlink:href="data:image/jpeg;base64,${portrait}"/>
    <g font-family="Arial, sans-serif" fill="${ink}" font-weight="700">
      <text x="55" y="276" font-size="124" letter-spacing="-6">Joan Oliver</text>
      <text x="62" y="363" font-size="45" letter-spacing="-1">${es ? "Desarrollador full stack junior" : "Junior full-stack developer"}</text>
    </g>
    <path d="M65 475H1135" stroke="${muted}" stroke-dasharray="6 12" stroke-width="2" opacity=".55"/>
    <circle cx="829" cy="475" r="15" fill="${accent}"/>
    <g font-family="Arial, sans-serif" font-size="34" fill="${muted}">
      <text x="65" y="562">TypeScript  /  Python</text>
      <text x="1135" y="562" text-anchor="end">Valencia, ${es ? "España" : "Spain"}</text>
    </g>
  </svg>`;
  await sharp(Buffer.from(svg)).png().toFile(`public/joan-oliver-${lang}.png`);
}
// Keep existing links to the original Spanish social preview up to date.
await copyFile("public/joan-oliver-es.png", "public/og.png");
