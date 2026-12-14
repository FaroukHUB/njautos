import type { Post } from "../types";

/** Article rédigé pour NJ Autos (13/12/2026). Sources officielles vérifiées le 13/12/2026. */
export const enlevementEpaveGratuitIdf: Post = {
  slug: "enlevement-epave-gratuit-ile-de-france",
  title: "Épave gratuite en Île-de-France : les conditions",
  description:
    "Enlèvement d'épave gratuit en Île-de-France : quand c'est vraiment gratuit, ce qu'il faut préparer et comment se passe l'intervention, de l'appel au certificat.",
  h1: "Enlèvement d'épave gratuit en Île-de-France : ce qu'il faut savoir",
  excerpt:
    "Véhicule complet, accès possible, documents prêts : les trois conditions d'un enlèvement vraiment gratuit, et le déroulement concret d'une intervention en région parisienne.",
  lead:
    "Une voiture qui ne roule plus prend de la place, coûte une assurance et finit parfois par attirer l'attention de la fourrière. En Île-de-France, la faire enlever gratuitement est possible dans la plupart des cas. Voici comment ça marche, ce qu'il faut préparer et les cas où la gratuité ne s'applique pas.",
  cover: {
    src: "/images/blog/enlevement-epave-gratuit-ile-de-france.webp",
    alt: "Vieille citadine grise, pneu crevé, immobilisée sur le parking d'une résidence de banlieue",
    caption: "Un véhicule complet laissé sur un parking de résidence : un cas d'enlèvement gratuit (image d'illustration).",
    width: 1344,
    height: 752,
  },
  category: "Enlèvement d'épave",
  author: "NJ Autos",
  date: "2026-12-13",
  sourcesCheckedOn: "13 décembre 2026",
  keyPoints: {
    title: "L'essentiel",
    highlight: "Gratuit si le véhicule est complet et accessible.",
    items: [
      "**Complet** : moteur, pot catalytique et batterie sont encore là.",
      "**Accessible** : la dépanneuse peut s'approcher et charger le véhicule sans manœuvre exceptionnelle.",
      "**Documents** : carte grise, certificat de situation administrative de moins de 15 jours et déclaration de cession. [1]",
    ],
    tip: "Avant d'appeler, prenez deux photos : le véhicule, et l'endroit où il se trouve (entrée de parking, portail, rue).",
  },
  blocks: [
    { type: "h2", text: "Pourquoi l'enlèvement peut être gratuit" },
    {
      type: "p",
      text: "Un véhicule hors d'usage complet contient des métaux et des pièces qui ont une valeur une fois traités par un centre VHU agréé. C'est ce qui permet de proposer l'enlèvement sans frais. La remise d'un véhicule complet à un centre VHU est d'ailleurs gratuite pour son propriétaire. [1] [2]",
    },
    {
      type: "p",
      text: "À l'inverse, une voiture dont on a retiré le moteur, le catalyseur ou les roues a perdu une partie de cette valeur, et son chargement est plus compliqué. Dans ce cas, l'enlèvement n'est pas forcément gratuit : les conditions vous sont annoncées avant le déplacement.",
    },

    { type: "h2", text: "Les situations les plus fréquentes en région parisienne" },
    {
      type: "list",
      items: [
        "**Voiture en sous-sol de résidence** : la hauteur à l'entrée du parking décide si la dépanneuse peut descendre. Notez-la, elle est presque toujours affichée.",
        "**Voiture garée dans la rue depuis des mois** : faites-la enlever avant qu'elle ne soit signalée. Une fois en fourrière, il faut d'abord la récupérer.",
        "**Voiture dans un garage de pavillon** : dites si les roues tournent et si le volant se déverrouille, pour savoir si elle peut être tirée jusqu'au camion.",
        "**Voiture d'un parent décédé ou parti en maison de retraite** : précisez qui détient la carte grise et qui peut signer.",
      ],
    },

    { type: "h2", text: "Comment se passe l'intervention" },
    {
      type: "list",
      ordered: true,
      items: [
        "Vous appelez ou remplissez le formulaire : commune, véhicule, état, accès.",
        "On vérifie avec vous que l'enlèvement est faisable et gratuit, et on fixe l'heure de passage.",
        "Le jour venu, vous remettez les documents et les clés. Le véhicule est chargé sur le plateau.",
        "Il est conduit dans un centre VHU agréé, qui le dépollue, le recycle et délivre le certificat de destruction. [1]",
      ],
    },
    {
      type: "p",
      text: "En Île-de-France, NJ Autos intervient 24h/24 depuis Les Mureaux (78). Vous pouvez donc choisir un créneau tôt le matin, en soirée ou le week-end, ce qui est souvent plus simple dans une rue étroite ou un parking fréquenté.",
    },

    { type: "h2", text: "Ce que vous n'avez plus à faire après" },
    {
      type: "p",
      text: "Dans la plupart des cas, c'est le centre VHU qui enregistre la cession pour destruction. Pensez simplement à résilier votre assurance une fois le certificat de destruction obtenu, et gardez-le précieusement. [1]",
    },
  ],
  faq: [
    {
      q: "Mon véhicule n'a plus de batterie : est-il encore « complet » ?",
      a: "Dites-le simplement dans votre demande. Une batterie manquante ne bloque pas forcément l'enlèvement, mais elle peut changer les conditions : elles vous sont annoncées avant le déplacement.",
    },
    {
      q: "Peut-on enlever une voiture sans clés ?",
      a: "Souvent oui, mais il faut le savoir à l'avance : la direction ou la boîte peuvent être bloquées, ce qui change la façon de charger.",
    },
    {
      q: "Combien de temps faut-il pour obtenir le certificat de destruction ?",
      a: "C'est le centre VHU qui le délivre. Les textes officiels ne fixent pas de délai précis pour le particulier ; demandez-le lors de la remise. [1]",
    },
  ],
  cta: {
    eyebrow: "Une épave à faire enlever ?",
    title: "Demandez un enlèvement gratuit",
    text: "Décrivez le véhicule et son accès : on vous confirme les conditions avant de venir.",
    label: "Faire ma demande",
    href: "/enlevement-epave#demande",
  },
  sources: [
    { label: "Service-Public.fr — Véhicule à détruire (F1468)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1468" },
    { label: "Ministère de la Transition écologique — Véhicules hors d'usage", url: "https://www.ecologie.gouv.fr/politiques-publiques/vehicules-hors-dusage-vhu" },
  ],
  status: { contentVerified: true, publicationApproved: true },
};
