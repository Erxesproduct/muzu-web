import { NextResponse } from "next/server";
import { createQPayInvoice, getQPayStatusSummary } from "@/lib/qpay";

export async function GET() {
  return NextResponse.json(getQPayStatusSummary());
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      orderNumber?: string;
      amountMnt?: number;
      description?: string;
      customerPhone?: string;
    };

    const amountMnt = Number(body.amountMnt || 0);
    if (!body.orderNumber || !Number.isFinite(amountMnt) || amountMnt <= 0) {
      return NextResponse.json(
        { error: "Захиалгын дугаар болон дүн буруу байна." },
        { status: 400 }
      );
    }

    const invoice = await createQPayInvoice({
      orderNumber: String(body.orderNumber),
      amountMnt,
      description: String(body.description || `Muzu Collection ${body.orderNumber}`),
      customerPhone: body.customerPhone,
    });

    return NextResponse.json({ invoice }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "QPay нэхэмжлэх үүсгэхэд алдаа гарлаа.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
