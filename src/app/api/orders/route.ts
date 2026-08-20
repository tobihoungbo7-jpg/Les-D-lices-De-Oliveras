import { NextResponse } from "next/server";
import { inArray } from "drizzle-orm";
import { db } from "@/db";
import { orders, orderItems, products } from "@/db/schema";
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const data = await req.json().catch(() => null);
    const customer = data?.customer;
    const rawItems = data?.items;

    const name = typeof customer?.name === "string" ? customer.name.trim() : "";
    const phone = typeof customer?.phone === "string" ? customer.phone.trim() : "";
    const email = typeof customer?.email === "string" ? customer.email.trim() : "";
    const address = typeof customer?.address === "string" ? customer.address.trim() : "";
    const commune = typeof customer?.commune === "string" ? customer.commune.trim() : "";
    const note = typeof customer?.note === "string" ? customer.note.trim().slice(0, 300) : "";
    const method = customer?.deliveryMethod === "retrait" ? "retrait" : "livraison";

    if (name.length < 2) {
      return NextResponse.json({ error: "Merci d’indiquer votre nom." }, { status: 400 });
    }
    if (phone.replace(/\D/g, "").length < 8) {
      return NextResponse.json({ error: "Merci d’indiquer un numéro de téléphone valide." }, { status: 400 });
    }
    if (method === "livraison" && address.length < 5) {
      return NextResponse.json({ error: "Merci de préciser l’adresse de livraison." }, { status: 400 });
    }
    if (!Array.isArray(rawItems) || rawItems.length === 0 || rawItems.length > 25) {
      return NextResponse.json({ error: "Panier invalide." }, { status: 400 });
    }

    const slugs: string[] = [];
    const qtyBySlug = new Map<string, number>();
    for (const it of rawItems) {
      const slug = typeof it?.slug === "string" ? it.slug : "";
      const qty = Math.min(Math.max(Math.trunc(Number(it?.qty) || 0), 1), 30);
      if (!slug) continue;
      qtyBySlug.set(slug, (qtyBySlug.get(slug) ?? 0) + qty);
      if (!slugs.includes(slug)) slugs.push(slug);
    }
    if (slugs.length === 0) {
      return NextResponse.json({ error: "Panier vide." }, { status: 400 });
    }

    const found = await db
      .select()
      .from(products)
      .where(inArray(products.slug, slugs));
    const bySlug = new Map(found.map((p) => [p.slug, p]));

    let subtotal = 0;
    const itemsToInsert = [];
    for (const [slug, qty] of qtyBySlug) {
      const p = bySlug.get(slug);
      if (!p) {
        return NextResponse.json({ error: `Le produit « ${slug} » n’est plus disponible.` }, { status: 400 });
      }
      subtotal += p.price * qty;
      itemsToInsert.push({
        productSlug: p.slug,
        name: p.name,
        size: p.size,
        price: p.price,
        qty,
      });
    }

    const deliveryFee =
      method === "retrait" ? 0 : subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const total = subtotal + deliveryFee;

    const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const ref = `LD-${datePart}-${Math.floor(1000 + Math.random() * 9000)}`;

    const [order] = await db
      .insert(orders)
      .values({
        ref,
        name,
        phone,
        email,
        address: method === "retrait" ? "" : address,
        commune: method === "retrait" ? "Boutique" : commune,
        deliveryMethod: method,
        note,
        subtotal,
        deliveryFee,
        total,
        status: "confirmee",
      })
      .returning({ id: orders.id });

    for (const it of itemsToInsert) {
      await db.insert(orderItems).values({ orderId: order.id, ...it });
    }

    return NextResponse.json({ ok: true, ref }, { status: 201 });
  } catch (err) {
    console.error("POST /api/orders failed:", err);
    return NextResponse.json({ error: "Impossible de valider la commande." }, { status: 500 });
  }
}
