export type CollectionKey =
  | "air-stylers"
  | "blow-dryers"
  | "irons-curlers"
  | "hair-care"
  | "cases-accessories"
  | "winter-drop";

export interface CategoryNode {
  id: number;
  name: string;
  parentId: number | null;
  level: number;
  children: CategoryNode[];
}

export interface ProductOption {
  name: string;
  values: string[];
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  sku: string;
  brand: string;
  categoryId: number;
  categoryIds: number[];
  categoryName: string;
  collectionKey: CollectionKey;
  finishNote: string;
  specBadge: string;
  price: number;
  salePrice: number | null;
  discountPercent: number | null;
  currency: "MNT";
  images: string[];
  shortDescription: string;
  description: string;
  options: ProductOption[];
  isFeatured: boolean;
  isOnSale: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ShopMeta {
  name: string;
  companyName: string;
  taglineMn: string;
  description: string;
  logo: string;
  remoteLogo: string | null;
  phone: string;
  email: string;
  address: string;
  facebookUrl: string;
  instagramUrl: string;
  termsOfService: string;
  freeDeliveryThresholdMnt: number;
  hasQpayReference: boolean;
  bankTransfer: {
    bankName: string;
    bankCode: string;
    accountNumber: string;
    accountName: string;
  };
}

export interface CatalogData {
  importedAt: string;
  sourceDomain: string;
  sourceShopId: number;
  shop: ShopMeta;
  categories: CategoryNode[];
  products: Product[];
}

export interface CartItem {
  productId: number;
  slug: string;
  name: string;
  sku: string;
  brand: string;
  image: string;
  unitPrice: number;
  originalPrice: number;
  quantity: number;
  selectedOption?: string;
  categoryName: string;
  specBadge: string;
}

export type DeliveryZoneCode =
  | "ub_express_delivery"
  | "aimag_intercity"
  | "pickup_premium2_showroom";
export type PaymentMethodCode = "qpay" | "bank_transfer";
export type EbarimtType = "individual" | "organization";
export type OrderStatusCode =
  | "pending_payment"
  | "payment_verified"
  | "quality_checked"
  | "packed_atelier"
  | "in_delivery"
  | "delivered"
  | "cancelled";

export interface QPayBankLink {
  name: string;
  description: string;
  link: string;
}

export interface QPayInvoicePreview {
  invoiceId: string;
  mode: "live" | "architecture_preview";
  merchantInvoiceCode: string;
  amountMnt: number;
  qrText: string;
  qrImageUrl: string | null;
  deepLinks: QPayBankLink[];
  status: "pending" | "paid" | "expired";
  createdAt: string;
}

export interface EbarimtReceiptPreview {
  receiptId: string;
  mode: "live" | "architecture_preview";
  type: EbarimtType;
  companyRegister?: string;
  companyName?: string;
  ddtd: string;
  lotteryNumber: string | null;
  qrData: string;
  totalAmountMnt: number;
  vatAmountMnt: number;
  issuedAt: string;
  status: "issued" | "pending_posapi_config";
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  status: OrderStatusCode;
  customer: {
    fullName: string;
    phone: string;
    email: string;
    city: string;
    district: string;
    addressLine: string;
    notes?: string;
  };
  items: CartItem[];
  subtotalMnt: number;
  deliveryZone: DeliveryZoneCode;
  deliveryZoneLabel: string;
  deliveryFeeMnt: number;
  freeDeliveryApplied: boolean;
  totalMnt: number;
  paymentMethod: PaymentMethodCode;
  qpayInvoice?: QPayInvoicePreview;
  ebarimt: EbarimtReceiptPreview;
}
