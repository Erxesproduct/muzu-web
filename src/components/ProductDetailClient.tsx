"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import { AtelierProductCard } from "@/components/AtelierProductCard";

export function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const { addToCart, toggleWishlist, isWishlisted, setCartDrawerOpen } = useStore();
  const images = product.images.length > 0 ? product.images : ["/images/muzu-logo.jpg"];
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [selectedOption, setSelectedOption] = useState<string | undefined>(
    product.options[0]?.values[0]
  );

  const price = getEffectivePrice(product);
  const wished = isWishlisted(product.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/shop"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#665862] hover:text-[#EE1C73]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Бүх цуглуулга руу буцах</span>
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.08fr_1fr]">
        {/* Editorial Multi-Photo Gallery */}
        <div>
          <div className="overflow-hidden rounded-[2rem] border border-[#171115]/10 bg-[#0E0A0D]">
            <div className="aspect-[4/5] w-full overflow-hidden">
              <img
                src={images[activeImg]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          {images.length > 1 && (
            <div className="mt-3 grid grid-cols-5 gap-2.5 sm:grid-cols-6">
              {images.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setActiveImg(i)}
                  className={`aspect-square overflow-hidden rounded-2xl border-2 transition ${
                    activeImg === i
                      ? "border-[#EE1C73] shadow-[0_0_0_2px_rgba(238,28,115,0.2)]"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#0E0A0D] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#F6A9C6]">
                {product.brand}
              </span>
              <span className="rounded-full bg-[#F7EDF2] px-3.5 py-1 text-[11px] font-bold text-[#EE1C73]">
                {product.specBadge}
              </span>
              <span className="font-mono text-[11px] text-[#665862]">SKU: {product.sku}</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#171115] sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="font-display text-4xl font-bold text-[#EE1C73]">
                {formatMnt(price)}
              </span>
              {product.isOnSale && (
                <>
                  <span className="text-base text-[#665862] line-through">
                    {formatMnt(product.price)}
                  </span>
                  <span className="rounded-full bg-[#EE1C73] px-3 py-1 text-xs font-bold text-white">
                    -{product.discountPercent}% ХЯМДРАЛ
                  </span>
                </>
              )}
            </div>

            <div className="mt-5 rounded-3xl border border-[#EE1C73]/20 bg-[#F7EDF2] p-5">
              <div className="flex items-start gap-2.5">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#EE1C73]" />
                <p className="text-sm leading-relaxed text-[#171115]">{product.finishNote}</p>
              </div>
              {product.description && product.description !== product.finishNote && (
                <p className="mt-3 whitespace-pre-line border-t border-[#EE1C73]/15 pt-3 text-xs leading-relaxed text-[#665862]">
                  {product.description}
                </p>
              )}
            </div>

            {/* Product Options if any */}
            {product.options.length > 0 && (
              <div className="mt-5 space-y-3">
                {product.options.map((opt) => (
                  <div key={opt.name}>
                    <p className="text-xs font-bold text-[#171115]">{opt.name}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {opt.values.map((v) => (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setSelectedOption(v)}
                          className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                            selectedOption === v
                              ? "border-[#EE1C73] bg-[#EE1C73] text-white"
                              : "border-[#171115]/15 bg-white text-[#171115] hover:border-[#EE1C73]"
                          }`}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Qty + Add to Cart */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[#171115]/15 bg-white px-2 py-1.5">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-2 text-[#171115] hover:text-[#EE1C73]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-9 text-center text-sm font-bold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  className="p-2 text-[#171115] hover:text-[#EE1C73]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(product, qty, selectedOption);
                  setCartDrawerOpen(true);
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#EE1C73] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_14px_30px_-8px_rgba(238,28,115,0.8)] transition hover:bg-[#C4125C]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Сагсанд нэмэх · {formatMnt(price * qty)}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Хадгалах"
                className={`flex h-12 w-12 items-center justify-center rounded-full border transition ${
                  wished
                    ? "border-[#EE1C73] bg-[#EE1C73] text-white"
                    : "border-[#171115]/15 bg-white text-[#171115] hover:border-[#EE1C73]"
                }`}
              >
                <Heart className="h-4 w-4" fill={wished ? "currentColor" : "none"} />
              </button>
            </div>

            {/* Trust & Terms Pillars (straight from muzu.mn policy) */}
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#171115]/10 bg-white p-3.5">
                <Truck className="h-4 w-4 text-[#EE1C73]" />
                <p className="mt-1.5 text-xs font-bold text-[#171115]">УБ Үнэгүй хүргэлт</p>
                <p className="mt-0.5 text-[11px] text-[#665862]">250,000₮-с дээш 0₮, шуурхай хүргэнэ</p>
              </div>
              <div className="rounded-2xl border border-[#171115]/10 bg-white p-3.5">
                <ShieldCheck className="h-4 w-4 text-[#EE1C73]" />
                <p className="mt-1.5 text-xs font-bold text-[#171115]">Үйлдвэрийн баталгаа</p>
                <p className="mt-0.5 text-[11px] text-[#665862]">Үйлдвэрлэлийн гэмтлийг хариуцна</p>
              </div>
              <div className="rounded-2xl border border-[#171115]/10 bg-white p-3.5">
                <CheckCircle2 className="h-4 w-4 text-[#EE1C73]" />
                <p className="mt-1.5 text-xs font-bold text-[#171115]">QPay &amp; eBarimt</p>
                <p className="mt-0.5 text-[11px] text-[#665862]">Хувь хүн болон байгууллагын баримт</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-[#171115]/10 pt-12">
          <h2 className="font-display text-3xl font-bold text-[#171115]">
            Хослуулах бүтээгдэхүүнүүд
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {related.map((item) => (
              <AtelierProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
