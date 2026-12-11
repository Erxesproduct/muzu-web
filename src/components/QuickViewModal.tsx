"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Heart, ShoppingBag, Sparkles, X } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";

export function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
    setCartDrawerOpen,
  } = useStore();
  const [imgIdx, setImgIdx] = useState(0);

  if (!quickViewProduct) return null;

  const images =
    quickViewProduct.images.length > 0 ? quickViewProduct.images : ["/images/muzu-logo.jpg"];
  const safeIdx = imgIdx < images.length ? imgIdx : 0;
  const price = getEffectivePrice(quickViewProduct);
  const wished = isWishlisted(quickViewProduct.id);

  function handleClose() {
    setImgIdx(0);
    setQuickViewProduct(null);
  }

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-[#EE1C73]/25 bg-[#FDF9FA] shadow-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#0E0A0D]/80 text-white hover:bg-[#EE1C73]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image Gallery */}
        <div className="bg-[#0E0A0D] p-5">
          <div className="aspect-square overflow-hidden rounded-2xl bg-white/5">
            <img
              src={images[safeIdx]}
              alt={quickViewProduct.name}
              className="h-full w-full object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {images.slice(0, 6).map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setImgIdx(i)}
                  className={`h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                    safeIdx === i ? "border-[#EE1C73]" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col justify-between p-6 sm:p-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#0E0A0D] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F6A9C6]">
                {quickViewProduct.brand}
              </span>
              <span className="rounded-full bg-[#F7EDF2] px-3 py-1 text-[10px] font-bold text-[#EE1C73]">
                {quickViewProduct.specBadge}
              </span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-[#171115]">
              {quickViewProduct.name}
            </h3>

            <div className="mt-3 flex items-baseline gap-2.5">
              <span className="font-display text-3xl font-bold text-[#EE1C73]">
                {formatMnt(price)}
              </span>
              {quickViewProduct.isOnSale && (
                <>
                  <span className="text-sm text-[#665862] line-through">
                    {formatMnt(quickViewProduct.price)}
                  </span>
                  <span className="rounded-full bg-[#EE1C73] px-2 py-0.5 text-[10px] font-bold text-white">
                    -{quickViewProduct.discountPercent}%
                  </span>
                </>
              )}
            </div>

            <p className="mt-4 flex items-start gap-2 rounded-2xl bg-[#F7EDF2] p-3.5 text-xs leading-relaxed text-[#665862]">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#EE1C73]" />
              <span>{quickViewProduct.shortDescription}</span>
            </p>
          </div>

          <div className="mt-6 space-y-2.5">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  addToCart(quickViewProduct, 1);
                  handleClose();
                  setCartDrawerOpen(true);
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#EE1C73] px-5 py-3 text-xs font-bold text-white shadow-[0_12px_26px_-8px_rgba(238,28,115,0.75)] hover:bg-[#C4125C]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Сагсанд нэмэх</span>
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct.id)}
                className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${
                  wished
                    ? "border-[#EE1C73] bg-[#EE1C73] text-white"
                    : "border-[#171115]/15 text-[#171115] hover:border-[#EE1C73]"
                }`}
              >
                <Heart className="h-4 w-4" />
              </button>
            </div>
            <Link
              href={`/products/${quickViewProduct.slug}`}
              onClick={handleClose}
              className="flex items-center justify-center gap-1.5 rounded-full border border-[#171115]/15 py-2.5 text-xs font-bold text-[#171115] hover:border-[#0E0A0D]"
            >
              <span>Дэлгэрэнгүй үзэх ({images.length} зураг)</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
