import { NextResponse } from "next/server";
import { desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { products, reviews } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const data = await req.json().catch(() => null);
    const slug = typeof data?.slug === "string" ? data.slug.trim() : "";
    const author = typeof data?.author === "string" ? data.author.trim() : "";
    const rating = Number(data?.rating);
    const title = typeof data?.title === "string" ? data.title.trim().slice(0, 90) : "";
    const body = typeof data?.body === "string" ? data.body.trim() : "";

    if (!slug || author.length < 2 || author.length > 40) {
      return NextResponse.json(
        { error: "Merci d’indiquer un nom valide (2 à 40 caractères)." },
        { status: 400 }
      );
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json({ error: "Note invalide." }, { status: 400 });
    }
    if (body.length < 5 || body.length > 800) {
      return NextResponse.json(
        { error: "Votre avis doit compter entre 5 et 800 caractères." },
        { status: 400 }
      );
    }

    const rows = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
    const product = rows[0];
    if (!product) {
      return NextResponse.json({ error: "Produit introuvable." }, { status: 404 });
    }

    await db
      .insert(reviews)
      .values({
        productId: product.id,
        author: author.slice(0, 40),
        rating,
        title,
        body: body.slice(0, 800),
      });

    const [agg] = await db
      .select({
        avg: sql<number>`round(avg(${reviews.rating})::numeric, 1)`,
        cnt: sql<number>`count(${reviews.id})::int`,
      })
      .from(reviews)
      .where(eq(reviews.productId, product.id));

    await db
      .update(products)
      .set({
        rating: Math.round(Number(agg?.avg ?? 0) * 10) / 10,
        reviewCount: Number(agg?.cnt ?? 0),
      })
      .where(eq(products.id, product.id));

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("POST /api/reviews failed:", err);
    return NextResponse.json({ error: "Impossible d’enregistrer l’avis." }, { status: 500 });
  }
}
