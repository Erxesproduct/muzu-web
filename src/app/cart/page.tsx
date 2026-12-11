"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt, getShopMeta } from "@/lib/catalog";

export default function CartPage() {
  const shop = getShopMeta();
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart } = useStore();
  const remaining = Math.max(0, shop.freeDeliveryThresholdMnt - cartSubtotal);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] bg-[#0E0A0D] p-7 text-white sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F6A9C6]">Shopping Bag</p>
        <h1 className="mt-2 font-display text-4xl font-bold">Таны сагс</h1>
      </div>

      {cart.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-[#171115]/10 bg-white py-16 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#EE1C73]/30" />
          <p className="mt-3 text-sm text-[#665862]">Сагс хоосон байна.</p>
          <Link
            href="/shop"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#EE1C73] px-6 py-2.5 text-xs font-bold text-white"
          >
            <span>Цуглуулга үзэх</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-3">
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.selectedOption || ""}`}
                className="flex flex-col gap-4 rounded-3xl border border-[#171115]/10 bg-white p-4 sm:flex-row sm:items-center"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-24 shrink-0 rounded-2xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#EE1C73]">
                    {item.brand}
                  </p>
                  <Link
                    href={`/products/${item.slug}`}
                    className="font-display text-lg font-bold text-[#171115] hover:text-[#EE1C73]"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-xs font-semibold text-[#665862]">
                    {formatMnt(item.unitPrice)}
                    {item.selectedOption ? ` · ${item.selectedOption}` : ""}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center rounded-full border border-[#171115]/15 bg-[#FDF9FA]">
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(item.productId, item.selectedOption, item.quantity - 1)
                      }
                      className="px-3 py-1.5 hover:text-[#EE1C73]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-2 text-xs font-bold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQuantity(item.productId, item.selectedOption, item.quantity + 1)
                      }
                      className="px-3 py-1.5 hover:text-[#EE1C73]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="w-24 text-right text-sm font-bold text-[#171115]">
                    {formatMnt(item.unitPrice * item.quantity)}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId, item.selectedOption)}
                    className="text-[#665862] hover:text-[#EE1C73]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-3xl border border-[#EE1C73]/20 bg-white p-6">
            <h2 className="font-display text-2xl font-bold text-[#171115]">Төлбөрийн мэдээлэл</h2>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-[#665862]">
                <span>Бүтээгдэхүүний дүн</span>
                <span className="font-semibold text-[#171115]">{formatMnt(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#665862]">
                <span>УБ хүргэлт</span>
                <span className="font-semibold text-[#EE1C73]">
                  {remaining === 0 ? "ҮНЭГҮЙ (0₮)" : "8,000₮"}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#171115]/10 pt-3 text-base font-bold text-[#171115]">
                <span>Нийт</span>
                <span className="font-display text-2xl text-[#EE1C73]">
                  {formatMnt(cartSubtotal + (remaining === 0 ? 0 : 8000))}
                </span>
              </div>
            </div>

            {remaining > 0 && (
              <p className="mt-3 rounded-2xl bg-[#F7EDF2] p-3 text-xs text-[#665862]">
                <strong className="text-[#EE1C73]">{formatMnt(remaining)}</strong> нэмбэл Улаанбаатар
                хотод үнэгүй хүргүүлнэ.
              </p>
            )}

            <Link
              href="/checkout"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#EE1C73] py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_12px_28px_-8px_rgba(238,28,115,0.8)] hover:bg-[#C4125C]"
            >
              <span>Захиалга баталгаажуулах</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
