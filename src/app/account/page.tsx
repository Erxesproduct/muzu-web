"use client";

import React from "react";
import Link from "next/link";
import { Heart, Package, ShoppingBag } from "lucide-react";
import { useStore } from "@/lib/store-context";

export default function AccountPage() {
  const { cartCount, wishlist, orders } = useStore();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] bg-[#0E0A0D] p-7 text-white sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F6A9C6]">Muzu Member</p>
        <h1 className="mt-2 font-display text-4xl font-bold">Миний булан</h1>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Link
          href="/orders"
          className="rounded-3xl border border-[#171115]/10 bg-white p-6 hover:border-[#EE1C73]"
        >
          <Package className="h-6 w-6 text-[#EE1C73]" />
          <p className="mt-3 font-display text-3xl font-bold text-[#171115]">{orders.length}</p>
          <p className="text-xs text-[#665862]">Миний захиалгууд</p>
        </Link>
        <Link
          href="/wishlist"
          className="rounded-3xl border border-[#171115]/10 bg-white p-6 hover:border-[#EE1C73]"
        >
          <Heart className="h-6 w-6 text-[#EE1C73]" />
          <p className="mt-3 font-display text-3xl font-bold text-[#171115]">{wishlist.length}</p>
          <p className="text-xs text-[#665862]">Хүслийн жагсаалт</p>
        </Link>
        <Link
          href="/cart"
          className="rounded-3xl border border-[#171115]/10 bg-white p-6 hover:border-[#EE1C73]"
        >
          <ShoppingBag className="h-6 w-6 text-[#EE1C73]" />
          <p className="mt-3 font-display text-3xl font-bold text-[#171115]">{cartCount}</p>
          <p className="text-xs text-[#665862]">Сагсан дахь бараа</p>
        </Link>
      </div>
    </div>
  );
}
