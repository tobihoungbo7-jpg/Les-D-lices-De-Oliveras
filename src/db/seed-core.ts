import { eq, sql } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { products, productImages, reviews, orders, orderItems } from "./schema";

const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000);

interface SeedImage {
  url: string;
  alt: string;
}

interface SeedProduct {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  size: string;
  serves: string;
  category: string;
  categoryLabel: string;
  featured: boolean;
  badge: string;
  ingredients: string[];
  images: SeedImage[];
}

interface SeedReview {
  slug: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  days: number;
}

const IMG = {
  hero: "/images/hero.jpg",
  texture: "/images/texture.jpg",
  nature: "/images/nature.jpg",
  chocolat: "/images/chocolat.jpg",
  nutella: "/images/nutella.jpg",
  cere: "/images/cere-la.jpg",
  vanille: "/images/vanille.jpg",
  banane: "/images/banane.jpg",
  mixte: "/images/mixte.jpg",
  evenement: "/images/evenement.jpg",
};

export const SEED_PRODUCTS: SeedProduct[] = [
  {
    slug: "nature-5",
    name: "Crêpes Nature",
    tagline: "La recette d’origine, fondante et beurrée",
    description:
      "Notre crêpe nature, c’est la vraie : pâte fine au lait entier, beurrée sur la crêpière, saupoudrée de sucre blanc à la sortie du feu. Elle se déguste seule, tiède, comme un souvenir d’enfance.\n\nParfaite pour les matins pressés ou les goûters de fin d’après-midi, elle se glisse partout — au bureau comme à la maison.",
    price: 1000,
    size: "Coffret 5 crêpes",
    serves: "2 personnes",
    category: "nature",
    categoryLabel: "Nature & lait",
    featured: false,
    badge: "",
    ingredients: ["Farine fine", "Lait entier", "Œufs frais", "Beurre", "Sucre"],
    images: [
      { url: IMG.nature, alt: "Crêpes nature beurrées saupoudrées de sucre" },
      { url: IMG.texture, alt: "Gros plan d’une crêpe nature pliée, beurre qui fond" },
      { url: IMG.hero, alt: "Assortiment de crêpes sucrées" },
    ],
  },
  {
    slug: "nature-10",
    name: "Crêpes Nature",
    tagline: "Le grand classique qui met tout le monde d’accord",
    description:
      "Le grand format de notre crêpe nature, pour partager sans compter. Dix crêpes beurrées, souples et dorées, nappées d’un voile de sucre.\n\nC’est le coffret qu’on réserve le plus souvent pour les familles — il y en a pour tout le monde, même pour celui qui ne mange « que de la nature ».",
    price: 2000,
    size: "Grand coffret 10 crêpes",
    serves: "4 à 6 personnes",
    category: "nature",
    categoryLabel: "Nature & lait",
    featured: true,
    badge: "Best-seller",
    ingredients: ["Farine fine", "Lait entier", "Œufs frais", "Beurre", "Sucre"],
    images: [
      { url: IMG.nature, alt: "Grand coffret de crêpes nature" },
      { url: IMG.hero, alt: "Assortiment de crêpes sucrées" },
      { url: IMG.texture, alt: "Gros plan d’une crêpe nature" },
    ],
  },
  {
    slug: "chocolat-7",
    name: "Crêpes au Chocolat",
    tagline: "Nappées d’un coulis de chocolat fondant",
    description:
      "Chaque crêpe reçoit une couche généreuse de coulis de chocolat noir au goût profond, dressée à la cuillère, exactement comme à la boutique.\n\nServies tièdes, les crêpes fondent littéralement sous la dent. C’est le préféré des grands enfants — ceux qui mettent la moustache au chocolat et n’en sont jamais vraiment vexés.",
    price: 1500,
    size: "Coffret 7 crêpes",
    serves: "2 à 3 personnes",
    category: "chocolat",
    categoryLabel: "Chocolat",
    featured: true,
    badge: "Populaire",
    ingredients: ["Farine fine", "Lait entier", "Œufs frais", "Beurre", "Chocolat noir 54 %", "Sucre"],
    images: [
      { url: IMG.chocolat, alt: "Crêpes au chocolat nappées de coulis" },
      { url: IMG.texture, alt: "Gros plan du coulis de chocolat sur crêpe" },
      { url: IMG.hero, alt: "Assortiment de crêpes sucrées" },
    ],
  },
  {
    slug: "chocolat-10",
    name: "Crêpes au Chocolat",
    tagline: "Le grand format pour les vrais amoureux du chocolat",
    description:
      "Dix crêpes, dix couches de chocolat noir : le grand coffret pour les soirées où tout le monde s’installe autour de la table.\n\nNous cuisons ces crêpes à la commande du jour, le coulis est préparé le matin même. Commandez avant 15h pour une livraison le soir.",
    price: 2000,
    size: "Grand coffret 10 crêpes",
    serves: "4 à 6 personnes",
    category: "chocolat",
    categoryLabel: "Chocolat",
    featured: false,
    badge: "",
    ingredients: ["Farine fine", "Lait entier", "Œufs frais", "Beurre", "Chocolat noir 54 %", "Sucre"],
    images: [
      { url: IMG.chocolat, alt: "Grand coffret de crêpes au chocolat" },
      { url: IMG.texture, alt: "Gros plan du coulis de chocolat" },
      { url: IMG.hero, alt: "Assortiment de crêpes sucrées" },
    ],
  },
  {
    slug: "nutella-7",
    name: "Crêpes à la Nutella",
    tagline: "La généreuse couche que personne ne refuse",
    description:
      "Une belle couche de crème de cacao-hazelnut, quelques éclats de noisette croquante, et on referme le coffret. Simple, mais d’une générosité qui parle d’elle-même.\n\nLe best-seller historique de la maison Olivera — celui que les clients appellent pour dire « encore une fois ».",
    price: 2000,
    size: "Coffret 7 crêpes",
    serves: "2 à 3 personnes",
    category: "nutella",
    categoryLabel: "Nutella",
    featured: true,
    badge: "Coup de cœur",
    ingredients: ["Farine fine", "Lait entier", "Œufs frais", "Beurre", "Crème de cacao-hazelnut", "Noisettes"],
    images: [
      { url: IMG.nutella, alt: "Crêpes à la Nutella avec éclats de noisettes" },
      { url: IMG.texture, alt: "Gros plan d’une crêpe à la Nutella" },
      { url: IMG.mixte, alt: "Coffret de crêpes assorties" },
    ],
  },
  {
    slug: "nutella-10",
    name: "Crêpes à la Nutella",
    tagline: "Dix crêpes, dix couches : le grand format",
    description:
      "Le coffret familial du Nutella. Dix crêpes cuites à la commande, nappées une à une, refermées dans un bac bien scellé pour arriver intactes chez vous.\n\nConseil de la maison : servez-les tièdes avec un café. Le reste, c’est l’histoire d’un après-midi qui s’arrête plus.",
    price: 2500,
    size: "Grand coffret 10 crêpes",
    serves: "4 à 6 personnes",
    category: "nutella",
    categoryLabel: "Nutella",
    featured: true,
    badge: "",
    ingredients: ["Farine fine", "Lait entier", "Œufs frais", "Beurre", "Crème de cacao-hazelnut", "Noisettes"],
    images: [
      { url: IMG.nutella, alt: "Grand coffret de crêpes Nutella" },
      { url: IMG.texture, alt: "Gros plan de la crème de cacao-hazelnut" },
      { url: IMG.hero, alt: "Assortiment de crêpes sucrées" },
    ],
  },
  {
    slug: "cere-la-10",
    name: "Crêpes Céréla",
    tagline: "Croquante et dorée, la saveur des petits-déjeuners",
    description:
      "Notre pâte Céréla est parfumée au céréale, dorée à point, puis nappée d’un caramel fin avant d’être saupoudrée de flocons croquants.\n\nEntre le petit-déjeuner et le dessert, la crêpe Céréla est l’heure du goûter dans ce qu’elle a de meilleur. Les enfants l’adoptent, les parents aussi — on ne juge pas.",
    price: 2000,
    size: "Coffret 10 crêpes",
    serves: "4 à 6 personnes",
    category: "cere-la",
    categoryLabel: "Céréla",
    featured: true,
    badge: "Best-seller",
    ingredients: ["Farine fine", "Lait entier", "Œufs frais", "Beurre", "Céréales croustillantes", "Caramel", "Sucre"],
    images: [
      { url: IMG.cere, alt: "Crêpes Céréla dorées saupoudrées de céréales" },
      { url: IMG.texture, alt: "Gros plan des crêpes Céréla" },
      { url: IMG.hero, alt: "Assortiment de crêpes sucrées" },
    ],
  },
  {
    slug: "cere-la-deluxe",
    name: "Crêpes Céréla Deluxe",
    tagline: "Céréla, caramel et cacao : la version généreuse",
    description:
      "La Céréla, mais avec trois fois plus de cœur : caramel plus épais, flocons plus croquants et un voile de cacao en poudre pour finir.\n\nNotre nouvelle saveur de la carte — arrivée il y a un mois, déjà commandée en double par une bonne moitié de nos habitués.",
    price: 2500,
    size: "Coffret 10 crêpes",
    serves: "4 à 6 personnes",
    category: "cere-la",
    categoryLabel: "Céréla",
    featured: false,
    badge: "Nouveau",
    ingredients: ["Farine fine", "Lait entier", "Œufs frais", "Beurre", "Céréales croustillantes", "Caramel", "Cacao en poudre"],
    images: [
      { url: IMG.cere, alt: "Crêpes Céréla Deluxe" },
      { url: IMG.texture, alt: "Gros plan du caramel et des flocons" },
      { url: IMG.chocolat, alt: "Crêpes au cacao" },
    ],
  },
  {
    slug: "vanille-10",
    name: "Crêpes Vanille & Lait",
    tagline: "Parfumées à la vanille, nappées de lait concentré",
    description:
      "Une pâte délicatement parfumée à la vanille, une nappe de lait concentré sucré et l’affaire est réglée.\n\nC’est la crêpe des fins de repas, celle qu’on s’autorise « juste une » — on ne compte pas combien en reste dans le coffret à la fin.",
    price: 2200,
    size: "Coffret 10 crêpes",
    serves: "4 à 6 personnes",
    category: "vanille",
    categoryLabel: "Vanille & lait",
    featured: false,
    badge: "",
    ingredients: ["Farine fine", "Lait entier", "Œufs frais", "Beurre", "Vanille", "Lait concentré"],
    images: [
      { url: IMG.vanille, alt: "Crêpes vanille nappées de lait concentré" },
      { url: IMG.texture, alt: "Gros plan des crêpes vanille" },
      { url: IMG.nature, alt: "Crêpes nature beurrées" },
    ],
  },
  {
    slug: "banane-10",
    name: "Crêpes Banane Caramel",
    tagline: "Morceaux de banane pochés au caramel",
    description:
      "Des bananes mûres coupées en rondelles, pochées dans un caramel léger, posées sur nos crêpes nature beurrées.\n\nUne saveur qui sent le week-end, la plage et le bon sieste — notre dernière entrée de carte, déjà plébiscitée à Tazibouo et à Lobia.",
    price: 2400,
    size: "Coffret 10 crêpes",
    serves: "4 à 6 personnes",
    category: "banane",
    categoryLabel: "Banane caramel",
    featured: false,
    badge: "Nouveau",
    ingredients: ["Farine fine", "Lait entier", "Œufs frais", "Beurre", "Bananes mûres", "Caramel"],
    images: [
      { url: IMG.banane, alt: "Crêpes banane caramel" },
      { url: IMG.texture, alt: "Gros plan de la banane au caramel" },
      { url: IMG.chocolat, alt: "Crêpes nappées de caramel" },
    ],
  },
  {
    slug: "mixte-12",
    name: "Coffret Découverte Mixte",
    tagline: "Nature, chocolat et Nutella : tous les goûts dans un même panier",
    description:
      "Quatre crêpes nature, quatre au chocolat, quatre à la Nutella : le coffret pour les tablées où chacun a son camp.\n\nC’est aussi notre meilleure porte d’entrée pour les bureaux : on envoie le mixte, le bureau redemande. Simple comme ça.",
    price: 3000,
    size: "Coffret 12 crêpes",
    serves: "5 à 7 personnes",
    category: "mixtes",
    categoryLabel: "Coffret mixte",
    featured: true,
    badge: "Idéal à partager",
    ingredients: ["Farine fine", "Lait entier", "Œufs frais", "Beurre", "Chocolat noir 54 %", "Crème de cacao-hazelnut"],
    images: [
      { url: IMG.mixte, alt: "Coffret mixte de crêpes aux trois saveurs" },
      { url: IMG.hero, alt: "Assortiment de crêpes sucrées" },
      { url: IMG.texture, alt: "Gros plan des crêpes" },
    ],
  },
  {
    slug: "evenement-40",
    name: "Panier Événement",
    tagline: "Le format anniversaire : nature, chocolat et Nutella mélangés",
    description:
      "Quarante crêpes réparties entre nature, chocolat et Nutella, présentées dans un grand panier avec emballage soigné — prêt à poser sur la table d’un anniversaire ou au milieu d’un bureau.\n\nCommandez au moins la veille au 07 10 05 69 94, on planifie la cuisson pour que tout arrive du jour.",
    price: 10000,
    size: "Panier 40 crêpes",
    serves: "15 à 25 personnes",
    category: "evenement",
    categoryLabel: "Événement",
    featured: true,
    badge: "Événement",
    ingredients: ["Farine fine", "Lait entier", "Œufs frais", "Beurre", "Chocolat noir 54 %", "Crème de cacao-hazelnut"],
    images: [
      { url: IMG.evenement, alt: "Grand panier de crêpes pour événement" },
      { url: IMG.mixte, alt: "Coffret mixte de crêpes" },
      { url: IMG.hero, alt: "Assortiment de crêpes sucrées" },
    ],
  },
  {
    slug: "evenement-80",
    name: "Grand Coffret Cérémonie",
    tagline: "Mariages, bureaux et grandes tablées — livrés sur rendez-vous",
    description:
      "Quatre-vingt crêpes dans les saveurs de votre choix, livrées à l’heure dite sur le lieu de la cérémonie : mariage, baptême, séminaire, kermesse.\n\nNous confirmons le planning avec vous par téléphone et envoyons le panier dans un bac isotherme. Vos invités gardent un souvenir sucré — c’est tout le but.",
    price: 18000,
    size: "Grand coffret 80 crêpes",
    serves: "30 à 45 personnes",
    category: "evenement",
    categoryLabel: "Événement",
    featured: true,
    badge: "Cérémonie",
    ingredients: ["Sur devis de saveurs", "Lait entier", "Œufs frais", "Beurre", "Chocolat, Nutella ou Céréla"],
    images: [
      { url: IMG.evenement, alt: "Grand format de crêpes pour cérémonie" },
      { url: IMG.evenement, alt: "Table d’événement garnie de crêpes" },
      { url: IMG.hero, alt: "Assortiment de crêpes sucrées" },
    ],
  },
];

