"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  CreditCard,
  MapPin,
  QrCode,
  Receipt,
  ShieldCheck,
  Sparkles,
  Truck,
  User,
} from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt, getShopMeta } from "@/lib/catalog";
import {
  calculateDeliveryFee,
  DELIVERY_ZONES,
  FREE_DELIVERY_THRESHOLD_MNT,
  getDeliveryZone,
} from "@/lib/order-config";
import type { DeliveryZoneCode, EbarimtType, OrderRecord, PaymentMethodCode } from "@/lib/types";

export default function CheckoutPage() {
  const router = useRouter();
  const shop = getShopMeta();
  const { cart, cartSubtotal, saveOrder, clearCart, showToast } = useStore();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZoneCode>("ub_express_delivery");
  const [district, setDistrict] = useState(DELIVERY_ZONES[0].districts[0]);
  const [addressLine, setAddressLine] = useState("");
  const [notes, setNotes] = useState("");

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodCode>("qpay");
  const [ebarimtType, setEbarimtType] = useState<EbarimtType>("individual");
  const [companyRegister, setCompanyRegister] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [agreedTerms, setAgreedTerms] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const selectedZone = useMemo(() => getDeliveryZone(deliveryZone), [deliveryZone]);
  const { feeMnt, freeDeliveryApplied } = useMemo(
    () => calculateDeliveryFee(deliveryZone, cartSubtotal),
    [deliveryZone, cartSubtotal]
  );
  const totalMnt = cartSubtotal + feeMnt;
  const remainingForFreeUb = Math.max(0, FREE_DELIVERY_THRESHOLD_MNT - cartSubtotal);

  function handleZoneChange(code: DeliveryZoneCode) {
    setDeliveryZone(code);
    const z = getDeliveryZone(code);
    setDistrict(z.districts[0] || "");
    if (code === "pickup_premium2_showroom" && !addressLine.trim()) {
      setAddressLine("Премиум 2 апартмент 10 байр 2 давхар (өөрөө авах)");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);

    if (cart.length === 0) {
      setErrorMessage("Сагс хоосон байна. Эхлээд бүтээгдэхүүн сонгоно уу.");
      return;
    }
    if (!agreedTerms) {
      setErrorMessage("Захиалга өгөх нөхцөлтэй танилцаж зөвшөөрнө үү.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            selectedOption: i.selectedOption,
          })),
          deliveryZone,
          paymentMethod,
          ebarimtType,
          companyRegister: ebarimtType === "organization" ? companyRegister.trim() : undefined,
          companyName: ebarimtType === "organization" ? companyName.trim() : undefined,
          customer: {
            fullName: fullName.trim(),
            phone: phone.trim(),
            email: email.trim(),
            city: deliveryZone === "aimag_intercity" ? district : "Улаанбаатар",
            district,
            addressLine: addressLine.trim(),
            notes: notes.trim() || undefined,
          },
        }),
      });

      const data = (await res.json()) as { order?: OrderRecord; error?: string };
      if (!res.ok || !data.order) {
        setErrorMessage(data.error || "Захиалга үүсгэхэд алдаа гарлаа.");
        setSubmitting(false);
        return;
      }

      saveOrder(data.order);
      clearCart();
      showToast(`Захиалга ${data.order.orderNumber} амжилттай үүслээ`);
      router.push(`/orders/${encodeURIComponent(data.order.orderNumber)}`);
    } catch {
      setErrorMessage("Сүлжээний алдаа гарлаа. Дахин оролдоно уу.");
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#665862] hover:text-[#EE1C73]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Сагс руу буцах</span>
          </Link>
          <h1 className="mt-2 font-display text-4xl font-bold text-[#171115]">
            Захиалга баталгаажуулах
          </h1>
          <p className="mt-1 text-sm text-[#665862]">
            QPay, Голомт Банк шилжүүлэг болон eBarimt баримт автоматаар үүснэ.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-[#EE1C73]/25 bg-white px-4 py-2 text-xs font-semibold text-[#171115]">
          <ShieldCheck className="h-4 w-4 text-[#EE1C73]" />
          <span>Үйлдвэрлэлийн баталгаат гоо сайхны бүтээгдэхүүн</span>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-[2rem] border border-[#171115]/10 bg-white px-6 py-16 text-center">
          <Sparkles className="mx-auto h-10 w-10 text-[#EE1C73]" />
          <h2 className="mt-3 font-display text-2xl font-bold text-[#171115]">
            Таны сагс хоосон байна
          </h2>
          <p className="mt-2 text-sm text-[#665862]">
            DREAME, ENZO, WAJD стайлер болон Pallamina арчилгааны цуглуулгаас сонгоорой.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#EE1C73] px-7 py-3 text-sm font-bold text-white hover:bg-[#C4125C]"
          >
            Цуглуулга руу очих
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-[1fr_400px]">
          <div className="space-y-6">
            {/* Step 1: Delivery Zone */}
            <section className="rounded-3xl border border-[#171115]/10 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0E0A0D] text-xs font-bold text-[#F6A9C6]">
                  1
                </span>
                <h2 className="font-display text-2xl font-bold text-[#171115]">
                  Хүргэлтийн бүс сонгох
                </h2>
              </div>

              <div className="mt-4 space-y-3">
                {DELIVERY_ZONES.map((zone) => {
                  const active = deliveryZone === zone.code;
                  const zoneFee = calculateDeliveryFee(zone.code, cartSubtotal);
                  return (
                    <button
                      key={zone.code}
                      type="button"
                      onClick={() => handleZoneChange(zone.code)}
                      className={`w-full rounded-2xl border p-4 text-left transition ${
                        active
                          ? "border-[#EE1C73] bg-[#F7EDF2] ring-1 ring-[#EE1C73]"
                          : "border-[#171115]/12 bg-white hover:border-[#EE1C73]/40"
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5">
                          <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#EE1C73]" />
                          <div>
                            <p className="text-sm font-bold text-[#171115]">{zone.nameMn}</p>
                            <p className="mt-0.5 text-xs text-[#665862]">{zone.estimatedTimeMn}</p>
                          </div>
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            zoneFee.feeMnt === 0
                              ? "bg-[#0E0A0D] text-[#F6A9C6]"
                              : "bg-[#EE1C73]/12 text-[#EE1C73]"
                          }`}
                        >
                          {zoneFee.feeMnt === 0 ? "ҮНЭГҮЙ (0₮)" : formatMnt(zoneFee.feeMnt)}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#665862]">
                        {zone.coverageMn}
                      </p>
                    </button>
                  );
                })}
              </div>

              {deliveryZone === "ub_express_delivery" && remainingForFreeUb > 0 && (
                <div className="mt-3 rounded-2xl bg-[#F7EDF2] px-4 py-3 text-xs text-[#665862]">
                  <strong className="text-[#EE1C73]">{formatMnt(remainingForFreeUb)}</strong> нэмж
                  захиалбал Улаанбаатар хотод <strong className="text-[#171115]">ҮНЭГҮЙ</strong>{" "}
                  хүргүүлнэ ({formatMnt(FREE_DELIVERY_THRESHOLD_MNT)} босго).
                </div>
              )}
            </section>

            {/* Step 2: Customer & Address */}
            <section className="rounded-3xl border border-[#171115]/10 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0E0A0D] text-xs font-bold text-[#F6A9C6]">
                  2
                </span>
                <h2 className="font-display text-2xl font-bold text-[#171115]">
                  Хүлээн авагчийн мэдээлэл
                </h2>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-semibold text-[#665862]">Овог, нэр *</span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Таны нэр"
                    className="mt-1.5 w-full rounded-2xl border border-[#171115]/15 bg-[#FDF9FA] px-3.5 py-2.5 text-sm text-[#171115] focus:border-[#EE1C73] focus:bg-white focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-semibold text-[#665862]">Утасны дугаар *</span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9900-0000"
                    className="mt-1.5 w-full rounded-2xl border border-[#171115]/15 bg-[#FDF9FA] px-3.5 py-2.5 text-sm text-[#171115] focus:border-[#EE1C73] focus:bg-white focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-semibold text-[#665862]">Имэйл (баримт авах)</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="mt-1.5 w-full rounded-2xl border border-[#171115]/15 bg-[#FDF9FA] px-3.5 py-2.5 text-sm text-[#171115] focus:border-[#EE1C73] focus:bg-white focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-semibold text-[#665862]">Дүүрэг / Аймаг *</span>
                  <select
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-[#171115]/15 bg-[#FDF9FA] px-3.5 py-2.5 text-sm text-[#171115] focus:border-[#EE1C73] focus:bg-white focus:outline-none"
                  >
                    {selectedZone.districts.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="mt-4 block">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-[#665862]">
                  <MapPin className="h-3.5 w-3.5 text-[#EE1C73]" />
                  Дэлгэрэнгүй хаяг *
                </span>
                <input
                  type="text"
                  required
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  placeholder="Хороо, байр, орц, тоот..."
                  className="mt-1.5 w-full rounded-2xl border border-[#171115]/15 bg-[#FDF9FA] px-3.5 py-2.5 text-sm text-[#171115] focus:border-[#EE1C73] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="mt-4 block">
                <span className="text-xs font-semibold text-[#665862]">Нэмэлт тэмдэглэл</span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Хүргэлтийн тохиромжтой цаг эсвэл нэмэлт утас..."
                  className="mt-1.5 w-full rounded-2xl border border-[#171115]/15 bg-[#FDF9FA] px-3.5 py-2.5 text-sm text-[#171115] focus:border-[#EE1C73] focus:bg-white focus:outline-none"
                />
              </label>
            </section>

            {/* Step 3: Payment */}
            <section className="rounded-3xl border border-[#171115]/10 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0E0A0D] text-xs font-bold text-[#F6A9C6]">
                  3
                </span>
                <h2 className="font-display text-2xl font-bold text-[#171115]">
                  Төлбөрийн хэлбэр
                </h2>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("qpay")}
                  className={`rounded-2xl border p-4 text-left transition ${
                    paymentMethod === "qpay"
                      ? "border-[#EE1C73] bg-[#F7EDF2] ring-1 ring-[#EE1C73]"
                      : "border-[#171115]/12 bg-white hover:border-[#EE1C73]/40"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <QrCode className="h-5 w-5 text-[#EE1C73]" />
                    <span className="text-sm font-bold text-[#171115]">QPay QR төлбөр</span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#665862]">
                    Монголын бүх банкны аппаар шууд QR уншуулж төлнө.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("bank_transfer")}
                  className={`rounded-2xl border p-4 text-left transition ${
                    paymentMethod === "bank_transfer"
                      ? "border-[#EE1C73] bg-[#F7EDF2] ring-1 ring-[#EE1C73]"
                      : "border-[#171115]/12 bg-white hover:border-[#EE1C73]/40"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-[#EE1C73]" />
                    <span className="text-sm font-bold text-[#171115]">Дансаар шилжүүлэх</span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#665862]">
                    {shop.bankTransfer.bankName} · {shop.bankTransfer.accountNumber} (
                    {shop.bankTransfer.accountName})
                  </p>
                </button>
              </div>
            </section>

            {/* Step 4: eBarimt */}
            <section className="rounded-3xl border border-[#171115]/10 bg-white p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0E0A0D] text-xs font-bold text-[#F6A9C6]">
                  4
                </span>
                <h2 className="font-display text-2xl font-bold text-[#171115]">
                  eBarimt НӨАТ-ын баримт
                </h2>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setEbarimtType("individual")}
                  className={`flex items-center gap-2.5 rounded-2xl border p-3.5 text-left transition ${
                    ebarimtType === "individual"
                      ? "border-[#EE1C73] bg-[#F7EDF2] ring-1 ring-[#EE1C73]"
                      : "border-[#171115]/12 bg-white"
                  }`}
                >
                  <User className="h-4 w-4 text-[#EE1C73]" />
                  <div>
                    <p className="text-sm font-bold text-[#171115]">Хувь хүн (B2C)</p>
                    <p className="text-[11px] text-[#665862]">Сугалааны дугаар + QR</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setEbarimtType("organization")}
                  className={`flex items-center gap-2.5 rounded-2xl border p-3.5 text-left transition ${
                    ebarimtType === "organization"
                      ? "border-[#EE1C73] bg-[#F7EDF2] ring-1 ring-[#EE1C73]"
                      : "border-[#171115]/12 bg-white"
                  }`}
                >
                  <Building2 className="h-4 w-4 text-[#EE1C73]" />
                  <div>
                    <p className="text-sm font-bold text-[#171115]">Байгууллага (B2B)</p>
                    <p className="text-[11px] text-[#665862]">7 оронтой РД-ээр шивнэ</p>
                  </div>
                </button>
              </div>

              {ebarimtType === "organization" && (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-semibold text-[#665862]">
                      Байгууллагын РД (7 оронтой) *
                    </span>
                    <input
                      type="text"
                      required
                      maxLength={7}
                      value={companyRegister}
                      onChange={(e) => setCompanyRegister(e.target.value.replace(/\D/g, ""))}
                      placeholder="1234567"
                      className="mt-1.5 w-full rounded-2xl border border-[#171115]/15 bg-[#FDF9FA] px-3.5 py-2.5 font-mono text-sm text-[#171115] focus:border-[#EE1C73] focus:bg-white focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-[#665862]">Байгууллагын нэр</span>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Жишээ ХХК"
                      className="mt-1.5 w-full rounded-2xl border border-[#171115]/15 bg-[#FDF9FA] px-3.5 py-2.5 text-sm text-[#171115] focus:border-[#EE1C73] focus:bg-white focus:outline-none"
                    />
                  </label>
                </div>
              )}
            </section>
          </div>

          {/* Right Summary */}
          <aside className="h-fit rounded-[2rem] border border-[#EE1C73]/20 bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-[#171115]">Захиалгын хураангуй</h2>
              <Receipt className="h-5 w-5 text-[#EE1C73]" />
            </div>

            <ul className="mt-4 max-h-80 space-y-3 overflow-y-auto pr-1">
              {cart.map((item) => (
                <li
                  key={`${item.productId}-${item.selectedOption || ""}`}
                  className="flex items-center gap-3 border-b border-[#171115]/8 pb-3 last:border-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 shrink-0 rounded-2xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-[#171115]">{item.name}</p>
                    <p className="text-xs text-[#665862]">
                      {item.quantity} × {formatMnt(item.unitPrice)}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-[#171115]">
                    {formatMnt(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-2.5 border-t border-[#171115]/10 pt-4 text-sm">
              <div className="flex items-center justify-between text-[#665862]">
                <span>Бүтээгдэхүүний дүн</span>
                <span className="font-semibold text-[#171115]">{formatMnt(cartSubtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-[#665862]">
                <span>Хүргэлт</span>
                <span className="font-semibold text-[#EE1C73]">
                  {freeDeliveryApplied ? "ҮНЭГҮЙ (0₮)" : formatMnt(feeMnt)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[#171115]/10 pt-3 text-base font-bold text-[#171115]">
                <span>Нийт төлөх дүн</span>
                <span className="font-display text-2xl text-[#EE1C73]">{formatMnt(totalMnt)}</span>
              </div>
            </div>

            <label className="mt-4 flex cursor-pointer items-start gap-2.5 rounded-2xl bg-[#FDF9FA] p-3 text-[11px] text-[#665862]">
              <input
                type="checkbox"
                checked={agreedTerms}
                onChange={(e) => setAgreedTerms(e.target.checked)}
                className="mt-0.5 accent-[#EE1C73]"
              />
              <span>
                <Link href="/delivery" className="font-bold text-[#171115] underline">
                  Muzu Collection захиалгын нөхцөл
                </Link>{" "}
                болон баталгаат засварын журамтай танилцаж зөвшөөрөв.
              </span>
            </label>

            {errorMessage && (
              <div className="mt-4 rounded-2xl border border-[#EE1C73]/40 bg-[#EE1C73]/8 px-4 py-3 text-xs font-semibold text-[#C4125C]">
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#EE1C73] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_14px_30px_-8px_rgba(238,28,115,0.8)] transition hover:bg-[#C4125C] disabled:opacity-60"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{submitting ? "Захиалга үүсгэж байна..." : "Захиалга баталгаажуулах"}</span>
            </button>
          </aside>
        </form>
      )}
    </div>
  );
}
