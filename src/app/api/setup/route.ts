import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { db, pool } from "@/db";
import { products } from "@/db/schema";
import { runSeed } from "@/db/seed-core";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Crée les tables si elles n'existent pas encore (opération sans danger,
// on peut la relancer autant de fois qu'on veut).
const DDL = `
CREATE TABLE IF NOT EXISTS products (
  id serial PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  tagline text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  price integer NOT NULL,
  size text NOT NULL DEFAULT '',
  serves text NOT NULL DEFAULT '',
  category text NOT NULL,
  category_label text NOT NULL DEFAULT '',
  featured boolean NOT NULL DEFAULT false,
  badge text NOT NULL DEFAULT '',
  rating real NOT NULL DEFAULT 0,
  review_count integer NOT NULL DEFAULT 0,
  ingredients text[] NOT NULL DEFAULT '{}',
  created_at timestamp NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS product_images (
  id serial PRIMARY KEY,
  product_id integer NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  url text NOT NULL,
  alt text NOT NULL DEFAULT '',
  position integer NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS product_images_product_idx ON product_images(product_id);
CREATE TABLE IF NOT EXISTS reviews (
  id serial PRIMARY KEY,
  product_id integer NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  author text NOT NULL,
  rating integer NOT NULL,
  title text NOT NULL DEFAULT '',
  body text NOT NULL DEFAULT '',
  created_at timestamp NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS reviews_product_idx ON reviews(product_id);
CREATE TABLE IF NOT EXISTS orders (
  id serial PRIMARY KEY,
  ref text NOT NULL UNIQUE,
  name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL DEFAULT '',
  address text NOT NULL DEFAULT '',
  commune text NOT NULL DEFAULT '',
  delivery_method text NOT NULL DEFAULT 'livraison',
  note text NOT NULL DEFAULT '',
  subtotal integer NOT NULL,
  delivery_fee integer NOT NULL DEFAULT 0,
  total integer NOT NULL,
  status text NOT NULL DEFAULT 'confirmee',
  created_at timestamp NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS order_items (
  id serial PRIMARY KEY,
  order_id integer NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_slug text NOT NULL,
  name text NOT NULL,
  size text NOT NULL DEFAULT '',
  price integer NOT NULL,
  qty integer NOT NULL
);
CREATE INDEX IF NOT EXISTS order_items_order_idx ON order_items(order_id);
`;

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const key = url.searchParams.get("key") ?? "";
    const force = url.searchParams.get("force") === "1";
    const expected = process.env.SETUP_SECRET ?? "olivera";

    if (key !== expected) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Clé manquante ou incorrecte. Ajoutez ?key=VOTRE_CLE à la fin de l’adresse.",
        },
        { status: 401 }
      );
    }

    // 1) Créer les tables (sans danger si elles existent déjà)
    await pool.query(DDL);

    // 2) Vérifier si la boutique est déjà remplie
    const existing = await db.select({ id: products.id }).from(products).limit(1);
    const alreadyFilled = existing.length > 0;

    if (alreadyFilled && !force) {
      return NextResponse.json({
        ok: true,
        message:
          "La boutique est déjà prête ✅ (tables créées, produits présents). Rien à refaire.",
        seeded: false,
      });
    }

    // 3) Remplir la boutique avec les crêpes, photos et avis
    const result = await runSeed(db);

    return NextResponse.json({
      ok: true,
      message: alreadyFilled
        ? "Boutique réinitialisée ✅"
        : "Boutique installée et remplie avec succès ✅",
      seeded: true,
      ...result,
    });
  } catch (err) {
    console.error("GET /api/setup failed:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Une erreur est survenue. Vérifiez que la base de données (DATABASE_URL) est bien connectée.",
        detail: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}
