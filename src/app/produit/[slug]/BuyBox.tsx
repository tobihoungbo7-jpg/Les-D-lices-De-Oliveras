"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatFcfa } from "@/lib/utils";
import Stars from "@/components/Stars";
import { IconCash, IconCheck, IconMinus, IconPlus, IconTruck } from "@/components/Icons";

interface BuyBoxProps {
  data: {
    slug: string;
    name: string;
    size: string;
    serves: string;
    price: number;
    image: string;
  };
  rating: number;
  reviewCount: number;
}

export default function BuyBox({ data, rating, reviewCount }: BuyBoxProps) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(
      { slug: data.slug, name: data.name, size: data.size, price: data.price, image: data.image },
      qty
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="mt-6 rounded-2xl border border-cocoa-900/10 bg-cream-100/60 p-6 sm:p-7">
      <div className="flex items-baseline gap-3">
        <span className="font-display text-4xl font-semibold text-cocoa-900">
          {formatFcfa(data.price)}
        </span>
        <span className="flex items-center gap-1.5 text-sm text-cocoa-400">
          <Stars value={rating} sizeClass="h-3.5 w-3.5" />
          {rating.toFixed(1)} ({reviewCount} avis)
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-lg bg-cream-50 px-3.5 py-2.5">
          <dt className="text-[11px] tracking-[0.14em] text-cocoa-400 uppercase">Format</dt>
          <dd className="mt-0.5 font-medium text-cocoa-800">{data.size}</dd>
        </div>
        <div className="rounded-lg bg-cream-50 px-3.5 py-2.5">
          <dt className="text-[11px] tracking-[0.14em] text-cocoa-400 uppercase">Convient à</dt>
          <dd className="mt-0.5 font-medium text-cocoa-800">{data.serves}</dd>
        </div>
      </dl>

      <div className="mt-5 flex flex-wrap items-center gap-3.5">
        <div className="flex items-center rounded-full border border-cocoa-900/20 bg-cream-50">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="grid h-11 w-11 place-items-center text-cocoa-600 transition hover:text-framboise-500"
            aria-label="Diminuer la quantité"
          >
            <IconMinus className="h-4 w-4" />
          </button>
          <span className="w-8 text-center font-semibold" aria-live="polite">
            {qty}
          </span>
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(20, q + 1))}
            className="grid h-11 w-11 place-items-center text-cocoa-600 transition hover:text-framboise-500"
            aria-label="Augmenter la quantité"
          >
            <IconPlus className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`flex flex-1 items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide whitespace-nowrap transition-all duration-200 sm:flex-none ${
            added
              ? "bg-caramel-500 text-cream-50"
              : "bg-framboise-500 text-cream-50 shadow-[0_16px_30px_-12px_rgba(194,40,93,0.55)] hover:bg-cocoa-900"
          }`}
        >
          {added ? (
            <>
              <IconCheck className="h-4.5 w-4.5" /> Ajouté au panier
            </>
          ) : (
            <>
              <IconPlus className="h-4 w-4" /> Ajouter au panier
            </>
          )}
        </button>
      </div>

      <ul className="mt-6 space-y-2 border-t border-cocoa-900/10 pt-5 text-sm text-cocoa-600">
        <li className="flex items-center gap-2.5">
          <IconTruck className="h-4.5 w-4.5 text-caramel-600" />
          Livraison ~2h à Daloa · offerte dès 10 000 FCFA
        </li>
        <li className="flex items-center gap-2.5">
          <IconCash className="h-4.5 w-4.5 text-caramel-600" />
          Paiement à la commande — Wave, Orange Money ou MTN MoMo
        </li>
      </ul>
    </div>
  );
}
