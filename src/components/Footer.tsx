import Link from "next/link";
import { IconChefHat, IconClock, IconMapPin, IconPhone } from "./Icons";

const SAVEURS = [
  { href: "/boutique?cat=nature", label: "Nature & lait" },
  { href: "/boutique?cat=chocolat", label: "Chocolat" },
  { href: "/boutique?cat=nutella", label: "Nutella" },
  { href: "/boutique?cat=cere-la", label: "Céréla" },
  { href: "/boutique?cat=evenement", label: "Événements" },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-cocoa-950 text-cream-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-cream-50 text-framboise-500">
              <IconChefHat className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-semibold text-cream-50">
              Les Délices <em className="font-normal text-framboise-300">de</em> Olivera
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream-100/65">
            Des crêpes sucrées cuites à la commande, livrées partout à Daloa et préparées en
            grand format pour vos événements.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-cream-50/15 px-4 py-2 text-sm">
            <span className="h-2 w-2 rounded-full bg-caramel-400" />
            Ouvert tous les jours
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.28em] text-caramel-300 uppercase">
            Saveurs
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SAVEURS.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="text-cream-100/75 transition hover:text-cream-50">
                  {s.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/boutique" className="font-medium text-cream-50 transition hover:text-caramel-300">
                Toute la boutique →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.28em] text-caramel-300 uppercase">
            Boutique
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-cream-100/75">
            <li>
              <Link href="/" className="transition hover:text-cream-50">Accueil</Link>
            </li>
            <li>
              <Link href="/boutique" className="transition hover:text-cream-50">Commander en ligne</Link>
            </li>
            <li>
              <Link href="/#evenements" className="transition hover:text-cream-50">Coffrets événements</Link>
            </li>
            <li>
              <Link href="/commande" className="transition hover:text-cream-50">Finaliser ma commande</Link>
            </li>
            <li className="pt-1 text-cream-100/50">
              Paiement à la commande : Wave · Orange Money · MTN MoMo
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.28em] text-caramel-300 uppercase">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href="tel:0710056994" className="flex items-center gap-2.5 text-cream-100/75 transition hover:text-cream-50">
                <IconPhone className="h-4 w-4 text-caramel-400" />
                0 710 056 994
              </a>
            </li>
            <li className="flex items-center gap-2.5 text-cream-100/75">
              <IconMapPin className="h-4 w-4 text-caramel-400" />
              Daloa, Côte d’Ivoire — livraison dans toute la ville
            </li>
            <li className="flex items-center gap-2.5 text-cream-100/75">
              <IconClock className="h-4 w-4 text-caramel-400" />
              Tous les jours, 8h — 20h
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream-50/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-cream-100/45 sm:flex-row sm:px-6">
          <p>© 2026 Les Délices de Olivera — Toutes les saveurs, pour tous les moments.</p>
          <p>Fait avec amour et une grande crêpière.</p>
        </div>
      </div>
    </footer>
  );
}
