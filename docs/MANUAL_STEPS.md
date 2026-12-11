# Manual Steps — Muzu Collection (`muzu.mn`) in erxes 3.0 Admin

The following setup items take place inside the **erxes 3.0 Admin** or external Mongolian banking/tax portals and are intentionally kept out of code:

## 1. [1.1] erxes 3.0 Instance & Product Catalog Sync
- **Admin path:** `Settings → Products & Services → Import`
- **Action:**
  1. Provision/link the Muzu Collection erxes 3.0 instance (`ERXES_API_URL`, `ERXES_APP_TOKEN`, `ERXES_POS_TOKEN`) in Vercel Project Environment Variables.
  2. Import the 114 products & 11 categories from `src/data/catalog.json` (`DREAME`, `ENZO`, `WAJD/Winning star`, `VGR`, `IPARAH`, `MAC styler`, `DSP`, `Pritech`, `Pallamina үс арчилгаа`, `Өвлийн куртик`, `OTHER`) with exact MNT prices and active sale discounts.

## 2. [1.2] Payment Setup (QPay & Golomt Bank)
- **Admin path:** `Settings → Payments → QPay`
- **Action:**
  1. Register Muzu Collection's live QPay v2 merchant credentials (`QPAY_USERNAME`, `QPAY_PASSWORD`, `QPAY_INVOICE_CODE`) in erxes 3.0 Admin and Vercel Environment Variables.
  2. Set the QPay callback URL to `https://muzu-web.vercel.app/api/payments/qpay/callback`.
  3. Confirm Golomt Bank settlement account (`150000 · 2909014424 · Даваадорж Мөнхчимэг`) for manual bank transfer reconciliation.

## 3. [1.3] eBarimt Setup (PosAPI 3.0)
- **Admin path:** `Settings → Integrations → eBarimt (PosAPI)`
- **Action:**
  1. Connect Muzu Collection's registered PosAPI 3.0 endpoint (`EBARIMT_POSAPI_URL`), Merchant TIN (`EBARIMT_MERCHANT_TIN`), branch code (`EBARIMT_BRANCH_NO`), and POS terminal code (`EBARIMT_POS_NO`).
  2. Enable both B2C (individual lottery receipts) and B2B (7-digit company register VAT receipts) in erxes POS / e-Commerce settings.
  3. Run a live PosAPI `put` / `sendData` check in erxes admin to confirm tax sync with `ebarimt.mn`.

## 4. [1.4] Delivery Zones, Fees, and Order Statuses
- **Admin path:** `Settings → e-Commerce → Delivery Zones & Order Statuses`
- **Action:**
  1. Configure 3 delivery zones matching the storefront:
     - **Улаанбаатар хот (Шуурхай хүргэлт):** `8,000₮` (orders `>= 250,000₮` FREE `0₮`).
     - **Орон нутаг (Унаанд тавьж өгөх):** `15,000₮` (intercity bus/cargo dispatch from UB).
     - **Премиум 2 Шоурум (Өөрөө авах):** `0₮` (Сэлэнгэ худалдааны төвтэй хүрэн байр, Премиум 2 апартмент 10 байр 2 давхар — ирэхээсээ өмнө 9914-9781 дугаарт залгах).
  2. Configure the 7 order statuses (`pending_payment`, `payment_verified`, `quality_checked`, `packed_atelier`, `in_delivery`, `delivered`, `cancelled`) and assign fulfillment operators.

## 5. [1.5] Live Production Order Dry-Run
- **Admin path:** `e-Commerce → Orders`
- **Action:** After setting live QPay and PosAPI keys, place a real 100₮–1,000₮ test order from `https://muzu-web.vercel.app/checkout`, scan with a Mongolian bank app, confirm webhook status flips to `payment_verified`, and verify the issued eBarimt lottery receipt.
