// Converte as texturas originais (../texturas) para WebP otimizado em public/textures.
// Uso: npm run textures
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.resolve(root, "../texturas");
const out = path.resolve(root, "public/textures");
await mkdir(out, { recursive: true });

const vinylDir = path.join(src, "Texturas Vinil/vinil ok/PNG");
const rogerDir = path.join(src, "texturas Roger");

export const SOURCES = [
  ["amber-oak", path.join(vinylDir, "Prancheta_01_Amber_Oak.png")],
  ["armani-nero", path.join(vinylDir, "Prancheta_02_armani_nero.png")],
  ["black", path.join(vinylDir, "Prancheta_03_black.png")],
  ["bronze-patina", path.join(vinylDir, "Prancheta_04_bronze_patina.png")],
  ["brushed-gold", path.join(vinylDir, "Prancheta_05_Brushed_Gold.png")],
  ["brushed-silver", path.join(vinylDir, "Prancheta_06_Brushed_Silver.png")],
  ["cement-grey", path.join(vinylDir, "Prancheta_07_cement_grey.png")],
  ["corten", path.join(vinylDir, "Prancheta_08_Corten.png")],
  ["dark-blue", path.join(vinylDir, "Prancheta_09_dark_blue.png")],
  ["dark-grey", path.join(vinylDir, "Prancheta_10_dark_grey.png")],
  ["etruscan-grey", path.join(vinylDir, "Prancheta_11_etruscan_grey.png")],
  ["grey", path.join(vinylDir, "Prancheta_12_grey.png")],
  ["grigio-marquina", path.join(vinylDir, "Prancheta_13_Griogio_Marquina.png")],
  ["lavender", path.join(vinylDir, "Prancheta_14_lavender.png")],
  ["lilac", path.join(vinylDir, "Prancheta_15_lilac.png")],
  ["line-oak", path.join(vinylDir, "Prancheta_16_line_oak.png")],
  ["lombarda-grigio", path.join(vinylDir, "Prancheta_17_lombarda_grigio.png")],
  ["middle-grey", path.join(vinylDir, "Prancheta_18_middle_grey.png")],
  ["nero-marquina", path.join(vinylDir, "Prancheta_19_Nero_Marquina.png")],
  ["pink", path.join(vinylDir, "Prancheta_20_pink.png")],
  ["raw-travertine", path.join(vinylDir, "Prancheta_21_Raw_TRavertine.png")],
  ["turquoise", path.join(vinylDir, "Prancheta_22_turquoise.png")],
  ["white", path.join(vinylDir, "Prancheta_23_white.png")],
  ["white-marble", path.join(vinylDir, "Prancheta_24_whitemarble.png")],
  ["roger-ne70", path.join(rogerDir, "NE70 120 x 300.png")],
  ["roger-nf98", path.join(rogerDir, "NF98 120 x 300.png")],
  ["roger-nf99", path.join(rogerDir, "NF99 120 x 300.png")],
  ["roger-nh36", path.join(rogerDir, "nh36 120 x 300.png")],
  ["roger-mk14b", path.join(rogerDir, "MK14b.jpg")],
  ["roger-mk15", path.join(rogerDir, "mk15-120-x-300.jpg")],
];

const meta = {};
for (const [id, file] of SOURCES) {
  try {
    const img = sharp(file, { failOn: "none" }).rotate();
    const info = await img.metadata();
    const full = img.clone().resize({ width: 1100, withoutEnlargement: true }).webp({ quality: 80 });
    await full.toFile(path.join(out, `${id}.webp`));
    await img.clone().resize({ width: 320, withoutEnlargement: true }).webp({ quality: 72 }).toFile(path.join(out, `${id}-sm.webp`));
    const stats = await img.clone().resize(16, 16, { fit: "fill" }).stats();
    const [r, g, b] = stats.channels.map((c) => Math.round(c.mean));
    meta[id] = { width: info.width, height: info.height, hex: `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}` };
    console.log(id.padEnd(18), meta[id].hex, `${info.width}x${info.height}`);
  } catch (err) {
    console.error("FALHOU:", id, err.message);
  }
}
await writeFile(path.join(out, "meta.json"), JSON.stringify(meta, null, 2));
