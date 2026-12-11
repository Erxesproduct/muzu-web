"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal, Sparkles, X } from "lucide-react";
import type { CollectionKey, Product } from "@/lib/types";
import { COLLECTIONS, getBrandList, getEffectivePrice } from "@/lib/catalog";
import { AtelierProductCard } from "@/components/AtelierProductCard";

type SortMode = "featured" | "price-asc" | "price-desc" | "discount";

export function ShopCatalogClient({
  products,
  initialCollection,
  initialBrand,
  initialQuery,
  initialSaleOnly,
}: {
  products: Product[];
  initialCollection?: string;
  initialBrand?: string;
  initialQuery?: string;
  initialSaleOnly?: boolean;
}) {
  const brands = useMemo(() => getBrandList(), []);
  const [collection, setCollection] = useState<string>(initialCollection || "all");
  const [brand, setBrand] = useState<string>(initialBrand || "all");
  const [query, setQuery] = useState<string>(initialQuery || "");
  const [saleOnly, setSaleOnly] = useState<boolean>(Boolean(initialSaleOnly));
  const [sort, setSort] = useState<SortMode>("featured");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (collection !== "all" && p.collectionKey !== (collection as CollectionKey)) return false;
      if (brand !== "all" && p.brand.toLowerCase() !== brand.toLowerCase()) return false;
      if (saleOnly && !p.isOnSale) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.categoryName} ${p.specBadge}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === "price-asc") {
      return [...list].sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
    }
    if (sort === "price-desc") {
      return [...list].sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
    }
    if (sort === "discount") {
      return [...list].sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0));
    }
    return [...list].sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
  }, [products, collection, brand, saleOnly, query, sort]);

  function resetAll() {
    setCollection("all");
    setBrand("all");
    setQuery("");
    setSaleOnly(false);
    setSort("featured");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Dramatic Editorial Header */}
      <div className="relative overflow-hidden rounded-[2rem] bg-[#0E0A0D] px-6 py-10 text-white sm:px-10">
        <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-[#EE1C73]/30 blur-[80px]" />
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#F6A9C6]">
          Muzu Collection · Full Catalog ({products.length})
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
          Гоо сайхны технологи &amp; Цуглуулга
        </h1>

        {/* Search & Sort Bar */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="DREAME, ENZO, WAJD, Pallamina, VGR, куртик..."
              className="w-full rounded-full border border-white/15 bg-white/10 py-3 pl-11 pr-4 text-xs text-white placeholder:text-white/50 focus:border-[#EE1C73] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSaleOnly((s) => !s)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-xs font-bold transition ${
                saleOnly
                  ? "bg-[#EE1C73] text-white"
                  : "border border-white/15 bg-white/5 text-white/80 hover:border-[#EE1C73]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Зөвхөн хямдралтай</span>
            </button>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#F6A9C6]" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortMode)}
                className="bg-transparent text-xs font-semibold text-white focus:outline-none"
              >
                <option value="featured" className="bg-[#0E0A0D]">
                  Онцлох эхэндээ
                </option>
                <option value="price-asc" className="bg-[#0E0A0D]">
                  Үнэ: Багаас их рүү
                </option>
                <option value="price-desc" className="bg-[#0E0A0D]">
                  Үнэ: Ихээс бага руу
                </option>
                <option value="discount" className="bg-[#0E0A0D]">
                  Хямдралын % их нь
                </option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Collection Tabs */}
      <div className="mt-6 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        <button
          type="button"
          onClick={() => setCollection("all")}
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
            collection === "all"
              ? "bg-[#0E0A0D] text-white"
              : "border border-[#171115]/12 bg-white text-[#171115] hover:border-[#EE1C73]"
          }`}
        >
          Бүгд ({products.length})
        </button>
        {COLLECTIONS.map((col) => {
          const count = products.filter((p) => p.collectionKey === col.key).length;
          return (
            <button
              key={col.key}
              type="button"
              onClick={() => setCollection(col.key)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                collection === col.key
                  ? "bg-[#EE1C73] text-white"
                  : "border border-[#171115]/12 bg-white text-[#171115] hover:border-[#EE1C73]"
              }`}
            >
              {col.titleMn} ({count})
            </button>
          );
        })}
      </div>

      {/* Brand Pill Filter */}
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setBrand("all")}
          className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
            brand === "all"
              ? "bg-[#F7EDF2] text-[#EE1C73] ring-1 ring-[#EE1C73]"
              : "bg-white text-[#665862] hover:text-[#171115]"
          }`}
        >
          Бүх брэнд
        </button>
        {brands.map((b) => (
          <button
            key={b.name}
            type="button"
            onClick={() => setBrand(b.name)}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
              brand.toLowerCase() === b.name.toLowerCase()
                ? "bg-[#0E0A0D] text-[#F6A9C6]"
                : "bg-white text-[#665862] hover:text-[#171115]"
            }`}
          >
            {b.name} ({b.count})
          </button>
        ))}

        {(collection !== "all" || brand !== "all" || saleOnly || query) && (
          <button
            type="button"
            onClick={resetAll}
            className="ml-2 inline-flex items-center gap-1 text-xs font-bold text-[#EE1C73] hover:underline"
          >
            <X className="h-3.5 w-3.5" />
            Шүүлтүүр цэвэрлэх
          </button>
        )}
      </div>

      {/* Product Grid */}
      <div className="mt-7">
        <p className="mb-4 text-xs font-semibold text-[#665862]">
          Нийт <strong className="text-[#171115]">{filtered.length}</strong> бүтээгдэхүүн илэрлээ
        </p>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-[#171115]/10 bg-white py-16 text-center">
            <p className="font-display text-2xl font-bold text-[#171115]">
              Хайлтад тохирох бүтээгдэхүүн олдсонгүй
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-4 rounded-full bg-[#EE1C73] px-6 py-2.5 text-xs font-bold text-white"
            >
              Бүх бүтээгдэхүүн харах
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((product) => (
              <AtelierProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
