"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, Package, ShoppingBag, Sparkles } from "lucide-react";
import { useStore } from "@/lib/store-context";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, wishlist, setCartDrawerOpen } = useStore();

  return (
    <nav className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0E0A0D]/95 px-2 py-2 text-white backdrop-blur-lg md:hidden">
      <div className="grid grid-cols-5 items-center text-center text-[10px] font-semibold">
        <Link
          href="/"
          className={`flex flex-col items-center gap-0.5 ${
            pathname === "/" ? "text-[#EE1C73]" : "text-white/70"
          }`}
        >
          <Home className="h-4 w-4" />
          <span>Нүүр</span>
        </Link>
        <Link
          href="/shop"
          className={`flex flex-col items-center gap-0.5 ${
            pathname.startsWith("/shop") ? "text-[#EE1C73]" : "text-white/70"
          }`}
        >
          <Sparkles className="h-4 w-4" />
          <span>Цуглуулга</span>
        </Link>
        <button
          type="button"
          onClick={() => setCartDrawerOpen(true)}
          className="relative flex flex-col items-center gap-0.5 text-[#EE1C73]"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>Сагс ({cartCount})</span>
        </button>
        <Link
          href="/wishlist"
          className={`flex flex-col items-center gap-0.5 ${
            pathname === "/wishlist" ? "text-[#EE1C73]" : "text-white/70"
          }`}
        >
          <Heart className="h-4 w-4" />
          <span>Хүсэл ({wishlist.length})</span>
        </Link>
        <Link
          href="/orders"
          className={`flex flex-col items-center gap-0.5 ${
            pathname.startsWith("/orders") ? "text-[#EE1C73]" : "text-white/70"
          }`}
        >
          <Package className="h-4 w-4" />
          <span>Захиалга</span>
        </Link>
      </div>
    </nav>
  );
}
