/**
 * Registre des pages principales : slug stable, SEO et intention.
 * Les cartes de pages détaillées (plan éditorial, maillage, éléments à vérifier)
 * sont reprises dans docs/SEO-STRATEGY.md.
 *
 * Les requêtes sont des HYPOTHÈSES de formulation : aucun volume de recherche
 * n'a été mesuré.
 */

export type PageKey =
  | "home"
  | "enlevement"
  | "depannage"
  | "remorquage"
  | "centreVhu"
  | "rachat"
  | "rachatTaxi"
  | "pros"
  | "contact"
  | "zones"
  | "conseils"
  | "mentions"
  | "confidentialite"
  | "conditions";

export interface PageEntry {
  path: string;
  /** Libellé court (navigation, fil d'Ariane). */
  label: string;
  title: string;
  description: string;
  h1: string;
  intent: string;
  primaryQuery: string | null;
  secondaryQueries: string[];
  /** Brouillon (ex. pages légales non validées) : visible, mais noindex. */
  draft?: boolean;
  /** Exclu du sitemap tout en restant accessible (ex. pages légales). */
  sitemap: boolean;
}

export const pages: Record<PageKey, PageEntry> = {
  home: {
    path: "/",
    label: "Accueil",
    title: "Épaviste Île-de-France : épave gratuite 24h/24 | NJ Autos",
    description:
      "Épaviste en Île-de-France 24h/24 et 7j/7 : enlèvement d'épave gratuit, dépannage, remorquage et rachat de véhicules. Basé aux Mureaux (78).",
    h1: "Enlèvement d'épave gratuit en Île-de-France, 24h/24",
    intent: "Navigation / choix du service",
    primaryQuery: "épaviste Île-de-France",
    secondaryQueries: ["enlèvement épave gratuit Île-de-France", "dépannage remorquage Yvelines", "épaviste 78"],
    sitemap: true,
  },
  enlevement: {
    path: "/enlevement-epave",
    label: "Enlèvement d'épave",
    title: "Enlèvement d'épave gratuit en Île-de-France",
    description:
      "Voiture en panne, accidentée ou hors d'usage : enlèvement gratuit si elle est complète, en Île-de-France, en Normandie et jusqu'à 200 km des Mureaux.",
    h1: "Enlèvement d'épave gratuit",
    intent: "Transactionnelle : obtenir un enlèvement",
    primaryQuery: "enlèvement épave gratuit",
    secondaryQueries: [
      "épaviste gratuit",
      "enlèvement voiture épave",
      "enlèvement voiture non roulante",
      "enlèvement véhicule hors d'usage",
    ],
    sitemap: true,
  },
  depannage: {
    path: "/depannage",
    label: "Dépannage",
    title: "Dépannage auto 24h/24 en Île-de-France",
    description:
      "Panne, batterie à plat, crevaison ou accident : dépannage de voiture et d'utilitaire 24h/24 et 7j/7 en Île-de-France depuis Les Mureaux (78).",
    h1: "Dépannage auto 24h/24 et 7j/7",
    intent: "Transactionnelle urgente : faire dépanner un véhicule",
    primaryQuery: "dépannage auto 24h/24",
    secondaryQueries: [
      "dépanneuse Île-de-France",
      "dépannage voiture Yvelines",
      "dépannage auto 78",
      "dépanneur près de chez moi",
      "dépannage utilitaire",
    ],
    sitemap: true,
  },
  remorquage: {
    path: "/remorquage",
    label: "Remorquage",
    title: "Remorquage voiture toutes distances",
    description:
      "Remorquage de voiture, SUV ou utilitaire sur camion plateau : vers un garage, un domicile ou un centre VHU, en Île-de-France et toutes distances.",
    h1: "Remorquage de véhicule toutes distances",
    intent: "Transactionnelle : faire transporter un véhicule",
    primaryQuery: "remorquage voiture",
    secondaryQueries: [
      "remorquage voiture Île-de-France",
      "transport voiture plateau",
      "remorquage véhicule longue distance",
      "remorquage utilitaire",
      "camion plateau voiture",
    ],
    sitemap: true,
  },
  centreVhu: {
    path: "/centre-vhu",
    label: "Centre VHU",
    title: "Centre VHU agréé : prise en charge de votre véhicule",
    description:
      "Comment un véhicule hors d'usage est remis à un centre VHU agréé, quels documents préparer et ce que vous recevez. Le rôle de chacun, expliqué simplement.",
    h1: "Prise en charge par un centre VHU : comment ça se passe",
    intent: "Informationnelle puis transactionnelle",
    primaryQuery: "centre VHU",
    secondaryQueries: [
      "centre VHU agréé Île-de-France",
      "certificat de destruction véhicule",
      "faire détruire sa voiture",
    ],
    sitemap: true,
  },
  rachat: {
    path: "/rachat-vehicule",
    label: "Rachat de véhicule",
    title: "Rachat de voiture en panne ou accidentée",
    description:
      "Faites racheter votre voiture en panne, accidentée ou non roulante en Île-de-France. Décrivez son état, joignez des photos : offre après étude.",
    h1: "Rachat de voiture en panne, accidentée ou non roulante",
    intent: "Transactionnelle : obtenir une étude de rachat",
    primaryQuery: "rachat voiture en panne",
    secondaryQueries: [
      "rachat véhicule non roulant",
      "rachat voiture accidentée Île-de-France",
      "vendre voiture non roulante",
      "rachat voiture moteur HS",
      "rachat voiture cash",
    ],
    sitemap: true,
  },
  rachatTaxi: {
    path: "/rachat-taxi",
    label: "Rachat de taxi",
    title: "Rachat de taxi à Paris et en Île-de-France",
    description:
      "Rachat de taxi à Paris et en Île-de-France : fort kilométrage, accidenté ou en panne, VTC compris. Décrivez le véhicule, offre après étude.",
    h1: "Rachat de taxi à fort kilométrage ou accidenté",
    intent: "Transactionnelle : vendre un taxi usé ou accidenté",
    primaryQuery: "rachat taxi",
    secondaryQueries: [
      "rachat taxi Paris",
      "vendre son taxi",
      "rachat taxi accidenté",
      "rachat taxi gros kilométrage",
      "rachat VTC",
    ],
    sitemap: true,
  },
  pros: {
    path: "/professionnels",
    label: "Professionnels",
    title: "Épaviste pour garages et flottes en Île-de-France",
    description:
      "Garages, carrossiers, assureurs, bailleurs, flottes : enlèvement d'épaves, remorquage et rachat de véhicules en Île-de-France, 24h/24.",
    h1: "Enlèvement d'épaves et remorquage pour les professionnels",
    intent: "B2B : enlèvement d'épaves et rachat de véhicules pour professionnels",
    primaryQuery: "enlèvement épave garage",
    secondaryQueries: [
      "épaviste professionnel Île-de-France",
      "enlèvement épaves carrossier",
      "enlèvement épave parking bailleur",
      "enlèvement VHU flotte entreprise",
      "rachat véhicule professionnel",
    ],
    sitemap: true,
  },
  contact: {
    path: "/contact",
    label: "Contact",
    title: "Contacter NJ Autos",
    description:
      "Téléphone 24h/24 et formulaire de contact. Pour un enlèvement, un dépannage ou un rachat, le formulaire dédié pose les questions utiles.",
    h1: "Nous contacter",
    intent: "Navigation : joindre l'entreprise",
    primaryQuery: null,
    secondaryQueries: [],
    sitemap: true,
  },
  zones: {
    path: "/zones-intervention",
    label: "Zones d'intervention",
    title: "Zones : Île-de-France, Normandie et 200 km",
    description:
      "Enlèvement d'épave, dépannage et remorquage dans les 8 départements d'Île-de-France, en Normandie et jusqu'à 200 km autour des Mureaux (78).",
    h1: "Zones d'intervention",
    intent: "Navigation locale",
    primaryQuery: "épaviste Île-de-France",
    secondaryQueries: ["épaviste Yvelines", "épaviste Normandie", "enlèvement épave Val-d'Oise"],
    sitemap: true,
  },
  conseils: {
    path: "/blog",
    label: "Blog",
    title: "Blog : épave, dépannage, documents et rachat",
    description:
      "Guides pratiques : enlèvement d'épave gratuit, documents à préparer, que faire en cas de panne, rôle du centre VHU et vente d'une voiture en panne.",
    h1: "Le blog NJ Autos",
    intent: "Informationnelle",
    primaryQuery: null,
    secondaryQueries: [],
    sitemap: true,
  },
  mentions: {
    path: "/mentions-legales",
    label: "Mentions légales",
    title: "Mentions légales",
    description: "Mentions légales du site NJ Autos.",
    h1: "Mentions légales",
    intent: "Légale",
    primaryQuery: null,
    secondaryQueries: [],
    sitemap: false,
  },
  confidentialite: {
    path: "/confidentialite",
    label: "Confidentialité",
    title: "Politique de confidentialité",
    description: "Comment les données transmises via les formulaires NJ Autos sont utilisées.",
    h1: "Politique de confidentialité",
    intent: "Légale",
    primaryQuery: null,
    secondaryQueries: [],
    sitemap: false,
  },
  conditions: {
    path: "/conditions",
    label: "Conditions",
    title: "Conditions d'utilisation et de service",
    description: "Conditions d'utilisation du site et des demandes NJ Autos.",
    h1: "Conditions d'utilisation et de service",
    intent: "Légale",
    primaryQuery: null,
    secondaryQueries: [],
    sitemap: false,
  },
};