export const SEED_REVIEWS: SeedReview[] = [
  { slug: "nature-5", author: "Adjoua Kouamé", rating: 5, title: "Comme avant", body: "Exactement la crêpe nature qu’on préparait à la maison. Beurrée, fine, encore tiède à l’arrivée. Je recommande les yeux fermés.", days: 6 },
  { slug: "nature-5", author: "Koffi Yao", rating: 4, title: "", body: "Bonne crêpe, honnête. J’aurais aimé un peu plus de sucre, mais c’est une question de goût. La livraison était rapide à Tazibouo.", days: 21 },
  { slug: "nature-5", author: "Affoué N’Guessan", rating: 5, title: "Le goûter parfait", body: "Commandée pour les enfants, fini en dix minutes. Le petit format de 5 crêpes est idéal pour essayer sans se tromper.", days: 34 },
  { slug: "nature-10", author: "Amadou Bamba", rating: 5, title: "Le préféré de la famille", body: "On en commande chaque week-end. Dix crêpes beurrées, personne ne se bat : tout le monde prend la sienne et ça passe tout seul.", days: 3 },
  { slug: "nature-10", author: "Aminata Traoré", rating: 5, title: "", body: "Arrivées en 1h30 à Lobia, bien emballées, tièdes. Le rapport quantité-prix est imbattable.", days: 12 },
  { slug: "nature-10", author: "Konan Aké", rating: 4, title: "Très bonne", body: "Très bonne crêpe, un peu fine à mon goût mais c’est la recette maison. Le service par téléphone est très carré.", days: 45 },
  { slug: "chocolat-7", author: "Aya Koné", rating: 5, title: "Le coulis, c’est ça la différence", body: "On sent que le chocolat est dosé sérieusement, pas une fine ligne comme ailleurs. Tièdes à l’arrivée, un délice.", days: 2 },
  { slug: "chocolat-7", author: "Ousmane Coulibaly", rating: 5, title: "", body: "Mon bureau en a commandé trois coffrets pour un atelier. Personne n’a touché au goûter habituel, tout est parti sur les crêpes.", days: 9 },
  { slug: "chocolat-7", author: "Mariam Ouattara", rating: 4, title: "Bon, mais vite terminé", body: "Très bon chocolat, crêpes moelleuses. Le 7 crêpes est un peu court pour deux adultes gourmands — passez au grand format.", days: 27 },
  { slug: "chocolat-10", author: "Yao Kouassi", rating: 5, title: "Commandé deux fois la même semaine", body: "J’avoue, j’ai faibli. Le grand format chocolat est dangereux : on finit par en commander une deuxième fois dans la semaine.", days: 5 },
  { slug: "chocolat-10", author: "Salimata Diarra", rating: 5, title: "", body: "Livraison à Kennedy impeccable, livreur très poli. Les crêpes sont arrivées à l’heure dite, tièdes comme promis.", days: 18 },
  { slug: "chocolat-10", author: "Ibrahim Bakayoko", rating: 4, title: "", body: "Bon produit, bon service. Petit bémol : j’aimerais un emballage encore plus solide pour les livraisons longues.", days: 39 },
  { slug: "nutella-7", author: "Aïssata Diallo", rating: 5, title: "La meilleure de Daloa, je le dis", body: "La couche de Nutella est généreuse jusqu’à la dernière crêpe. On a appelé au téléphone juste pour dire merci. Vraiment.", days: 1 },
  { slug: "nutella-7", author: "Mariama Cissé", rating: 5, title: "", body: "Commande pour l’anniversaire de mon fils : il a fini par pleurer de joie quand le livreur a sonné. Les 7 crêpes ont duré… quatre minutes.", days: 8 },
  { slug: "nutella-7", author: "Bourahima Séko", rating: 5, title: "Exactement comme sur la photo", body: "Photo fidèle, goûts fidèles. Crêpes souples, Nutella bien étalée, quelques noisettes. Rien à redire, on recommande.", days: 15 },
  { slug: "nutella-7", author: "Brahima Fofana", rating: 4, title: "", body: "Très bon coffret, livraison correcte à Orly. J’aurais aimé un peu de sucre glace en plus, sinon parfait.", days: 31 },
  { slug: "nutella-10", author: "Fatoumata Sanogo", rating: 5, title: "Le week-end de toute la famille", body: "Dix crêpes Nutella pour quatre : c’est parti en une soirée. La prochaine fois c’est deux coffrets, j’ai vu leurs yeux.", days: 4 },
  { slug: "nutella-10", author: "Serge B.", rating: 5, title: "", body: "On fait livrer chaque vendredi pour le bureau. Le grand format est bien scellé, rien ne coule, tout arrive tiède.", days: 11 },
  { slug: "nutella-10", author: "Rokia Touré", rating: 4, title: "Généreux, vraiment", body: "Très généreux comme d’habitude. La seule chose : pensez à réserver le samedi après-midi, c’est très demandé.", days: 29 },
  { slug: "cere-la-10", author: "Adjaratou Bamba", rating: 5, title: "La Céréla de mon enfance", body: "C’est exactement le goût de la crêpe Céréla qu’on faisait à la maison. Le croquant des flocons avec le caramel, c’est incroyable.", days: 2 },
  { slug: "cere-la-10", author: "Moussa Doumbia", rating: 5, title: "", body: "Commandée pour l’école : les élèves ont applaudi quand le livreur est arrivé. On a commandé en double pour la kermesse de fin d’année.", days: 10 },
  { slug: "cere-la-10", author: "Aïcha Kanté", rating: 4, title: "", body: "Bon goût, bien dosé. Le caramel est juste ce qu’il faut, pas trop. Livraison rapide à Gbeuli.", days: 24 },
  { slug: "cere-la-deluxe", author: "Aya Koné", rating: 5, title: "Le deluxe est encore meilleur", body: "J’essayais la version Deluxe par curiosité et c’est devenu ma préférée. Le voile de cacao en fin de crêpe change tout.", days: 3 },
  { slug: "cere-la-deluxe", author: "Thierry Sylla", rating: 5, title: "", body: "Nouvelle saveur testée, validée. Caramel plus épais, plus de croquant. La commande de la semaine a été prise.", days: 7 },
  { slug: "vanille-10", author: "Adama Camara", rating: 5, title: "Douceur pure", body: "La vanille est bien dosée, le lait concentré juste sucré. Une crêpe qui se mange tranquille, avec un bon café.", days: 6 },
  { slug: "vanille-10", author: "Lamine Touré", rating: 4, title: "", body: "Bonne surprise : je ne pensais pas que la vanille ferait ça. Livraison à Baoulé sans souci.", days: 19 },
  { slug: "banane-10", author: "Oumou Sylla", rating: 5, title: "La banane caramélisée, oui merci", body: "Les rondelles de banane sont bien pochées, le caramel ne coule pas partout. C’est notre nouveauté préférée du mois.", days: 4 },
  { slug: "banane-10", author: "Idriss Sangaré", rating: 5, title: "", body: "Goûté un vendredi, re-commandé le lundi. Le caramel est équilibré, la banane parfumée. Bravo pour cette saveur.", days: 14 },
  { slug: "mixte-12", author: "Sarata N’Dri", rating: 5, title: "La paix au sein du bureau", body: "Plus de disputes sur le goûter : chacun sa saveur. Le coffret mixte a sauvé plus d’une réunion de midi que je ne l’imaginais.", days: 5 },
  { slug: "mixte-12", author: "Abdoulaye Koné", rating: 5, title: "", body: "Parfait pour découvrir toutes les saveurs en un seul coffret. La répartition 4-4-4 est bien pensée.", days: 16 },
  { slug: "mixte-12", author: "Mireille Assié", rating: 4, title: "", body: "Très bon coffret, j’aurais juste aimé une part de Céréla au lieu d’une Nature. Mais c’est déjà très gourmand comme ça.", days: 28 },
  { slug: "evenement-40", author: "Moussa Guédé", rating: 5, title: "Anniversaire de 10 ans, réussite totale", body: "Quarante crêpes livrées à l’heure, bien présentées dans le panier. Les enfants ont tout mangé avant les parents. Merci Olivera !", days: 9 },
  { slug: "evenement-40", author: "Céline Ahou", rating: 5, title: "", body: "On a réservé par téléphone, tout était confirmé par rappel le matin même. Le panier est arrivé intact, crêpes encore tièdes.", days: 22 },
  { slug: "evenement-80", author: "Abdramane Diomandé", rating: 5, title: "Mariage de ma sœur", body: "Quatre-vingt crêpes pour 40 invités : tout le monde a eu sa part et encore. Livraison à l’heure sur le lieu, équipe très professionnelle.", days: 13 },
  { slug: "evenement-80", author: "Hawa Bamba", rating: 5, title: "", body: "Kermesse de l’école : le grand coffret a couvert toute la journée. Les parents ont demandé le numéro pour la rentrée prochaine.", days: 33 },
];

