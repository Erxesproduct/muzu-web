"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  MapPin,
  Phone,
  Printer,
  QrCode,
  Receipt,
} from "lucide-react";
import { useStore } from "@/lib/store-context";
import { formatMnt, getShopMeta } from "@/lib/catalog";
import { getOrderStatusMeta, ORDER_STATUS_FLOW } from "@/lib/order-config";

export default function OrderReceiptPage() {
  const params = useParams<{ orderNumber: string }>();
  const orderNumber = decodeURIComponent(params?.orderNumber || "");
  const { getSavedOrder } = useStore();
  const shop = getShopMeta();

  const order = useMemo(() => getSavedOrder(orderNumber), [getSavedOrder, orderNumber]);

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-[2rem] border border-[#171115]/10 bg-white p-10">
          <Receipt className="mx-auto h-10 w-10 text-[#EE1C73]" />
          <h1 className="mt-3 font-display text-3xl font-bold text-[#171115]">
            Захиалга олдсонгүй
          </h1>
          <p className="mt-2 text-sm text-[#665862]">
            <span className="font-mono font-bold text-[#171115]">{orderNumber}</span> дугаартай
            захиалга энэ хөтөч дээр хадгалагдаагүй байна.
          </p>
          <p className="mt-1 text-xs text-[#665862]">
            Лавлах бол {shop.phone} дугаараар Muzu Collection багтай холбогдоно уу.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/orders"
              className="inline-flex items-center gap-2 rounded-full border border-[#171115]/20 px-5 py-2.5 text-xs font-bold text-[#171115]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Захиалгууд руу буцах
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-[#EE1C73] px-5 py-2.5 text-xs font-bold text-white"
            >
              Шинэ захиалга өгөх
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const currentStatus = getOrderStatusMeta(order.status);
  const progressSteps = ORDER_STATUS_FLOW.filter((s) => s.code !== "cancelled");

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/orders"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#665862] hover:text-[#EE1C73]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Бүх захиалгууд</span>
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-full border border-[#171115]/20 bg-white px-4 py-2 text-xs font-bold text-[#171115] hover:border-[#EE1C73]"
        >
          <Printer className="h-3.5 w-3.5" />
          <span>Баримт хэвлэх</span>
        </button>
      </div>

      {/* Header */}
      <div className="rounded-[2rem] bg-[#0E0A0D] p-7 text-white sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F6A9C6]">
              Muzu Collection · Захиалгын баримт
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-bold sm:text-4xl">
              {order.orderNumber}
            </h1>
            <p className="mt-1 text-xs text-white/65">
              Үүсгэсэн: {new Date(order.createdAt).toLocaleString("mn-MN")}
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 px-4 py-3 text-right">
            <span className="inline-block rounded-full bg-[#EE1C73] px-3 py-0.5 text-[11px] font-bold text-white">
              {currentStatus.labelMn}
            </span>
            <p className="mt-1.5 font-display text-2xl font-bold text-white">
              {formatMnt(order.totalMnt)}
            </p>
          </div>
        </div>
      </div>

      {/* Status Timeline */}
      <section className="mt-6 rounded-3xl border border-[#171115]/10 bg-white p-6">
        <h2 className="font-display text-xl font-bold text-[#171115]">Захиалгын явц</h2>
        <p className="mt-1 text-xs text-[#665862]">{currentStatus.descriptionMn}</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {progressSteps.map((step) => {
            const done = currentStatus.stepIndex >= step.stepIndex;
            return (
              <div
                key={step.code}
                className={`rounded-2xl border p-3 ${
                  done
                    ? "border-[#EE1C73] bg-[#F7EDF2]"
                    : "border-[#171115]/10 bg-white opacity-60"
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <CheckCircle2
                    className={`h-4 w-4 ${done ? "text-[#EE1C73]" : "text-[#665862]/40"}`}
                  />
                  <span className="text-[11px] font-bold text-[#EE1C73]">Алхам {step.stepIndex}</span>
                </div>
                <p className="mt-1.5 text-xs font-bold text-[#171115]">{step.labelMn}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Payment & eBarimt */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-[#171115]/10 bg-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {order.paymentMethod === "qpay" ? (
                <QrCode className="h-5 w-5 text-[#EE1C73]" />
              ) : (
                <CreditCard className="h-5 w-5 text-[#EE1C73]" />
              )}
              <h2 className="font-display text-2xl font-bold text-[#171115]">
                {order.paymentMethod === "qpay" ? "QPay төлбөр" : "Дансаар шилжүүлэх"}
              </h2>
            </div>
            {order.qpayInvoice && (
              <span className="rounded-full bg-[#F7EDF2] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#EE1C73]">
                {order.qpayInvoice.mode === "live" ? "QPay Live" : "QPay Preview"}
              </span>
            )}
          </div>

          {order.paymentMethod === "qpay" && order.qpayInvoice ? (
            <div className="mt-4 space-y-4">
              {order.qpayInvoice.qrImageUrl ? (
                <div className="flex justify-center rounded-2xl bg-[#FDF9FA] p-4">
                  <img
                    src={order.qpayInvoice.qrImageUrl}
                    alt="QPay QR Code"
                    className="h-44 w-44 rounded-xl bg-white p-2"
                  />
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-[#EE1C73]/35 bg-[#F7EDF2] p-4 text-xs text-[#665862]">
                  <p className="font-bold text-[#171115]">
                    QPay нэхэмжлэх: <span className="font-mono">{order.qpayInvoice.invoiceId}</span>
                  </p>
                  <p className="mt-1">
                    erxes 3.0 админ дээр QPay merchant тохируулахад бодит QR код энд харагдана
                    (Settings → Payments → QPay).
                  </p>
                </div>
              )}

              <div>
                <p className="text-xs font-semibold text-[#665862]">Банкны аппаар нээх:</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {order.qpayInvoice.deepLinks.slice(0, 6).map((bank) => (
                    <a
                      key={bank.name}
                      href={bank.link}
                      className="flex items-center justify-between rounded-xl border border-[#171115]/12 px-3 py-2 text-xs font-semibold text-[#171115] hover:border-[#EE1C73]"
                    >
                      <span className="truncate">{bank.description}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 text-[#EE1C73]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-4 space-y-2 rounded-2xl bg-[#F7EDF2] p-4 text-xs text-[#171115]">
              <p>
                <span className="text-[#665862]">Банк:</span>{" "}
                <strong>{shop.bankTransfer.bankName}</strong>
              </p>
              <p>
                <span className="text-[#665862]">Дансны дугаар:</span>{" "}
                <strong className="font-mono text-sm">{shop.bankTransfer.accountNumber}</strong>
              </p>
              <p>
                <span className="text-[#665862]">Хүлээн авагч:</span>{" "}
                <strong>{shop.bankTransfer.accountName}</strong>
              </p>
              <p>
                <span className="text-[#665862]">Гүйлгээний утга:</span>{" "}
                <strong className="font-mono text-[#EE1C73]">{order.orderNumber}</strong>
              </p>
              <p>
                <span className="text-[#665862]">Төлөх дүн:</span>{" "}
                <strong>{formatMnt(order.totalMnt)}</strong>
              </p>
            </div>
          )}
        </section>

        <section className="rounded-3xl border border-[#171115]/10 bg-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Receipt className="h-5 w-5 text-[#EE1C73]" />
              <h2 className="font-display text-2xl font-bold text-[#171115]">eBarimt баримт</h2>
            </div>
            <span className="rounded-full bg-[#F7EDF2] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#EE1C73]">
              {order.ebarimt.type === "organization" ? "Байгууллага (B2B)" : "Хувь хүн (B2C)"}
            </span>
          </div>

          <div className="mt-4 space-y-2 rounded-2xl bg-[#F7EDF2] p-4 text-xs text-[#171115]">
            <div className="flex justify-between">
              <span className="text-[#665862]">ДДТД:</span>
              <span className="font-mono font-bold">{order.ebarimt.ddtd}</span>
            </div>
            {order.ebarimt.lotteryNumber && (
              <div className="flex justify-between">
                <span className="text-[#665862]">Сугалааны дугаар:</span>
                <span className="font-mono font-bold text-[#EE1C73]">
                  {order.ebarimt.lotteryNumber}
                </span>
              </div>
            )}
            {order.ebarimt.companyRegister && (
              <div className="flex justify-between">
                <span className="text-[#665862]">Байгууллагын РД:</span>
                <span className="font-mono font-bold">
                  {order.ebarimt.companyRegister}
                  {order.ebarimt.companyName ? ` (${order.ebarimt.companyName})` : ""}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#665862]">НӨАТ (10%):</span>
              <span className="font-semibold">{formatMnt(order.ebarimt.vatAmountMnt)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#665862]">Нийт дүн:</span>
              <span className="font-bold">{formatMnt(order.ebarimt.totalAmountMnt)}</span>
            </div>
            <div className="flex justify-between border-t border-[#171115]/10 pt-2">
              <span className="text-[#665862]">Төлөв:</span>
              <span className="font-semibold text-[#171115]">
                {order.ebarimt.mode === "live"
                  ? "PosAPI 3.0 баталгаажсан"
                  : "PosAPI тохиргоо хүлээгдэж буй (Preview)"}
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Items & Customer */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <section className="rounded-3xl border border-[#171115]/10 bg-white p-6">
          <h2 className="font-display text-2xl font-bold text-[#171115]">
            Захиалсан бүтээгдэхүүн ({order.items.length})
          </h2>
          <ul className="mt-4 divide-y divide-[#171115]/8">
            {order.items.map((item) => (
              <li
                key={`${item.productId}-${item.selectedOption || ""}`}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 rounded-2xl object-cover"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#171115]">{item.name}</p>
                    <p className="text-xs text-[#665862]">
                      {item.quantity} × {formatMnt(item.unitPrice)}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-bold text-[#171115]">
                  {formatMnt(item.unitPrice * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-1.5 border-t border-[#171115]/10 pt-4 text-sm">
            <div className="flex justify-between text-[#665862]">
              <span>Бүтээгдэхүүний дүн</span>
              <span>{formatMnt(order.subtotalMnt)}</span>
            </div>
            <div className="flex justify-between text-[#665862]">
              <span>{order.deliveryZoneLabel}</span>
              <span>
                {order.freeDeliveryApplied ? "ҮНЭГҮЙ (0₮)" : formatMnt(order.deliveryFeeMnt)}
              </span>
            </div>
            <div className="flex justify-between pt-2 text-base font-bold text-[#171115]">
              <span>Нийт</span>
              <span className="font-display text-2xl text-[#EE1C73]">
                {formatMnt(order.totalMnt)}
              </span>
            </div>
          </div>
        </section>

        <section className="h-fit rounded-3xl border border-[#171115]/10 bg-white p-6">
          <h2 className="font-display text-2xl font-bold text-[#171115]">Хүргэлтийн мэдээлэл</h2>
          <div className="mt-4 space-y-2.5 text-xs text-[#665862]">
            <p className="font-bold text-[#171115]">{order.customer.fullName}</p>
            <p className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-[#EE1C73]" />
              <span>{order.customer.phone}</span>
            </p>
            <p className="flex items-start gap-1.5">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EE1C73]" />
              <span>
                {order.customer.city}, {order.customer.district} — {order.customer.addressLine}
              </span>
            </p>
            {order.customer.notes && (
              <div className="rounded-2xl bg-[#F7EDF2] p-3 text-[#171115]">
                <p className="font-semibold text-[#EE1C73]">Тэмдэглэл:</p>
                <p className="mt-0.5">{order.customer.notes}</p>
              </div>
            )}
          </div>
          <div className="mt-5 border-t border-[#171115]/10 pt-4 text-xs text-[#665862]">
            <p className="font-bold text-[#171115]">{shop.name}</p>
            <p className="mt-0.5">Утас: {shop.phone} · {shop.email}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
