import { NextResponse } from "next/server";
import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import { db } from "@/db";
import { products, productImages } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const cat = url.searchParams.get("cat");
    const featuredOnly = url.searchParams.get("featured") === "1";

    const conds = [];
    if (cat && cat !== "tous") conds.push(eq(products.category, cat));
    if (featuredOnly) conds.push(eq(products.featured, true));

    const rows = await db
      .select()
      .from(products)
      .where(conds.length > 0 ? and(...conds) : undefined)
      .orderBy(desc(products.featured), desc(products.rating), asc(products.id));

    const firstImages = new Map<number, string>();
    if (rows.length > 0) {
      const ids = rows.map((r) => r.id);
      const imgs = await db
        .select({ productId: productImages.productId, url: productImages.url })
        .from(productImages)
        .where(
          and(
            inArray(productImages.productId, ids),
            sql`${productImages.id} = (
              SELECT min(id) FROM product_images WHERE product_id = ${productImages.productId}
            )`
          )
        );
      for (const img of imgs) firstImages.set(img.productId, img.url);
    }

    return NextResponse.json(
      rows.map((r) => ({
        ...r,
        image: firstImages.get(r.id) ?? "/images/hero.jpg",
      }))
    );
  } catch (err) {
    console.error("GET /api/products failed:", err);
    return NextResponse.json({ error: "Impossible de charger les produits." }, { status: 500 });
  }
}
