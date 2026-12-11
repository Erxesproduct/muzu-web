"use client";

import React from "react";
import Link from "next/link";
import { Eye, Heart, Plus } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function AtelierProductCard({
  product,
  dark = false,
}: {
  product: Product;
  dark?: boolean;
}) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const primaryImg = product.images[0] || "/images/muzu-logo.jpg";
  const secondaryImg = product.images[1] || null;
  const price = getEffectivePrice(product);
  const wished = isWishlisted(product.id);

  return (
    <article
      className={`atelier-card group flex flex-col overflow-hidden rounded-[1.6rem] border ${
        dark
          ? "border-white/10 bg-[#1B1419] text-white hover:border-[#EE1C73]/60"
          : "border-[#171115]/10 bg-white text-[#171115] hover:border-[#EE1C73]/50"
      }`}
    >
      {/* Dual-Photo Hover Stage */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#140E12]">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          <img
            src={primaryImg}
            alt={product.name}
            loading="lazy"
            className={`h-full w-full object-cover transition duration-700 ${
              secondaryImg ? "group-hover:scale-105 group-hover:opacity-0" : "group-hover:scale-105"
            }`}
          />
          {secondaryImg && (
            <img
              src={secondaryImg}
              alt={`${product.name} detail`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {product.isOnSale && product.discountPercent && (
            <span className="w-fit rounded-full bg-[#EE1C73] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white shadow">
              -{product.discountPercent}%
            </span>
          )}
          <span className="w-fit rounded-full bg-[#0E0A0D]/80 px-2.5 py-0.5 text-[10px] font-semibold text-[#F6A9C6] backdrop-blur-md">
            {product.specBadge}
          </span>
        </div>

        {/* Floating Quick Actions */}
        <div className="absolute right-3 top-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label="Хадгалах"
            className={`flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md transition ${
              wished
                ? "bg-[#EE1C73] text-white"
                : "bg-[#0E0A0D]/65 text-white hover:bg-[#EE1C73]"
            }`}
          >
            <Heart className="h-3.5 w-3.5" fill={wished ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label="Түргэн харах"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0E0A0D]/65 text-white backdrop-blur-md transition hover:bg-[#EE1C73]"
          >
            <Eye className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Photo count pill */}
        {product.images.length > 1 && (
          <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-[#0E0A0D]/70 px-2.5 py-0.5 text-[10px] font-medium text-white/85 backdrop-blur-md">
            {product.images.length} зураг
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#EE1C73]">
            {product.brand}
          </p>
          <Link
            href={`/products/${product.slug}`}
            className={`mt-1 line-clamp-2 block font-display text-base font-bold leading-snug transition ${
              dark ? "text-white hover:text-[#F6A9C6]" : "text-[#171115] hover:text-[#EE1C73]"
            }`}
          >
            {product.name}
          </Link>
        </div>

        <div className="mt-4 flex items-end justify-between gap-2">
          <div>
            <p className={`text-base font-bold ${dark ? "text-white" : "text-[#171115]"}`}>
              {formatMnt(price)}
            </p>
            {product.isOnSale && (
              <p className={`text-[11px] line-through ${dark ? "text-white/45" : "text-[#665862]"}`}>
                {formatMnt(product.price)}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            aria-label="Сагсанд нэмэх"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EE1C73] text-white shadow-[0_8px_20px_-6px_rgba(238,28,115,0.75)] transition hover:scale-105 hover:bg-[#C4125C]"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
