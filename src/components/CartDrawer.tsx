"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/context/CartContext";
import {
  FREE_DELIVERY_THRESHOLD,
  formatFcfa,
} from "@/lib/utils";
import {
  IconArrow,
  IconBag,
  IconClose,
  IconMinus,
  IconPlus,
  IconTrash,
  IconTruck,
} from "./Icons";

export default function CartDrawer() {
  const { items, isOpen, closeCart, setQty, removeItem, subtotal, count } = useCart();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeCart]);

  const missing = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  return (
    <div className={isOpen ? "fixed inset-0 z-50" : "pointer-events-none fixed inset-0 z-50"} aria-hidden={!isOpen}>
      <button
        type="button"
        aria-label="Fermer le panier"
        tabIndex={isOpen ? 0 : -1}
        onClick={closeCart}
        className={`absolute inset-0 bg-cocoa-950/55 backdrop-blur-[2px] transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-label="Panier"
        tabIndex={isOpen ? 0 : -1}
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream-50 shadow-2xl transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-cocoa-900/10 px-5 py-4">
          <h2 className="font-display text-2xl font-semibold">
            Mon panier{" "}
            <span className="align-middle text-sm font-sans font-medium text-cocoa-300">
              ({count})
            </span>
          </h2>
          <button
            type="button"
            onClick={closeCart}
            tabIndex={isOpen ? 0 : -1}
            className="grid h-9 w-9 place-items-center rounded-full border border-cocoa-900/15 transition hover:bg-cocoa-900 hover:text-cream-50"
            aria-label="Fermer"
          >
            <IconClose className="h-4.5 w-4.5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-cream-100 text-cocoa-300">
              <IconBag className="h-9 w-9" />
            </span>
            <div>
              <p className="font-display text-2xl font-semibold">Votre panier est vide</p>
              <p className="mt-1.5 text-sm text-cocoa-400">
                Rien ne sent meilleur qu’une crêpe tiède. Laissez-nous vous en cuire une.
              </p>
            </div>
            <Link
              href="/boutique"
              tabIndex={isOpen ? 0 : -1}
              onClick={closeCart}
              className="inline-flex items-center gap-2 rounded-full bg-cocoa-900 px-6 py-3 text-sm font-medium text-cream-50 transition hover:bg-framboise-500"
            >
              Découvrir les crêpes <IconArrow className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <>
            <div className="border-b border-cocoa-900/10 px-5 py-3.5">
              <div className="flex items-center gap-2 text-xs font-medium text-cocoa-500">
                <IconTruck className="h-4 w-4 text-caramel-600" />
                {missing > 0 ? (
                  <span>
                    Plus que <strong className="text-framboise-600">{formatFcfa(missing)}</strong> pour
                    la livraison offerte
                  </span>
                ) : (
                  <span className="text-caramel-600">Livraison offerte sur cette commande 🎉</span>
                )}
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-cream-200">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-caramel-400 to-framboise-500 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-cocoa-900/8 overflow-y-auto px-5">
              {items.map((item) => (
                <li key={item.slug} className="flex gap-3.5 py-4">
                  <Link
                    href={`/produit/${item.slug}`}
                    onClick={closeCart}
                    className="block h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-cream-100"
                  >
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/produit/${item.slug}`}
                        onClick={closeCart}
                        className="truncate font-medium text-cocoa-900 transition hover:text-framboise-600"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.slug)}
                        className="text-cocoa-300 transition hover:text-framboise-500"
                        aria-label={`Retirer ${item.name}`}
                      >
                        <IconTrash className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs text-cocoa-400">{item.size}</p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-full border border-cocoa-900/15">
                        <button
                          type="button"
                          onClick={() => setQty(item.slug, item.qty - 1)}
                          className="grid h-7 w-7 place-items-center text-cocoa-600 transition hover:text-framboise-500"
                          aria-label="Diminuer la quantité"
                        >
                          <IconMinus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-sm font-semibold">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => setQty(item.slug, item.qty + 1)}
                          className="grid h-7 w-7 place-items-center text-cocoa-600 transition hover:text-framboise-500"
                          aria-label="Augmenter la quantité"
                        >
                          <IconPlus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-cocoa-900">
                        {formatFcfa(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-cocoa-900/10 bg-cream-100/60 px-5 py-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium tracking-wide uppercase text-cocoa-500">
                  Sous-total
                </span>
                <span className="font-display text-2xl font-semibold">{formatFcfa(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-cocoa-400">
                Livraison et mode de paiement calculés à l’étape suivante.
              </p>
              <Link
                href="/commande"
                onClick={closeCart}
                className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-full bg-framboise-500 py-3.5 text-sm font-semibold tracking-wide text-cream-50 transition hover:bg-cocoa-900"
              >
                Passer commande <IconArrow className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={closeCart}
                className="mt-2 w-full rounded-full py-2.5 text-sm font-medium text-cocoa-600 transition hover:text-framboise-600"
              >
                Continuer mes achats
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
