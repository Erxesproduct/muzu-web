"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { getAllProducts } from "@/lib/catalog";
import { AtelierProductCard } from "@/components/AtelierProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const saved = getAllProducts().filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] bg-[#0E0A0D] p-7 text-white sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F6A9C6]">
          Saved Atelier Picks
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold">
          Хүслийн жагсаалт ({saved.length})
        </h1>
      </div>

      {saved.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-[#171115]/10 bg-white py-16 text-center">
          <Heart className="mx-auto h-10 w-10 text-[#EE1C73]/30" />
          <p className="mt-3 text-sm text-[#665862]">Одоогоор хадгалсан бүтээгдэхүүн алга.</p>
          <Link
            href="/shop"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#EE1C73] px-6 py-2.5 text-xs font-bold text-white"
          >
            <span>Цуглуулга үзэх</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {saved.map((p) => (
            <AtelierProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
