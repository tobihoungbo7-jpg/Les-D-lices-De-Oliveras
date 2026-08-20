"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useCart } from "@/context/CartContext";
import { deliveryFeeFor, formatFcfa, FREE_DELIVERY_THRESHOLD } from "@/lib/utils";
import {
  IconArrow,
  IconBag,
  IconCash,
  IconMinus,
  IconPlus,
  IconTrash,
  IconTruck,
} from "@/components/Icons";

const COMMUNES = [
  "Tazibouo",
  "Lobia",
  "Kennedy",
  "Orly",
  "Gbeuli",
  "Baoulé",
  "Kirmann",
  "Huberson",
  "Sapia",
  "Dioulabougou",
  "Autre quartier / environs",
];

export default function CheckoutPage() {
  const { items, subtotal, setQty, removeItem, clearCart } = useCart();
  const router = useRouter();

  const [method, setMethod] = useState<"livraison" | "retrait">("livraison");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    commune: COMMUNES[0],
    note: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const fee = deliveryFeeFor(subtotal, method);
  const total = subtotal + fee;

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Indiquez votre nom complet.";
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 8) next.phone = "Numéro invalide (ex. 77 123 45 67).";
    if (method === "livraison" && form.address.trim().length < 5)
      next.address = "Précisez l’adresse de livraison.";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Email invalide.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: {
            name: form.name.trim(),
            phone: form.phone.trim(),
            email: form.email.trim(),
            address: form.address.trim(),
            commune: form.commune,
            deliveryMethod: method,
            note: form.note.trim(),
          },
          items: items.map((i) => ({ slug: i.slug, qty: i.qty })),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error ?? "Erreur lors de la commande.");
      }
      clearCart();
      router.push(`/confirmation/${data.ref}`);
    } catch (err) {
      setErrors({
        form:
          err instanceof Error && err.message
            ? err.message
            : "Oups, une erreur est survenue. Réessayez ou appelez-nous au 07 10 05 69 94.",
      });
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-cream-100 text-cocoa-300">
          <IconBag className="h-9 w-9" />
        </span>
        <h1 className="mt-6 font-display text-4xl font-semibold text-cocoa-900">
          Votre panier est vide
        </h1>
        <p className="mt-3 text-cocoa-500">
          Ajoutez quelques coffrets avant de passer commande — la crêpière n’attend que vous.
        </p>
        <Link
          href="/boutique"
          className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-framboise-500 px-7 py-4 text-sm font-semibold text-cream-50 transition hover:bg-cocoa-900"
        >
          Découvrir les crêpes <IconArrow className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.3em] text-framboise-600 uppercase">
        Dernière étape
      </p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-cocoa-900 sm:text-5xl">
        Finaliser la <em className="text-caramel-600 italic">commande</em>
      </h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <form onSubmit={onSubmit} noValidate className="animate-rise space-y-8">
          <section className="rounded-2xl border border-cocoa-900/10 bg-cream-100/50 p-6 sm:p-7">
            <h2 className="font-display text-2xl font-semibold text-cocoa-900">1 · Vos coordonnées</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-cocoa-700" htmlFor="name">
                  Nom complet *
                </label>
                <input
                  id="name"
                  value={form.name}
                  onChange={set("name")}
                  placeholder="Ex. Awa Ndiaye"
                  className="mt-1.5 w-full rounded-lg border border-cocoa-900/20 bg-cream-50 px-4 py-3 text-sm focus:border-framboise-400 focus:ring-2 focus:ring-framboise-400/30 focus:outline-none"
                />
                {errors.name && <p className="mt-1.5 text-xs font-medium text-framboise-600">{errors.name}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-cocoa-700" htmlFor="phone">
                  Téléphone *
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={set("phone")}
                  placeholder="77 123 45 67"
                  className="mt-1.5 w-full rounded-lg border border-cocoa-900/20 bg-cream-50 px-4 py-3 text-sm focus:border-framboise-400 focus:ring-2 focus:ring-framboise-400/30 focus:outline-none"
                />
                {errors.phone && <p className="mt-1.5 text-xs font-medium text-framboise-600">{errors.phone}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-cocoa-700" htmlFor="email">
                  Email (optionnel)
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={set("email")}
                  placeholder="vous@exemple.com"
                  className="mt-1.5 w-full rounded-lg border border-cocoa-900/20 bg-cream-50 px-4 py-3 text-sm focus:border-framboise-400 focus:ring-2 focus:ring-framboise-400/30 focus:outline-none"
                />
                {errors.email && <p className="mt-1.5 text-xs font-medium text-framboise-600">{errors.email}</p>}
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-cocoa-900/10 bg-cream-100/50 p-6 sm:p-7">
            <h2 className="font-display text-2xl font-semibold text-cocoa-900">2 · Livraison</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setMethod("livraison")}
                className={`rounded-xl border p-4 text-left transition ${
                  method === "livraison"
                    ? "border-framboise-500 bg-framboise-500/5 ring-2 ring-framboise-400/30"
                    : "border-cocoa-900/15 hover:border-cocoa-900/30"
                }`}
                aria-pressed={method === "livraison"}
              >
                <span className="flex items-center gap-2 font-semibold text-cocoa-900">
                  <IconTruck className="h-5 w-5 text-caramel-600" /> Livraison à domicile
                </span>
                <span className="mt-1 block text-sm text-cocoa-500">
                  ~2h partout à Daloa · {fee === 0 ? "offerte" : formatFcfa(fee)}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setMethod("retrait")}
                className={`rounded-xl border p-4 text-left transition ${
                  method === "retrait"
                    ? "border-framboise-500 bg-framboise-500/5 ring-2 ring-framboise-400/30"
                    : "border-cocoa-900/15 hover:border-cocoa-900/30"
                }`}
                aria-pressed={method === "retrait"}
              >
                <span className="flex items-center gap-2 font-semibold text-cocoa-900">
                  <IconBag className="h-5 w-5 text-caramel-600" /> Retrait en boutique
                </span>
                <span className="mt-1 block text-sm text-cocoa-500">Prêt en 30 min · gratuit</span>
              </button>
            </div>

            {method === "livraison" && (
              <div className="mt-5 grid animate-fade-in gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-cocoa-700" htmlFor="address">
                    Adresse de livraison *
                  </label>
                  <input
                    id="address"
                    value={form.address}
                    onChange={set("address")}
                    placeholder="Rue, quartier, point de repère…"
                    className="mt-1.5 w-full rounded-lg border border-cocoa-900/20 bg-cream-50 px-4 py-3 text-sm focus:border-framboise-400 focus:ring-2 focus:ring-framboise-400/30 focus:outline-none"
                  />
                  {errors.address && (
                    <p className="mt-1.5 text-xs font-medium text-framboise-600">{errors.address}</p>
                  )}
                </div>
                <div>
                  <label className="text-sm font-medium text-cocoa-700" htmlFor="commune">
                    Commune / secteur
                  </label>
                  <select
                    id="commune"
                    value={form.commune}
                    onChange={set("commune")}
                    className="mt-1.5 w-full rounded-lg border border-cocoa-900/20 bg-cream-50 px-4 py-3 text-sm focus:border-framboise-400 focus:ring-2 focus:ring-framboise-400/30 focus:outline-none"
                  >
                    {COMMUNES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-cocoa-700" htmlFor="note">
                    Note pour le livreur (optionnel)
                  </label>
                  <input
                    id="note"
                    value={form.note}
                    onChange={set("note")}
                    placeholder="Ex. appeler en arrivant"
                    className="mt-1.5 w-full rounded-lg border border-cocoa-900/20 bg-cream-50 px-4 py-3 text-sm focus:border-framboise-400 focus:ring-2 focus:ring-framboise-400/30 focus:outline-none"
                  />
                </div>
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-cocoa-900/10 bg-cream-100/50 p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-caramel-100 text-caramel-600">
                <IconCash className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-xl font-semibold text-cocoa-900">
                  Paiement à la commande
                </h2>
                <p className="text-sm text-cocoa-500">
                  Par Wave, Orange Money ou MTN MoMo. Après confirmation, nous vous
                  contactons pour le paiement — la préparation démarre dès sa réception.
                </p>
              </div>
            </div>
          </section>

          {errors.form && (
            <p className="rounded-lg border border-framboise-400/40 bg-framboise-500/5 p-4 text-sm font-medium text-framboise-600">
              {errors.form}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-framboise-500 px-8 py-4.5 text-sm font-semibold tracking-wide text-cream-50 shadow-[0_18px_35px_-12px_rgba(194,40,93,0.55)] transition hover:bg-cocoa-900 disabled:opacity-60"
          >
            {submitting ? "Confirmation en cours…" : `Confirmer ma commande · ${formatFcfa(total)}`}
            {!submitting && <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />}
          </button>
        </form>

        <aside className="animate-rise-lg rounded-2xl border border-cocoa-900/10 bg-cream-50 p-6 sm:p-7 lg:sticky lg:top-24 lg:self-start" style={{ animationDelay: "120ms" }}>
          <h2 className="font-display text-2xl font-semibold text-cocoa-900">Votre commande</h2>
          <ul className="mt-5 divide-y divide-cocoa-900/8">
            {items.map((item) => (
              <li key={item.slug} className="flex gap-3.5 py-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-cream-100">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  <span className="absolute -right-px -top-px grid h-5 min-w-5 place-items-center rounded-full bg-cocoa-900 px-1 text-[10px] font-semibold text-cream-50">
                    {item.qty}
                  </span>
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="truncate text-sm font-medium text-cocoa-900">{item.name}</p>
                  <p className="text-xs text-cocoa-400">{item.size}</p>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setQty(item.slug, item.qty - 1)}
                        className="grid h-6 w-6 place-items-center rounded-full border border-cocoa-900/15 text-cocoa-600 transition hover:text-framboise-500"
                        aria-label="Diminuer"
                      >
                        <IconMinus className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setQty(item.slug, item.qty + 1)}
                        className="grid h-6 w-6 place-items-center rounded-full border border-cocoa-900/15 text-cocoa-600 transition hover:text-framboise-500"
                        aria-label="Augmenter"
                      >
                        <IconPlus className="h-3 w-3" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.slug)}
                      className="text-cocoa-300 transition hover:text-framboise-500"
                      aria-label={`Retirer ${item.name}`}
                    >
                      <IconTrash className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <span className="text-sm font-semibold text-cocoa-900">
                  {formatFcfa(item.price * item.qty)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-2 space-y-2.5 border-t border-cocoa-900/10 pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-cocoa-500">Sous-total</dt>
              <dd className="font-medium text-cocoa-900">{formatFcfa(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-cocoa-500">Livraison</dt>
              <dd className={`font-medium ${fee === 0 ? "text-caramel-600" : "text-cocoa-900"}`}>
                {fee === 0 ? "Offerte" : formatFcfa(fee)}
              </dd>
            </div>
            {method === "livraison" && subtotal < FREE_DELIVERY_THRESHOLD && (
              <p className="text-xs text-cocoa-400">
                Livraison offerte dès {formatFcfa(FREE_DELIVERY_THRESHOLD)}.
              </p>
            )}
            <div className="flex items-baseline justify-between border-t border-cocoa-900/10 pt-3.5">
              <dt className="text-base font-semibold text-cocoa-900">Total</dt>
              <dd className="font-display text-3xl font-semibold text-cocoa-900">{formatFcfa(total)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}