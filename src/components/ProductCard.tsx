"use client";

import Link from "next/link";
import { useState } from "react";
import type { ProductWithImages } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import { formatFcfa } from "@/lib/utils";
import { IconCheck, IconPlus } from "./Icons";
import Stars from "./Stars";

export default function ProductCard({
  product,
  className,
  dark = false,
}: {
  product: ProductWithImages;
  className?: string;
  dark?: boolean;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const image = product.images[0]?.url ?? "/images/hero.jpg";

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      slug: product.slug,
      name: product.name,
      size: product.size,
      price: product.price,
      image,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <Link
      href={`/produit/${product.slug}`}
      className={`group relative flex flex-col overflow-hidden rounded-xl border bg-cream-50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_45px_-20px_rgba(42,24,16,0.4)] ${
        dark ? "border-cream-50/12 hover:border-caramel-400/40" : "border-cocoa-900/10 hover:border-caramel-400/60"
      } ${className ?? ""}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-100">
        <img
          src={image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-cocoa-950/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-framboise-500 px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-cream-50 uppercase shadow-lg">
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <span className={`text-[11px] font-semibold tracking-[0.18em] uppercase ${dark ? "text-caramel-300" : "text-caramel-600"}`}>
            {product.categoryLabel}
          </span>
          <span className={`flex items-center gap-1.5 text-xs ${dark ? "text-cream-100/70" : "text-cocoa-400"}`}>
            <Stars value={product.rating} sizeClass="h-3 w-3" />
            <span>({product.reviewCount})</span>
          </span>
        </div>
        <h3
          className={`mt-1.5 font-display text-[1.35rem] leading-snug font-semibold ${
            dark ? "text-cream-50" : "text-cocoa-900"
          }`}
        >
          {product.name}
        </h3>
        <p className={`mt-0.5 text-sm ${dark ? "text-cream-100/55" : "text-cocoa-400"}`}>
          {product.size}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4">
          <span
            className={`font-display text-xl font-semibold ${
              dark ? "text-caramel-300" : "text-cocoa-900"
            }`}
          >
            {formatFcfa(product.price)}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-semibold transition-all duration-200 ${
              added
                ? "bg-caramel-500 text-cream-50"
                : dark
                  ? "bg-cream-50 text-cocoa-900 hover:bg-framboise-500 hover:text-cream-50"
                  : "bg-cocoa-900 text-cream-50 hover:bg-framboise-500"
            }`}
            aria-label={`Ajouter ${product.name} au panier`}
          >
            {added ? (
              <>
                <IconCheck className="h-4 w-4" /> Ajouté
              </>
            ) : (
              <>
                <IconPlus className="h-3.5 w-3.5" /> Ajouter
              </>
            )}
          </button>
        </div>
      </div>
    </Link>
  );
}
