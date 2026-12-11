import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Phone, ShieldCheck, Truck } from "lucide-react";
import { DELIVERY_ZONES, FREE_DELIVERY_THRESHOLD_MNT, ORDER_STATUS_FLOW } from "@/lib/order-config";
import { formatMnt, getShopMeta } from "@/lib/catalog";

export const metadata = {
  title: "Хүргэлт ба Баталгаа",
};

const POLICY_POINTS = [
  {
    num: "01",
    title: "Бүтээгдэхүүний сонголт",
    body: "Захиалга баталгаажсаны дараа загвар, өнгө, тоо ширхэг болон үзүүлэлтийг өөрчлөх боломжгүй тул захиалга өгөхөөсөө өмнө сайтар нягтална уу.",
  },
  {
    num: "02",
    title: "Хүргэлтэд гарсан захиалга",
    body: "Захиалга хүргэлтэд гарсан тохиолдолд цуцлах болон буцаах боломжгүй.",
  },
  {
    num: "03",
    title: "Хүргэлт хүлээн авах",
    body: "Бүтээгдэхүүний гаднах сав баглаа боодол болон бүрэн бүтэн байдлыг хүлээн авахдаа заавал шалгана уу.",
  },
  {
    num: "04",
    title: "Үйлдвэрлэлийн баталгаа",
    body: "Зөвхөн үйлдвэрлэлийн гэмтэл, засвар үйлчилгээний асуудлыг нөхцөлийн дагуу шийдвэрлэнэ. Хувь хүний алдаанаас үүссэн гэмтлийг хариуцахгүй.",
  },
  {
    num: "05",
    title: "Аюулгүй ажиллагаа",
    body: "Үс хэлбэржүүлэгч болон цахилгаан хэрэгслийг ашиглахаас өмнө заавар, хүчин чадал болон аюулгүй ажиллагааны мэдээлэлтэй танилцана уу.",
  },
];

export default function DeliveryPage() {
  const shop = getShopMeta();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] bg-[#0E0A0D] p-7 text-white sm:p-10">
        <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full bg-[#EE1C73]/35 blur-[90px]" />
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F6A9C6]">
          Delivery Zones &amp; Atelier Warranty
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
          Хүргэлтийн бүс &amp; Захиалгын нөхцөл
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-white/75">
          {formatMnt(FREE_DELIVERY_THRESHOLD_MNT)}-с дээш захиалгад Улаанбаатар хот дотор ҮНЭГҮЙ
          хүргэнэ. Шоурумаас өөрөө авах бол ирэхээсээ өмнө {shop.phone} дугаарт залгана уу.
        </p>
      </div>

      {/* Zones */}
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {DELIVERY_ZONES.map((zone) => (
          <div
            key={zone.code}
            className="flex flex-col justify-between rounded-3xl border border-[#171115]/10 bg-white p-6"
          >
            <div>
              <div className="flex items-center justify-between">
                <Truck className="h-5 w-5 text-[#EE1C73]" />
                <span className="rounded-full bg-[#F7EDF2] px-3 py-1 text-xs font-bold text-[#EE1C73]">
                  {zone.baseFeeMnt === 0 ? "ҮНЭГҮЙ (0₮)" : formatMnt(zone.baseFeeMnt)}
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#171115]">
                {zone.nameMn}
              </h2>
              <p className="mt-1.5 text-xs font-semibold text-[#EE1C73]">{zone.estimatedTimeMn}</p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#665862]">{zone.coverageMn}</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#171115]/8 pt-4">
              {zone.districts.map((d) => (
                <span
                  key={d}
                  className="rounded-full bg-[#FDF9FA] px-2.5 py-1 text-[10px] font-semibold text-[#665862]"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Order Statuses */}
      <section className="mt-10 rounded-3xl border border-[#171115]/10 bg-white p-6 sm:p-8">
        <h2 className="font-display text-3xl font-bold text-[#171115]">Захиалгын 6 шатлалт явц</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ORDER_STATUS_FLOW.filter((s) => s.code !== "cancelled").map((step) => (
            <div
              key={step.code}
              className="rounded-2xl border border-[#EE1C73]/15 bg-[#FDF9FA] p-4"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#EE1C73]" />
                <span className="text-xs font-bold text-[#EE1C73]">Алхам {step.stepIndex}</span>
              </div>
              <p className="mt-1.5 font-display text-lg font-bold text-[#171115]">{step.labelMn}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#665862]">{step.descriptionMn}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Official Terms of Service from muzu.mn */}
      <section className="mt-10 rounded-3xl border border-[#EE1C73]/20 bg-[#0E0A0D] p-7 text-white sm:p-9">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-[#EE1C73]" />
          <h2 className="font-display text-3xl font-bold">Muzu Collection · Захиалга өгөх нөхцөл</h2>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {POLICY_POINTS.map((p) => (
            <div key={p.num} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <p className="text-xs font-bold text-[#EE1C73]">
                {p.num} · {p.title}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-white/75">{p.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-white/75">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#EE1C73]" />
              Премиум 2 апартмент 10 байр, 2 давхар
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-4 w-4 text-[#EE1C73]" />
              {shop.phone}
            </span>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#EE1C73] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#C4125C]"
          >
            <span>Цуглуулга үзэх</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
