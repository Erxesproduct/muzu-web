import type { QPayBankLink, QPayInvoicePreview } from "@/lib/types";

const DEFAULT_MONGOLIAN_BANK_LINKS: QPayBankLink[] = [
  { name: "Khan Bank", description: "Хаан Банк", link: "khanbank://q?qPay_QRcode=" },
  { name: "Golomt Bank", description: "Голомт Банк", link: "golomtbank://q?qPay_QRcode=" },
  { name: "TDB Online", description: "ХХБ (TDB)", link: "tdbwallet://q?qPay_QRcode=" },
  { name: "SocialPay", description: "SocialPay", link: "socialpay-payment://q?qPay_QRcode=" },
  { name: "State Bank", description: "Төрийн Банк", link: "statebank://q?qPay_QRcode=" },
  { name: "XacBank", description: "ХасБанк", link: "xacbank://q?qPay_QRcode=" },
  { name: "M Bank", description: "М Банк", link: "mbank://q?qPay_QRcode=" },
  { name: "Most Money", description: "Most Money", link: "most://q?qPay_QRcode=" },
];

export function isQPayLiveConfigured(): boolean {
  return Boolean(
    process.env.QPAY_USERNAME &&
      process.env.QPAY_PASSWORD &&
      process.env.QPAY_INVOICE_CODE
  );
}

export function getQPayStatusSummary() {
  return {
    provider: "QPay v2 (Mongolia)",
    mode: isQPayLiveConfigured() ? "live" : "architecture_preview",
    callbackUrl:
      process.env.QPAY_CALLBACK_URL || "https://muzu-web.vercel.app/api/payments/qpay/callback",
    erxesAdminPath: "Settings → Payments → QPay",
    bankTransferFallback: {
      bankName: "Голомт Банк",
      bankCode: "150000",
      accountNumber: "2909014424",
      accountName: "Даваадорж Мөнхчимэг",
    },
  };
}

export async function createQPayInvoice(input: {
  orderNumber: string;
  amountMnt: number;
  description: string;
  customerPhone?: string;
}): Promise<QPayInvoicePreview> {
  const createdAt = new Date().toISOString();

  if (isQPayLiveConfigured()) {
    const baseUrl = (process.env.QPAY_BASE_URL || "https://merchant.qpay.mn/v2").replace(/\/$/, "");
    const basic = Buffer.from(
      `${process.env.QPAY_USERNAME}:${process.env.QPAY_PASSWORD}`
    ).toString("base64");

    const tokenRes = await fetch(`${baseUrl}/auth/token`, {
      method: "POST",
      headers: { Authorization: `Basic ${basic}` },
      cache: "no-store",
    });

    if (tokenRes.ok) {
      const tokenData = (await tokenRes.json()) as { access_token?: string };
      if (tokenData.access_token) {
        const invRes = await fetch(`${baseUrl}/invoice`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${tokenData.access_token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            invoice_code: process.env.QPAY_INVOICE_CODE,
            sender_invoice_no: input.orderNumber,
            invoice_receiver_code: input.customerPhone || "MUZU-GUEST",
            invoice_description: input.description,
            amount: Math.round(input.amountMnt),
            callback_url:
              process.env.QPAY_CALLBACK_URL ||
              "https://muzu-web.vercel.app/api/payments/qpay/callback",
          }),
          cache: "no-store",
        });

        if (invRes.ok) {
          const inv = (await invRes.json()) as {
            invoice_id: string;
            qr_text: string;
            qr_image?: string;
            urls?: QPayBankLink[];
          };
          return {
            invoiceId: inv.invoice_id,
            mode: "live",
            merchantInvoiceCode: process.env.QPAY_INVOICE_CODE || "",
            amountMnt: Math.round(input.amountMnt),
            qrText: inv.qr_text,
            qrImageUrl: inv.qr_image ? `data:image/png;base64,${inv.qr_image}` : null,
            deepLinks: Array.isArray(inv.urls) && inv.urls.length > 0 ? inv.urls : DEFAULT_MONGOLIAN_BANK_LINKS,
            status: "pending",
            createdAt,
          };
        }
      }
    }
  }

  const previewCode = `QPAY-MZ-${input.orderNumber}`;
  const qrPayload = `MUZU|${input.orderNumber}|${Math.round(input.amountMnt)}|MNT`;
  return {
    invoiceId: previewCode,
    mode: "architecture_preview",
    merchantInvoiceCode: "MUZU_COLLECTION_QPAY_PREVIEW",
    amountMnt: Math.round(input.amountMnt),
    qrText: qrPayload,
    qrImageUrl: null,
    deepLinks: DEFAULT_MONGOLIAN_BANK_LINKS.map((b) => ({
      ...b,
      link: `${b.link}${encodeURIComponent(qrPayload)}`,
    })),
    status: "pending",
    createdAt,
  };
}
