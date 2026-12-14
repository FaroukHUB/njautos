import type { FaqItem, Sector } from "./types";
import { CONFIRMED, CITY_MISSING, dep, depSlug } from "./shared";
import { CITY_GEO, DEPARTMENT_GEO } from "./geo";

/**
 * Pages de département : Île-de-France (8), Normandie (5) et départements situés
 * dans un rayon d'environ 200 km autour des Mureaux (16). Chaque page a son
 * propre texte : pas de modèle recopié d'un département à l'autre.
 */

export type DepGroup = "idf" | "normandie" | "rayon";

interface DepInput {
  code: string;
  group: DepGroup;
  locative: string;
  /** Distance à vol d'oiseau Les Mureaux → préfecture (km). */
  km: number;
  description: string;
  keywords: string[];
  lead: string;
  content: { title: string; paragraphs: string[]; roads?: string };
  access: string[];
  faq: FaqItem[];
  neighbours: string[];
}

function department(i: DepInput): Sector & { group: DepGroup } {
  const g = DEPARTMENT_GEO.find((d) => d.code === i.code)!;
  const d = dep(i.code);
  const facts = [
    {
      text:
        i.code === "75"
          ? "Paris est à la fois une commune et un département (75), découpé en 20 arrondissements."
          : `Préfecture : ${g.prefecture}. Le département porte le numéro ${i.code}.`,
      source: "Découpage administratif officiel",
    },
  ];
  if (i.km > 0) {
    facts.push({
      text:
        i.code === "78"
          ? "NJ Autos est installé aux Mureaux, dans le nord des Yvelines."
          : `${i.code === "75" ? "Paris" : g.prefecture} est à environ ${i.km} km à vol d'oiseau des Mureaux (78), point de départ de la dépanneuse.`,
      source: "Calcul à partir des coordonnées des communes",
    });
  }
  const title =
    i.group === "idf"
      ? `Épaviste ${d.name} (${i.code}) : enlèvement gratuit 24h/24`
      : `Épaviste ${d.name} (${i.code}) : enlèvement d'épave`;
  return {
    slug: g.slug,
    name: d.name,
    kind: "department",
    group: i.group,
    locative: i.locative,
    department: d,
    postalCodes: [],
    status: { ...CONFIRMED },
    seo: {
      title: title.length > 52 ? `Épaviste ${d.name} (${i.code})` : title,
      description: i.description,
      h1: `Enlèvement d'épave gratuit ${i.locative}`,
      intent: `Locale : trouver un épaviste, un dépanneur ou un remorqueur ${i.locative}`,
      primaryQuery: `épaviste ${i.code}`,
      secondaryQueries: i.keywords,
    },
    lead: i.lead,
    accessTips: i.access,
    localFacts: facts,
    faq: i.faq,
    form: { city: "" },
    missing: CITY_MISSING,
    related: i.neighbours.map(depSlug),
    depContent: i.content,
    km: i.km,
  };
}

/** Distance de la préfecture quand elle a sa page ville. */
const km = (slug: string) => CITY_GEO[slug]?.km ?? 0;

