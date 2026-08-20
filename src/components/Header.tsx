"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";
import { IconBag, IconChefHat, IconClose, IconMenu, IconPhone } from "./Icons";

const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/boutique", label: "Boutique" },
  { href: "/#saveurs", label: "Saveurs" },
  { href: "/#evenements", label: "Événements" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  const { count, openCart, lastAddedAt } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <div className="bg-cocoa-950 text-cream-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-[11px] tracking-[0.14em] uppercase sm:px-6">
          <p className="truncate">Livraison à Daloa en ~2h — cuites le jour même</p>
          <a
            href="tel:0710056994"
            className="flex shrink-0 items-center gap-1.5 text-caramel-300 transition hover:text-cream-50"
          >
            <IconPhone className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">0 710 056 994</span>
            <span className="sm:hidden">0710 056 994</span>
          </a>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-40 border-b bg-cream-50/92 backdrop-blur-md transition-shadow",
          scrolled ? "border-cocoa-900/10 shadow-[0_10px_30px_-18px_rgba(42,24,16,0.45)]" : "border-transparent"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-cocoa-900 text-caramel-300 transition-transform duration-300 group-hover:rotate-12">
              <IconChefHat className="h-5.5 w-5.5" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-[1.35rem] font-semibold tracking-tight text-cocoa-900">
                Les Délices <em className="font-normal text-framboise-500">de</em> Olivera
              </span>
              <span className="mt-1 block text-[10px] font-medium tracking-[0.32em] uppercase text-cocoa-300">
                Crêpes · Daloa
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative rounded-full px-3.5 py-2 text-sm font-medium text-cocoa-700 transition hover:text-framboise-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/boutique"
              className="hidden rounded-full bg-cocoa-900 px-5 py-2.5 text-sm font-medium text-cream-50 transition hover:bg-framboise-500 sm:inline-flex"
            >
              Commander
            </Link>
            <button
              type="button"
              onClick={openCart}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-cocoa-900/15 bg-cream-100 text-cocoa-900 transition hover:border-framboise-400 hover:text-framboise-600"
              aria-label={`Ouvrir le panier (${count} article${count > 1 ? "s" : ""})`}
            >
              <IconBag className="h-5 w-5" />
              {count > 0 && (
                <span
                  key={`${count}-${lastAddedAt}`}
                  className="absolute -right-1 -top-1 grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-framboise-500 px-1 text-[11px] font-semibold text-cream-50"
                >
                  {count}
                </span>
              )}
            </button>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-cocoa-900/15 bg-cream-100 lg:hidden"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-cocoa-900/10 bg-cream-50 px-4 pt-2 pb-4 lg:hidden" aria-label="Menu mobile">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-3 py-2.5 font-display text-lg text-cocoa-800 transition hover:bg-cream-100 hover:text-framboise-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
