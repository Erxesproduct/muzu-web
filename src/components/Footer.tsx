import React from "react";
import Link from "next/link";
import { Instagram, Facebook, MapPin, Phone, Mail, ShieldCheck } from "lucide-react";
import { getShopMeta } from "@/lib/catalog";

export function Footer() {
  const shop = getShopMeta();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0E0A0D] text-white">
      <div className="pointer-events-none absolute -right-12 -top-10 select-none font-display text-[12rem] font-bold leading-none text-white/[0.03]">
        MUZU
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <img
                src={shop.logo}
                alt={shop.name}
                className="h-12 w-12 rounded-2xl border border-[#EE1C73]/60 object-cover"
              />
              <div>
                <p className="font-display text-2xl font-bold tracking-wider text-white">
                  MUZU COLLECTION
                </p>
                <p className="text-xs text-[#F6A9C6]">{shop.taglineMn}</p>
              </div>
            </div>
            <p className="mt-4 max-w-lg text-xs leading-relaxed text-white/65">
              {shop.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={shop.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#EE1C73] hover:bg-[#EE1C73]"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>@muzu_collection</span>
              </a>
              <a
                href={shop.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#EE1C73] hover:bg-[#EE1C73]"
              >
                <Facebook className="h-3.5 w-3.5" />
                <span>Muzustore.999</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#F6A9C6]">
              Цуглуулга
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-white/75">
              <li>
                <Link href="/shop?collection=air-stylers" className="hover:text-[#EE1C73]">
                  BLDC &amp; Мульти стайлер
                </Link>
              </li>
              <li>
                <Link href="/shop?collection=blow-dryers" className="hover:text-[#EE1C73]">
                  Эргэдэг сойз &amp; Сэнс
                </Link>
              </li>
              <li>
                <Link href="/shop?collection=hair-care" className="hover:text-[#EE1C73]">
                  Pallamina үс арчилгаа
                </Link>
              </li>
              <li>
                <Link href="/shop?collection=cases-accessories" className="hover:text-[#EE1C73]">
                  MUZU Люкс Кейс &amp; Дагалдах
                </Link>
              </li>
              <li>
                <Link href="/shop?collection=winter-drop" className="hover:text-[#EE1C73]">
                  Өвлийн Куртик (-50%)
                </Link>
              </li>
              <li>
                <Link href="/delivery" className="hover:text-[#EE1C73]">
                  Хүргэлт &amp; Захиалгын нөхцөл
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Showroom */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#F6A9C6]">
              Шоурум &amp; Холбоо барих
            </h3>
            <ul className="mt-4 space-y-3 text-xs text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EE1C73]" />
                <span>{shop.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#EE1C73]" />
                <a href={`tel:${shop.phone}`} className="font-semibold text-white hover:text-[#F6A9C6]">
                  {shop.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#EE1C73]" />
                <a href={`mailto:${shop.email}`} className="hover:text-[#F6A9C6]">
                  {shop.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-1 text-[11px] text-white/55">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#F6A9C6]" />
                <span>QPay · {shop.bankTransfer.bankName} ({shop.bankTransfer.accountNumber}) · eBarimt</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} Muzu Collection (muzu.mn). Бүх эрх хуулиар хамгаалагдсан.</p>
          <p>Үйлдвэрийн баталгаат гоо сайхны технологи · erxes 3.0 e-Commerce</p>
        </div>
      </div>
    </footer>
  );
}
