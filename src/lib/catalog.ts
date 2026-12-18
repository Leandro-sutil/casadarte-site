// Catálogo provisório da CasaDarte. Preços em cêntimos de euro, com IVA incluído.
// Substituir por dados reais (CMS/ERP) antes da publicação.

export type Family = "madeira" | "pedra" | "metal" | "cimento" | "cor";
export type Tier = 1 | 2 | 3;
export type FinishCollection = "vinyl" | "roger";
export type ProductId = "painel-ripado" | "painel-plano" | "painel-tv" | "roger-120x300";
export type Pattern = "ripado" | "plano" | "tv";

export interface Finish {
  id: string;
  name: { pt: string; en: string };
  family: Family;
  tier: Tier;
  collection: FinishCollection;
  hex: string;
  image: string;
  thumb: string;
}

export interface Product {
  id: ProductId;
  slug: string;
  basePricePerM2: number;
  widthCm: number;
  heightCm: number;
  areaM2: number;
  pattern: Pattern;
  finishCollection: FinishCollection;
  rating: number;
  reviewCount: number;
  sku: string;
  featured: boolean;
}

export const TIER_MULTIPLIER: Record<Tier, number> = { 1: 1, 2: 1.12, 3: 1.28 };

const t = (id: string) => `/textures/${id}.webp`;
const sm = (id: string) => `/textures/${id}-sm.webp`;

function finish(
  id: string,
  pt: string,
  en: string,
  family: Family,
  tier: Tier,
  hex: string,
  collection: FinishCollection = "vinyl",
): Finish {
  return { id, name: { pt, en }, family, tier, collection, hex, image: t(id), thumb: sm(id) };
}

export const finishes: Finish[] = [
  finish("amber-oak", "Carvalho Âmbar", "Amber Oak", "madeira", 1, "#9b693c"),
  finish("line-oak", "Carvalho Linear", "Line Oak", "madeira", 1, "#c2ae9a"),
  finish("raw-travertine", "Travertino Bruto", "Raw Travertine", "pedra", 3, "#ddd1c1"),
  finish("white-marble", "Mármore Branco", "White Marble", "pedra", 3, "#f1ede6"),
  finish("nero-marquina", "Nero Marquina", "Nero Marquina", "pedra", 3, "#212121"),
  finish("grigio-marquina", "Grigio Marquina", "Grigio Marquina", "pedra", 2, "#5c5d5f"),
  finish("armani-nero", "Armani Nero", "Armani Nero", "pedra", 2, "#222423"),
  finish("etruscan-grey", "Etruscan Grey", "Etruscan Grey", "pedra", 2, "#7c7873"),
  finish("lombarda-grigio", "Lombarda Grigio", "Lombarda Grigio", "pedra", 2, "#5c5c5d"),
  finish("brushed-gold", "Ouro Escovado", "Brushed Gold", "metal", 3, "#c1a272"),
  finish("brushed-silver", "Prata Escovado", "Brushed Silver", "metal", 2, "#7e7e7e"),
  finish("bronze-patina", "Bronze Pátina", "Bronze Patina", "metal", 2, "#4a3d30"),
  finish("corten", "Corten", "Corten", "metal", 2, "#855237"),
  finish("cement-grey", "Cimento Cinza", "Cement Grey", "cimento", 1, "#a9a5a0"),
  finish("grey", "Cinza Concreto", "Concrete Grey", "cimento", 1, "#5f5f5f"),
  finish("dark-grey", "Cinza Escuro", "Dark Grey", "cimento", 1, "#2c2c2e"),
  finish("middle-grey", "Cinza Médio", "Middle Grey", "cimento", 1, "#a4a2a5"),
  finish("white", "Branco Puro", "Pure White", "cimento", 1, "#edeae4"),
  finish("black", "Preto Absoluto", "Absolute Black", "cimento", 1, "#0c0c0c"),
  finish("dark-blue", "Azul Noite", "Night Blue", "cor", 1, "#142247"),
  finish("lavender", "Lavanda", "Lavender", "cor", 1, "#7b66a9"),
  finish("lilac", "Lilás", "Lilac", "cor", 1, "#b992ed"),
  finish("pink", "Rosa Antigo", "Dusty Rose", "cor", 1, "#84264a"),
  finish("turquoise", "Turquesa", "Turquoise", "cor", 1, "#158088"),
  // Coleção Roger 120 × 300
  finish("roger-ne70", "Roger NE70", "Roger NE70", "pedra", 3, "#c8beab", "roger"),
  finish("roger-nf98", "Roger NF98", "Roger NF98", "madeira", 3, "#7c6d5e", "roger"),
  finish("roger-nf99", "Roger NF99", "Roger NF99", "pedra", 2, "#b7a995", "roger"),
  finish("roger-nh36", "Roger NH36", "Roger NH36", "pedra", 2, "#8b8175", "roger"),
  finish("roger-mk14b", "Roger MK14b", "Roger MK14b", "cimento", 2, "#434343", "roger"),
  finish("roger-mk15", "Roger MK15", "Roger MK15", "madeira", 3, "#d6bd9d", "roger"),
];

