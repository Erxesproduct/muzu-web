import type { DeliveryZoneCode, OrderStatusCode } from "@/lib/types";

export const FREE_DELIVERY_THRESHOLD_MNT = 250000;

export interface DeliveryZoneConfig {
  code: DeliveryZoneCode;
  nameMn: string;
  baseFeeMnt: number;
  estimatedTimeMn: string;
  coverageMn: string;
  districts: string[];
}

export const DELIVERY_ZONES: DeliveryZoneConfig[] = [
  {
    code: "ub_express_delivery",
    nameMn: "Улаанбаатар хот (Шуурхай хүргэлт)",
    baseFeeMnt: 8000,
    estimatedTimeMn: "Баталгаажсанаас хойш 3–24 цагийн дотор хүргэнэ",
    coverageMn:
      "250,000₮-с дээш захиалгад ҮНЭГҮЙ хүргэнэ. 250,000₮-с доош дүнд хотын хүргэлтийн төлбөр 8,000₮.",
    districts: [
      "Баянгол дүүрэг",
      "Хан-Уул дүүрэг",
      "Сүхбаатар дүүрэг",
      "Чингэлтэй дүүрэг",
      "Баянзүрх дүүрэг",
      "Сонгинохайрхан дүүрэг",
    ],
  },
  {
    code: "aimag_intercity",
    nameMn: "Орон нутаг (Унаанд тавьж өгөх)",
    baseFeeMnt: 15000,
    estimatedTimeMn: "24–48 цагийн дотор орон нутгийн унаанд найдвартай савлаж өгнө",
    coverageMn:
      "21 аймаг руу цохилтоос хамгаалсан хайрцагт нямбай баглаж орон нутгийн унаанд хүлээлгэн өгнө.",
    districts: [
      "Дархан-Уул аймаг",
      "Орхон (Эрдэнэт)",
      "Өмнөговь аймаг",
      "Дорнод аймаг",
      "Хөвсгөл аймаг",
      "Бусад аймаг",
    ],
  },
  {
    code: "pickup_premium2_showroom",
    nameMn: "Премиум 2 Шоурум · 10 байр 2 давхар (Өөрөө авах)",
    baseFeeMnt: 0,
    estimatedTimeMn: "Ирэхээсээ өмнө 9914-9781 дугаарт заавал залгах",
    coverageMn:
      "Төмөр замын вокзалын тойргоор хойшоо эргээд хуучнаар Варете чуулгын уулзварын зүүн урд Сэлэнгэ худалдааны төвтэй хүрэн байр, Премиум 2 апартмент 10 байр баруун урд хаалгаар 2 давхар (0₮).",
    districts: ["Баянгол дүүрэг · Премиум 2 апартмент 10 байр"],
  },
];

export function getDeliveryZone(code: DeliveryZoneCode): DeliveryZoneConfig {
  return DELIVERY_ZONES.find((z) => z.code === code) ?? DELIVERY_ZONES[0];
}

export function calculateDeliveryFee(
  zoneCode: DeliveryZoneCode,
  subtotalMnt: number
): {
  feeMnt: number;
  freeDeliveryApplied: boolean;
} {
  const zone = getDeliveryZone(zoneCode);
  if (zone.baseFeeMnt === 0) {
    return { feeMnt: 0, freeDeliveryApplied: true };
  }
  if (zoneCode === "ub_express_delivery" && subtotalMnt >= FREE_DELIVERY_THRESHOLD_MNT) {
    return { feeMnt: 0, freeDeliveryApplied: true };
  }
  return { feeMnt: zone.baseFeeMnt, freeDeliveryApplied: false };
}

export interface OrderStatusMeta {
  code: OrderStatusCode;
  stepIndex: number;
  labelMn: string;
  descriptionMn: string;
}

export const ORDER_STATUS_FLOW: OrderStatusMeta[] = [
  {
    code: "pending_payment",
    stepIndex: 1,
    labelMn: "Төлбөр хүлээгдэж буй",
    descriptionMn: "QPay эсвэл Голомт Банк шилжүүлэг баталгаажсанаар захиалга идэвхжинэ.",
  },
  {
    code: "payment_verified",
    stepIndex: 2,
    labelMn: "Төлбөр баталгаажсан",
    descriptionMn: "Төлбөр амжилттай орлоо. Захиалгын бэлтгэл эхэллээ.",
  },
  {
    code: "quality_checked",
    stepIndex: 3,
    labelMn: "Чанарын шалгалт хийгдсэн",
    descriptionMn: "Цахилгаан хэрэгслийн ажиллагаа, хошуу болон иж бүрдлийг шалгаж баталгаажууллаа.",
  },
  {
    code: "packed_atelier",
    stepIndex: 4,
    labelMn: "Ателье савлагаа бэлэн",
    descriptionMn: "Хамгаалалттай хайрцагт баглаж, eBarimt баримттай хамт хүргэлтэд бэлтгэлээ.",
  },
  {
    code: "in_delivery",
    stepIndex: 5,
    labelMn: "Хүргэлтэд гарсан",
    descriptionMn: "Хүргэлтийн жолооч замдаа гарлаа (хүргэлтэд гарсан захиалгыг цуцлах боломжгүй).",
  },
  {
    code: "delivered",
    stepIndex: 6,
    labelMn: "Хүргэгдсэн",
    descriptionMn: "Захиалга амжилттай хүлээлгэн өглөө. Muzu Collection-ийг сонгосонд баярлалаа!",
  },
  {
    code: "cancelled",
    stepIndex: 0,
    labelMn: "Цуцлагдсан",
    descriptionMn: "Захиалга цуцлагдсан.",
  },
];

export function getOrderStatusMeta(code: OrderStatusCode): OrderStatusMeta {
  return ORDER_STATUS_FLOW.find((s) => s.code === code) ?? ORDER_STATUS_FLOW[0];
}

export function generateOrderNumber(): string {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate()
  ).padStart(2, "0")}`;
  return `MZ-${ymd}-${Math.floor(1000 + Math.random() * 9000)}`;
}
