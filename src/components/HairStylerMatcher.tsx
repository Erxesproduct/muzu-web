"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Check, ShoppingBag, Sparkles, Wand2 } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

type HairProfile = "fine" | "thick" | "damaged" | "travel";
type StyleGoal = "all-in-one" | "silk-blowout" | "soft-waves";

const HAIR_PROFILES: Array<{ id: HairProfile; label: string; hint: string }> = [
  { id: "fine", label: "Нарийн & Шулуун", hint: "Угнаас эзлэхүүн нэмэх" },
  { id: "thick", label: "Өтгөн & Буржгар", hint: "Өндөр хурдны BLDC хүч" },
  { id: "damaged", label: "Будсан & Гэмтсэн", hint: "Ухаалаг дулаан + Кератин" },
  { id: "travel", label: "Аялал & Хөнгөн", hint: "Авсаархан Pocket / Travel" },
];

const STYLE_GOALS: Array<{ id: StyleGoal; label: string }> = [
  { id: "all-in-one", label: "Бүгдийг нэг дор (6-in-1+)" },
  { id: "silk-blowout", label: "Салон гялгар үлээлт" },
  { id: "soft-waves", label: "Зөөлөн долгио & Буржгар" },
];

export function HairStylerMatcher({ products }: { products: Product[] }) {
  const { addRoutineBundleToCart } = useStore();
  const [hair, setHair] = useState<HairProfile>("damaged");
  const [goal, setGoal] = useState<StyleGoal>("all-in-one");

  const routine = useMemo(() => {
    const byId = (id: number) => products.find((p) => p.id === id);
    const airStylers = products.filter((p) => p.collectionKey === "air-stylers");
    const dryers = products.filter((p) => p.collectionKey === "blow-dryers");
    const care = products.filter((p) => p.collectionKey === "hair-care");
    const cases = products.filter((p) => p.collectionKey === "cases-accessories");

    // Step 1: Primary tool matched to profile + goal
    let tool: Product | undefined;
    if (hair === "travel") {
      tool = byId(1003984) || byId(683016) || airStylers[0]; // DREAME P10 POCKET / Travel set
    } else if (hair === "thick" || goal === "silk-blowout") {
      tool = byId(1003980) || byId(1003986) || airStylers[0]; // DREAME P10 SPARK / PRO
    } else if (goal === "soft-waves") {
      tool = byId(927831) || byId(927857) || dryers[0]; // WAJD LUXURY air styler / HS09
    } else {
      tool = byId(1003988) || byId(984816) || byId(996364) || airStylers[0]; // DREAME P10 pro neo / ENZO 6-in-1
    }

    // Step 2: Hair Care matched to hair type
    let careItem: Product | undefined;
    if (hair === "damaged") {
      careItem = byId(963369) || byId(721771) || care[0]; // Кератинтай гэмтсэн үс сэргээх багц
    } else if (hair === "thick") {
      careItem = byId(963370) || care[0]; // Хуурай, арзгар үсний чийгшүүлэх багц
    } else if (hair === "fine") {
      careItem = byId(963381) || care[0]; // Үс хэлбэржүүлэх багц
    } else {
      careItem = byId(963380) || care[0]; // Гүн тэжээлийн багц
    }

    // Step 3: Case / Heat protection
    const accessory =
      hair === "travel"
        ? byId(992787) || byId(889831) || cases[0]
        : byId(889831) || byId(991619) || cases[0];

    const steps = [
      tool ? { step: "01", role: "Үндсэн төхөөрөмж", product: tool } : null,
      careItem ? { step: "02", role: "Салон арчилгаа", product: careItem } : null,
      accessory ? { step: "03", role: "Кейс & Хамгаалалт", product: accessory } : null,
    ].filter(Boolean) as Array<{ step: string; role: string; product: Product }>;

    const total = steps.reduce((sum, s) => sum + getEffectivePrice(s.product), 0);
    return { steps, total };
  }, [products, hair, goal]);

  return (
    <section id="styler-matcher" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[2.2rem] border border-[#EE1C73]/20 bg-[#0E0A0D] text-white shadow-2xl">
        <div className="grid lg:grid-cols-[1.05fr_1.25fr]">
          {/* Left Interactive Controls + Flatlay Visual */}
          <div className="relative flex flex-col justify-between p-7 sm:p-10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EE1C73]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F6A9C6]">
                <Wand2 className="h-3.5 w-3.5 text-[#EE1C73]" />
                <span>Beauty-Tech Curator</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
                Таны үсэнд яг тохирох 3 шатлалт иж бүрдэл
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-white/65">
                Үсний онцлог болон хүссэн хэлбэрээ сонгоход манай ателье хамгийн тохиромжтой
                стайлер, Pallamina арчилгаа болон кейсийг автоматаар хослуулж өгнө.
              </p>

              {/* Hair Profile */}
              <div className="mt-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F6A9C6]">
                  1. Үсний төрөл
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {HAIR_PROFILES.map((item) => {
                    const active = hair === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setHair(item.id)}
                        className={`rounded-2xl border p-3 text-left transition ${
                          active
                            ? "border-[#EE1C73] bg-[#EE1C73]/18 text-white"
                            : "border-white/12 bg-white/5 text-white/75 hover:border-white/30"
                        }`}
                      >
                        <p className="text-xs font-bold">{item.label}</p>
                        <p className="mt-0.5 text-[10px] text-white/55">{item.hint}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Style Goal */}
              <div className="mt-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F6A9C6]">
                  2. Хүссэн төрх
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {STYLE_GOALS.map((g) => {
                    const active = goal === g.id;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setGoal(g.id)}
                        className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                          active
                            ? "bg-white text-[#0E0A0D]"
                            : "border border-white/15 bg-white/5 text-white/75 hover:border-[#F6A9C6]"
                        }`}
                      >
                        {g.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
              <img
                src="/images/atelier-flatlay.jpg"
                alt="Muzu Luxury Hair Atelier Flatlay"
                className="h-44 w-full object-cover"
              />
            </div>
          </div>

          {/* Right Curated 3-Step Routine */}
          <div className="flex flex-col justify-between border-t border-white/10 bg-gradient-to-br from-[#1B1419] to-[#120C10] p-7 sm:p-10 lg:border-l lg:border-t-0">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F6A9C6]">
                  Танд зориулсан иж бүрдэл
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EE1C73]/20 px-2.5 py-1 text-[10px] font-bold text-[#F6A9C6]">
                  <Sparkles className="h-3 w-3 text-[#EE1C73]" />3 бүтээгдэхүүн
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                {routine.steps.map(({ step, role, product }) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 transition hover:border-[#EE1C73]/50"
                  >
                    <span className="font-display text-2xl font-bold text-[#EE1C73]">{step}</span>
                    <Link
                      href={`/products/${product.slug}`}
                      className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-black/40"
                    >
                      <img
                        src={product.images[0] || "/images/muzu-logo.jpg"}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#F6A9C6]">
                        {role} · {product.brand}
                      </p>
                      <Link
                        href={`/products/${product.slug}`}
                        className="mt-0.5 line-clamp-1 block font-display text-base font-bold text-white hover:text-[#F6A9C6]"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-0.5 text-xs font-bold text-[#EE1C73]">
                        {formatMnt(getEffectivePrice(product))}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bundle Action */}
            <div className="mt-6 rounded-2xl border border-[#EE1C73]/30 bg-[#0E0A0D]/70 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs text-white/60">Иж бүрдлийн нийт дүн</p>
                  <p className="font-display text-3xl font-bold text-white">
                    {formatMnt(routine.total)}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                  <Check className="h-3.5 w-3.5" />
                  {routine.total >= 250000 ? "УБ ҮНЭГҮЙ хүргэлттэй" : "Шуурхай хүргэлттэй"}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  addRoutineBundleToCart(
                    routine.steps.map((s) => ({ product: s.product, quantity: 1 })),
                    "Миний үсний 3-шатлалт иж бүрдэл"
                  )
                }
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#EE1C73] py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_14px_30px_-8px_rgba(238,28,115,0.8)] transition hover:bg-[#C4125C]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>3 бүтээгдэхүүнийг бөөнөөр нь сагслах</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
