import type { Post } from "../types";

/** Article rédigé pour NJ Autos (13/12/2026), d'après Service-Public.fr (F1468), vérifié le 13/12/2026. */
export const documentsEnlevementEpave: Post = {
  slug: "documents-enlevement-epave",
  title: "Documents pour faire enlever une épave : la liste",
  description:
    "Carte grise, certificat de non-gage, cerfa 15776 : les documents pour faire enlever et détruire une épave, et que faire si la carte grise est perdue.",
  h1: "Faire enlever une épave : les documents à préparer",
  excerpt:
    "Trois documents suffisent dans la plupart des cas. Voici lesquels, comment les remplir, et les solutions si la carte grise est perdue, volée ou au nom d'une autre personne.",
  lead:
    "Le jour de l'enlèvement, ce sont les papiers qui font perdre du temps, rarement la voiture. Préparer les bons documents à l'avance permet un enlèvement rapide et une destruction en règle. Voici la liste, d'après Service-Public.fr.",
  cover: {
    src: "/images/blog/documents-enlevement-epave.webp",
    alt: "Carte grise, formulaire de cession, stylo et clé de voiture posés sur une table",
    caption: "Carte grise, certificat de cession et clé : le dossier à préparer avant l'enlèvement (image d'illustration).",
    width: 1344,
    height: 752,
  },
  category: "Démarches",
  author: "NJ Autos",
  date: "2026-12-12",
  sourcesCheckedOn: "13 décembre 2026",
  keyPoints: {
    title: "La liste en bref",
    items: [
      "**La carte grise**, avec la mention « Vendu le (date) pour destruction » ou « Cédé le (date) pour destruction », et votre signature. [1]",
      "**Le certificat de situation administrative** (dit « non-gage ») de moins de 15 jours. [1]",
      "**Le formulaire cerfa n°15776** (déclaration de cession), dont l'exemplaire n°2 est remis au centre VHU. [1]",
    ],
    tip: "Le certificat de situation administrative se télécharge gratuitement en ligne, en quelques minutes.",
  },
  blocks: [
    { type: "h2", text: "La carte grise" },
    {
      type: "p",
      text: "Sur le certificat d'immatriculation, inscrivez « Vendu le (jour/mois/année) pour destruction » ou « Cédé le (jour/mois/année) pour destruction », puis signez. Si la carte grise est au nom de plusieurs personnes, toutes doivent signer, sauf si l'une a une procuration. [1]",
    },
    { type: "h2", text: "Le certificat de situation administrative" },
    {
      type: "p",
      text: "Il prouve que le véhicule n'est pas gagé et qu'aucune opposition n'empêche sa cession. Il doit dater de moins de 15 jours. [1] Si une opposition apparaît (amende impayée, gage), réglez-la avant l'enlèvement : sinon, la destruction ne peut pas être enregistrée.",
    },
    { type: "h2", text: "La déclaration de cession (cerfa 15776)" },
    {
      type: "p",
      text: "Remplissez-la avec les coordonnées du centre VHU et, si possible, son numéro d'agrément. L'exemplaire n°2 est remis au centre. Dans la plupart des cas, c'est le centre VHU qui enregistre directement la cession. [1]",
    },
    { type: "h2", text: "Les cas particuliers" },
    {
      type: "table",
      caption: "Que fournir selon la situation (d'après Service-Public.fr)",
      head: ["Situation", "À fournir"],
      rows: [
        ["Carte grise perdue", "Déclaration de perte, certificat de situation administrative de moins de 15 jours, cerfa 15776"],
        ["Carte grise volée", "Déclaration de vol faite en gendarmerie ou au commissariat, puis les mêmes documents qu'en cas de perte"],
        ["Véhicule immatriculé à l'étranger", "Le certificat d'immatriculation étranger, remis au centre VHU"],
        ["Plusieurs titulaires", "La signature de chacun, sauf procuration"],
      ],
    },
    {
      type: "p",
      text: "Pour une succession, la personne qui signe doit pouvoir justifier qu'elle en a le droit. Expliquez la situation au moment de la demande : on vous dit ce qu'il faut préparer.",
    },
  ],
  faq: [
    {
      q: "Faut-il aller en préfecture ?",
      a: "Non. Les préfectures et sous-préfectures n'acceptent plus ces démarches au guichet. Le centre VHU enregistre la cession dans la plupart des cas ; sinon, elle se fait en ligne sur le site de l'ANTS. [1]",
    },
    {
      q: "Dois-je envoyer mes documents avant l'enlèvement ?",
      a: "Non. Vous les remettez le jour de l'enlèvement. Au moment de la demande, dites simplement quels documents vous avez.",
    },
  ],
  cta: {
    title: "Vos documents sont prêts ?",
    text: "Faites votre demande d'enlèvement : on vous confirme tout avant de venir.",
    label: "Demander un enlèvement",
    href: "/enlevement-epave#demande",
  },
  sources: [
    { label: "Service-Public.fr — Véhicule à détruire et certificat d'immatriculation (F1468)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1468" },
    { label: "ANTS — démarches liées à la cession d'un véhicule", url: "https://immatriculation.ants.gouv.fr/" },
  ],
  status: { contentVerified: true, publicationApproved: true },
};
