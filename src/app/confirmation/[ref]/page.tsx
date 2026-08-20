import Link from "next/link";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { orders, orderItems } from "@/db/schema";
import { formatFcfa } from "@/lib/utils";
import { IconArrow, IconCheck, IconMapPin, IconPhone, IconTruck } from "@/components/Icons";

export const dynamic = "force-dynamic";

export default async function ConfirmationPage({
  params,
}: {
  params: Promise<{ ref: string }>;
}) {
  const { ref } = await params;
  const rows = await db.select().from(orders).where(eq(orders.ref, ref)).limit(1);
  const order = rows[0];

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-4xl font-semibold text-cocoa-900">
          Commande introuvable
        </h1>
        <p className="mt-3 text-cocoa-500">
          Nous n’avons pas trouvé de commande sous la référence « {ref} ». Appelez-nous au
          0 710 056 994, on s’occupe de ça.
        </p>
        <Link
          href="/boutique"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-cocoa-900 px-7 py-3.5 text-sm font-semibold text-cream-50 transition hover:bg-framboise-500"
        >
          Retour à la boutique
        </Link>
      </div>
    );
  }

  const items = await db
    .select()
    .from(orderItems)
    .where(eq(orderItems.orderId, order.id));
  const firstName = order.name.split(" ")[0];

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="animate-scale-in text-center">
        <span className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-caramel-100 text-caramel-600">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-caramel-500 text-cream-50">
            <IconCheck className="h-8 w-8" />
          </span>
        </span>
        <p className="mt-6 text-xs font-semibold tracking-[0.3em] text-framboise-600 uppercase">
          Commande confirmée
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-cocoa-900 sm:text-5xl">
          Merci {firstName}<span className="text-framboise-500"> !</span>
        </h1>
        <p className="mx-auto mt-3 max-w-md text-cocoa-500">
          Votre commande <strong className="text-cocoa-800">{order.ref}</strong> est bien
          enregistrée. Nous vous appelons au{" "}
          <strong className="text-cocoa-800">{order.phone}</strong> pour confirmer le détail de la
          livraison.
        </p>
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border border-cocoa-900/10 bg-cream-50">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cocoa-900/10 bg-cream-100/60 px-6 py-4">
          <span className="font-display text-xl font-semibold text-cocoa-900">Récapitulatif</span>
          <span className="rounded-full bg-caramel-100 px-3.5 py-1 text-xs font-semibold tracking-[0.1em] text-caramel-700 uppercase">
            {order.status === "confirmee" ? "Confirmée" : order.status}
          </span>
        </div>

        <ul className="divide-y divide-cocoa-900/8 px-6">
          {items.map((it) => (
            <li key={it.id} className="flex items-baseline justify-between gap-4 py-3.5 text-sm">
              <span className="text-cocoa-800">
                <span className="mr-2 inline-grid h-5 min-w-5 place-items-center rounded-full bg-cocoa-900 px-1 text-[11px] font-semibold text-cream-50">
                  {it.qty}
                </span>
                {it.name}
                <span className="ml-1.5 text-cocoa-400">· {it.size}</span>
              </span>
              <span className="shrink-0 font-semibold text-cocoa-900">
                {formatFcfa(it.price * it.qty)}
              </span>
            </li>
          ))}
        </ul>

        <dl className="space-y-2 border-t border-cocoa-900/10 bg-cream-100/40 px-6 py-5 text-sm">
          <div className="flex justify-between">
            <dt className="text-cocoa-500">Sous-total</dt>
            <dd className="font-medium text-cocoa-900">{formatFcfa(order.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-cocoa-500">Livraison</dt>
            <dd className="font-medium text-cocoa-900">
              {order.deliveryFee === 0 ? "Offerte" : formatFcfa(order.deliveryFee)}
            </dd>
          </div>
          <div className="flex items-baseline justify-between pt-1.5">
            <dt className="font-semibold text-cocoa-900">Total à régler pour lancer la préparation</dt>
            <dd className="font-display text-2xl font-semibold text-cocoa-900">
              {formatFcfa(order.total)}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-cocoa-900/10 bg-cream-100/50 p-5 text-sm">
          <p className="flex items-center gap-2 font-semibold text-cocoa-900">
            <IconTruck className="h-4.5 w-4.5 text-caramel-600" />
            {order.deliveryMethod === "retrait" ? "Retrait en boutique" : "Livraison"}
          </p>
          {order.deliveryMethod === "retrait" ? (
            <p className="mt-2 leading-relaxed text-cocoa-500">
              Prêt en 30 min — présentez votre référence <strong>{order.ref}</strong> à l’accueil.
            </p>
          ) : (
            <p className="mt-2 flex items-start gap-2 leading-relaxed text-cocoa-500">
              <IconMapPin className="mt-0.5 h-4 w-4 shrink-0 text-caramel-600" />
              {order.address} · {order.commune}
            </p>
          )}
        </div>
        <div className="rounded-2xl border border-cocoa-900/10 bg-cream-100/50 p-5 text-sm">
          <p className="font-semibold text-cocoa-900">Paiement à la commande</p>
          <p className="mt-2 leading-relaxed text-cocoa-500">
            Nous vous appelons pour le paiement par Wave, Orange Money ou MTN MoMo.
            Dès sa réception, la préparation démarre et la livraison est planifiée.
          </p>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3.5">
        <Link
          href="/boutique"
          className="inline-flex items-center gap-2.5 rounded-full bg-framboise-500 px-7 py-4 text-sm font-semibold text-cream-50 transition hover:bg-cocoa-900"
        >
          Prolonger ma commande <IconArrow className="h-4 w-4" />
        </Link>
        <a
          href="tel:0710056994"
          className="inline-flex items-center gap-2.5 rounded-full border border-cocoa-900/25 px-7 py-4 text-sm font-semibold text-cocoa-800 transition hover:border-framboise-500 hover:text-framboise-600"
        >
          <IconPhone className="h-4 w-4" /> 0 710 056 994
        </a>
      </div>
    </div>
  );
}
