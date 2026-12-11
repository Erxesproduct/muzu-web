"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, Sparkles, X } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { getShopMeta } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "/shop", label: "Бүх бүтээгдэхүүн" },
  { href: "/shop?collection=air-stylers", label: "BLDC Стайлер" },
  { href: "/shop?collection=hair-care", label: "Үс арчилгаа" },
  { href: "/shop?sale=1", label: "Хямдрал" },
  { href: "/delivery", label: "Хүргэлт & Баталгаа" },
  { href: "/orders", label: "Захиалга" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const shop = getShopMeta();
  const { cartCount, wishlist, setCartDrawerOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0E0A0D]/95 text-white backdrop-blur-xl">
      {/* Electric Magenta Micro-Ribbon */}
      <div className="bg-gradient-to-r from-[#0E0A0D] via-[#EE1C73] to-[#0E0A0D] px-4 py-1.5 text-center text-[11px] font-semibold tracking-wider text-white">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="h-3 w-3" />
          <span>250,000₮-с дээш Улаанбаатар хотод ҮНЭГҮЙ хүргэлт · Утас: {shop.phone}</span>
          <Sparkles className="h-3 w-3" />
        </span>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-[#EE1C73]/60 shadow-[0_0_20px_rgba(238,28,115,0.35)]">
            <img
              src={shop.logo}
              alt={shop.name}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
            />
          </div>
          <div className="leading-none">
            <span className="font-display text-xl font-bold tracking-wider text-white">
              MUZU
            </span>
            <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.26em] text-[#F6A9C6]">
              Collection · Atelier
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs font-semibold tracking-wide transition ${
                  active ? "text-[#EE1C73]" : "text-white/80 hover:text-[#F6A9C6]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Cluster */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((s) => !s)}
            aria-label="Хайх"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-white/85 transition hover:border-[#EE1C73] hover:text-[#EE1C73]"
          >
            <Search className="h-4 w-4" />
          </button>

          <Link
            href="/wishlist"
            aria-label="Хүслийн жагсаалт"
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-white/85 transition hover:border-[#EE1C73] hover:text-[#EE1C73]"
          >
            <Heart className="h-4 w-4" />
            {wishlist.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#EE1C73] px-1 text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setCartDrawerOpen(true)}
            aria-label="Сагс"
            className="relative inline-flex h-9 items-center gap-2 rounded-full bg-[#EE1C73] px-3.5 text-xs font-bold text-white shadow-[0_8px_24px_-6px_rgba(238,28,115,0.65)] transition hover:bg-[#C4125C]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Сагс</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white/20 px-1.5 text-[11px] font-bold">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((m) => !m)}
            aria-label="Цэс"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-white/10 bg-[#1B1419] px-4 py-3">
          <form onSubmit={handleSearchSubmit} className="mx-auto flex max-w-2xl gap-2">
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="DREAME, ENZO, WAJD, Pallamina, куртик..."
              className="flex-1 rounded-full border border-white/15 bg-[#0E0A0D] px-4 py-2 text-xs text-white placeholder:text-white/45 focus:border-[#EE1C73] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-[#EE1C73] px-5 py-2 text-xs font-bold text-white hover:bg-[#C4125C]"
            >
              Хайх
            </button>
          </form>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0E0A0D] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-white/90 hover:bg-white/5 hover:text-[#F6A9C6]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
