"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface GalleryProps {
  images: Array<{ url: string; alt: string }>;
  badge?: string;
}

export default function Gallery({ images, badge }: GalleryProps) {
  const [idx, setIdx] = useState(0);
  const current = images[idx] ?? images[0];

  if (!current) return null;

  return (
    <div>
      <div className="relative overflow-hidden rounded-2xl bg-cream-100">
        {badge && (
          <span className="absolute top-4 left-4 z-10 rounded-full bg-framboise-500 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.08em] text-cream-50 uppercase shadow-lg">
            {badge}
          </span>
        )}
        <img
          key={current.url}
          src={current.url}
          alt={current.alt}
          className="aspect-square w-full animate-fade-in object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-3.5 flex gap-3">
          {images.map((img, i) => (
            <button
              key={img.url + i}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Photo ${i + 1}`}
              aria-pressed={i === idx}
              className={cn(
                "h-20 w-20 overflow-hidden rounded-lg border-2 transition-all duration-200",
                i === idx
                  ? "border-framboise-500 shadow-[0_10px_20px_-10px_rgba(194,40,93,0.5)]"
                  : "border-transparent opacity-70 hover:opacity-100"
              )}
            >
              <img src={img.url} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
