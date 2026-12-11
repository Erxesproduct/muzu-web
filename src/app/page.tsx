import React from "react";
import Link from "next/link";
import { ArrowRight, Flame, Instagram, MapPin, Phone, ShieldCheck, Sparkles, Zap } from "lucide-react";
import {
  COLLECTIONS,
  getAllProducts,
  getFeaturedProducts,
  getProductById,
  getProductsByCollection,
  getSaleProducts,
  getShopMeta,
} from "@/lib/catalog";
import { BeautyAtelierHero } from "@/components/BeautyAtelierHero";
import { AtelierProductCard } from "@/components/AtelierProductCard";
import { HairStylerMatcher } from "@/components/HairStylerMatcher";

export default function HomePage() {
  const shop = getShopMeta();
  const allProducts = getAllProducts();
  const featured = getFeaturedProducts(8);
  const saleItems = getSaleProducts(8);
  const airStylers = getProductsByCollection("air-stylers");
  const hairCare = getProductsByCollection("hair-care");
  const winterDrop = getProductsByCollection("winter-drop");

  const dreameSpot = getProductById(1003980) || airStylers[0] || allProducts[0];
  const wajdSpot = getProductById(927831) || airStylers[1] || allProducts[1];
  const careSpot = getProductById(963369) || hairCare[0] || allProducts[2];

  return (
    <div>
      {/* 1. Dramatic Runway Editorial Hero + Interactive Mode Switcher + Brand Marquee */}
      <BeautyAtelierHero
        dreameProduct={dreameSpot}
        wajdProduct={wajdSpot}
        careProduct={careSpot}
      />

      {/* 2. Asymmetric Editorial Bento Lookbook */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#EE1C73]">
              Curated Worlds · 6 Collections
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold text-[#171115] sm:text-5xl">
              Өөрийнхөө гоо сайхны ертөнцийг нээ
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full border border-[#171115]/20 px-5 py-2.5 text-xs font-bold text-[#171115] transition hover:border-[#EE1C73] hover:text-[#EE1C73]"
          >
            <span>Бүх {allProducts.length} бүтээгдэхүүн</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-12">
          {/* Card 1: DREAME Flagship (wide) */}
          <Link
            href="/shop?brand=DREAME"
            className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-[2rem] bg-[#0E0A0D] p-7 text-white md:col-span-7"
          >
            <img
              src={dreameSpot.images[0] || "/images/atelier-flatlay.jpg"}
              alt="DREAME P10 Series"
              className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-700 group-hover:scale-105 group-hover:opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#0E0A0D] via-[#0E0A0D]/60 to-transparent" />
            <div className="relative flex items-center justify-between">
              <span className="rounded-full bg-[#EE1C73] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                Flagship Drop
              </span>
              <Zap className="h-5 w-5 text-[#F6A9C6]" />
            </div>
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F6A9C6]">
                DREAME P10 Spark · Pro · Pro Neo · Pocket
              </p>
              <h3 className="mt-1 font-display text-3xl font-bold">
                Өндөр хурдны BLDC цуврал
              </h3>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#F6A9C6] group-hover:text-white">
                <span>DREAME үзэх</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>

          {/* Card 2: Pallamina Haircare */}
          <Link
            href="/shop?collection=hair-care"
            className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-[2rem] bg-[#F7EDF2] p-7 text-[#171115] md:col-span-5"
          >
            <img
              src={careSpot.images[0] || "/images/atelier-flatlay.jpg"}
              alt="Pallamina үс арчилгаа"
              className="absolute inset-0 h-full w-full object-cover opacity-30 transition duration-700 group-hover:scale-105 group-hover:opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#F7EDF2] via-[#F7EDF2]/70 to-transparent" />
            <div className="relative">
              <span className="rounded-full bg-[#0E0A0D] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#F6A9C6]">
                Italian Salon Care
              </span>
            </div>
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#EE1C73]">
                {hairCare.length} бүтээгдэхүүн
              </p>
              <h3 className="mt-1 font-display text-3xl font-bold">Pallamina Үс арчилгаа</h3>
              <p className="mt-1 text-xs text-[#665862]">
                Кератин сэргээлт, гүн тэжээл ба чийгшүүлэгч иж бүрдэл
              </p>
            </div>
          </Link>

          {/* Bottom 3 Bento Pills */}
          {COLLECTIONS.filter((c) =>
            ["blow-dryers", "cases-accessories", "winter-drop"].includes(c.key)
          ).map((col) => {
            const items = getProductsByCollection(col.key);
            const cover = items[0]?.images[0] || "/images/atelier-flatlay.jpg";
            const isWinter = col.key === "winter-drop";
            return (
              <Link
                key={col.key}
                href={`/shop?collection=${col.key}`}
                className={`group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-[1.8rem] p-6 md:col-span-4 ${
                  isWinter
                    ? "bg-gradient-to-br from-[#EE1C73] to-[#8F0E45] text-white"
                    : "border border-[#171115]/10 bg-white text-[#171115]"
                }`}
              >
                <img
                  src={cover}
                  alt={col.titleMn}
                  className={`absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105 ${
                    isWinter ? "opacity-30" : "opacity-20 group-hover:opacity-30"
                  }`}
                />
                <div
                  className={`absolute inset-0 ${
                    isWinter
                      ? "bg-gradient-to-t from-[#0E0A0D]/80 via-[#EE1C73]/40 to-transparent"
                      : "bg-gradient-to-t from-white via-white/80 to-white/40"
                  }`}
                />
                <div className="relative flex items-center justify-between">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      isWinter ? "bg-white text-[#EE1C73]" : "bg-[#F7EDF2] text-[#EE1C73]"
                    }`}
                  >
                    {col.kicker}
                  </span>
                  <span className="text-xs font-bold opacity-75">{items.length}</span>
                </div>
                <div className="relative">
                  <h3 className="font-display text-2xl font-bold">{col.titleMn}</h3>
                  <p
                    className={`mt-1 line-clamp-2 text-xs ${
                      isWinter ? "text-white/85" : "text-[#665862]"
                    }`}
                  >
                    {col.subtitleMn}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Glossy Obsidian Flagship Showcase (Dark Runway Gallery) */}
      <section className="relative overflow-hidden bg-[#0E0A0D] py-16 text-white">
        <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[520px] -translate-x-1/2 rounded-full bg-[#EE1C73]/20 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[#EE1C73]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Atelier Runway Picks</span>
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold sm:text-5xl">
                Хамгийн эрэлттэй стайлерууд
              </h2>
            </div>
            <Link
              href="/shop?collection=air-stylers"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-bold text-white transition hover:border-[#EE1C73] hover:bg-[#EE1C73]"
            >
              <span>Бүх стайлер үзэх</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {featured.map((product) => (
              <AtelierProductCard key={product.id} product={product} dark />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive 3-Step Hair Routine Curator */}
      <HairStylerMatcher products={allProducts} />

      {/* 5. Electric Sale Drop Section */}
      {saleItems.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[#EE1C73]">
                <Flame className="h-3.5 w-3.5" />
                <span>Limited Price Drop · Up to -50%</span>
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold text-[#171115] sm:text-4xl">
                Онцгой хямдралтай сонголтууд
              </h2>
            </div>
            <Link
              href="/shop?sale=1"
              className="inline-flex items-center gap-2 rounded-full bg-[#0E0A0D] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#EE1C73]"
            >
              <span>Бүх хямдрал ({winterDrop.length + saleItems.length}+)</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {saleItems.map((product) => (
              <AtelierProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* 6. Showroom & Trust Editorial Strip */}
      <section className="border-t border-[#171115]/10 bg-[#F7EDF2] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 rounded-[2rem] border border-[#EE1C73]/20 bg-white p-7 sm:p-10 lg:grid-cols-3">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0E0A0D] text-[#EE1C73]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#171115]">
                  Премиум 2 Шоурум
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#665862]">
                  Сэлэнгэ худалдааны төвтэй хүрэн байр, Премиум 2 апартмент 10 байр, 2 давхар
                  (ирэхээсээ өмнө заавал залгана уу).
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0E0A0D] text-[#EE1C73]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#171115]">
                  Албан ёсны баталгаа
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#665862]">
                  Үйлдвэрлэлийн гэмтэл засвар үйлчилгээг хариуцна · QPay, Голомт Банк болон eBarimt
                  баримт олгоно.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EE1C73] text-white">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#171115]">
                  Шууд зөвлөгөө · {shop.phone}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#665862]">
                  Үсэндээ яг тохирох стайлер сонгох бол утас болон Instagram-аар шууд холбогдоорой.
                </p>
                <a
                  href={shop.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#EE1C73] hover:underline"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>@muzu_collection</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
