import { desc, inArray } from "drizzle-orm";
import { db } from "@/db";
import { products, productImages } from "@/db/schema";
import type { ProductWithImages } from "@/lib/types";
import BoutiqueGrid from "./BoutiqueGrid";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Boutique",
  description:
    "Toutes nos crêpes sucrées : nature, chocolat, Nutella, Céréla, vanille, banane… Filtrez par saveur et commandez en ligne.",
};

async function fetchAll(): Promise<ProductWithImages[]> {
  const rows = await db
    .select()
    .from(products)
    .orderBy(desc(products.featured), desc(products.rating));
  if (rows.length === 0) return [];
  const ids = rows.map((r) => r.id);
  const imgs = await db
    .select()
    .from(productImages)
    .where(inArray(productImages.productId, ids))
    .orderBy(productImages.position);
  const byProduct = new Map<number, ProductWithImages["images"]>();
  for (const img of imgs) {
    const list = byProduct.get(img.productId) ?? [];
    list.push(img);
    byProduct.set(img.productId, list);
  }
  return rows.map((r) => ({ ...r, images: byProduct.get(r.id) ?? [] }));
}

export default async function BoutiquePage() {
  const all = await fetchAll();
  const withImages = all.filter((p) => p.images.length > 0);
  return <BoutiqueGrid products={withImages} />;
}
