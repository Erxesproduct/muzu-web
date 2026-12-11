"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Flame, ShoppingBag, Sparkles, Wind } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

interface VibeMode {
  id: string;
  label: string;
  rpmSpec: string;
  heatSpec: string;
  headline: string;
  subline: string;
  product: Product;
}

const MARQUEE_BRANDS = [
  "DREAME HIGH-SPEED",
  "ENZO PROFESSIONAL ITALY",
  "WAJD LUXURY AIR STYLER",
  "PALLAMINA KERATIN CARE",
  "VGR PRO SALON",
  "DSP BEAUTY TECH",
  "IPARAH STUDIO",
  "MAC STYLER",
  "MUZU LUXURY CASE",
];

export function BeautyAtelierHero({
  dreameProduct,
  wajdProduct,
  careProduct,
}: {
  dreameProduct: Product;
  wajdProduct: Product;
  careProduct: Product;
}) {
  const { addToCart, setCartDrawerOpen } = useStore();

  const modes: VibeMode[] = [
    {
      id: "gloss",
      label: "BLDC Гялгар үлээлт",
      rpmSpec: "110,000 RPM · Coanda Airflow",
      heatSpec: "57°C ухаалаг дулаан",
      headline: "Салоны гялбааг гэртээ — 5 минутад.",
      subline:
        "DREAME P10 цувралын өндөр хурдны агаарын урсгал үсийг түлэхгүйгээр торго шиг гялалзуулж, хэлбэрээ өдрийн турш барина.",
      product: dreameProduct,
    },
    {
      id: "wave",
      label: "Долгио & Эзлэхүүн",
      rpmSpec: "Олон хошуутай · 360° ороолт",
      heatSpec: "Ионжуулсан зөөлөн үлээлт",
      headline: "Нэг төхөөрөмж — хязгааргүй төрх.",
      subline:
        "WAJD Luxury болон ENZO олон үйлдэлт стайлерууд шулуун, байгалийн долгио, угнаас нь өргөсөн эзлэхүүнийг хялбар бүтээнэ.",
      product: wajdProduct,
    },
    {
      id: "keratin",
      label: "Кератин сэргээлт",
      rpmSpec: "Pallamina Salon Formula",
      heatSpec: "Дулааны хамгаалалт + Тэжээл",
      headline: "Гэмтсэн үсэнд шинэ амьдрал бэлэглэ.",
      subline:
        "Стайлер хэрэглэхийн өмнө болон дараах Pallamina кератин арчилгаа үсний өнгийг сэргээж, хугаралтаас хамгаална.",
      product: careProduct,
    },
  ];

  const [activeIdx, setActiveIdx] = useState(0);
  const current = modes[activeIdx];
  const spotlightPrice = getEffectivePrice(current.product);

  return (
    <section className="relative overflow-hidden bg-[#0E0A0D] text-white">
      {/* Full-bleed Editorial Photography */}
      <div className="relative min-h-[640px] lg:min-h-[700px]">
        <img
          src="/images/hero-runway.jpg"
          alt="Muzu Collection Beauty-Tech Editorial"
          className="absolute inset-0 h-full w-full object-cover object-center lg:object-right"
        />
        {/* Dramatic obsidian-to-transparent left scrim + magenta backstage rim aura */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E0A0D] via-[#0E0A0D]/82 to-[#0E0A0D]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0A0D] via-transparent to-[#0E0A0D]/35" />
        <div className="magenta-aura pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-[#EE1C73]/30 blur-[120px]" />

        <div className="relative mx-auto flex min-h-[640px] max-w-7xl flex-col justify-between px-4 py-12 sm:px-6 lg:min-h-[700px] lg:flex-row lg:items-end lg:px-8 lg:py-14">
          {/* Left Editorial Typography & Mode Switcher */}
          <div className="max-w-xl pt-4 lg:pb-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#EE1C73]/50 bg-[#EE1C73]/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F6A9C6] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#EE1C73]" />
              <span>Muzu Beauty-Tech Atelier · 2026</span>
            </div>

            {/* Interactive Styling Mode Tabs */}
            <div className="mt-6 flex flex-wrap gap-2">
              {modes.map((mode, idx) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold transition ${
                    activeIdx === idx
                      ? "bg-[#EE1C73] text-white shadow-[0_8px_24px_-4px_rgba(238,28,115,0.75)]"
                      : "border border-white/15 bg-white/5 text-white/75 hover:border-[#F6A9C6] hover:text-white"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl">
              {current.headline}
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
              {current.subline}
            </p>

            {/* Technical Specs Strip */}
            <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold text-[#F6A9C6]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1">
                <Wind className="h-3.5 w-3.5 text-[#EE1C73]" />
                {current.rpmSpec}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1">
                <Flame className="h-3.5 w-3.5 text-[#EE1C73]" />
                {current.heatSpec}
              </span>
            </div>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#EE1C73] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_14px_34px_-8px_rgba(238,28,115,0.85)] transition hover:bg-[#C4125C]"
              >
                <span>Цуглуулга үзэх</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#styler-matcher"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition hover:border-[#F6A9C6] hover:bg-white/10"
              >
                <span>Үсэндээ тохируулах</span>
              </a>
            </div>
          </div>

          {/* Right Floating Glass Spotlight Product Card */}
          <div className="mt-10 w-full max-w-sm lg:mt-0">
            <div className="rounded-[1.8rem] border border-white/15 bg-[#0E0A0D]/75 p-4 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-[#F6A9C6]">
                <span>Runway Spotlight</span>
                <span className="text-[#EE1C73]">{current.product.brand}</span>
              </div>
              <div className="mt-3 flex items-center gap-3.5">
                <Link
                  href={`/products/${current.product.slug}`}
                  className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/15"
                >
                  <img
                    src={current.product.images[0] || "/images/muzu-logo.jpg"}
                    alt={current.product.name}
                    className="h-full w-full object-cover"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${current.product.slug}`}
                    className="line-clamp-2 font-display text-base font-bold text-white hover:text-[#F6A9C6]"
                  >
                    {current.product.name}
                  </Link>
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span className="text-base font-bold text-[#EE1C73]">
                      {formatMnt(spotlightPrice)}
                    </span>
                    {current.product.isOnSale && (
                      <span className="text-xs text-white/45 line-through">
                        {formatMnt(current.product.price)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  addToCart(current.product, 1);
                  setCartDrawerOpen(true);
                }}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-white py-2.5 text-xs font-bold text-[#0E0A0D] transition hover:bg-[#EE1C73] hover:text-white"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Шууд сагслах</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Infinite Editorial Brand Runway Marquee */}
      <div className="overflow-hidden border-y border-white/10 bg-[#171015] py-3">
        <div className="runway-track flex items-center gap-10">
          {[...MARQUEE_BRANDS, ...MARQUEE_BRANDS].map((label, i) => (
            <span
              key={`${label}-${i}`}
              className="flex items-center gap-10 text-[11px] font-bold uppercase tracking-[0.26em] text-white/75"
            >
              <span>{label}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#EE1C73]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
