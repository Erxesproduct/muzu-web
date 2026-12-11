import fs from "node:fs";
import path from "node:path";
import sanitizeHtml from "sanitize-html";

const SHOP_ID = 27977;
const DOMAIN = "muzu.mn";

const CYRILLIC_MAP = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z",
  и: "i", й: "i", к: "k", л: "l", м: "m", н: "n", о: "o", ө: "o", п: "p",
  р: "r", с: "s", т: "t", у: "u", ү: "u", ф: "f", х: "kh", ц: "ts", ч: "ch",
  ш: "sh", щ: "sh", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};

function slugify(name, id) {
  const translit = String(name || "")
    .normalize("NFKC")
    .toLowerCase()
    .split("")
    .map((ch) => CYRILLIC_MAP[ch] ?? ch)
    .join("");
  const base = translit
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "item"}-${id}`;
}

function cleanHtmlToText(html) {
  if (!html) return "";
  const withBreaks = String(html)
    .replace(/<\/(p|div|li|br|h[1-6])>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n");
  const stripped = sanitizeHtml(withBreaks, { allowedTags: [], allowedAttributes: {} });
  return stripped
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function parseImages(raw) {
  if (!raw) return [];
  let parsed = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(parsed)) return [];
  return parsed
    .map((item) => (typeof item === "string" ? item : item?.url))
    .filter((u) => typeof u === "string" && u.startsWith("http"));
}

function parseOptions(raw) {
  if (!raw) return [];
  let parsed = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(parsed)) return [];
  return parsed
    .map((opt) => ({
      name: String(opt?.name || opt?.title || "").trim(),
      values: Array.isArray(opt?.values)
        ? opt.values.map((v) => String(v?.name || v || "").trim()).filter(Boolean)
        : [],
    }))
    .filter((o) => o.name && o.values.length > 0);
}

function flattenCategories(nodes) {
  const out = [];
  for (const node of nodes || []) {
    if (node.status && node.status !== "enabled") continue;
    out.push({
      id: Number(node.id),
      name: String(node.name || "").trim(),
      parentId: node.parent_id ? Number(node.parent_id) : null,
      level: Number(node.level ?? 0),
      children: flattenCategories(node.children || []),
    });
  }
  return out;
}

function buildCategoryIndex(roots) {
  const map = new Map();
  function walk(n) {
    map.set(n.id, n);
    for (const c of n.children || []) walk(c);
  }
  for (const r of roots) walk(r);
  return map;
}

function inferBrand(categoryIds, name) {
  const ids = new Set(categoryIds);
  const lower = String(name || "").normalize("NFKC").toLowerCase();
  if (ids.has(355893) || lower.includes("dreame")) return "DREAME";
  if (ids.has(345035) || lower.includes("pallamina")) return "Pallamina";
  if (ids.has(348241) || lower.includes("куртик") || lower.includes("куртка") || lower.includes("north face")) {
    return "Winter Drop";
  }
  if (ids.has(326348) || lower.includes("wajd") || lower.includes("winning")) return "WAJD / Winning Star";
  if (ids.has(233705) || lower.includes("enzo") || lower.includes("en-")) return "ENZO Professional";
  if (ids.has(326343) || lower.includes("vgr") || lower.includes("v-")) return "VGR";
  if (ids.has(326341) || lower.includes("iparah") || lower.includes("p-")) return "IPARAH";
  if (ids.has(326342) || lower.includes("dsp")) return "DSP";
  if (ids.has(326345) || lower.includes("mac")) return "MAC Styler";
  if (ids.has(326344) || lower.includes("pritech")) return "Pritech";
  if (lower.includes("muzu") || lower.includes("dyson")) return "MUZU Atelier";
  return "Muzu Collection";
}

function classifyCollection(categoryIds, name, price) {
  const ids = new Set(categoryIds);
  const lower = String(name || "").normalize("NFKC").toLowerCase();

  if (ids.has(348241) || lower.includes("куртик") || lower.includes("куртка") || lower.includes("north face")) {
    return "winter-drop";
  }
  if (
    ids.has(345035) ||
    lower.includes("серум") ||
    lower.includes("кератин") && !lower.includes("стайлер") && !lower.includes("styler") ||
    lower.includes("тэжээл") ||
    lower.includes("чийгшүүлэх") ||
    lower.includes("сэргээх") ||
    lower.includes("шампунь") ||
    lower.includes("маск") ||
    lower.includes("арчилгаа")
  ) {
    return "hair-care";
  }
  if (
    lower.includes("box") ||
    lower.includes("бокс") ||
    lower.includes("case") ||
    lower.includes("цүнх") ||
    lower.includes("бээлий") ||
    lower.includes("тавиур") ||
    price <= 55000 && !lower.includes("индүү") && !lower.includes("сэнс") && !lower.includes("сам")
  ) {
    return "cases-accessories";
  }
  if (
    ids.has(355893) ||
    lower.includes("air styler") ||
    lower.includes("air style") ||
    lower.includes("bldc") ||
    lower.includes("стайлер") ||
    lower.includes("styler") ||
    lower.includes("flex style") ||
    lower.includes("6 үйлдэл") ||
    lower.includes("7in1") ||
    lower.includes("6 in") ||
    lower.includes("9 үйлдэл") ||
    lower.includes("5 хошуу") ||
    lower.includes("hs09")
  ) {
    return "air-stylers";
  }
  if (
    lower.includes("сэнс") ||
    lower.includes("dryer") ||
    lower.includes("эргэдэг") ||
    lower.includes("хошуутай") ||
    lower.includes("аялалын сет")
  ) {
    return "blow-dryers";
  }
  return "irons-curlers";
}

function inferFinishNote(collectionKey, brand, name) {
  const lower = String(name || "").normalize("NFKC").toLowerCase();
  if (collectionKey === "air-stylers") {
    if (lower.includes("dreame") || lower.includes("bldc") || lower.includes("supersonic")) {
      return "Өндөр хурдны BLDC мотор · Үсийг гэмтээхгүй ухаалаг дулаан хяналттай салон үлээлт";
    }
    return "Олон үйлдэлт агаарын урсгал · Нэг төхөөрөмжөөр шулуун, долгио, эзлэхүүнтэй хэлбэржүүлэлт";
  }
  if (collectionKey === "blow-dryers") {
    return "Ионжуулсан зөөлөн агаарын урсгал · Хурдан хатааж торгон гялбаа өгнө";
  }
  if (collectionKey === "hair-care") {
    return "Италийн салоны жортой кератин, тэжээлийн цогц арчилгаа";
  }
  if (collectionKey === "cases-accessories") {
    return "Стайлер болон хошуунуудыг аялал, гэртээ нямбай хадгалах тансаг дагалдах хэрэгсэл";
  }
  if (collectionKey === "winter-drop") {
    return "Улирлын тусгай 50% хямдралтай, дулаан хөнгөн өвлийн гадуур хувцас";
  }
  return `${brand} мэргэжлийн цуврал · Жигд халалт ба удаан тогтоцтой хэлбэржүүлэлт`;
}

function inferSpecBadge(collectionKey, name) {
  const lower = String(name || "").normalize("NFKC").toLowerCase();
  if (lower.includes("bldc") || lower.includes("dreame")) return "BLDC High-Speed";
  if (lower.includes("9 үйлдэл")) return "9-in-1 Multi";
  if (lower.includes("7in1") || lower.includes("7 in 1")) return "7-in-1 Multi";
  if (lower.includes("6 үйлдэл") || lower.includes("6 in")) return "6-in-1 Multi";
  if (lower.includes("5 хошуу") || lower.includes("5 in 1")) return "5-in-1 Multi";
  if (collectionKey === "hair-care") return "Salon Keratin";
  if (collectionKey === "winter-drop") return "Winter -50%";
  if (collectionKey === "cases-accessories") return "Atelier Case";
  if (collectionKey === "blow-dryers") return "Ionic Airflow";
  return "Pro Salon Tool";
}

async function run() {
  console.log(`[import] Fetching Muzu Collection (${DOMAIN}, shop #${SHOP_ID})...`);
  const shopRes = await fetch(
    `https://api.zochil.io/v3/storefront/shops/by-domain/${DOMAIN}`,
    { signal: AbortSignal.timeout(20000) }
  ).then((r) => r.json());

  const shop = shopRes?.data?.shop;
  if (!shop) throw new Error("Failed to load muzu.mn shop metadata");

  const categories = flattenCategories(shopRes?.data?.categories || []);
  const catIndex = buildCategoryIndex(categories);

  let page = 1;
  const rawProducts = [];
  while (page <= 40) {
    const r = await fetch(
      `https://api.zochil.io/v3/storefront/products/by-shop/${SHOP_ID}?page=${page}&limit=100`,
      { signal: AbortSignal.timeout(20000) }
    ).then((x) => x.json());
    const list = r?.data || [];
    if (!Array.isArray(list) || list.length === 0) break;
    rawProducts.push(...list);
    if (list.length < 20) break;
    page++;
  }

  console.log(`[import] Fetched ${rawProducts.length} live products across ${page} pages.`);

  const products = rawProducts.map((p) => {
    const id = Number(p.id);
    const price = Math.round(Number(p.price || 0));
    const rawSale = p.sale_price ?? p.sale_discount_price ?? p.sale_campaign_price ?? null;
    const salePrice =
      rawSale !== null && Number(rawSale) > 0 && Number(rawSale) < price
        ? Math.round(Number(rawSale))
        : null;
    const discountPercent =
      salePrice !== null ? Math.round(((price - salePrice) / price) * 100) : null;

    const images = parseImages(p.images);
    const categoryIds =
      Array.isArray(p.category_ids) && p.category_ids.length > 0
        ? p.category_ids.map(Number).filter((x) => x > 0)
        : p.category_id
          ? [Number(p.category_id)]
          : [326347];

    const primaryCatId = categoryIds[0] ?? 326347;
    const catInfo = catIndex.get(primaryCatId);

    const cleanName = String(p.name || "").normalize("NFKC").replace(/\s+/g, " ").trim();
    const brand = inferBrand(categoryIds, cleanName);
    const collectionKey = classifyCollection(categoryIds, cleanName, price);
    const finishNote = inferFinishNote(collectionKey, brand, cleanName);
    const rawShort = cleanHtmlToText(p.short_description || "");
    const rawDesc = cleanHtmlToText(p.description || "");

    return {
      id,
      slug: slugify(cleanName, id),
      name: cleanName,
      sku: String(p.sku || `MZ-${id}`).trim(),
      brand,
      categoryId: primaryCatId,
      categoryIds,
      categoryName: catInfo?.name || brand,
      collectionKey,
      finishNote,
      specBadge: inferSpecBadge(collectionKey, cleanName),
      price,
      salePrice,
      discountPercent,
      currency: "MNT",
      images,
      shortDescription: rawShort || finishNote,
      description: rawDesc || rawShort || finishNote,
      options: parseOptions(p.options),
      isFeatured:
        Boolean(p.featured) ||
        [1003980, 1003988, 1003986, 1003984, 927831, 984816, 963369, 889831, 996364].includes(id),
      isOnSale: salePrice !== null,
      createdAt: p.created_at || new Date().toISOString(),
      updatedAt: p.updated_at || new Date().toISOString(),
    };
  });

  const bankInfo = Array.isArray(shop.qpay2_bank) && shop.qpay2_bank[0] ? shop.qpay2_bank[0] : null;

  const catalog = {
    importedAt: new Date().toISOString(),
    sourceDomain: DOMAIN,
    sourceShopId: SHOP_ID,
    shop: {
      name: "Muzu Collection",
      companyName: "Muzu Collection",
      taglineMn: "Чанартай сонголт · Найдвартай үйлчилгээ · Таны гоо сайхны сонголт",
      description:
        "DREAME, ENZO Professional, WAJD Luxury, VGR, DSP, IPARAH өндөр хурдны стайлер болон Pallamina үс арчилгааны албан ёсны гоо сайхны ателье.",
      logo: "/images/muzu-logo.jpg",
      remoteLogo: shop.logo || null,
      phone: String(shop.phone || "99149781").trim(),
      email: String(shop.email || "mmuzu2004@gmail.com").trim(),
      address:
        "Төмөр замын вокзалын тойргоор хойшоо эргээд хуучнаар Варете чуулгын уулзварын зүүн урд талын Сэлэнгэ худалдааны төвтэй хүрэн байр · Премиум 2 апартмент 10 байр, баруун урд хаалгаар 2 давхар (Ирэхээсээ өмнө заавал залгах: 9914-9781)",
      facebookUrl: shop.facebook_url || "https://www.facebook.com/Muzustore.999/",
      instagramUrl: shop.instagram_url || "https://www.instagram.com/muzu_collection/",
      termsOfService: cleanHtmlToText(shop.terms_of_service || ""),
      freeDeliveryThresholdMnt: 250000,
      hasQpayReference: Boolean(shop.has_qpay),
      bankTransfer: {
        bankName: "Голомт Банк",
        bankCode: String(bankInfo?.account_bank_code || "150000"),
        accountNumber: String(bankInfo?.account_number || "2909014424"),
        accountName: String(bankInfo?.account_name || "Даваадорж Мөнхчимэг"),
      },
    },
    categories,
    products,
  };

  const outDir = path.join(process.cwd(), "src", "data");
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "catalog.json");
  fs.writeFileSync(outPath, JSON.stringify(catalog, null, 2), "utf8");

  const missingImages = products.filter((p) => p.images.length === 0).length;
  const byCol = {};
  for (const p of products) {
    byCol[p.collectionKey] = (byCol[p.collectionKey] || 0) + 1;
  }
  console.log(
    `[import] Wrote ${products.length} products (${categories.length} categories, missingImages=${missingImages}) -> ${outPath}`
  );
  console.log("[import] Collection breakdown:", byCol);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