export const departmentSectors = [
  // ------------------------------------------------------------------ Île-de-France
  department({
    code: "78",
    group: "idf",
    locative: "dans les Yvelines",
    km: 0,
    description:
      "Épaviste dans les Yvelines (78), basé aux Mureaux : enlèvement d'épave gratuit, dépannage et remorquage 24h/24, de Mantes à Versailles et Rambouillet.",
    keywords: ["épaviste 78", "enlèvement épave Yvelines", "dépannage Yvelines", "épaviste Mantes", "casse auto 78"],
    lead:
      "Les Yvelines, c'est chez nous : la dépanneuse NJ Autos part des Mureaux, entre Meulan et Aubergenville. Du Mantois à la plaine de Versailles, en passant par la boucle de Seine et la forêt de Rambouillet, c'est le département où nous intervenons le plus souvent, pour une épave, une panne ou un remorquage.",
    content: {
      title: "Un département que l'on connaît par cœur",
      paragraphs: [
        "Les Yvelines mêlent des réalités très différentes : centres anciens aux rues serrées comme à Saint-Germain-en-Laye ou Versailles, grands quartiers d'habitat collectif au Val Fourré ou à Trappes, zones pavillonnaires de la vallée de la Seine et villages du sud du département. Pour une dépanneuse, cela change tout : l'accès à un parking souterrain de résidence ne se prépare pas comme la sortie d'une voiture garée dans une cour de ferme.",
        "Être installé aux Mureaux nous place au milieu de l'axe Mantes – Poissy – Saint-Germain. Pour la vallée de la Seine, le Mantois et les communes autour de Cergy, le trajet est court. Pour le sud (Rambouillet, la vallée de Chevreuse), comptez davantage de route, mais l'intervention reste la même : véhicule complet et accessible, enlèvement gratuit.",
        "Une voiture qui ne roule plus depuis des mois au fond d'un parking, un utilitaire accidenté après un choc sur l'A13, une citadine en panne au pied d'un immeuble : dans tous les cas, appelez ou décrivez le véhicule dans le formulaire, avec la commune et le type d'accès.",
      ],
      roads: "Axes principaux : A13, A14, A12, N10, N12, N13 et N184.",
    },
    access: [
      "Indiquez la commune et le quartier : dans le Mantois comme à Versailles, le stationnement et la largeur des rues varient beaucoup d'un secteur à l'autre.",
      "Parking de résidence : précisez le niveau, la hauteur sous plafond et qui peut ouvrir le portail ou la barrière.",
      "Véhicule sur une voie rapide (A13, N13, N12) : mettez-vous en sécurité derrière la glissière et appelez directement.",
    ],
    faq: [
      {
        q: "Vous êtes vraiment basés dans les Yvelines ?",
        a: "Oui, aux Mureaux (78130). C'est de là que part la dépanneuse, ce qui explique des trajets courts dans le nord du département et la vallée de la Seine.",
      },
      {
        q: "Intervenez-vous aussi dans le sud des Yvelines, vers Rambouillet ?",
        a: "Oui, tout le département est couvert, de Bonnières-sur-Seine à Rambouillet. Seul le temps de trajet change ; il vous est annoncé au téléphone.",
      },
      {
        q: "Ma voiture est en panne sur l'A13 : que faire ?",
        a: "Sur autoroute, la sécurité passe en premier : feux de détresse, gilet, sortez du véhicule et passez derrière la glissière. Utilisez les bornes d'appel orange : sur les autoroutes, le dépannage est organisé par des dépanneurs agréés. Une fois le véhicule sorti de l'autoroute, nous pouvons le reprendre ou le remorquer.",
      },
    ],
    neighbours: ["95", "92", "91", "28", "27"],
  }),
  department({
    code: "95",
    group: "idf",
    locative: "dans le Val-d'Oise",
    km: 15,
    description:
      "Enlèvement d'épave gratuit dans le Val-d'Oise (95) : Cergy, Argenteuil, Sarcelles, Pontoise. Dépannage et remorquage 24h/24, à quelques minutes des Mureaux.",
    keywords: ["épaviste 95", "enlèvement épave Val-d'Oise", "épaviste Cergy", "dépannage Val-d'Oise", "casse auto 95"],
    lead:
      "Le Val-d'Oise commence juste de l'autre côté de la Seine quand on part des Mureaux. Cergy-Pontoise est à un quart d'heure de route en temps normal, et le reste du département, d'Argenteuil au Vexin, est couvert pour l'enlèvement d'épave, le dépannage et le remorquage.",
    content: {
      title: "Ville nouvelle, banlieue dense et Vexin : trois terrains différents",
      paragraphs: [
        "Le département alterne des secteurs très urbains, comme Argenteuil, Sarcelles ou Garges-lès-Gonesse, avec l'agglomération de Cergy-Pontoise, construite autour de dalles et de parkings souterrains, et le parc naturel du Vexin, fait de villages et de chemins agricoles. Chaque secteur a ses contraintes d'accès : dalle piétonne, parking collectif, ou véhicule stocké dans une grange.",
        "À Cergy et Pontoise, les véhicules immobilisés se trouvent souvent dans des parkings souterrains de résidence. Le plus important est alors de connaître la hauteur à l'entrée et de prévenir le gestionnaire. Dans le Vexin, c'est l'inverse : il y a de la place, mais le chemin doit être praticable pour un camion plateau.",
        "Dans l'est du département, autour de Roissy et de Gonesse, les axes sont très fréquentés aux heures de pointe : indiquer un créneau large facilite l'organisation.",
      ],
      roads: "Axes principaux : A15, A115, A1, A16, N184 et la Francilienne (N104).",
    },
    access: [
      "Cergy-Pontoise : précisez si le véhicule est sur une dalle, dans un parking souterrain ou dans une rue accessible en voiture.",
      "Vexin : décrivez le chemin d'accès (goudronné, empierré, en terre) et la place disponible pour manœuvrer.",
      "Indiquez si un badge ou une télécommande est nécessaire pour entrer dans la résidence.",
    ],
    faq: [
      {
        q: "Combien de temps pour venir à Cergy depuis Les Mureaux ?",
        a: "Les deux villes sont proches (une douzaine de kilomètres à vol d'oiseau). Le délai réel dépend de l'heure et de la circulation ; il vous est donné au téléphone.",
      },
      {
        q: "Enlevez-vous les voitures dans les villages du Vexin ?",
        a: "Oui. Le véhicule doit être accessible pour un camion plateau : décrivez le chemin et l'endroit exact où il se trouve.",
      },
      {
        q: "Un véhicule abandonné sur le parking de ma résidence à Argenteuil peut-il être enlevé ?",
        a: "Un enlèvement privé suppose l'accord du propriétaire du véhicule et sa carte grise. Si le propriétaire est inconnu, le syndic doit passer par la procédure prévue (signalement, fourrière). Appelez-nous pour en parler.",
      },
    ],
    neighbours: ["78", "92", "93", "60", "27"],
  }),
  department({
    code: "92",
    group: "idf",
    locative: "dans les Hauts-de-Seine",
    km: km("nanterre"),
    description:
      "Épaviste dans les Hauts-de-Seine (92) : enlèvement d'épave gratuit en parking souterrain ou dans la rue, dépannage et remorquage 24h/24.",
    keywords: ["épaviste 92", "enlèvement épave Hauts-de-Seine", "dépannage 92", "épaviste Nanterre", "enlèvement voiture parking souterrain"],
    lead:
      "Dans les Hauts-de-Seine, la plupart des voitures immobilisées ne sont pas dans la rue mais en sous-sol : parkings de résidence, de bureaux ou parkings publics. Notre dépanneuse vient depuis Les Mureaux par l'A14 ou la N13, et nous préparons chaque enlèvement en fonction de l'accès.",
    content: {
      title: "Sous-sols, rampes et hauteurs limitées",
      paragraphs: [
        "De Nanterre à Boulogne-Billancourt, en passant par Colombes, Courbevoie ou Rueil-Malmaison, l'habitat est dense et le stationnement souvent souterrain. Une voiture qui ne démarre plus au deuxième sous-sol d'une résidence ne se sort pas comme une voiture garée au bord du trottoir : rampe en courbe, hauteur limitée et place pour manœuvrer comptent autant que l'état du véhicule.",
        "Quand le camion plateau ne peut pas descendre, le véhicule doit être amené jusqu'à un endroit accessible. Selon l'état des roues et de la direction, c'est souvent possible, mais il faut le savoir avant de venir. Une photo de l'entrée du parking, avec le panneau de hauteur maximale, nous fait gagner beaucoup de temps.",
        "Autour de La Défense et sur les quais de Seine, la circulation impose des créneaux : un enlèvement en soirée ou tôt le matin est parfois plus simple. Comme nous travaillons 24h/24, c'est possible.",
      ],
      roads: "Axes principaux : A86, A14, N13, N118 et le boulevard circulaire de La Défense.",
    },
    access: [
      "Notez la hauteur maximale affichée à l'entrée du parking et le niveau où se trouve le véhicule.",
      "Indiquez si les roues tournent et si le volant se déverrouille : cela permet de savoir si on peut le déplacer jusqu'au camion.",
      "Prévenez le gardien ou le syndic, surtout pour un parking de bureaux fermé le week-end.",
    ],
    faq: [
      {
        q: "Pouvez-vous sortir une voiture d'un parking souterrain à Boulogne ou Courbevoie ?",
        a: "Souvent oui. Tout dépend de la hauteur, de la rampe et de l'état du véhicule. Envoyez une photo de l'entrée du parking avec votre demande : on vous dit avant de venir si c'est faisable.",
      },
      {
        q: "Intervenez-vous tard le soir dans le 92 ?",
        a: "Oui, NJ Autos fonctionne 24h/24 et 7j/7. Un créneau en dehors des heures de pointe est même souvent plus pratique dans les Hauts-de-Seine.",
      },
      {
        q: "Ma voiture est trop basse pour monter sur un plateau : est-ce un problème ?",
        a: "Signalez-le dans la demande (véhicule surbaissé, bas de caisse endommagé). Le chargement est adapté, par exemple avec des rampes plus douces.",
      },
    ],
    neighbours: ["75", "78", "95", "93", "94", "91"],
  }),
  department({
    code: "75",
    group: "idf",
    locative: "à Paris",
    km: km("paris"),
    description:
      "Épaviste à Paris (75) : enlèvement d'épave gratuit dans les 20 arrondissements, dépannage et remorquage 24h/24, parkings souterrains compris.",
    keywords: ["épaviste Paris", "enlèvement épave Paris", "dépannage Paris 24h/24", "remorquage Paris", "épaviste 75"],
    lead:
      "À Paris, une voiture en panne ou une épave pose vite des problèmes : stationnement payant, parkings souterrains étroits, rues à sens unique. NJ Autos intervient dans les 20 arrondissements, de jour comme de nuit, pour l'enlèvement d'épave, le dépannage et le remorquage.",
    content: {
      title: "Intervenir dans Paris intra-muros",
      paragraphs: [
        "Dans la capitale, la très grande majorité des véhicules immobilisés sont garés dans la rue ou dans un parking souterrain. Dans la rue, le temps presse : stationnement payant et risque d'enlèvement par la fourrière si la voiture reste trop longtemps. En sous-sol, ce sont les contraintes techniques qui comptent : hauteur, rampes, places étroites.",
        "Pour préparer l'intervention, l'arrondissement suffit au départ. L'adresse précise vous est demandée au moment de fixer l'heure. Dans les quartiers où la circulation est dense, un passage tôt le matin, en soirée ou le week-end est souvent plus rapide. Notre service fonctionne 24h/24, ce qui permet de choisir le bon moment.",
        "Attention : si votre véhicule a déjà été emmené en fourrière, ce n'est plus un enlèvement privé. Il faut d'abord le récupérer auprès de la préfecture de police. Dites-le-nous, on vous explique la marche à suivre.",
      ],
      roads: "Accès par le boulevard périphérique, l'A13, l'A14, l'A1, l'A4 et l'A6.",
    },
    access: [
      "Indiquez l'arrondissement (75001 à 75020) et si le véhicule est dans la rue ou en parking.",
      "Parking : notez la hauteur maximale, le niveau et les horaires d'ouverture s'il ferme la nuit.",
      "Véhicule dans la rue : précisez s'il gêne la circulation et s'il a reçu un avis de la préfecture de police.",
    ],
    faq: [
      {
        q: "Intervenez-vous dans tous les arrondissements de Paris ?",
        a: "Oui, du 1er au 20e. Le délai dépend de l'heure et de la circulation : il vous est annoncé au téléphone.",
      },
      {
        q: "Ma voiture a été mise en fourrière : pouvez-vous la récupérer ?",
        a: "La sortie de fourrière se fait d'abord auprès de la préfecture de police, avec vos documents. Ensuite, si le véhicule ne roule pas, nous pouvons le remorquer ou l'enlever comme épave.",
      },
      {
        q: "Un taxi parisien à fort kilométrage peut-il être racheté ?",
        a: "Oui, c'est même une de nos spécialités : taxis à gros kilométrage, accidentés ou en panne. Décrivez-le dans le formulaire de rachat de taxi.",
        link: { href: "/rachat-taxi", label: "Rachat de taxi" },
      },
    ],
    neighbours: ["92", "93", "94"],
  }),
  department({
    code: "93",
    group: "idf",
    locative: "en Seine-Saint-Denis",
    km: km("bobigny"),
    description:
      "Enlèvement d'épave gratuit en Seine-Saint-Denis (93) : Saint-Denis, Montreuil, Aulnay, Bobigny. Dépannage et remorquage de voiture 24h/24.",
    keywords: ["épaviste 93", "enlèvement épave Seine-Saint-Denis", "dépannage 93", "épaviste Saint-Denis", "casse auto 93"],
    lead:
      "En Seine-Saint-Denis, NJ Autos intervient aussi bien au pied des immeubles que dans les zones d'activité ou les rues pavillonnaires. Épave au parking, voiture en panne, utilitaire accidenté : nous venons depuis Les Mureaux par l'A86 ou l'A1, de jour comme de nuit.",
    content: {
      title: "Un département dense, des situations très variées",
      paragraphs: [
        "Le 93 compte de grandes villes très peuplées, comme Saint-Denis, Montreuil, Aubervilliers ou Aulnay-sous-Bois, avec beaucoup d'habitat collectif et de parkings de résidence. On y trouve aussi de vastes zones d'activité, autour du Bourget, de Bobigny ou de Saint-Denis, où les professionnels ont souvent plusieurs véhicules à faire enlever.",
        "Dans les quartiers d'habitat collectif, les voitures immobilisées depuis longtemps sont souvent garées sur le parking de la résidence. Si c'est la vôtre, l'enlèvement est simple : carte grise, pièce d'identité, et le véhicule est enlevé gratuitement s'il est complet. Si le propriétaire est inconnu, c'est au bailleur ou au syndic de lancer la procédure officielle.",
        "Pour les garages, carrossiers et flottes du département, nous pouvons regrouper plusieurs enlèvements le même jour.",
      ],
      roads: "Axes principaux : A1, A3, A86, A103, N2, N3 et le boulevard périphérique.",
    },
    access: [
      "Précisez si le véhicule est sur un parking de résidence, dans une rue ou sur un site professionnel.",
      "Parking fermé : indiquez qui détient la clé ou le badge (gardien, bailleur, vous-même).",
      "Plusieurs véhicules (garage, flotte) : indiquez le nombre et leur état pour organiser un passage groupé.",
    ],
    faq: [
      {
        q: "Enlevez-vous plusieurs véhicules d'un coup pour un garage du 93 ?",
        a: "Oui, les enlèvements groupés sont possibles pour les garages, carrossiers et entreprises. Indiquez le nombre de véhicules et leur état dans la demande professionnelle.",
        link: { href: "/professionnels", label: "Espace professionnels" },
      },
      {
        q: "Une voiture abandonnée gêne sur le parking de notre résidence : pouvez-vous l'enlever ?",
        a: "Pas sans l'accord de son propriétaire. Le bailleur ou le syndic doit d'abord faire constater l'abandon et suivre la procédure prévue. Si le propriétaire est identifié et d'accord, l'enlèvement est simple.",
      },
      {
        q: "Ma voiture est en panne sur l'A86 : que faire ?",
        a: "Mettez-vous en sécurité derrière la glissière, gilet sur le dos, et appelez. Sur les voies rapides, la priorité est de dégager le véhicule le plus vite possible.",
      },
    ],
    neighbours: ["75", "95", "77", "94", "92"],
  }),
  department({
    code: "94",
    group: "idf",
    locative: "dans le Val-de-Marne",
    km: km("creteil"),
    description:
      "Épaviste dans le Val-de-Marne (94) : enlèvement d'épave gratuit à Créteil, Vitry, Champigny, Saint-Maur. Dépannage et remorquage 24h/24.",
    keywords: ["épaviste 94", "enlèvement épave Val-de-Marne", "dépannage 94", "épaviste Créteil", "casse auto 94"],
    lead:
      "Dans le Val-de-Marne, nous enlevons les épaves, dépannons et remorquons les véhicules dans tout le département, des bords de Marne au plateau de Créteil. La dépanneuse vient des Mureaux ; le délai dépend surtout de la circulation sur l'A86, et il vous est annoncé au moment de l'appel.",
    content: {
      title: "Bords de Marne, grands ensembles et zones d'activité",
      paragraphs: [
        "Le Val-de-Marne associe des villes résidentielles en bord de Marne, comme Saint-Maur-des-Fossés ou Nogent, des quartiers d'habitat collectif à Créteil, Vitry ou Champigny, et de grandes zones économiques autour d'Orly et de Rungis. Chaque secteur a ses contraintes : rues étroites et stationnement en épi d'un côté, parkings de résidence de l'autre.",
        "À Saint-Maur ou Champigny, beaucoup de véhicules immobilisés sont stockés dans une allée de pavillon ou un garage individuel. Il faut alors vérifier que la dépanneuse peut s'approcher, et que la voiture peut être sortie du garage si elle ne roule plus. À Créteil ou Vitry, ce sont plutôt les parkings souterrains qui demandent de la préparation.",
        "Autour d'Orly et de Rungis, nous intervenons aussi pour les professionnels : utilitaires accidentés, véhicules de flotte en fin de vie.",
      ],
      roads: "Axes principaux : A4, A6, A86, A106, N6, N19 et N406.",
    },
    access: [
      "Pavillon : indiquez si le véhicule est dans un garage, une allée ou la rue, et la largeur du portail.",
      "Parking souterrain : précisez la hauteur, le niveau et la présence d'une rampe en courbe.",
      "Zone d'activité : donnez le nom de l'entreprise et l'entrée à utiliser pour le camion.",
    ],
    faq: [
      {
        q: "Ma voiture est bloquée dans le garage de mon pavillon à Saint-Maur : pouvez-vous la sortir ?",
        a: "Oui, si le camion peut s'approcher et que le véhicule peut être tiré ou poussé jusqu'à lui. Indiquez si les roues tournent et envoyez une photo de l'accès.",
      },
      {
        q: "Travaillez-vous avec les entreprises autour d'Orly et de Rungis ?",
        a: "Oui : enlèvement de véhicules hors d'usage, remorquage et rachat pour les professionnels, avec possibilité de passages groupés.",
        link: { href: "/professionnels", label: "Espace professionnels" },
      },
      {
        q: "L'enlèvement est-il vraiment gratuit dans le 94 ?",
        a: "Oui, pour un véhicule complet (moteur, pot catalytique, batterie) et accessible. Si ce n'est pas le cas, les conditions vous sont annoncées avant le déplacement.",
      },
    ],
    neighbours: ["75", "93", "77", "91", "92"],
  }),
  department({
    code: "91",
    group: "idf",
    locative: "dans l'Essonne",
    km: km("evry-courcouronnes"),
    description:
      "Enlèvement d'épave gratuit dans l'Essonne (91) : Évry, Corbeil, Massy, Savigny. Dépannage et remorquage 24h/24 jusqu'au sud du département.",
    keywords: ["épaviste 91", "enlèvement épave Essonne", "dépannage Essonne", "épaviste Évry", "casse auto 91"],
    lead:
      "L'Essonne va de la banlieue dense du nord, autour de Massy et Savigny, aux campagnes du Hurepoix et du Gâtinais au sud. NJ Autos intervient dans tout le département pour l'enlèvement d'épave, le dépannage et le remorquage, en passant par l'A86 et l'A6 ou par la N118.",
    content: {
      title: "Du plateau de Saclay au sud rural",
      paragraphs: [
        "Le nord de l'Essonne ressemble à la petite couronne : villes denses, résidences avec parking, grands axes saturés aux heures de pointe. Le centre, autour d'Évry-Courcouronnes et de Corbeil-Essonnes, mélange quartiers d'habitat collectif et zones d'activité. Le sud, vers Étampes, Milly-la-Forêt ou Dourdan, est beaucoup plus rural.",
        "Plus on descend vers le sud, plus les véhicules immobilisés se trouvent dans des cours de ferme, des hangars ou au bout de chemins. Il y a de la place, mais il faut décrire précisément l'accès, surtout après la pluie.",
        "Sur l'A6 et la N104 (la Francilienne), les pannes et accidents sont fréquents. En cas de problème sur ces axes, la sécurité passe d'abord : sortez du véhicule et appelez.",
      ],
      roads: "Axes principaux : A6, A10, A86, N104 (Francilienne), N118, N20 et N7.",
    },
    access: [
      "Sud de l'Essonne : décrivez le chemin d'accès et l'endroit exact du véhicule (cour, hangar, champ).",
      "Nord du département : précisez le type de parking et la hauteur maximale si le véhicule est en sous-sol.",
      "Panne sur la Francilienne ou l'A6 : mettez-vous en sécurité avant toute chose, puis appelez.",
    ],
    faq: [
      {
        q: "Intervenez-vous dans le sud de l'Essonne, vers Étampes ?",
        a: "Oui, tout le département est couvert. Le délai est plus long que pour le nord de l'Essonne ; il vous est annoncé avant l'intervention.",
      },
      {
        q: "Ma voiture est sur un terrain privé depuis des années : est-elle enlevable ?",
        a: "Oui, si vous en êtes le propriétaire ou si vous avez son accord et la carte grise. Si des pièces manquent ou si l'accès est difficile, dites-le dans la demande.",
      },
      {
        q: "Pouvez-vous remorquer ma voiture jusqu'à mon garage à Massy ?",
        a: "Oui. Le remorquage vers le garage de votre choix est possible partout en Essonne et au-delà.",
        link: { href: "/remorquage", label: "Remorquage" },
      },
    ],
    neighbours: ["78", "92", "94", "77", "45", "28"],
  }),
  department({
    code: "77",
    group: "idf",
    locative: "en Seine-et-Marne",
    km: km("melun"),
    description:
      "Épaviste en Seine-et-Marne (77) : enlèvement d'épave gratuit à Meaux, Melun, Chelles, Pontault-Combault. Dépannage et remorquage 24h/24.",
    keywords: ["épaviste 77", "enlèvement épave Seine-et-Marne", "dépannage 77", "épaviste Meaux", "casse auto 77"],
    lead:
      "La Seine-et-Marne couvre près de la moitié de l'Île-de-France. Des villes de Marne-la-Vallée aux villages de la Brie et du Gâtinais, NJ Autos se déplace pour enlever une épave, dépanner ou remorquer une voiture. Plus le trajet est long, plus il est utile de préparer la demande.",
    content: {
      title: "Le plus grand département d'Île-de-France",
      paragraphs: [
        "La Seine-et-Marne est le département le plus étendu de la région. L'ouest, de Chelles à Pontault-Combault et Marne-la-Vallée, est urbain et bien desservi. Le reste est en grande partie rural : grandes exploitations de la Brie, forêt de Fontainebleau, vallées du Loing et de la Seine.",
        "Dans les communes rurales, les véhicules hors d'usage sont souvent stockés dans des corps de ferme, des hangars ou au fond d'un terrain. La place ne manque pas, mais un chemin détrempé ou un portail trop étroit peut empêcher le camion d'approcher. Une photo de l'accès suffit souvent à lever le doute.",
        "Pour les longs trajets, nous essayons de regrouper les interventions dans un même secteur. Si vous n'êtes pas pressé, un créneau souple permet souvent de venir plus vite qu'on ne le pense.",
      ],
      roads: "Axes principaux : A4, A5, A6, A104 et la Francilienne (N104), N4 et N36.",
    },
    access: [
      "Commune rurale : décrivez le chemin d'accès, la largeur du portail et l'état du terrain par temps de pluie.",
      "Marne-la-Vallée et ouest du département : précisez le type de parking et qui peut ouvrir l'accès.",
      "Indiquez plusieurs créneaux possibles : cela aide à regrouper les déplacements lointains.",
    ],
    faq: [
      {
        q: "Venez-vous jusqu'à Fontainebleau ou Provins ?",
        a: "Oui, toute la Seine-et-Marne est couverte. Le délai dépend de la distance depuis Les Mureaux et du planning ; il vous est annoncé avant l'intervention.",
      },
      {
        q: "Mon véhicule est dans un champ : peut-il être enlevé ?",
        a: "Oui si le camion peut s'approcher sans s'embourber. Décrivez le terrain et sa distance par rapport au chemin le plus proche.",
      },
      {
        q: "Rachetez-vous les voitures en panne en Seine-et-Marne ?",
        a: "Oui. Un véhicule qui garde une valeur peut être racheté après étude : décrivez son état et joignez des photos.",
        link: { href: "/rachat-vehicule", label: "Rachat de véhicule" },
      },
    ],
    neighbours: ["93", "94", "91", "60", "02", "51", "10", "89", "45"],
  }),

  // ------------------------------------------------------------------ Normandie
  department({
    code: "27",
    group: "normandie",
    locative: "dans l'Eure",
    km: km("evreux"),
    description:
      "Enlèvement d'épave gratuit dans l'Eure (27) : Évreux, Vernon, Louviers, Pont-Audemer. Dépannage et remorquage depuis Les Mureaux, 24h/24.",
    keywords: ["épaviste 27", "enlèvement épave Eure", "épaviste Évreux", "épaviste Vernon", "dépannage Eure"],
    lead:
      "L'Eure est le département normand le plus proche des Mureaux : Vernon est à une trentaine de kilomètres, Évreux à moins de 60. NJ Autos y enlève les épaves gratuitement, dépanne et remorque les véhicules, des bords de Seine au pays d'Ouche.",
    content: {
      title: "La porte de la Normandie, à côté des Yvelines",
      paragraphs: [
        "En suivant la Seine depuis les Yvelines, on entre dans l'Eure par Vernon et Gaillon. C'est le secteur normand où nous intervenons le plus souvent, grâce à l'A13 qui relie directement Les Mureaux à la vallée de la Seine.",
        "Une grande partie du département est rurale : plateaux du Vexin normand et de Saint-André, pays d'Ouche, vallées de l'Eure et de la Risle. Les véhicules hors d'usage s'y trouvent souvent dans des cours, des granges ou des terrains privés. Plus on s'éloigne des grands axes, plus il est important de bien décrire l'accès.",
        "À Évreux, Louviers ou Val-de-Reuil, les situations ressemblent davantage à celles de la région parisienne : parkings de résidence, zones d'activité, véhicules de flotte.",
      ],
      roads: "Axes principaux : A13, A28, A154, N13, N154 et D6015.",
    },
    access: [
      "Indiquez le nom du hameau ou du lieu-dit en plus de la commune : beaucoup de communes de l'Eure sont très étendues.",
      "Cour ou grange : précisez la largeur de l'entrée et si le sol est stable par temps de pluie.",
      "Véhicule sur l'A13 ou la N154 : mettez-vous en sécurité et appelez.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Vernon et Évreux ?",
        a: "Oui, ce sont même deux villes que nous desservons régulièrement : Vernon est à environ 33 km des Mureaux, Évreux à environ 56 km.",
      },
      {
        q: "Le véhicule est dans un hameau isolé du pays d'Ouche : est-ce possible ?",
        a: "Oui. Le délai sera plus long et il vaut mieux indiquer plusieurs créneaux, mais l'enlèvement reste gratuit pour un véhicule complet et accessible.",
      },
      {
        q: "Pouvez-vous remorquer une voiture de l'Eure vers l'Île-de-France ?",
        a: "Oui, le remorquage toutes distances fait partie de nos services, dans un sens comme dans l'autre.",
        link: { href: "/remorquage", label: "Remorquage" },
      },
    ],
    neighbours: ["78", "95", "76", "14", "61", "28", "60"],
  }),
  department({
    code: "76",
    group: "normandie",
    locative: "en Seine-Maritime",
    km: km("rouen"),
    description:
      "Épaviste en Seine-Maritime (76) : enlèvement d'épave gratuit à Rouen, au Havre, à Dieppe. Remorquage et dépannage, intervention organisée depuis Les Mureaux.",
    keywords: ["épaviste 76", "enlèvement épave Seine-Maritime", "épaviste Rouen", "épaviste Le Havre", "casse auto 76"],
    lead:
      "De Rouen au Havre, en passant par le pays de Caux et la côte d'Albâtre, NJ Autos intervient en Seine-Maritime pour l'enlèvement d'épave gratuit, le remorquage et le rachat de véhicules. Rouen est à moins de 80 km des Mureaux par l'A13.",
    content: {
      title: "Deux grandes agglomérations et un vaste plateau",
      paragraphs: [
        "La Seine-Maritime s'organise autour de deux grandes villes : Rouen, préfecture de la région Normandie, et Le Havre, grand port à l'embouchure de la Seine. Autour, le pays de Caux et le pays de Bray sont des territoires agricoles, avec de nombreux villages et hameaux.",
        "Dans les agglomérations, on retrouve les situations habituelles : parkings de résidence, véhicules immobilisés dans la rue, flottes d'entreprises dans les zones portuaires et industrielles. À la campagne, ce sont les cours de ferme et les hangars qui dominent.",
        "Pour les secteurs les plus éloignés, comme Dieppe ou Le Tréport, nous organisons les déplacements par tournées. Indiquer vos disponibilités sur plusieurs jours permet de vous proposer une date rapidement.",
      ],
      roads: "Axes principaux : A13, A28, A29, A150, A151 et N27.",
    },
    access: [
      "Rouen et Le Havre : précisez le quartier, le type de parking et les contraintes d'accès (badge, hauteur).",
      "Pays de Caux et pays de Bray : décrivez le chemin et l'emplacement exact du véhicule sur la propriété.",
      "Zone portuaire ou industrielle : donnez le nom de l'entreprise et l'entrée à utiliser pour un camion.",
    ],
    faq: [
      {
        q: "Allez-vous jusqu'au Havre ?",
        a: "Oui. Le Havre est à environ 140 km des Mureaux : le déplacement est organisé à l'avance, en général en regroupant plusieurs interventions.",
      },
      {
        q: "Combien coûte l'enlèvement d'une épave à Rouen ?",
        a: "Rien, si le véhicule est complet (moteur, pot catalytique, batterie) et accessible. Sinon, les conditions vous sont annoncées avant le déplacement.",
      },
      {
        q: "Rachetez-vous des véhicules accidentés en Seine-Maritime ?",
        a: "Oui, après étude : décrivez le véhicule, ses dégâts et joignez des photos.",
        link: { href: "/rachat-vehicule", label: "Rachat de véhicule" },
      },
    ],
    neighbours: ["27", "14", "60", "80"],
  }),
  department({
    code: "14",
    group: "normandie",
    locative: "dans le Calvados",
    km: km("caen"),
    description:
      "Enlèvement d'épave gratuit dans le Calvados (14) : Caen, Lisieux, Bayeux, côte Fleurie. Remorquage et rachat de véhicules organisés depuis Les Mureaux.",
    keywords: ["épaviste 14", "enlèvement épave Calvados", "épaviste Caen", "remorquage Calvados", "casse auto 14"],
    lead:
      "Le Calvados est plus loin des Mureaux que l'Eure, mais l'A13 y mène directement. NJ Autos y organise l'enlèvement gratuit des épaves, le remorquage et le rachat de véhicules, autour de Caen, dans le pays d'Auge et sur la côte.",
    content: {
      title: "Caen, la côte et le bocage",
      paragraphs: [
        "Caen concentre une grande partie de la population du département, avec ses quartiers d'habitat collectif, ses zones commerciales et sa périphérie pavillonnaire. Sur la côte, de Honfleur à Bayeux, beaucoup de logements sont des résidences secondaires : il arrive qu'une voiture y reste immobilisée des mois sans que personne ne s'en occupe.",
        "Dans le pays d'Auge et le Bessin, les véhicules hors d'usage se trouvent souvent dans des propriétés rurales, au bout de chemins bordés de haies. Une description précise de l'accès évite les mauvaises surprises.",
        "Le Calvados étant à plus de 150 km, les interventions y sont planifiées. Pour une panne urgente, nous vous indiquerons honnêtement si un dépanneur local sera plus rapide.",
      ],
      roads: "Axes principaux : A13, A84, A29, A132 et N13.",
    },
    access: [
      "Résidence secondaire : indiquez qui sera présent pour ouvrir et remettre les clés et la carte grise.",
      "Pays d'Auge ou Bessin : décrivez le chemin d'accès et la place disponible pour manœuvrer.",
      "Donnez plusieurs créneaux : les déplacements dans le Calvados sont regroupés par tournée.",
    ],
    faq: [
      {
        q: "Intervenez-vous vraiment dans le Calvados depuis l'Île-de-France ?",
        a: "Oui, pour l'enlèvement d'épave, le remorquage et le rachat. Ces interventions sont planifiées à l'avance ; pour une urgence, on vous dit franchement si un dépanneur local sera plus rapide.",
      },
      {
        q: "Ma voiture est dans une résidence secondaire sur la côte : comment faire ?",
        a: "Il faut que quelqu'un soit présent le jour de l'enlèvement avec la carte grise, ou que vous ayez organisé la remise des documents. Expliquez la situation dans la demande.",
      },
      {
        q: "Pouvez-vous rapatrier un véhicule du Calvados vers Paris ?",
        a: "Oui, le remorquage longue distance est possible. Indiquez le point de départ et la destination.",
        link: { href: "/remorquage", label: "Remorquage" },
      },
    ],
    neighbours: ["27", "76", "61", "50"],
  }),
  department({
    code: "61",
    group: "normandie",
    locative: "dans l'Orne",
    km: km("alencon"),
    description:
      "Épaviste dans l'Orne (61) : enlèvement d'épave gratuit à Alençon, Argentan, Flers, L'Aigle. Remorquage et rachat de véhicules sur rendez-vous.",
    keywords: ["épaviste 61", "enlèvement épave Orne", "épaviste Alençon", "enlèvement voiture Orne"],
    lead:
      "L'Orne est un département rural, avec de petites villes et beaucoup de hameaux. NJ Autos y enlève gratuitement les véhicules hors d'usage et organise remorquages et rachats, sur rendez-vous, d'Alençon à L'Aigle et de Flers à Mortagne-au-Perche.",
    content: {
      title: "Un territoire rural, des enlèvements bien préparés",
      paragraphs: [
        "Dans l'Orne, les véhicules à faire enlever sont rarement dans un parking souterrain. Ce sont plutôt des voitures stockées dans une grange, une cour de ferme ou au fond d'un terrain, parfois depuis des années.",
        "Ces situations sont faciles à gérer si l'accès est bien décrit : largeur du chemin, état du sol, distance entre le véhicule et l'endroit où le camion peut se garer. Si la voiture ne roule plus et que ses roues sont bloquées, dites-le : le chargement se prépare différemment.",
        "Alençon est à environ 150 km des Mureaux : les interventions dans l'Orne sont planifiées, souvent en tournée avec d'autres demandes du secteur.",
      ],
      roads: "Axes principaux : A28, A88, N12 et N26.",
    },
    access: [
      "Donnez le lieu-dit et un point de repère visible depuis la route.",
      "Précisez si le véhicule est sur ses roues et s'il peut être tiré jusqu'au chemin.",
      "Indiquez vos disponibilités sur une ou deux semaines pour faciliter la tournée.",
    ],
    faq: [
      {
        q: "Une vieille voiture dort dans ma grange depuis des années : la reprenez-vous ?",
        a: "Oui. Si elle est complète, l'enlèvement est gratuit. Si des pièces manquent ou si elle est difficile à sortir, dites-le : les conditions vous sont annoncées avant le déplacement.",
      },
      {
        q: "Faut-il que la voiture ait encore sa carte grise ?",
        a: "Oui, la carte grise (certificat d'immatriculation) est normalement nécessaire. En cas de perte, des solutions existent : expliquez la situation.",
        link: { href: "/centre-vhu", label: "Documents à préparer" },
      },
      {
        q: "Combien de temps faut-il attendre dans l'Orne ?",
        a: "Les déplacements sont regroupés : le délai dépend des autres demandes du secteur. Il vous est annoncé dès l'étude de votre demande.",
      },
    ],
    neighbours: ["27", "14", "50", "72", "28", "53"],
  }),
  department({
    code: "50",
    group: "normandie",
    locative: "dans la Manche",
    km: km("saint-lo"),
    description:
      "Enlèvement d'épave gratuit dans la Manche (50) : Saint-Lô, Coutances, Avranches, Cherbourg. Remorquage et rachat de véhicules sur rendez-vous.",
    keywords: ["épaviste 50", "enlèvement épave Manche", "épaviste Saint-Lô", "enlèvement voiture Manche"],
    lead:
      "La Manche est le département normand le plus éloigné des Mureaux. NJ Autos y intervient sur rendez-vous pour l'enlèvement d'épave, le remorquage et le rachat de véhicules, en regroupant les demandes par secteur, de Saint-Lô au Cotentin.",
    content: {
      title: "Des interventions planifiées",
      paragraphs: [
        "Avec plus de 200 km entre Les Mureaux et Saint-Lô, nous ne prétendons pas faire du dépannage d'urgence dans la Manche : un dépanneur local sera plus rapide en cas de panne sur la route. En revanche, pour une épave à enlever, un véhicule à racheter ou un remorquage longue distance, une intervention planifiée fonctionne très bien.",
        "Le département est surtout rural : bocage, petites routes, fermes isolées. Les véhicules hors d'usage s'y trouvent souvent sur des propriétés privées, ce qui facilite l'enlèvement si le chemin est praticable.",
        "Pour Cherbourg et le nord du Cotentin, comme pour Avranches au sud, les dates sont fixées en fonction des autres demandes du secteur.",
      ],
      roads: "Axes principaux : A84, N13, N174 et N175.",
    },
    access: [
      "Indiquez la commune déléguée ou le lieu-dit : beaucoup de communes de la Manche ont fusionné.",
      "Expliquez par où arriver et où le camion peut stationner dans la Manche.",
      "Proposez plusieurs dates : les interventions sont organisées en tournée.",
    ],
    faq: [
      {
        q: "Faites-vous du dépannage d'urgence dans la Manche ?",
        a: "Non, la distance est trop grande pour un dépannage rapide. Nous intervenons sur rendez-vous pour l'enlèvement d'épave, le remorquage longue distance et le rachat.",
      },
      {
        q: "Est-ce gratuit même si c'est loin des Mureaux ?",
        a: "Pour un véhicule complet et accessible, oui. Si la situation est particulière (véhicule incomplet, accès difficile), les conditions vous sont annoncées avant le déplacement.",
      },
      {
        q: "Pouvez-vous transporter une voiture de la Manche vers l'Île-de-France ?",
        a: "Oui, c'est un remorquage longue distance : indiquez le départ, l'arrivée et l'état du véhicule.",
        link: { href: "/remorquage", label: "Remorquage" },
      },
    ],
    neighbours: ["14", "61", "53"],
  }),

  // ------------------------------------------------------------------ Rayon de 200 km
  department({
    code: "28",
    group: "rayon",
    locative: "en Eure-et-Loir",
    km: km("chartres"),
    description:
      "Épaviste en Eure-et-Loir (28) : enlèvement d'épave gratuit à Dreux, Chartres, Châteaudun. Dépannage et remorquage, à moins d'une heure des Mureaux.",
    keywords: ["épaviste 28", "enlèvement épave Eure-et-Loir", "épaviste Chartres", "épaviste Dreux", "casse auto 28"],
    lead:
      "L'Eure-et-Loir touche les Yvelines : Dreux est à environ 50 km des Mureaux, Chartres à moins de 70. NJ Autos y enlève les épaves gratuitement, dépanne et remorque les véhicules, des villes jusqu'aux fermes de la Beauce et du Perche.",
    content: {
      title: "Beauce, Perche et vallée de l'Eure",
      paragraphs: [
        "Le nord du département, autour de Dreux, est tourné vers l'Île-de-France, avec beaucoup de trajets quotidiens vers les Yvelines. Chartres, la préfecture, est au cœur de la Beauce, grande plaine agricole. À l'ouest, le Perche est plus vallonné et boisé.",
        "En Beauce, les exploitations agricoles ont de grands espaces : il est fréquent d'y trouver de vieux véhicules immobilisés depuis longtemps. Les accès sont généralement faciles, sauf après de fortes pluies sur les chemins de terre.",
        "À Dreux et Chartres, les situations sont plus urbaines : parkings de résidence, rues étroites des centres anciens, zones d'activité.",
      ],
      roads: "Axes principaux : A11, A10, N12, N154 et N10.",
    },
    access: [
      "Exploitation agricole : précisez si le chemin est carrossable et où se trouve le véhicule.",
      "Centre ancien de Chartres ou Dreux : indiquez si une rue est étroite ou à sens unique.",
      "Panne sur la N12 ou l'A11 : mettez-vous en sécurité et appelez.",
    ],
    faq: [
      {
        q: "Intervenez-vous rapidement à Dreux ?",
        a: "Dreux est l'un des secteurs hors Île-de-France les plus proches des Mureaux. Le délai dépend du planning et de l'heure ; il vous est annoncé au téléphone.",
      },
      {
        q: "Enlevez-vous les vieux véhicules agricoles ?",
        a: "Nous enlevons les voitures et utilitaires légers. Pour un tracteur ou un engin agricole, appelez-nous pour en parler avant toute chose.",
      },
      {
        q: "Peut-on vous confier une voiture accidentée à Chartres ?",
        a: "Oui : remorquage vers le garage de votre choix, enlèvement comme épave ou étude de rachat, selon ce que vous souhaitez.",
      },
    ],
    neighbours: ["78", "91", "27", "61", "72", "41", "45"],
  }),
  department({
    code: "60",
    group: "rayon",
    locative: "dans l'Oise",
    km: km("beauvais"),
    description:
      "Enlèvement d'épave gratuit dans l'Oise (60) : Beauvais, Creil, Compiègne, Senlis. Dépannage et remorquage 24h/24, juste au nord du Val-d'Oise.",
    keywords: ["épaviste 60", "enlèvement épave Oise", "épaviste Beauvais", "épaviste Creil", "casse auto 60"],
    lead:
      "L'Oise commence là où s'arrête le Val-d'Oise. Beauvais et Creil sont à une cinquantaine de kilomètres des Mureaux, Compiègne à environ 80. NJ Autos y intervient pour l'enlèvement d'épave, le dépannage et le remorquage.",
    content: {
      title: "Entre Île-de-France et Picardie",
      paragraphs: [
        "Le sud de l'Oise, autour de Creil, Chantilly et Senlis, vit au rythme de la région parisienne. Beauvais, la préfecture, est plus à l'ouest, et Compiègne au nord-est, au bord de sa grande forêt. Entre les deux, le plateau picard est très agricole.",
        "Dans le bassin creillois, on retrouve des situations urbaines : résidences avec parking, zones industrielles, véhicules de flotte. À la campagne, les épaves sont souvent dans des cours ou des hangars.",
        "Les grands axes qui traversent le département, comme l'A1 et l'A16, sont très fréquentés : en cas de panne, la sécurité passe d'abord.",
      ],
      roads: "Axes principaux : A1, A16, N31, N2 et N330.",
    },
    access: [
      "Indiquez la commune et le quartier, ou le lieu-dit pour un village.",
      "Zone industrielle de Creil ou Nogent-sur-Oise : donnez le nom de l'entreprise et l'entrée camion.",
      "Ferme ou hangar : précisez la largeur de l'accès et l'état du sol.",
    ],
    faq: [
      {
        q: "Venez-vous à Beauvais et Compiègne ?",
        a: "Oui, comme dans tout le département. Beauvais est à environ 50 km des Mureaux, Compiègne à environ 80.",
      },
      {
        q: "Ma voiture est en panne près de Chantilly : pouvez-vous la remorquer jusqu'à Paris ?",
        a: "Oui, le remorquage vers la destination de votre choix est possible, en Île-de-France comme ailleurs.",
        link: { href: "/remorquage", label: "Remorquage" },
      },
      {
        q: "Rachetez-vous les voitures en panne dans l'Oise ?",
        a: "Oui, après étude du véhicule. Joignez des photos et décrivez la panne.",
        link: { href: "/rachat-vehicule", label: "Rachat de véhicule" },
      },
    ],
    neighbours: ["95", "77", "27", "76", "80", "02"],
  }),
  department({
    code: "80",
    group: "rayon",
    locative: "dans la Somme",
    km: km("amiens"),
    description:
      "Épaviste dans la Somme (80) : enlèvement d'épave gratuit à Amiens, Abbeville, Péronne. Remorquage et rachat de véhicules organisés depuis Les Mureaux.",
    keywords: ["épaviste 80", "enlèvement épave Somme", "épaviste Amiens", "casse auto 80"],
    lead:
      "Amiens est à environ 100 km des Mureaux par l'A16. NJ Autos intervient dans la Somme pour l'enlèvement gratuit des épaves, le remorquage et le rachat de véhicules, d'Amiens au littoral picard.",
    content: {
      title: "Amiens, la baie de Somme et les plateaux",
      paragraphs: [
        "La Somme est organisée autour d'Amiens, sa préfecture, avec Abbeville à l'ouest et Péronne à l'est. Le reste du département est surtout agricole, avec de nombreux villages.",
        "À Amiens, les véhicules à enlever sont souvent dans des rues ou des parkings de résidence. Dans les villages, ils sont plutôt dans des cours ou des granges, ce qui laisse de la place pour manœuvrer.",
        "Les interventions dans la Somme sont planifiées : indiquez vos disponibilités pour qu'on vous propose une date rapidement.",
      ],
      roads: "Axes principaux : A16, A29, A1, N25 et N31.",
    },
    access: [
      "Donnez la commune et le lieu-dit, avec un repère visible depuis la route.",
      "Précisez si le véhicule est sur ses roues et s'il peut être tiré jusqu'au camion.",
      "Proposez plusieurs créneaux pour faciliter l'organisation.",
    ],
    faq: [
      {
        q: "Intervenez-vous jusqu'au littoral, vers Abbeville ?",
        a: "Oui, sur rendez-vous. Ces déplacements sont regroupés avec d'autres demandes du secteur.",
      },
      {
        q: "L'enlèvement est-il gratuit dans la Somme ?",
        a: "Oui, pour un véhicule complet et accessible. Les conditions sont confirmées avant le déplacement si la situation est particulière.",
      },
      {
        q: "Que se passe-t-il pour la carte grise après l'enlèvement ?",
        a: "Le véhicule est remis à un centre VHU agréé qui délivre le certificat de destruction et déclare la destruction. Vous n'avez plus de démarche à faire ensuite.",
        link: { href: "/centre-vhu", label: "Rôle du centre VHU" },
      },
    ],
    neighbours: ["60", "76", "62", "02"],
  }),
  department({
    code: "45",
    group: "rayon",
    locative: "dans le Loiret",
    km: km("orleans"),
    description:
      "Enlèvement d'épave gratuit dans le Loiret (45) : Orléans, Montargis, Pithiviers, Gien. Remorquage et rachat de véhicules sur rendez-vous.",
    keywords: ["épaviste 45", "enlèvement épave Loiret", "épaviste Orléans", "casse auto 45"],
    lead:
      "Orléans est à environ 120 km des Mureaux, par l'A10 ou la N20. NJ Autos intervient dans le Loiret pour enlever les épaves gratuitement, remorquer et racheter les véhicules, de l'agglomération orléanaise au Gâtinais.",
    content: {
      title: "L'Orléanais, la Sologne et le Gâtinais",
      paragraphs: [
        "La métropole d'Orléans regroupe une grande partie des habitants du département. Autour, les paysages changent : Beauce au nord, Sologne au sud, Gâtinais à l'est autour de Montargis, val de Loire vers Gien.",
        "En ville, on retrouve des parkings de résidence et des zones d'activité. À la campagne, et surtout en Sologne, les propriétés sont grandes et boisées : il faut parfois préciser le chemin pour que le camion trouve le véhicule.",
        "Les interventions dans le Loiret sont planifiées et souvent regroupées par secteur.",
      ],
      roads: "Axes principaux : A10, A19, A71, A77, N20 et N60.",
    },
    access: [
      "Sologne : indiquez le chemin, les barrières éventuelles et l'emplacement du véhicule dans la propriété.",
      "Orléans : précisez le quartier et le type de stationnement.",
      "Proposez plusieurs créneaux : la tournée dans le Loiret est planifiée à l'avance.",
    ],
    faq: [
      {
        q: "Combien de temps pour une intervention à Orléans ?",
        a: "Les déplacements dans le Loiret sont planifiés. Le délai dépend des autres demandes du secteur ; il vous est annoncé lors de l'étude de votre demande.",
      },
      {
        q: "Faites-vous du dépannage d'urgence dans le Loiret ?",
        a: "Pour une urgence sur la route, un dépanneur local sera souvent plus rapide. Nous intervenons surtout pour les épaves, le remorquage planifié et le rachat.",
      },
      {
        q: "Puis-je faire racheter une voiture accidentée à Orléans ?",
        a: "Oui, après étude du véhicule. Décrivez les dégâts et joignez des photos.",
        link: { href: "/rachat-vehicule", label: "Rachat de véhicule" },
      },
    ],
    neighbours: ["91", "77", "28", "41", "89", "18"],
  }),
  department({
    code: "02",
    group: "rayon",
    locative: "dans l'Aisne",
    km: 140,
    description:
      "Épaviste dans l'Aisne (02) : enlèvement d'épave gratuit à Saint-Quentin, Laon, Soissons, Château-Thierry. Remorquage et rachat sur rendez-vous.",
    keywords: ["épaviste 02", "enlèvement épave Aisne", "épaviste Saint-Quentin", "épaviste Soissons"],
    lead:
      "L'Aisne s'étend de Château-Thierry, près de la Seine-et-Marne, jusqu'à la Thiérache au nord. NJ Autos y intervient sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage et le rachat de véhicules.",
    content: {
      title: "Un département tout en longueur",
      paragraphs: [
        "Du sud au nord, l'Aisne traverse des paysages très différents : vallée de la Marne et vignes autour de Château-Thierry, Soissonnais, plateau du Laonnois, Saint-Quentin et la Thiérache bocagère. Laon est la préfecture, Saint-Quentin la plus grande ville.",
        "Le sud du département est le plus accessible depuis l'Île-de-France. Pour Saint-Quentin et le nord, les interventions sont regroupées par tournée.",
        "Comme dans tous les secteurs ruraux, une description précise de l'accès au véhicule est la meilleure garantie d'un enlèvement réussi du premier coup.",
      ],
      roads: "Axes principaux : A26, A4, N2, N31 et N44.",
    },
    access: [
      "Indiquez la commune, le lieu-dit et un point de repère.",
      "Décrivez l'accès : chemin, portail, place pour le camion.",
      "Proposez plusieurs dates : les déplacements sont regroupés.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Saint-Quentin ?",
        a: "Oui, sur rendez-vous. Saint-Quentin est à environ 140 km des Mureaux.",
      },
      {
        q: "Le sud de l'Aisne est-il plus rapide à desservir ?",
        a: "Oui, Château-Thierry et Soissons sont plus proches de l'Île-de-France que Saint-Quentin ou la Thiérache.",
      },
      {
        q: "Quels documents préparer pour l'enlèvement ?",
        a: "La carte grise, une pièce d'identité et le certificat de situation administrative (non-gage) dans la plupart des cas. Le détail est sur notre page dédiée.",
        link: { href: "/centre-vhu", label: "Documents à préparer" },
      },
    ],
    neighbours: ["60", "80", "77", "51", "08"],
  }),
  department({
    code: "41",
    group: "rayon",
    locative: "dans le Loir-et-Cher",
    km: km("blois"),
    description:
      "Enlèvement d'épave gratuit dans le Loir-et-Cher (41) : Blois, Vendôme, Romorantin. Remorquage et rachat de véhicules sur rendez-vous.",
    keywords: ["épaviste 41", "enlèvement épave Loir-et-Cher", "épaviste Blois", "épaviste Vendôme"],
    lead:
      "Blois est à environ 160 km des Mureaux. NJ Autos intervient dans le Loir-et-Cher sur rendez-vous : enlèvement gratuit des épaves, remorquage longue distance et rachat de véhicules, de Vendôme à la Sologne.",
    content: {
      title: "Val de Loire, Vendômois et Sologne",
      paragraphs: [
        "Le Loir-et-Cher se partage entre le Vendômois au nord, le val de Loire autour de Blois et la Sologne au sud, autour de Romorantin-Lanthenay. C'est un département largement rural, avec beaucoup de grandes propriétés.",
        "Pour un véhicule stocké sur une propriété, l'important est de savoir où le camion peut se garer et si le chemin supporte un poids lourd léger. En Sologne, les chemins sablonneux et les barrières sont fréquents.",
        "Les interventions sont planifiées et regroupées : un créneau souple permet de venir plus vite.",
      ],
      roads: "Axes principaux : A10, A85, A28, N10 et N76.",
    },
    access: [
      "Précisez la nature du chemin (goudron, sable, terre) et la présence d'une barrière.",
      "Indiquez où se trouve le véhicule sur la propriété.",
      "Donnez vos disponibilités sur plusieurs jours.",
    ],
    faq: [
      {
        q: "Venez-vous jusqu'en Sologne ?",
        a: "Oui, sur rendez-vous. Décrivez bien l'accès : les chemins de Sologne peuvent être sablonneux ou fermés par des barrières.",
      },
      {
        q: "Faites-vous du dépannage d'urgence à Blois ?",
        a: "La distance ne permet pas un dépannage d'urgence rapide. Nous intervenons pour les épaves, le remorquage planifié et le rachat.",
      },
      {
        q: "Le véhicule est-il détruit dans les règles ?",
        a: "Oui : il est remis à un centre VHU agréé, qui délivre le certificat de destruction.",
        link: { href: "/centre-vhu", label: "Rôle du centre VHU" },
      },
    ],
    neighbours: ["28", "45", "72", "37", "18"],
  }),
  department({
    code: "72",
    group: "rayon",
    locative: "dans la Sarthe",
    km: km("le-mans"),
    description:
      "Épaviste dans la Sarthe (72) : enlèvement d'épave gratuit au Mans, à La Flèche, Sablé. Remorquage et rachat de véhicules organisés sur rendez-vous.",
    keywords: ["épaviste 72", "enlèvement épave Sarthe", "épaviste Le Mans", "casse auto 72"],
    lead:
      "Le Mans est à environ 170 km des Mureaux, par l'A11. NJ Autos intervient dans la Sarthe sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage et le rachat de véhicules.",
    content: {
      title: "Le Mans et la campagne sarthoise",
      paragraphs: [
        "L'agglomération du Mans concentre une bonne partie de la population de la Sarthe. Autour, le département est rural, avec des villes moyennes comme La Flèche, Sablé-sur-Sarthe ou La Ferté-Bernard.",
        "Au Mans, on retrouve les contraintes urbaines classiques : parkings de résidence, rues étroites du centre, zones d'activité. À la campagne, ce sont les cours de ferme et les terrains privés.",
        "Comme pour tous les départements éloignés, les interventions sont regroupées par tournée pour limiter les trajets.",
      ],
      roads: "Axes principaux : A11, A28, A81, N138 et N23.",
    },
    access: [
      "Le Mans : précisez le quartier et le type de stationnement.",
      "Campagne : décrivez le chemin et la place disponible pour le camion.",
      "Indiquez plusieurs créneaux possibles.",
    ],
    faq: [
      {
        q: "Combien coûte l'enlèvement d'une épave au Mans ?",
        a: "Rien pour un véhicule complet et accessible. Les conditions sont annoncées avant le déplacement si ce n'est pas le cas.",
      },
      {
        q: "Pouvez-vous transporter une voiture du Mans vers l'Île-de-France ?",
        a: "Oui, c'est un remorquage longue distance, possible sur rendez-vous.",
        link: { href: "/remorquage", label: "Remorquage" },
      },
      {
        q: "Rachetez-vous les voitures accidentées dans la Sarthe ?",
        a: "Oui, après étude du véhicule et des photos.",
        link: { href: "/rachat-vehicule", label: "Rachat de véhicule" },
      },
    ],
    neighbours: ["61", "28", "41", "37", "53"],
  }),
  department({
    code: "62",
    group: "rayon",
    locative: "dans le Pas-de-Calais",
    km: km("arras"),
    description:
      "Enlèvement d'épave gratuit dans le Pas-de-Calais (62) : Arras, Lens, Béthune. Remorquage et rachat de véhicules organisés sur rendez-vous.",
    keywords: ["épaviste 62", "enlèvement épave Pas-de-Calais", "épaviste Arras", "épaviste Lens"],
    lead:
      "Arras est à environ 160 km des Mureaux par l'A1. NJ Autos intervient dans le sud et le centre du Pas-de-Calais sur rendez-vous : enlèvement gratuit des épaves, remorquage et rachat de véhicules.",
    content: {
      title: "Arras et l'ancien bassin minier",
      paragraphs: [
        "Le Pas-de-Calais est un grand département, de l'Artois au littoral de la Côte d'Opale. Arras, la préfecture, est la partie la plus proche de l'Île-de-France. Plus au nord, l'ancien bassin minier, autour de Lens, Liévin et Béthune, est densément peuplé.",
        "Nous intervenons surtout autour d'Arras et dans le bassin minier, dans le rayon d'environ 200 km autour des Mureaux. Pour le littoral, contactez-nous pour vérifier si un déplacement est possible.",
        "Les interventions sont regroupées : plus vous donnez de disponibilités, plus vite une date peut être proposée.",
      ],
      roads: "Axes principaux : A1, A26, A21, N17 et N25.",
    },
    access: [
      "Indiquez la commune et le quartier, ou la cité pour les communes du bassin minier.",
      "Précisez si le véhicule est dans la rue, une cour ou un garage.",
      "Donnez plusieurs dates possibles : les déplacements dans dans le Pas-de-Calais sont groupés.",
    ],
    faq: [
      {
        q: "Intervenez-vous sur la Côte d'Opale ?",
        a: "Le littoral est au-delà de notre rayon habituel. Contactez-nous : selon les tournées en cours, un déplacement peut être possible.",
      },
      {
        q: "L'enlèvement est-il gratuit à Arras ?",
        a: "Oui, dans le Pas-de-Calais comme ailleurs, dès lors que le véhicule est complet et accessible.",
      },
      {
        q: "Que dois-je préparer avant l'enlèvement ?",
        a: "La carte grise, une pièce d'identité et, en général, un certificat de non-gage. Le détail est sur notre page dédiée.",
        link: { href: "/centre-vhu", label: "Documents à préparer" },
      },
    ],
    neighbours: ["80", "59"],
  }),
  department({
    code: "51",
    group: "rayon",
    locative: "dans la Marne",
    km: 179,
    description:
      "Épaviste dans la Marne (51) : enlèvement d'épave gratuit à Reims, Épernay, Châlons-en-Champagne. Remorquage et rachat de véhicules sur rendez-vous.",
    keywords: ["épaviste 51", "enlèvement épave Marne", "épaviste Reims", "casse auto 51"],
    lead:
      "Reims est à environ 160 km des Mureaux par l'A4. NJ Autos intervient dans la Marne sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage et le rachat de véhicules, de Reims à Châlons-en-Champagne.",
    content: {
      title: "Reims, Épernay et la Champagne",
      paragraphs: [
        "La Marne est le département de Reims, la plus grande ville, et de Châlons-en-Champagne, la préfecture. Entre les deux, Épernay et le vignoble champenois. Au sud et à l'est, la Champagne crayeuse est une vaste plaine agricole.",
        "À Reims, on retrouve les situations des grandes villes : parkings de résidence, zones d'activité, flottes d'entreprises. Dans les villages viticoles, les rues sont parfois étroites et en pente : il faut le signaler.",
        "Les interventions dans la Marne sont planifiées et regroupées par tournée.",
      ],
      roads: "Axes principaux : A4, A26, A34, N44 et N51.",
    },
    access: [
      "Village viticole : signalez une rue étroite, en pente ou à sens unique.",
      "Reims : précisez le quartier et le type de parking.",
      "Laissez-nous deux ou trois créneaux pour organiser le passage dans la Marne.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Reims ?",
        a: "Oui, sur rendez-vous. Reims est à environ 160 km des Mureaux.",
      },
      {
        q: "Et à Châlons-en-Champagne ?",
        a: "Oui, également sur rendez-vous, dans le cadre de nos tournées dans la Marne.",
      },
      {
        q: "Rachetez-vous les véhicules de société dans la Marne ?",
        a: "Oui, après étude. Les professionnels peuvent utiliser notre formulaire dédié.",
        link: { href: "/professionnels", label: "Espace professionnels" },
      },
    ],
    neighbours: ["02", "08", "77", "10"],
  }),
  department({
    code: "89",
    group: "rayon",
    locative: "dans l'Yonne",
    km: km("auxerre"),
    description:
      "Enlèvement d'épave gratuit dans l'Yonne (89) : Auxerre, Sens, Joigny, Avallon. Remorquage et rachat de véhicules sur rendez-vous depuis Les Mureaux.",
    keywords: ["épaviste 89", "enlèvement épave Yonne", "épaviste Auxerre", "épaviste Sens"],
    lead:
      "L'Yonne commence au sud de la Seine-et-Marne. Sens est la ville la plus proche de l'Île-de-France, Auxerre est à environ 180 km des Mureaux. NJ Autos y intervient sur rendez-vous pour les épaves, le remorquage et le rachat.",
    content: {
      title: "Du Sénonais à l'Auxerrois",
      paragraphs: [
        "Le nord de l'Yonne, autour de Sens, est relié à l'Île-de-France par l'A5 et l'A19. Auxerre, la préfecture, est plus au sud, sur l'A6, au cœur d'une région de vignes et de collines. Plus au sud encore, l'Avallonnais touche le Morvan.",
        "Le département est surtout rural. Les véhicules hors d'usage s'y trouvent souvent dans des cours, des granges ou des terrains privés, avec des accès parfois en pente.",
        "Les interventions sont regroupées par tournée ; Sens et le nord du département sont plus simples à desservir.",
      ],
      roads: "Axes principaux : A6, A19, A5, N6 et N77.",
    },
    access: [
      "Signalez les accès en pente ou les chemins étroits.",
      "Indiquez le lieu-dit et l'emplacement du véhicule.",
      "Une fenêtre de quelques jours nous permet d'organiser la tournée dans l'Yonne.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Sens ?",
        a: "Oui, Sens est la partie de l'Yonne la plus proche de l'Île-de-France.",
      },
      {
        q: "Et à Auxerre ?",
        a: "Oui, sur rendez-vous, dans le cadre de nos tournées.",
      },
      {
        q: "Pouvez-vous ramener une voiture de l'Yonne vers Paris ?",
        a: "Oui, sur plateau, en remorquage longue distance planifié.",
        link: { href: "/remorquage", label: "Remorquage" },
      },
    ],
    neighbours: ["77", "45", "10", "18"],
  }),
  department({
    code: "10",
    group: "rayon",
    locative: "dans l'Aube",
    km: km("troyes"),
    description:
      "Épaviste dans l'Aube (10) : enlèvement d'épave gratuit à Troyes, Romilly-sur-Seine, Nogent-sur-Seine. Remorquage et rachat sur rendez-vous.",
    keywords: ["épaviste 10", "enlèvement épave Aube", "épaviste Troyes", "casse auto 10"],
    lead:
      "Troyes est à environ 180 km des Mureaux par l'A5. NJ Autos intervient dans l'Aube sur rendez-vous : enlèvement gratuit des épaves, remorquage et rachat de véhicules.",
    content: {
      title: "Troyes et la Champagne méridionale",
      paragraphs: [
        "L'Aube est organisée autour de Troyes, sa préfecture, avec Romilly-sur-Seine et Nogent-sur-Seine à l'ouest, tournées vers la Seine-et-Marne. Le reste du département est rural : Champagne crayeuse, forêt d'Orient, vignoble de la Côte des Bar au sud.",
        "À Troyes, les rues du centre ancien sont étroites ; en périphérie, on trouve résidences et zones d'activité. Dans les villages, les cours et hangars laissent souvent de la place pour manœuvrer.",
        "Les interventions dans l'Aube sont planifiées et regroupées.",
      ],
      roads: "Axes principaux : A5, A26, N19 et N77.",
    },
    access: [
      "Centre de Troyes : précisez si la rue est étroite ou piétonne.",
      "Village : décrivez l'accès et l'emplacement du véhicule.",
      "Indiquez plusieurs créneaux.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Troyes ?",
        a: "Oui, sur rendez-vous. Troyes est à environ 180 km des Mureaux.",
      },
      {
        q: "L'enlèvement est-il gratuit dans l'Aube ?",
        a: "Oui. Seule condition dans l'Aube : un véhicule complet et accessible.",
      },
      {
        q: "Que devient la voiture ?",
        a: "Elle est remise à un centre VHU agréé pour être dépolluée et recyclée. Le centre délivre le certificat de destruction.",
        link: { href: "/centre-vhu", label: "Rôle du centre VHU" },
      },
    ],
    neighbours: ["77", "51", "89"],
  }),
  department({
    code: "59",
    group: "rayon",
    locative: "dans le Nord",
    km: km("lille"),
    description:
      "Enlèvement d'épave gratuit dans le Nord (59) : Lille, Douai, Cambrai, Valenciennes. Remorquage et rachat de véhicules sur rendez-vous.",
    keywords: ["épaviste 59", "enlèvement épave Nord", "épaviste Lille", "épaviste Douai", "épaviste Cambrai"],
    lead:
      "Lille est à environ 200 km des Mureaux, à la limite de notre zone. NJ Autos intervient dans le sud du Nord et dans la métropole lilloise sur rendez-vous, pour l'enlèvement gratuit des épaves, le remorquage et le rachat.",
    content: {
      title: "Cambrésis, Douaisis et métropole lilloise",
      paragraphs: [
        "Le Nord est un département très peuplé. La partie la plus proche des Mureaux est le sud : Cambrai et Douai. La métropole lilloise, avec Lille, Roubaix et Tourcoing, est à la limite de notre rayon d'environ 200 km.",
        "Nos interventions dans le Nord sont planifiées. Pour un dépannage urgent, un dépanneur local sera plus rapide ; pour une épave, un rachat ou un remorquage longue distance, une tournée organisée convient très bien.",
        "Dans la métropole lilloise, l'habitat est dense : parkings de résidence, rues de maisons de ville avec peu de place. Signalez ces contraintes dans la demande.",
      ],
      roads: "Axes principaux : A1, A2, A21, A22, A23, A25 et A26.",
    },
    access: [
      "Maison de ville : précisez si la rue est étroite et où le camion peut s'arrêter.",
      "Parking de résidence : indiquez la hauteur et qui peut ouvrir.",
      "Donnez plusieurs créneaux : les déplacements sont regroupés.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Lille ?",
        a: "Oui, sur rendez-vous. Lille est à environ 200 km des Mureaux, à la limite de notre zone habituelle.",
      },
      {
        q: "Faites-vous du dépannage d'urgence dans le Nord ?",
        a: "Non, la distance est trop grande pour un dépannage rapide. Nous intervenons pour les épaves, le remorquage planifié et le rachat.",
      },
      {
        q: "Pouvez-vous racheter un véhicule utilitaire à Douai ?",
        a: "Oui, après étude. Décrivez le véhicule et joignez des photos.",
        link: { href: "/rachat-vehicule", label: "Rachat de véhicule" },
      },
    ],
    neighbours: ["62", "80", "02"],
  }),
  department({
    code: "08",
    group: "rayon",
    locative: "dans les Ardennes",
    km: km("charleville-mezieres"),
    description:
      "Épaviste dans les Ardennes (08) : enlèvement d'épave gratuit à Charleville-Mézières, Sedan, Rethel. Remorquage et rachat sur rendez-vous.",
    keywords: ["épaviste 08", "enlèvement épave Ardennes", "épaviste Charleville-Mézières", "épaviste Sedan"],
    lead:
      "Charleville-Mézières est à un peu plus de 200 km des Mureaux, en limite de notre zone. NJ Autos intervient dans les Ardennes sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage et le rachat de véhicules.",
    content: {
      title: "Rethélois, vallée de la Meuse et plateaux",
      paragraphs: [
        "Le sud des Ardennes, autour de Rethel, est la partie la plus proche de l'Île-de-France, en passant par Reims. Charleville-Mézières et Sedan sont plus au nord, dans la vallée de la Meuse, bordée de forêts.",
        "Le département est boisé et vallonné : certaines routes sont sinueuses et certains accès en pente. Décrire précisément l'emplacement du véhicule évite un déplacement pour rien.",
        "Les interventions dans les Ardennes sont planifiées et regroupées avec la Marne.",
      ],
      roads: "Axes principaux : A34, A304, N43 et N51.",
    },
    access: [
      "Signalez les accès en pente et les routes forestières.",
      "Indiquez le lieu-dit et un point de repère.",
      "Proposez plusieurs dates : les tournées sont groupées avec la Marne.",
    ],
    faq: [
      {
        q: "Les Ardennes font-elles vraiment partie de votre zone ?",
        a: "Oui, en limite : Charleville-Mézières est à un peu plus de 200 km des Mureaux. Les interventions s'y font sur rendez-vous.",
      },
      {
        q: "La distance change-t-elle le prix de l'enlèvement ?",
        a: "Oui, pour un véhicule complet et accessible. Toute condition particulière est annoncée avant le déplacement.",
      },
      {
        q: "Quels documents préparer ?",
        a: "Carte grise, pièce d'identité et certificat de non-gage dans la plupart des cas.",
        link: { href: "/centre-vhu", label: "Documents à préparer" },
      },
    ],
    neighbours: ["51", "02"],
  }),
  department({
    code: "53",
    group: "rayon",
    locative: "en Mayenne",
    km: km("laval"),
    description:
      "Enlèvement d'épave gratuit en Mayenne (53) : Laval, Mayenne, Château-Gontier. Remorquage et rachat de véhicules sur rendez-vous.",
    keywords: ["épaviste 53", "enlèvement épave Mayenne", "épaviste Laval"],
    lead:
      "Laval est à environ 220 km des Mureaux, en limite de notre zone. NJ Autos intervient en Mayenne sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage longue distance et le rachat de véhicules.",
    content: {
      title: "Un département de bocage",
      paragraphs: [
        "La Mayenne est un département rural, organisé autour de Laval, sa préfecture, de Mayenne au nord et de Château-Gontier au sud. Le bocage, avec ses haies et ses petites routes, domine le paysage.",
        "Les véhicules hors d'usage s'y trouvent surtout sur des propriétés privées. L'accès est souvent simple, à condition que le chemin soit praticable par un camion plateau.",
        "En limite de notre zone, les interventions sont planifiées et regroupées avec la Sarthe et l'Orne.",
      ],
      roads: "Axes principaux : A81, N162 et N12.",
    },
    access: [
      "Indiquez le chemin d'accès et l'emplacement prévu pour le plateau en Mayenne.",
      "Indiquez le lieu-dit et un repère visible.",
      "Indiquez vos disponibilités de la semaine pour un passage en Mayenne.",
    ],
    faq: [
      {
        q: "La Mayenne fait-elle partie de votre zone ?",
        a: "Oui, en limite : Laval est à environ 220 km des Mureaux. Les interventions s'y font sur rendez-vous.",
      },
      {
        q: "Faites-vous du dépannage d'urgence à Laval ?",
        a: "Non, la distance ne le permet pas. Nous intervenons pour les épaves, le remorquage planifié et le rachat.",
      },
      {
        q: "Pouvez-vous transporter un véhicule de Laval vers Paris ?",
        a: "Oui : remorquage longue distance, à la date qui vous convient.",
        link: { href: "/remorquage", label: "Remorquage" },
      },
    ],
    neighbours: ["72", "61", "50"],
  }),
  department({
    code: "37",
    group: "rayon",
    locative: "en Indre-et-Loire",
    km: km("tours"),
    description:
      "Épaviste en Indre-et-Loire (37) : enlèvement d'épave gratuit à Tours, Amboise, Chinon. Remorquage et rachat de véhicules sur rendez-vous.",
    keywords: ["épaviste 37", "enlèvement épave Indre-et-Loire", "épaviste Tours", "casse auto 37"],
    lead:
      "Tours est à environ 200 km des Mureaux, par l'A10. NJ Autos intervient en Indre-et-Loire sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage et le rachat de véhicules.",
    content: {
      title: "Tours et le val de Loire",
      paragraphs: [
        "La métropole de Tours regroupe une grande partie des habitants du département. Autour, le val de Loire, les vallées du Cher, de l'Indre et de la Vienne, et des villes comme Amboise, Loches ou Chinon.",
        "À Tours, les contraintes sont urbaines : centre ancien, parkings de résidence, zones d'activité. Dans les villages et les domaines, les accès sont parfois étroits ou en pente, notamment dans les coteaux.",
        "En limite de notre zone, les interventions sont planifiées et regroupées avec le Loir-et-Cher.",
      ],
      roads: "Axes principaux : A10, A28, A85, N10 et N143.",
    },
    access: [
      "Coteaux et villages : signalez les rues étroites ou en pente.",
      "Tours : précisez le quartier et le type de parking.",
      "Un créneau souple facilite le déplacement en Indre-et-Loire.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Tours ?",
        a: "Oui, sur rendez-vous. Tours est à environ 200 km des Mureaux.",
      },
      {
        q: "L'enlèvement est-il gratuit en Indre-et-Loire ?",
        a: "Oui : moteur, pot catalytique et batterie en place, et un accès possible, et c'est gratuit en Indre-et-Loire.",
      },
      {
        q: "Rachetez-vous les voitures accidentées à Tours ?",
        a: "Oui, après étude du véhicule et des photos.",
        link: { href: "/rachat-vehicule", label: "Rachat de véhicule" },
      },
    ],
    neighbours: ["41", "72"],
  }),
  department({
    code: "18",
    group: "rayon",
    locative: "dans le Cher",
    km: km("bourges"),
    description:
      "Enlèvement d'épave gratuit dans le Cher (18) : Bourges, Vierzon, Saint-Amand-Montrond. Remorquage et rachat de véhicules sur rendez-vous.",
    keywords: ["épaviste 18", "enlèvement épave Cher", "épaviste Bourges", "épaviste Vierzon"],
    lead:
      "Bourges est à environ 215 km des Mureaux, en limite de notre zone. NJ Autos intervient dans le Cher sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage longue distance et le rachat de véhicules.",
    content: {
      title: "Bourges, Vierzon et le Berry",
      paragraphs: [
        "Le Cher est au cœur du Berry. Bourges, la préfecture, et Vierzon, au nord-ouest, sont les deux principales villes. Le reste du département est rural : Sologne au nord, Champagne berrichonne, Sancerrois et ses vignes à l'est.",
        "La partie nord, autour de Vierzon, est la plus accessible depuis l'Île-de-France grâce à l'A71. Les interventions dans le Cher sont planifiées et regroupées avec le Loiret et le Loir-et-Cher.",
        "Pour un véhicule stocké sur une propriété rurale, décrivez l'accès : chemin, barrière, place disponible.",
      ],
      roads: "Axes principaux : A71, A20, N142 et N151.",
    },
    access: [
      "Indiquez le lieu-dit et l'accès au véhicule.",
      "Signalez une barrière ou un chemin sablonneux en Sologne.",
      "Plus le créneau est souple, plus vite on vient dans le Cher.",
    ],
    faq: [
      {
        q: "Le Cher fait-il partie de votre zone ?",
        a: "Oui, en limite : Bourges est à environ 215 km des Mureaux. Les interventions s'y font sur rendez-vous.",
      },
      {
        q: "Intervenez-vous plus facilement à Vierzon ?",
        a: "Vierzon est un peu plus proche et directement desservie par l'A71, ce qui facilite l'organisation.",
      },
      {
        q: "Que devient le véhicule enlevé ?",
        a: "Il est remis à un centre VHU agréé, qui le dépollue, le recycle et délivre le certificat de destruction.",
        link: { href: "/centre-vhu", label: "Rôle du centre VHU" },
      },
    ],
    neighbours: ["45", "41", "89"],
  }),
];

export const DEP_GROUPS: { id: DepGroup; title: string; lead: string }[] = [
  {
    id: "idf",
    title: "Île-de-France",
    lead: "Les 8 départements franciliens, 24h/24 : enlèvement d'épave, dépannage et remorquage.",
  },
  {
    id: "normandie",
    title: "Normandie",
    lead: "Les 5 départements normands, de l'Eure voisine jusqu'à la Manche, sur rendez-vous.",
  },
  {
    id: "rayon",
    title: "Jusqu'à 200 km des Mureaux",
    lead: "Les départements situés dans un rayon d'environ 200 km : enlèvement, remorquage et rachat.",
  },
];
