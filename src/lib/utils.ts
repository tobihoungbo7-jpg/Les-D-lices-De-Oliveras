import type { CategoryInfo } from "./types";

export function formatFcfa(n: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(n)} FCFA`;
}

export const FREE_DELIVERY_THRESHOLD = 10000;
export const DELIVERY_FEE = 1000;

export function deliveryFeeFor(subtotal: number, method: "livraison" | "retrait"): number {
  if (method === "retrait") return 0;
  return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "nature",
    label: "Nature & lait",
    description: "Fondantes, beurrées, saupoudrées de sucre — la recette d’origine.",
    image: "/images/nature.jpg",
  },
  {
    slug: "chocolat",
    label: "Chocolat",
    description: "Nappées d’un coulis de chocolat fondant, à croquer sans attendre.",
    image: "/images/chocolat.jpg",
  },
  {
    slug: "nutella",
    label: "Nutella",
    description: "La généreuse couche de crème de cacao-hazel qui fait tourner les têtes.",
    image: "/images/nutella.jpg",
  },
  {
    slug: "cere-la",
    label: "Céréla",
    description: "Croquante et dorée, la saveur des petits-déjeuners qu’on adore.",
    image: "/images/cere-la.jpg",
  },
];

export const SORT_OPTIONS = [
  { value: "reco", label: "Recommandés" },
  { value: "prix-asc", label: "Prix croissant" },
  { value: "prix-desc", label: "Prix décroissant" },
  { value: "note", label: "Mieux notés" },
  { value: "recent", label: "Nouveautés" },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]["value"];

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

export function formatDate(d: Date): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}
