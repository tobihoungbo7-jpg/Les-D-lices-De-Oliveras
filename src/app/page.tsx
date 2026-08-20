import Link from "next/link";
import { desc, inArray } from "drizzle-orm";
import { db } from "@/db";
import { products, productImages } from "@/db/schema";
import type { ProductWithImages } from "@/lib/types";
import { CATEGORIES, formatFcfa } from "@/lib/utils";
import ProductCard from "@/components/ProductCard";
import QRCommander from "@/components/QRCommander";
import Marquee from "@/components/Marquee";
import Stars from "@/components/Stars";
import {
  IconArrow,
  IconCash,
  IconFlame,
  IconPhone,
  IconSparkle,
  IconStar,
  IconTruck,
} from "@/components/Icons";

export const dynamic = "force-dynamic";

async function fetchProducts(): Promise<ProductWithImages[]> {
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

const CARTE_SLUGS = [
  "nature-5",
  "nature-10",
  "chocolat-7",
  "chocolat-10",
  "nutella-7",
  "nutella-10",
  "cere-la-10",
  "cere-la-deluxe",
];

const TESTIMONIALS = [
  {
    quote:
      "Les crêpes Nutella sont arrivées tièdes, emballage impeccable. Toute la famille a refait une commande le soir même.",
    author: "Affoué K.",
    place: "Tazibouo",
    rating: 5,
  },
  {
    quote:
      "On a commandé 40 crêpes pour un bureau. Tout le monde en redemande — le chef est vite devenu un habitué.",
    author: "Konan B.",
    place: "Kennedy",
    rating: 5,
  },
  {
    quote:
      "Le Céréla, c’est un trésor. Croquant, doré, exactement comme celui qu’on préparait à la maison.",
    author: "Aya S.",
    place: "Lobia",
    rating: 4,
  },
];

const STEPS = [
  {
    n: "01",
    title: "Choisissez vos saveurs",
    text: "Nature, chocolat, Nutella, Céréla… composez vos coffrets en ligne en moins de deux minutes.",
  },
  {
    n: "02",
    title: "On cuit à la commande",
    text: "Chaque crêpe est tournée sur la crêpière le jour même, avec des produits frais et une vraie main généreuse.",
  },
  {
    n: "03",
    title: "Livraison ou retrait",
    text: "Livrées en ~2h partout à Daloa, ou à retirer en 30 min. Paiement à la commande par Wave, Orange Money ou MTN MoMo pour lancer la préparation.",
  },
];

export default async function HomePage() {
  const all = await fetchProducts();
  const best = all.filter((p) => p.featured).slice(0, 8);
  const events = all.filter((p) => p.category === "evenement").slice(0, 2);
  const carte = CARTE_SLUGS.map((s) => all.find((p) => p.slug === s)).filter(
    (p): p is ProductWithImages => Boolean(p)
  );

  return (
    <>
      {/* ——— Hero ——— */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -right-40 h-[520px] w-[520px] rounded-full bg-caramel-200/50 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-framboise-100/60 blur-3xl"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pt-12 pb-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pt-16 lg:pb-24">
          <div className="relative">
            <p
              className="flex animate-rise items-center gap-2 text-xs font-semibold tracking-[0.3em] text-framboise-600 uppercase"
              style={{ animationDelay: "60ms" }}
            >
              <IconSparkle className="h-3.5 w-3.5" />
              Pâtisserie crêpe · Daloa, Côte d’Ivoire
            </p>
            <h1
              className="mt-5 animate-rise font-display text-[3.2rem] leading-[0.98] font-semibold text-cocoa-900 sm:text-7xl lg:text-[5.2rem]"
              style={{ animationDelay: "160ms" }}
            >
              La crêpe,
              <br />
              <em className="font-medium text-caramel-600 italic">
                toutes les saveurs<span className="text-framboise-500">.</span>
              </em>
            </h1>
            <p
              className="mt-6 max-w-lg animate-rise text-lg leading-relaxed text-cocoa-500"
              style={{ animationDelay: "260ms" }}
            >
              Nature au lait, chocolat fondant, Nutella généreuse, Céréla dorée… Nos crêpes sucrées
              sont cuites à la commande et livrées partout à Daloa — pour vous, vos proches et vos
              événements.
            </p>
            <div
              className="mt-8 flex animate-rise flex-wrap items-center gap-3.5"
              style={{ animationDelay: "360ms" }}
            >
              <Link
                href="/boutique"
                className="group inline-flex items-center gap-2.5 rounded-full bg-framboise-500 px-7 py-4 text-sm font-semibold tracking-wide text-cream-50 shadow-[0_18px_35px_-12px_rgba(194,40,93,0.55)] transition hover:bg-cocoa-900"
              >
                Commander mes crêpes
                <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/#evenements"
                className="inline-flex items-center gap-2 rounded-full border border-cocoa-900/25 px-6 py-4 text-sm font-semibold text-cocoa-800 transition hover:border-framboise-500 hover:text-framboise-600"
              >
                Coffrets événements
              </Link>
            </div>

            <dl
              className="mt-10 grid animate-rise max-w-lg grid-cols-1 gap-4 sm:grid-cols-3"
              style={{ animationDelay: "460ms" }}
            >
              {[
                { icon: <IconFlame className="h-5 w-5" />, label: "Cuites le jour même" },
                { icon: <IconTruck className="h-5 w-5" />, label: "Livraison ~2h à Daloa" },
                { icon: <IconCash className="h-5 w-5" />, label: "Paiement à la commande" },
              ].map((t) => (
                <div
                  key={t.label}
                  className="flex items-center gap-2.5 rounded-xl border border-cocoa-900/10 bg-cream-100/70 px-3.5 py-3"
                >
                  <span className="text-caramel-600">{t.icon}</span>
                  <dt className="sr-only">{t.label}</dt>
                  <dd className="text-[13px] leading-tight font-medium text-cocoa-700">{t.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              aria-hidden
              className="absolute -inset-4 rounded-t-full rounded-b-[40px] border-2 border-dashed border-caramel-400/50"
            />
            <div className="relative animate-rise-lg overflow-hidden rounded-t-full rounded-b-[32px] shadow-[0_40px_80px_-30px_rgba(42,24,16,0.5)]">
              <img
                src="/images/hero.jpg"
                alt="Copeau de crêpes sucrées nappées de chocolat"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cocoa-950/25 via-transparent to-transparent" />
            </div>

            <div className="absolute -left-6 top-1/3 hidden animate-floaty sm:block">
              <div className="flex items-center gap-3 rounded-xl border border-cocoa-900/10 bg-cream-50 p-3 pr-5 shadow-[0_20px_40px_-18px_rgba(42,24,16,0.45)]">
                <img
                  src="/images/nutella.jpg"
                  alt=""
                  className="h-14 w-14 rounded-lg object-cover"
                />
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-caramel-600 uppercase">
                    Le préféré
                  </p>
                  <p className="font-display text-lg leading-tight font-semibold text-cocoa-900">
                    7 crêpes Nutella
                  </p>
                  <p className="text-sm font-semibold text-framboise-600">{formatFcfa(2000)}</p>
                </div>
              </div>
            </div>

            <div className="absolute -right-3 bottom-10 hidden animate-floaty-slow sm:block">
              <div className="rounded-xl border border-cocoa-900/10 bg-cream-50 px-5 py-3.5 text-center shadow-[0_20px_40px_-18px_rgba(42,24,16,0.45)]">
                <div className="flex items-center justify-center gap-1 text-caramel-500">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <IconStar key={i} className="h-4 w-4" />
                  ))}
                </div>
                <p className="mt-1 font-display text-xl font-semibold text-cocoa-900">
                  4,8<span className="text-sm text-cocoa-400"> / 5</span>
                </p>
                <p className="text-[11px] tracking-[0.14em] text-cocoa-400 uppercase">
                  +300 avis gourmands
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee
        items={[
          "Crêpes Nature",
          "Chocolat",
          "Nutella",
          "Céréla",
          "Vanille & Lait",
          "Banane Caramel",
          "Coffrets Mixtes",
          "Événements & Bureaux",
        ]}
      />

      {/* ——— Saveurs / featured collections ——— */}
      <section id="saveurs" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.3em] text-framboise-600 uppercase">
              <IconSparkle className="h-3.5 w-3.5" /> Nos saveurs
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-cocoa-900 sm:text-5xl">
              Un parfum <em className="text-caramel-600 italic">pour chaque envie</em>
            </h2>
          </div>
          <Link
            href="/boutique"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-cocoa-800 transition hover:text-framboise-600"
          >
            Toute la boutique
            <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {CATEGORIES.map((cat, i) => (
            <Link
              key={cat.slug}
              href={`/boutique?cat=${cat.slug}`}
              className="group relative overflow-hidden rounded-xl bg-cocoa-900"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <img
                src={cat.image}
                alt={cat.label}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover opacity-90 transition-all duration-700 ease-out group-hover:scale-[1.08] group-hover:opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cocoa-950/95 via-cocoa-950/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <h3 className="font-display text-2xl font-semibold text-cream-50">{cat.label}</h3>
                <p className="mt-1 hidden text-[13px] leading-snug text-cream-100/70 sm:block">
                  {cat.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-caramel-300 uppercase">
                  Découvrir
                  <IconArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ——— Best sellers ——— */}
      <section className="bg-cream-100/70 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.3em] text-framboise-600 uppercase">
                <IconFlame className="h-4 w-4" /> Best-sellers
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-cocoa-900 sm:text-5xl">
                Les coffrets <em className="text-caramel-600 italic">qu’on se dispute</em>
              </h2>
            </div>
            <p className="max-w-xs text-sm text-cocoa-500">
              Ce qui part le plus vite, cuis ce matin. Commandez avant la fin de journée pour une
              livraison le jour même.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {best.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ——— Steps ——— */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-framboise-600 uppercase">
            Comment ça marche
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-cocoa-900 sm:text-5xl">
            De la crêpière <em className="text-caramel-600 italic">à votre table</em>
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className="group relative overflow-hidden rounded-xl border border-cocoa-900/10 bg-cream-50 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-caramel-400/70 hover:shadow-[0_24px_45px_-20px_rgba(42,24,16,0.35)]"
            >
              <span className="font-display text-6xl font-semibold text-cream-200 transition-colors duration-300 group-hover:text-caramel-200">
                {s.n}
              </span>
              <h3 className="mt-3 font-display text-2xl font-semibold text-cocoa-900">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-cocoa-500">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ——— Événements ——— */}
      <section id="evenements" className="scroll-mt-16 bg-cocoa-950 py-16 text-cream-100 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.3em] text-caramel-300 uppercase">
              <IconSparkle className="h-3.5 w-3.5" /> Événements & grands formats
            </p>
            <h2 className="mt-3 font-display text-4xl leading-tight font-semibold text-cream-50 sm:text-5xl">
              Anniversaires, bureaux,
              <br />
              <em className="text-framboise-300 italic">mariages, kermesses…</em>
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-cream-100/70">
              Nos grands formats se glissent dans tous vos moments. Choisissez les saveurs, on s’occupe
              de la cuisson, de l’emballage et de la ponctualité. Commande possible par téléphone,
              jusqu’à la veille.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Anniversaire", "Bureau", "Mariage", "Kermesse", "École", "Famille"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-cream-50/20 px-4 py-1.5 text-[13px] text-cream-100/80"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="tel:0710056994"
                className="inline-flex items-center gap-2.5 rounded-full bg-caramel-400 px-7 py-4 text-sm font-semibold text-cocoa-950 transition hover:bg-cream-50"
              >
                <IconPhone className="h-4 w-4" /> 0 710 056 994
              </a>
              <Link
                href="/boutique?cat=evenement"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cream-100 underline decoration-caramel-400 underline-offset-4 transition hover:text-caramel-300"
              >
                Voir les coffrets événements →
              </Link>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {events.map((p) => (
              <ProductCard key={p.id} product={p} dark />
            ))}
          </div>
        </div>
      </section>

      {/* ——— La carte ——— */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 left-1/2 h-72 w-[700px] -translate-x-1/2 rounded-full bg-caramel-100/70 blur-3xl"
        />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-[28px] border-2 border-cocoa-900/85 bg-cream-50 p-7 shadow-[0_35px_70px_-30px_rgba(42,24,16,0.4)] sm:p-12">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.34em] text-framboise-600 uppercase">
                Chez Olivera
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold text-cocoa-900 sm:text-5xl">
                La <em className="text-caramel-600 italic">carte</em>
              </h2>
              <p className="mt-2 text-sm text-cocoa-400">Crêpes sucrées · prix nets, taxes incluses</p>
              <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-framboise-400 to-transparent" />
            </div>

            <div className="mt-8 grid gap-x-12 gap-y-1 sm:grid-cols-2">
              {carte.map((p) => (
                <Link
                  key={p.slug}
                  href={`/produit/${p.slug}`}
                  className="group flex items-baseline py-2.5"
                >
                  <span className="font-display text-lg text-cocoa-800 transition group-hover:text-framboise-600">
                    {p.name}
                  </span>
                  <span className="dot-leader" aria-hidden />
                  <span className="shrink-0 font-semibold text-caramel-700">
                    {formatFcfa(p.price)}
                  </span>
                </Link>
              ))}
            </div>

            <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-cocoa-500">
              <IconPhone className="h-4 w-4 text-framboise-500" />
              Commandez par téléphone au <strong className="text-cocoa-800">0 710 056 994</strong> — ou
              en ligne, en 2 minutes.
            </p>
          </div>
        </div>
      </section>

      {/* ——— Témoignages ——— */}
      <section className="bg-cream-100/70 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.3em] text-framboise-600 uppercase">
              Ils en redemandent
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-cocoa-900 sm:text-5xl">
              Des <em className="text-caramel-600 italic">bouchées</em> de bonheur
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.author}
                className="flex flex-col rounded-xl border border-cocoa-900/10 bg-cream-50 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_45px_-20px_rgba(42,24,16,0.3)]"
              >
                <Stars value={t.rating} sizeClass="h-4 w-4" />
                <blockquote className="mt-4 flex-1 font-display text-[1.35rem] leading-snug text-cocoa-800 italic">
                  « {t.quote} »
                </blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-semibold text-cocoa-900">{t.author}</span>
                  <span className="text-cocoa-400"> · {t.place}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ——— CTA ——— */}
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6">
        <div className="relative overflow-hidden rounded-[28px] bg-framboise-500 px-6 py-14 text-center sm:px-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-caramel-400/30 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -bottom-28 h-72 w-72 rounded-full bg-cocoa-950/25 blur-3xl"
          />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div className="text-center lg:text-left">
              <h2 className="font-display text-4xl font-semibold text-cream-50 sm:text-6xl">
                Une envie de crêpes<span className="italic"> ?</span>
              </h2>
              <p className="mx-auto mt-4 max-w-md text-cream-100/85 lg:mx-0">
                Commandez maintenant, on s’occupe du reste : cuisson du jour, emballage soigné et
                livraison jusqu’à chez vous.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3.5 lg:justify-start">
                <Link
                  href="/boutique"
                  className="inline-flex items-center gap-2.5 rounded-full bg-cream-50 px-7 py-4 text-sm font-semibold text-cocoa-900 transition hover:bg-cocoa-900 hover:text-cream-50"
                >
                  Voir la boutique <IconArrow className="h-4 w-4" />
                </Link>
                <a
                  href="tel:0710056994"
                  className="inline-flex items-center gap-2.5 rounded-full border border-cream-50/50 px-7 py-4 text-sm font-semibold text-cream-50 transition hover:bg-cream-50/10"
                >
                  <IconPhone className="h-4 w-4" /> 0 710 056 994
                </a>
              </div>
            </div>
            <QRCommander />
          </div>
        </div>
      </section>
    </>
  );
}
