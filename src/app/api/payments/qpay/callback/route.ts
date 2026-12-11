import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const paymentId = searchParams.get("qpay_payment_id") || searchParams.get("invoice_id") || null;

  return NextResponse.json({
    received: true,
    paymentId,
    erxesAdminPath: "Settings → Payments → QPay",
    note: "QPay webhook callback acknowledged. Reconcile paid invoice status inside erxes 3.0 payment gateway.",
  });
}

export async function POST(req: Request) {
  let payload: unknown = null;
  try {
    payload = await req.json();
  } catch {
    payload = null;
  }

  return NextResponse.json({
    received: true,
    payloadPresent: Boolean(payload),
    erxesAdminPath: "Settings → Payments → QPay",
  });
}
