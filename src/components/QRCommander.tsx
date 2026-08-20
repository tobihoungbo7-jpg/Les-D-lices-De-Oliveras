"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";

export default function QRCommander() {
  const [dataUrl, setDataUrl] = useState("");
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  useEffect(() => {
    if (!origin) return;
    QRCode.toDataURL(origin, {
      width: 560,
      margin: 1,
      color: { dark: "#2a1810", light: "#fbf7ef" },
      errorCorrectionLevel: "M",
    })
      .then(setDataUrl)
      .catch(() => {});
  }, [origin]);

  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl bg-cream-50 p-6 text-cocoa-900 shadow-[0_30px_60px_-25px_rgba(28,15,9,0.55)] sm:p-8">
      <div className="grid place-items-center rounded-xl border-4 border-cocoa-900 bg-cream-50 p-2.5">
        {dataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={dataUrl} alt="QR code — commander les crêpes de Olivera" className="h-44 w-44" />
        ) : (
          <div className="h-44 w-44 animate-pulse rounded-lg bg-cream-200" />
        )}
      </div>
      <div className="text-center">
        <p className="font-display text-2xl font-semibold">
          Scannez, <em className="text-framboise-500 italic">commandez</em>
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-cocoa-500">
          À poser sur vos emballages, affiches et tables
          <br />
          de livraison — la commande prend 2 minutes.
        </p>
      </div>
    </div>
  );
}
