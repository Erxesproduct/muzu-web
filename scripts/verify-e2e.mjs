/**
 * [1.5] End-to-End Verification Script for Muzu Collection storefront.
 */

import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const PORT = 3214;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const ROOT = process.cwd();

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForServer(timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE_URL}/`);
      if (res.ok) return;
    } catch {
      // booting
    }
    await sleep(500);
  }
  throw new Error(`Timed out waiting for Next.js server on ${BASE_URL}`);
}

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERTION FAILED: ${msg}`);
}

async function main() {
  const catalogPath = path.join(ROOT, "src", "data", "catalog.json");
  const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
  assert(Array.isArray(catalog.products) && catalog.products.length >= 100, "Catalog has >= 100 products");

  const nextBin = path.join(ROOT, "node_modules", "next", "dist", "bin", "next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT)], {
    cwd: ROOT,
    stdio: ["ignore", "pipe", "pipe"],
  });

  server.stderr.on("data", (chunk) => {
    process.stderr.write(`[next] ${chunk}`);
  });

  try {
    await waitForServer();

    const firstProd = catalog.products[0];
    const lastProd = catalog.products[catalog.products.length - 1];
    const pages = [
      "/",
      "/shop",
      "/delivery",
      "/wishlist",
      "/cart",
      "/checkout",
      "/orders",
      "/account",
      `/products/${firstProd.slug}`,
      `/products/${lastProd.slug}`,
    ];

    for (const p of pages) {
      const res = await fetch(`${BASE_URL}${p}`);
      assert(res.status === 200, `GET ${p} returned ${res.status}`);
      const html = await res.text();
      assert(html.includes("Muzu") || html.includes("MUZU"), `Page ${p} has Muzu branding`);
    }
    console.log(`[OK] Verified ${pages.length} storefront routes (HTTP 200)`);

    for (const ep of ["/api/payments/qpay", "/api/ebarimt", "/api/orders"]) {
      const res = await fetch(`${BASE_URL}${ep}`);
      assert(res.status === 200, `GET ${ep} returned ${res.status}`);
    }
    console.log("[OK] Verified QPay, eBarimt, and Orders config APIs");

    const dreame = catalog.products.find((p) => p.id === 1003980) || catalog.products[0];
    const careSet = catalog.products.find((p) => p.id === 963369) || catalog.products[5];
    const luxCase = catalog.products.find((p) => p.id === 889831) || catalog.products[10];

    // Test 1: B2C UB delivery < 250,000 MNT -> 8,000 MNT fee
    const o1Res = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [
          { productId: careSet.id, quantity: 1 },
          { productId: luxCase.id, quantity: 1 },
        ],
        deliveryZone: "ub_express_delivery",
        paymentMethod: "qpay",
        ebarimtType: "individual",
        customer: {
          fullName: "Тест Хэрэглэгч",
          phone: "99112233",
          district: "Баянгол дүүрэг",
          addressLine: "3-р хороолол 14 байр",
        },
      }),
    });
    assert(o1Res.status === 201, `Order 1 returned ${o1Res.status}`);
    const { order: o1 } = await o1Res.json();
    assert(o1.orderNumber.startsWith("MZ-"), "Order number prefix is MZ-");
    assert(o1.deliveryFeeMnt === 8000, `Expected 8,000 MNT fee below 250k, got ${o1.deliveryFeeMnt}`);
    assert(Boolean(o1.qpayInvoice?.invoiceId), "QPay invoice generated");
    assert(Boolean(o1.ebarimt?.ddtd), "eBarimt DDTD generated");
    console.log(`[OK] Test Order 1 (B2C <250k UB): ${o1.orderNumber} · Total ${o1.totalMnt} · Fee ${o1.deliveryFeeMnt}`);

    // Test 2: B2C UB delivery >= 250,000 MNT (DREAME P10 SPARK) -> FREE delivery (0 MNT)
    const o2Res = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: dreame.id, quantity: 1 }],
        deliveryZone: "ub_express_delivery",
        paymentMethod: "qpay",
        ebarimtType: "individual",
        customer: {
          fullName: "Анужин",
          phone: "88112233",
          district: "Хан-Уул дүүрэг",
          addressLine: "Зайсан Хилл 5 давхар",
        },
      }),
    });
    assert(o2Res.status === 201, `Order 2 returned ${o2Res.status}`);
    const { order: o2 } = await o2Res.json();
    assert(o2.subtotalMnt >= 250000, "Order 2 subtotal >= 250,000 MNT");
    assert(o2.deliveryFeeMnt === 0 && o2.freeDeliveryApplied, "Order 2 qualifies for FREE UB delivery");
    console.log(`[OK] Test Order 2 (B2C >=250k FREE UB): ${o2.orderNumber} · Total ${o2.totalMnt} · Fee 0`);

    // Test 3: B2B Showroom pickup with 7-digit RD & Golomt Bank transfer
    const o3Res = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: dreame.id, quantity: 1 }],
        deliveryZone: "pickup_premium2_showroom",
        paymentMethod: "bank_transfer",
        ebarimtType: "organization",
        companyRegister: "6543210",
        companyName: "Гоо Салон ХХК",
        customer: {
          fullName: "Тэрбиш",
          phone: "99149781",
          district: "Баянгол дүүрэг · Премиум 2 апартмент 10 байр",
          addressLine: "Премиум 2 апартмент 10 байр 2 давхар",
        },
      }),
    });
    assert(o3Res.status === 201, `Order 3 returned ${o3Res.status}`);
    const { order: o3 } = await o3Res.json();
    assert(o3.deliveryFeeMnt === 0, "Showroom pickup fee is 0");
    assert(o3.ebarimt.type === "organization" && o3.ebarimt.companyRegister === "6543210", "B2B RD preserved");
    assert(!o3.qpayInvoice, "Bank transfer skips QPay");
    console.log(`[OK] Test Order 3 (B2B Showroom Pickup): ${o3.orderNumber} · RD ${o3.ebarimt.companyRegister}`);

    // Test 4: Invalid 5-digit RD -> 400
    const badRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: careSet.id, quantity: 1 }],
        deliveryZone: "ub_express_delivery",
        paymentMethod: "qpay",
        ebarimtType: "organization",
        companyRegister: "12345",
        customer: {
          fullName: "Буруу РД",
          phone: "99001122",
          addressLine: "УБ",
        },
      }),
    });
    assert(badRes.status === 400, `Expected 400 for invalid RD, got ${badRes.status}`);
    console.log("[OK] Test 4 (Invalid 5-digit B2B RD rejected with HTTP 400)");

    console.log("\nALL MUZU COLLECTION E2E CHECKS PASSED.");
  } finally {
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
