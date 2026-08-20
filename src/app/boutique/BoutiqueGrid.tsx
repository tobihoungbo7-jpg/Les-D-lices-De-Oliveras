"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import type { ProductWithImages } from "@/lib/types";
import { SORT_OPTIONS, type SortValue } from "@/lib/utils";
import ProductCard from "@/components/ProductCard";
import { IconSparkle } from "@/components/Icons";

const CHIP_LABELS: Record<string, string> = {
  nature: "Nature & lait",
  chocolat: "Chocolat",
  nutella: "Nutella",
  "cere-la": "Céréla",
  vanille: "Vanille",
  banane: "Banane",
  mixtes: "Mixtes",
  evenement: "Événements",
};

function BoutiqueGridInner({ products }: { products: ProductWithImages[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [sort, setSort] = useState<SortValue>("reco");
  const [query, setQuery] = useState("");
  const catFromUrl = searchParams.get("cat") ?? "tous";

  useEffect(() => {
    setQuery("");
  }, [catFromUrl]);

  const setCat = (cat: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "tous") params.delete("cat");
    else params.set("cat", cat);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const filtered = useMemo(() => {
    let list = products;
    if (catFromUrl !== "tous") list = list.filter((p) => p.category === catFromUrl);
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.ingredients.some((i) => i.toLowerCase().includes(q))
      );
    }
    const sorted = [...list];
    switch (sort) {
      case "prix-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "prix-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "note":
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case "recent":
        sorted.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      default:
        sorted.sort(
          (a, b) =>
            Number(b.featured) - Number(a.featured) ||
            b.rating * b.reviewCount - a.rating * a.reviewCount
        );
    }
    return sorted;
  }, [products, catFromUrl, query, sort]);

  const chips = [
    { value: "tous", label: "Toutes les crêpes" },
    ...Object.entries(CHIP_LABELS).map(([value, label]) => ({ value, label })),
  ].filter((c) =>
    c.value === "tous" ? true : products.some((p) => p.category === c.value)
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="animate-rise">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.3em] text-framboise-600 uppercase">
          <IconSparkle className="h-3.5 w-3.5" /> La boutique
        </p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-display text-4xl font-semibold text-cocoa-900 sm:text-5xl">
            Toutes nos <em className="text-caramel-600 italic">crêpes</em>
          </h1>
          <p className="text-sm text-cocoa-400">
            {filtered.length} produit{filtered.length > 1 ? "s" : ""} · cuis ce jour
          </p>
        </div>
      </div>

      <div className="sticky top-[68px] z-30 -mx-4 mt-8 border-y border-cocoa-900/10 bg-cream-50/95 px-4 py-3.5 backdrop-blur-md sm:-mx-6 sm:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {chips.map((c) => (
              <button
                key={c.value}
                type="button"
                onClick={() => setCat(c.value)}
                className={`shrink-0 rounded-full border px-4 py-2 text-[13px] font-medium transition ${
                  catFromUrl === c.value
                    ? "border-cocoa-900 bg-cocoa-900 text-cream-50"
                    : "border-cocoa-900/20 bg-cream-50 text-cocoa-700 hover:border-framboise-400 hover:text-framboise-600"
                }`}
                aria-pressed={catFromUrl === c.value}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <label className="relative flex-1 lg:w-56 lg:flex-none">
              <span className="sr-only">Rechercher</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher une saveur…"
                className="w-full rounded-full border border-cocoa-900/20 bg-cream-50 py-2.5 pr-4 pl-9 text-sm text-cocoa-900 placeholder:text-cocoa-300 focus:border-framboise-400 focus:ring-2 focus:ring-framboise-400/30 focus:outline-none"
              />
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-cocoa-300"
                aria-hidden
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </label>
            <label className="relative">
              <span className="sr-only">Trier par</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortValue)}
                className="appearance-none rounded-full border border-cocoa-900/20 bg-cream-50 py-2.5 pr-9 pl-4 text-sm font-medium text-cocoa-800 focus:border-framboise-400 focus:ring-2 focus:ring-framboise-400/30 focus:outline-none"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-cocoa-400"
                aria-hidden
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </label>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-display text-3xl font-semibold text-cocoa-900">
            Aucune crêpe ne correspond…
          </p>
          <p className="mt-2 text-cocoa-400">
            Essayez une autre saveur ou réinitialisez les filtres.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCat("tous");
            }}
            className="mt-6 rounded-full bg-cocoa-900 px-6 py-3 text-sm font-medium text-cream-50 transition hover:bg-framboise-500"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p, i) => (
            <div
              key={p.id}
              className="animate-rise"
              style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
            >
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function BoutiqueGrid(props: { products: ProductWithImages[] }) {
  return (
    <Suspense fallback={null}>
      <BoutiqueGridInner {...props} />
    </Suspense>
  );
}
