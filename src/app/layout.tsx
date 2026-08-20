import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jost",
  display: "swap",
});

// À remplacer par le domaine de production (ex. https://www.lesdelicesdeolivera.sn)
// pour que l’aperçu WhatsApp / Facebook affiche l’image.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Les Délices de Olivera — Crêpes sucrées à Daloa",
    template: "%s — Les Délices de Olivera",
  },
  description:
    "Crêpes sucrées toutes saveurs : nature, chocolat, Nutella, Céréla… Cuites à la commande et livrées partout à Daloa, en coffret ou pour vos événements.",
  openGraph: {
    title: "Les Délices de Olivera — Crêpes sucrées, toutes les saveurs",
    description:
      "Nature, chocolat, Nutella, Céréla… Cuites à la commande et livrées partout à Daloa. Commandez en ligne en 2 minutes, paiement à la commande par Wave, Orange Money ou MTN MoMo.",
    siteName: "Les Délices de Olivera",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 900,
        alt: "Crêpes sucrées Les Délices de Olivera — nature, chocolat, Nutella, Céréla",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Les Délices de Olivera — Crêpes sucrées, toutes les saveurs",
    description:
      "Cuites à la commande, livrées à Daloa. Paiement à la commande (Wave, Orange Money, MTN MoMo). Commandez : nature, chocolat, Nutella, Céréla.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <CartProvider>
          <Header />
          <main className="min-h-[55vh]">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
