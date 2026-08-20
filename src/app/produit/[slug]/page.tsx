import Link from "next/link";
import { notFound } from "next/navigation";
import { desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { products, productImages, reviews as reviewsTable } from "@/db/schema";
import type { ProductWithImages } from "@/lib/types";
import { formatFcfa } from "@/lib/utils";
import ProductCard from "@/components/ProductCard";
import ShareButton from "@/components/ShareButton";
import Gallery from "./Gallery";
import BuyBox from "./BuyBox";
import ReviewsSection from "./ReviewsSection";

export const dynamic = "force-dynamic";

async function getProduct(slug: string): Promise<ProductWithImages | null> {
  const rows = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
  const product = rows[0];
  if (!product) return null;
  const imgs = await db
    .select()
    .from(productImages)
    .where(eq(productImages.productId, product.id))
    .orderBy(productImages.position);
  return { ...product, images: imgs };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return { title: "Produit introuvable" };
  return {
    title: `${p.name} — ${formatFcfa(p.price)}`,
    description: p.tagline || p.description.slice(0, 140),
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const revs = await db
    .select()
    .from(reviewsTable)
    .where(eq(reviewsTable.productId, product.id))
    .orderBy(desc(reviewsTable.createdAt));

  const relatedRows = await db
    .select()
    .from(products)
    .where(
      sql`${products.category} = ${product.category} AND ${products.id} != ${product.id}`
    )
    .limit(3);
  let related: ProductWithImages[] = [];
  if (relatedRows.length > 0) {
    const imgs = await db
      .select()
      .from(productImages)
      .where(
        sql`${productImages.productId} IN (${sql.join(
          relatedRows.map((r) => sql`${r.id}`),
          sql`, `
        )})`
      )
      .orderBy(productImages.position);
    const byProduct = new Map<number, ProductWithImages["images"]>();
    for (const img of imgs) {
      const list = byProduct.get(img.productId) ?? [];
      list.push(img);
      byProduct.set(img.productId, list);
    }
    related = relatedRows
      .map((r) => ({ ...r, images: byProduct.get(r.id) ?? [] }))
      .filter((r) => r.images.length > 0);
  }

  const paragraphs = product.description.split("\n\n").filter(Boolean);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav className="flex flex-wrap items-center gap-2 text-[13px] text-cocoa-400" aria-label="Fil d’Ariane">
          <Link href="/" className="transition hover:text-framboise-600">Accueil</Link>
          <span aria-hidden>/</span>
          <Link href="/boutique" className="transition hover:text-framboise-600">Boutique</Link>
          <span aria-hidden>/</span>
          <span className="font-medium text-cocoa-800">{product.name}</span>
        </nav>
        <ShareButton text={`Regardez ${product.name} — ${formatFcfa(product.price)} chez Les Délices de Olivera 👌`} />
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="animate-rise">
          <Gallery
            images={product.images.map((i) => ({ url: i.url, alt: i.alt }))}
            badge={product.badge || undefined}
          />
        </div>

        <div className="animate-rise-lg" style={{ animationDelay: "120ms" }}>
          <span className="text-xs font-semibold tracking-[0.24em] text-caramel-600 uppercase">
            {product.categoryLabel}
          </span>
          <h1 className="mt-2 font-display text-4xl leading-tight font-semibold text-cocoa-900 sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-3 font-display text-xl text-cocoa-500 italic">{product.tagline}</p>

          {product.tagline && (
            <p className="mt-4 leading-relaxed text-cocoa-600">
              {paragraphs[0]}
            </p>
          )}

          <BuyBox
            rating={product.rating}
            reviewCount={product.reviewCount}
            data={{
              slug: product.slug,
              name: product.name,
              size: product.size,
              serves: product.serves,
              price: product.price,
              image: product.images[0]?.url ?? "/images/hero.jpg",
            }}
          />
        </div>
      </div>

      {paragraphs.length > 1 && (
        <section className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="font-display text-3xl font-semibold text-cocoa-900">
              La recette, <em className="text-caramel-600 italic">sans secret</em>
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-cocoa-600">
              {paragraphs.slice(1).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-cocoa-900/10 bg-cream-100/60 p-7">
            <h3 className="text-xs font-semibold tracking-[0.24em] text-caramel-600 uppercase">
              Ingrédients
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {product.ingredients.map((ing) => (
                <li
                  key={ing}
                  className="rounded-full border border-cocoa-900/15 bg-cream-50 px-4 py-2 text-sm text-cocoa-700"
                >
                  {ing}
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-cocoa-900/10 pt-5 text-sm text-cocoa-500">
              <p>
                <strong className="text-cocoa-800">Format :</strong> {product.size}
              </p>
              <p className="mt-1">
                <strong className="text-cocoa-800">Convient à :</strong> {product.serves}
              </p>
              <p className="mt-1">
                <strong className="text-cocoa-800">Préparation :</strong> cuite à la commande le jour
                même
              </p>
            </div>
          </div>
        </section>
      )}

      <ReviewsSection
        slug={product.slug}
        productName={product.name}
        rating={product.rating}
        reviewCount={product.reviewCount}
        initialReviews={revs.map((r) => ({
          id: r.id,
          author: r.author,
          rating: r.rating,
          title: r.title,
          body: r.body,
          date: r.createdAt.toISOString(),
        }))}
      />

      {related.length > 0 && (
        <section className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-semibold text-cocoa-900 sm:text-4xl">
              Vous aimerez <em className="text-caramel-600 italic">aussi</em>
            </h2>
            <Link
              href="/boutique"
              className="text-sm font-semibold text-cocoa-800 transition hover:text-framboise-600"
            >
              Toute la boutique →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