export const products: Product[] = [
  {
    id: "painel-ripado",
    slug: "painel-ripado",
    basePricePerM2: 7990,
    widthCm: 120,
    heightCm: 280,
    areaM2: 3.36,
    pattern: "ripado",
    finishCollection: "vinyl",
    rating: 4.9,
    reviewCount: 128,
    sku: "CD-RIP-120",
    featured: true,
  },
  {
    id: "painel-plano",
    slug: "painel-plano",
    basePricePerM2: 5990,
    widthCm: 120,
    heightCm: 280,
    areaM2: 3.36,
    pattern: "plano",
    finishCollection: "vinyl",
    rating: 4.8,
    reviewCount: 94,
    sku: "CD-PLA-120",
    featured: true,
  },
  {
    id: "painel-tv",
    slug: "painel-tv",
    basePricePerM2: 11990,
    widthCm: 160,
    heightCm: 280,
    areaM2: 4.48,
    pattern: "tv",
    finishCollection: "vinyl",
    rating: 5,
    reviewCount: 61,
    sku: "CD-TV-160",
    featured: true,
  },
  {
    id: "roger-120x300",
    slug: "roger-120x300",
    basePricePerM2: 10990,
    widthCm: 120,
    heightCm: 300,
    areaM2: 3.6,
    pattern: "plano",
    finishCollection: "roger",
    rating: 4.9,
    reviewCount: 37,
    sku: "CD-RGR-120",
    featured: true,
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFinish(id: string): Finish | undefined {
  return finishes.find((f) => f.id === id);
}

export function finishesFor(product: Product): Finish[] {
  return finishes.filter((f) => f.collection === product.finishCollection);
}

export function pricePerM2Cents(product: Product, fin: Finish): number {
  return Math.round(product.basePricePerM2 * TIER_MULTIPLIER[fin.tier]);
}

export function panelPriceCents(product: Product, fin: Finish): number {
  return Math.round((pricePerM2Cents(product, fin) * product.areaM2) / 1);
}

export function fromPriceCents(product: Product): number {
  const list = finishesFor(product);
  return Math.min(...list.map((f) => panelPriceCents(product, f)));
}

export const families: Family[] = ["madeira", "pedra", "metal", "cimento", "cor"];

export const simulatorStyles: { key: "ripado" | "plano" | "tv" | "roger"; pattern: Pattern; productId: ProductId }[] = [
  { key: "ripado", pattern: "ripado", productId: "painel-ripado" },
  { key: "plano", pattern: "plano", productId: "painel-plano" },
  { key: "tv", pattern: "tv", productId: "painel-tv" },
  { key: "roger", pattern: "plano", productId: "roger-120x300" },
];

/** Cenas de inspiração: composições construídas com as texturas reais. */
export const scenes = [
  { id: "sala-amber", pattern: "ripado", finishId: "amber-oak", productId: "painel-ripado" },
  { id: "tv-nero", pattern: "tv", finishId: "nero-marquina", productId: "painel-tv" },
  { id: "quarto-travertine", pattern: "plano", finishId: "raw-travertine", productId: "painel-plano" },
  { id: "escritorio-line-oak", pattern: "ripado", finishId: "line-oak", productId: "painel-ripado" },
  { id: "hall-brushed-gold", pattern: "plano", finishId: "roger-nf99", productId: "roger-120x300" },
  { id: "jantar-corten", pattern: "tv", finishId: "corten", productId: "painel-tv" },
] as const;
