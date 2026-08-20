"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Stars from "@/components/Stars";
import { IconStar } from "@/components/Icons";
import { cn, formatDate } from "@/lib/utils";

interface ReviewData {
  id: number;
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
}

interface ReviewsSectionProps {
  slug: string;
  productName: string;
  rating: number;
  reviewCount: number;
  initialReviews: ReviewData[];
}

export default function ReviewsSection({
  slug,
  productName,
  rating,
  reviewCount,
  initialReviews,
}: ReviewsSectionProps) {
  const router = useRouter();
  const [formOpen, setFormOpen] = useState(false);
  const [author, setAuthor] = useState("");
  const [starRating, setStarRating] = useState(5);
  const [hoverStar, setHoverStar] = useState(0);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !body.trim()) {
      setError("Merci d’indiquer votre nom et un petit mot sur la crêpe.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, author: author.trim(), rating: starRating, title: title.trim(), body: body.trim() }),
      });
      if (!res.ok) throw new Error("Erreur");
      setSent(true);
      setFormOpen(false);
      setAuthor("");
      setTitle("");
      setBody("");
      setStarRating(5);
      router.refresh();
    } catch {
      setError("Oups, impossible d’enregistrer votre avis. Réessayez.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mt-20 rounded-2xl border border-cocoa-900/10 bg-cream-50 p-6 sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="text-center">
            <p className="font-display text-6xl font-semibold text-cocoa-900">
              {rating.toFixed(1)}
            </p>
            <Stars value={rating} sizeClass="h-4 w-4" className="mt-1" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold text-cocoa-900">
              Avis sur « {productName} »
            </h2>
            <p className="mt-1 text-sm text-cocoa-400">
              Basé sur {reviewCount} avis client
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setFormOpen((v) => !v)}
          className="rounded-full border border-cocoa-900/25 px-6 py-3 text-sm font-semibold text-cocoa-800 transition hover:border-framboise-500 hover:text-framboise-600"
        >
          {formOpen ? "Fermer le formulaire" : "Laisser un avis"}
        </button>
      </div>

      {formOpen && (
        <form
          onSubmit={submit}
          className="mt-8 animate-fade-in rounded-xl border border-caramel-400/40 bg-cream-100/50 p-6"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-cocoa-700">Votre note :</span>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setStarRating(n)}
                onMouseEnter={() => setHoverStar(n)}
                onMouseLeave={() => setHoverStar(0)}
                aria-label={`${n} étoiles`}
                className={cn(
                  "transition-transform hover:scale-110",
                  (hoverStar || starRating) >= n ? "text-caramel-500" : "text-cream-300"
                )}
              >
                <IconStar className="h-6 w-6" />
              </button>
            ))}
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Votre nom"
              className="rounded-lg border border-cocoa-900/20 bg-cream-50 px-4 py-3 text-sm focus:border-framboise-400 focus:ring-2 focus:ring-framboise-400/30 focus:outline-none"
            />
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Titre (optionnel) — ex. « Parfaites pour un anniversaire »"
              className="rounded-lg border border-cocoa-900/20 bg-cream-50 px-4 py-3 text-sm focus:border-framboise-400 focus:ring-2 focus:ring-framboise-400/30 focus:outline-none"
            />
          </div>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Racontez-nous : texture, goût, livraison… tout compte !"
            rows={4}
            className="mt-4 w-full rounded-lg border border-cocoa-900/20 bg-cream-50 px-4 py-3 text-sm focus:border-framboise-400 focus:ring-2 focus:ring-framboise-400/30 focus:outline-none"
          />
          {error && <p className="mt-3 text-sm font-medium text-framboise-600">{error}</p>}
          {sent && (
            <p className="mt-3 text-sm font-medium text-caramel-600">
              Merci ! Votre avis a bien été enregistré.
            </p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="mt-5 rounded-full bg-cocoa-900 px-7 py-3 text-sm font-semibold text-cream-50 transition hover:bg-framboise-500 disabled:opacity-60"
          >
            {submitting ? "Envoi en cours…" : "Publier mon avis"}
          </button>
        </form>
      )}

      {initialReviews.length === 0 ? (
        <p className="mt-8 rounded-xl bg-cream-100/60 p-6 text-center text-cocoa-500">
          Aucun avis pour le moment — soyez la première bouchée à laisser un mot !
        </p>
      ) : (
        <ul className="mt-8 space-y-4">
          {initialReviews.map((r) => (
            <li
              key={r.id}
              className="rounded-xl border border-cocoa-900/10 bg-cream-100/40 p-5 transition hover:border-caramel-400/50"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-cocoa-900 font-display text-lg font-semibold text-caramel-300">
                    {r.author.charAt(0).toUpperCase()}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-cocoa-900">{r.author}</p>
                    <p className="text-xs text-cocoa-400">{formatDate(new Date(r.date))}</p>
                  </div>
                </div>
                <Stars value={r.rating} sizeClass="h-3.5 w-3.5" />
              </div>
              {r.title && (
                <p className="mt-3 font-display text-lg font-semibold text-cocoa-800">{r.title}</p>
              )}
              <p className="mt-1.5 text-[15px] leading-relaxed text-cocoa-600">{r.body}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
