"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export default function ShareButton({
  text = "Découvrez nos crêpes sucrées, cuites à la commande et livrées à Daloa 👌",
  className,
}: {
  text?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Les Délices de Olivera", text, url });
        return;
      } catch {
        /* partage annulé — on bascule sur le copier */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copiez ce lien pour partager :", url);
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-cocoa-900/20 bg-cream-50 px-4 py-2 text-[13px] font-medium text-cocoa-700 transition hover:border-framboise-400 hover:text-framboise-600",
        className
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden
      >
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="m8.6 10.5 6.8-3.9m-6.8 6.9 6.8 3.9" />
      </svg>
      {copied ? "Lien copié !" : "Partager"}
    </button>
  );
}
