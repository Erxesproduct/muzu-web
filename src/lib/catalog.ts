import rawCatalog from "@/data/catalog.json";
import type { CatalogData, CategoryNode, CollectionKey, Product, ShopMeta } from "@/lib/types";

const catalog = rawCatalog as unknown as CatalogData;

export interface CollectionMeta {
  key: CollectionKey;
  titleMn: string;
  subtitleMn: string;
  kicker: string;
}

export const COLLECTIONS: CollectionMeta[] = [
  {
    key: "air-stylers",
    titleMn: "BLDC & Мульти стайлер",
    subtitleMn: "DREAME, WAJD, ENZO өндөр хурдны агаарын урсгалтай стайлерууд",
    kicker: "Flagship Tech",
  },
  {
    key: "blow-dryers",
    titleMn: "Эргэдэг сойз & Сэнс",
    subtitleMn: "Ионжуулагчтай сэнс, 2 хошуутай эргэдэг сэнс ба аяллын багцууд",
    kicker: "Blowout Bar",
  },
  {
    key: "irons-curlers",
    titleMn: "Индүү & Буржийлгагч",
    subtitleMn: "Керамик ултай зиг-заг индүү, мэргэжлийн үс хэлбэржүүлэгч ба машин",
    kicker: "Sculpt & Wave",
  },
  {
    key: "hair-care",
    titleMn: "Pallamina Үс арчилгаа",
    subtitleMn: "Кератинтай гэмтэл сэргээх, гүн чийгшүүлэх салоны иж бүрдэл",
    kicker: "Italian Care",
  },
  {
    key: "cases-accessories",
    titleMn: "Люкс Кейс & Дагалдах",
    subtitleMn: "MUZU Luxury Case, Dyson box, дулааны хамгаалалтын бээлий",
    kicker: "Atelier Edit",
  },
  {
    key: "winter-drop",
    titleMn: "Өвлийн Куртик (-50%)",
    subtitleMn: "The North Face, Lee, NY улирлын онцгой хямдралтай загварууд",
    kicker: "Seasonal Drop",
  },
];

export function getCatalog(): CatalogData {
  return catalog;
}

export function getShopMeta(): ShopMeta {
  return catalog.shop;
}

export function getCategories(): CategoryNode[] {
  return catalog.categories;
}

export function getAllProducts(): Product[] {
  return catalog.products;
}

export function getProductById(id: number): Product | undefined {
  return catalog.products.find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return catalog.products.find((p) => p.slug === slug);
}

export function getEffectivePrice(product: Product): number {
  return product.salePrice !== null && product.salePrice < product.price
    ? product.salePrice
    : product.price;
}

export function formatMnt(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}

export function getFeaturedProducts(limit = 8): Product[] {
  const featured = catalog.products.filter((p) => p.isFeatured);
  const rest = catalog.products.filter((p) => !p.isFeatured);
  return [...featured, ...rest].slice(0, limit);
}

export function getSaleProducts(limit = 8): Product[] {
  return catalog.products
    .filter((p) => p.isOnSale)
    .sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0))
    .slice(0, limit);
}

export function getProductsByCollection(key: CollectionKey): Product[] {
  return catalog.products.filter((p) => p.collectionKey === key);
}

export function getProductsByCategoryId(categoryId: number): Product[] {
  return catalog.products.filter(
    (p) => p.categoryId === categoryId || p.categoryIds.includes(categoryId)
  );
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return catalog.products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.collectionKey === product.collectionKey || p.brand === product.brand)
    )
    .slice(0, limit);
}

export function getBrandList(): Array<{ name: string; count: number }> {
  const counts = new Map<string, number>();
  for (const p of catalog.products) {
    counts.set(p.brand, (counts.get(p.brand) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}
