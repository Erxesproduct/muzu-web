import React from "react";
import { getAllProducts } from "@/lib/catalog";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export const metadata = {
  title: "Цуглуулга",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ collection?: string; brand?: string; q?: string; sale?: string }>;
}) {
  const params = await searchParams;
  const products = getAllProducts();

  return (
    <ShopCatalogClient
      products={products}
      initialCollection={params.collection}
      initialBrand={params.brand}
      initialQuery={params.q}
      initialSaleOnly={params.sale === "1" || params.sale === "true"}
    />
  );
}