export interface SeedResult {
  products: number;
  images: number;
  reviews: number;
}

/** Vide puis remplit la base avec les données de démonstration. */
export async function runSeed(database: NodePgDatabase): Promise<SeedResult> {
  await database.delete(orderItems);
  await database.delete(orders);
  await database.delete(reviews);
  await database.delete(productImages);
  await database.delete(products);

  const idBySlug = new Map<string, number>();
  for (const p of SEED_PRODUCTS) {
    const [row] = await database
      .insert(products)
      .values({
        slug: p.slug,
        name: p.name,
        tagline: p.tagline,
        description: p.description,
        price: p.price,
        size: p.size,
        serves: p.serves,
        category: p.category,
        categoryLabel: p.categoryLabel,
        featured: p.featured,
        badge: p.badge,
        ingredients: p.ingredients,
        createdAt: daysAgo(Math.floor(Math.random() * 120) + 10),
      })
      .returning({ id: products.id });
    idBySlug.set(p.slug, row.id);
    for (let i = 0; i < p.images.length; i++) {
      await database.insert(productImages).values({
        productId: row.id,
        url: p.images[i].url,
        alt: p.images[i].alt,
        position: i,
      });
    }
  }

  for (const r of SEED_REVIEWS) {
    const pid = idBySlug.get(r.slug);
    if (!pid) continue;
    await database.insert(reviews).values({
      productId: pid,
      author: r.author,
      rating: r.rating,
      title: r.title,
      body: r.body,
      createdAt: daysAgo(r.days),
    });
  }

  for (const [slug, pid] of idBySlug) {
    const [agg] = await database
      .select({
        avg: sql<number>`round(avg(${reviews.rating})::numeric, 1)`,
        cnt: sql<number>`count(${reviews.id})::int`,
      })
      .from(reviews)
      .where(eq(reviews.productId, pid));
    await database
      .update(products)
      .set({
        rating: Math.round(Number(agg?.avg ?? 0) * 10) / 10,
        reviewCount: Number(agg?.cnt ?? 0),
      })
      .where(eq(products.slug, slug));
  }

  return {
    products: SEED_PRODUCTS.length,
    images: SEED_PRODUCTS.reduce((s, p) => s + p.images.length, 0),
    reviews: SEED_REVIEWS.length,
  };
}
