import { NextResponse } from "next/server";
import { getEbarimtStatusSummary, issueEbarimtReceipt } from "@/lib/ebarimt";
import type { EbarimtType } from "@/lib/types";

export async function GET() {
  return NextResponse.json(getEbarimtStatusSummary());
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      orderNumber?: string;
      type?: EbarimtType;
      companyRegister?: string;
      companyName?: string;
      totalAmountMnt?: number;
      items?: Array<{ name: string; sku: string; quantity: number; unitPrice: number }>;
    };

    const total = Number(body.totalAmountMnt || 0);
    if (!body.orderNumber || !Number.isFinite(total) || total <= 0) {
      return NextResponse.json(
        { error: "Баримтын дүн болон захиалгын дугаар шаардлагатай." },
        { status: 400 }
      );
    }

    const receipt = await issueEbarimtReceipt({
      orderNumber: String(body.orderNumber),
      type: body.type === "organization" ? "organization" : "individual",
      companyRegister: body.companyRegister,
      companyName: body.companyName,
      totalAmountMnt: total,
      items: Array.isArray(body.items) ? body.items : [],
    });

    return NextResponse.json({ receipt }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "eBarimt баримт үүсгэхэд алдаа гарлаа.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
