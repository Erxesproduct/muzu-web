"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt, getShopMeta } from "@/lib/catalog";

export function CartDrawer() {
  const shop = getShopMeta();
  const {
    cart,
    cartSubtotal,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  if (!cartDrawerOpen) return null;

  const threshold = shop.freeDeliveryThresholdMnt;
  const progress = Math.min(100, Math.round((cartSubtotal / threshold) * 100));
  const remaining = Math.max(0, threshold - cartSubtotal);

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-md flex-col bg-[#FDF9FA] text-[#171115] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#171115]/10 bg-[#0E0A0D] px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#EE1C73]" />
            <h2 className="font-display text-xl font-bold">Таны сагс</h2>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#EE1C73]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        <div className="border-b border-[#EE1C73]/15 bg-[#F7EDF2] px-6 py-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#171115]">
            <Truck className="h-4 w-4 text-[#EE1C73]" />
            {remaining === 0 ? (
              <span className="text-[#C4125C]">Улаанбаатар хотод ҮНЭГҮЙ хүргэлтийн эрх нээгдлээ!</span>
            ) : (
              <span>
                <strong className="text-[#EE1C73]">{formatMnt(remaining)}</strong> нэмбэл УБ-д ҮНЭГҮЙ хүргэнэ
              </span>
            )}
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#EE1C73] to-[#F6A9C6] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-10 w-10 text-[#EE1C73]/30" />
              <p className="mt-3 font-display text-xl font-bold text-[#171115]">Сагс хоосон байна</p>
              <p className="mt-1 text-xs text-[#665862]">
                Өндөр хурдны стайлер эсвэл Pallamina арчилгааны багцаас сонгоорой.
              </p>
              <Link
                href="/shop"
                onClick={() => setCartDrawerOpen(false)}
                className="mt-5 rounded-full bg-[#0E0A0D] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#EE1C73]"
              >
                Цуглуулга үзэх
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {cart.map((item) => (
                <li
                  key={`${item.productId}-${item.selectedOption || ""}`}
                  className="flex gap-3 rounded-2xl border border-[#171115]/8 bg-white p-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={() => setCartDrawerOpen(false)}
                          className="line-clamp-2 text-xs font-bold text-[#171115] hover:text-[#EE1C73]"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.selectedOption)}
                          className="text-[#665862] hover:text-[#EE1C73]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-[11px] font-semibold text-[#EE1C73]">
                        {formatMnt(item.unitPrice)}
                      </p>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#171115]/12 bg-[#FDF9FA]">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.selectedOption, item.quantity - 1)
                          }
                          className="px-2.5 py-1 text-[#171115] hover:text-[#EE1C73]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2 text-xs font-bold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.selectedOption, item.quantity + 1)
                          }
                          className="px-2.5 py-1 text-[#171115] hover:text-[#EE1C73]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-xs font-bold text-[#171115]">
                        {formatMnt(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-[#171115]/10 bg-white px-6 py-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#665862]">Нийт дүн</span>
              <span className="font-display text-2xl font-bold text-[#171115]">
                {formatMnt(cartSubtotal)}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                href="/cart"
                onClick={() => setCartDrawerOpen(false)}
                className="flex items-center justify-center rounded-full border border-[#171115]/20 py-3 text-xs font-bold text-[#171115] hover:border-[#EE1C73]"
              >
                Сагс харах
              </Link>
              <Link
                href="/checkout"
                onClick={() => setCartDrawerOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-full bg-[#EE1C73] py-3 text-xs font-bold text-white shadow-[0_10px_24px_-8px_rgba(238,28,115,0.75)] hover:bg-[#C4125C]"
              >
                <span>Захиалах</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
