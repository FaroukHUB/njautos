import type { Post } from "../types";

/** Article rédigé pour NJ Autos (13/12/2026). */
export const vendreVoitureEnPanne: Post = {
  slug: "vendre-voiture-en-panne",
  title: "Voiture en panne : vendre, réparer ou faire enlever ?",
  description:
    "Voiture en panne ou accidentée : la réparer, la vendre en l'état ou la faire enlever comme épave ? Les critères pour choisir et le déroulé d'un rachat.",
  h1: "Voiture en panne : la vendre, la réparer ou la faire enlever ?",
  excerpt:
    "Le coût de la réparation, la valeur du véhicule et son état décident de la bonne option. Voici comment trancher, et ce qu'il faut fournir pour une offre de rachat.",
  lead:
    "Un moteur cassé, une boîte qui lâche, un accident : quand une voiture tombe en panne, trois options s'offrent à vous. La réparer, la vendre en l'état, ou la faire enlever comme épave. Le bon choix dépend surtout de deux chiffres : ce que coûte la réparation, et ce que vaut la voiture.",
  cover: {
    src: "/images/blog/vendre-voiture-en-panne.webp",
    alt: "Monospace bleu en panne, capot ouvert, garé devant un pavillon de banlieue",
    caption: "Une voiture en panne devant un pavillon : réparer, vendre ou faire enlever ? (image d'illustration).",
    width: 1344,
    height: 752,
  },
  category: "Rachat",
  author: "NJ Autos",
  date: "2026-12-11",
  keyPoints: {
    title: "Pour décider vite",
    items: [
      "**Réparation inférieure à la valeur** : faire réparer reste souvent le plus intéressant.",
      "**Réparation supérieure à la valeur, voiture récente** : un rachat en l'état est souvent possible.",
      "**Voiture ancienne et lourdement endommagée** : l'enlèvement gratuit en épave est la solution la plus simple.",
    ],
  },
  blocks: [
    { type: "h2", text: "Comparer le coût de la réparation et la valeur de la voiture" },
    {
      type: "p",
      text: "Demandez un devis de réparation et regardez ce que vaut une voiture équivalente en bon état. Si la réparation coûte presque autant que la voiture, il vaut souvent mieux la vendre en l'état. Une voiture récente, même en panne, garde de la valeur : ses pièces, sa carrosserie et son équipement intéressent les professionnels.",
    },
    { type: "h2", text: "Ce qu'il faut pour une offre de rachat" },
    {
      type: "list",
      items: [
        "Le modèle, l'année, la motorisation et le kilométrage.",
        "La panne ou les dégâts, décrits simplement.",
        "Des photos : avant, arrière, côtés, intérieur, compteur.",
        "La carte grise à votre nom et les clés.",
      ],
    },
    {
      type: "p",
      text: "Une première offre sur photos reste indicative : le prix définitif est confirmé en voyant le véhicule. Si la voiture n'a pas de valeur de revente, on vous propose l'enlèvement gratuit en épave à la place.",
    },
    { type: "h2", text: "Le cas des taxis et des VTC" },
    {
      type: "p",
      text: "Un taxi ou un VTC affiche souvent un kilométrage très élevé, mais il a été entretenu régulièrement. Il peut garder une vraie valeur, même accidenté ou en panne. NJ Autos rachète les taxis de Paris et d'Île-de-France après étude.",
    },
  ],
  faq: [
    {
      q: "Le rachat est-il payé le jour de l'enlèvement ?",
      a: "Les modalités de paiement sont convenues avec vous au moment de l'offre définitive, avant l'enlèvement.",
    },
    {
      q: "Pouvez-vous venir chercher la voiture si elle ne roule plus ?",
      a: "Oui, c'est le principe : le véhicule est chargé sur notre plateau, là où il se trouve.",
    },
  ],
  cta: {
    title: "Une voiture en panne à vendre ?",
    text: "Décrivez-la et envoyez quelques photos : offre après étude.",
    label: "Demander une étude de rachat",
    href: "/rachat-vehicule#demande",
  },
  sources: [],
  status: { contentVerified: true, publicationApproved: true },
};
