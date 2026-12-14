import type { Sector } from "./types";
import { city } from "./shared";

/**
 * Yvelines (78) : le département de NJ Autos (siège aux Mureaux).
 * Textes propres à chaque commune : accès, habitat, situations fréquentes.
 * Aucun délai ni prix n'est promis : tout est annoncé avant l'intervention.
 */
export const cities78: Sector[] = [
  city({
    slug: "les-mureaux",
    locative: "aux Mureaux",
    featured: true,
    description:
      "Épaviste aux Mureaux (78130) : enlèvement d'épave gratuit, dépannage et remorquage 24h/24. NJ Autos est installé sur place, route de Verneuil.",
    keywords: ["épaviste Les Mureaux", "dépannage Les Mureaux", "enlèvement voiture Les Mureaux", "casse auto Les Mureaux", "remorquage 78130"],
    lead:
      "Les Mureaux, c'est notre base : la dépanneuse NJ Autos part d'ici. Pour une épave à enlever, une voiture en panne ou un véhicule à remorquer dans la ville, nous sommes à quelques minutes, de jour comme de nuit.",
    access: [
      "Indiquez le quartier (centre-ville, Bougimonts, Cinq Quartiers, Molière…) et si le véhicule est dans la rue, un parking ou une cour.",
      "Parking de résidence : précisez qui peut ouvrir la barrière ou le portail, surtout la nuit.",
      "Panne au bord de l'A13 ou sur la RD43 : mettez-vous en sécurité, puis appelez directement.",
    ],
    faq: [
      {
        q: "Vous êtes vraiment installés aux Mureaux ?",
        a: "Oui, NJ Autos est une entreprise des Mureaux. C'est pour ça que nous pouvons intervenir très vite dans la ville et les communes voisines, comme Meulan, Aubergenville ou Verneuil-sur-Seine.",
      },
      {
        q: "Pouvez-vous enlever une voiture garée depuis des mois au pied de mon immeuble ?",
        a: "Si c'est votre voiture, oui : carte grise, pièce d'identité, et l'enlèvement est gratuit si elle est complète. Si elle appartient à quelqu'un d'autre, il faut son accord ; sinon, c'est au bailleur ou à la mairie de lancer la procédure.",
      },
    ],
    related: ["meulan-en-yvelines", "aubergenville", "mantes-la-jolie", "conflans-sainte-honorine", "poissy"],
    local: {
      variant: 1,
      guide: {
        title: "Un épaviste installé dans la ville",
        paragraphs: [
          "Être basé aux Mureaux change beaucoup de choses pour les habitants : pas besoin d'attendre qu'une dépanneuse traverse toute l'Île-de-France. Pour une voiture qui refuse de démarrer un matin, un utilitaire accidenté ou une vieille voiture à faire enlever avant un déménagement, le trajet est court.",
          "La ville mélange quartiers d'immeubles avec parkings de résidence, rues pavillonnaires et bords de Seine. Dans les résidences, le point à anticiper est l'accès : barrière, badge, place pour manœuvrer. Dans les rues pavillonnaires, c'est plutôt la sortie d'un garage ou d'une allée étroite.",
          "Comme nous connaissons la ville, quelques mots suffisent souvent : le nom de la rue, le type de stationnement et l'état du véhicule. Le reste se règle au téléphone.",
        ],
      },
      situations: {
        title: "Ce qu'on nous demande le plus aux Mureaux",
        items: [
          {
            title: "La voiture qui ne démarre plus au parking",
            text: "Batterie, démarreur ou panne plus grave : on vient voir, on dépanne si c'est possible sur place, sinon on remorque jusqu'au garage de votre choix.",
          },
          {
            title: "L'épave à faire partir avant un déménagement",
            text: "Préparez la carte grise et votre pièce d'identité. Si la voiture est complète, l'enlèvement est gratuit et le véhicule part vers un centre VHU agréé.",
          },
          {
            title: "Le véhicule accidenté près de l'A13",
            text: "Une fois en sécurité, appelez. Nous remorquons le véhicule vers un garage, chez vous ou, s'il est irréparable, vers la destruction.",
          },
        ],
      },
      nearby: ["Meulan-en-Yvelines", "Aubergenville", "Verneuil-sur-Seine", "Flins-sur-Seine", "Chapet"],
    },
  }),
  city({
    slug: "mantes-la-jolie",
    description:
      "Épave à Mantes-la-Jolie (78200) ? Enlèvement gratuit, dépannage et remorquage 24h/24 par NJ Autos, à environ 15 km depuis Les Mureaux.",
    keywords: ["épaviste Mantes-la-Jolie", "dépannage Mantes-la-Jolie", "enlèvement épave Mantes", "casse auto Mantes-la-Jolie", "remorquage Mantois"],
    lead:
      "Mantes-la-Jolie est à une quinzaine de kilomètres des Mureaux, en descendant la Seine. Du centre historique au Val Fourré, NJ Autos enlève les épaves gratuitement, dépanne et remorque les véhicules, 24h/24.",
    access: [
      "Val Fourré : précisez le nom de la résidence et l'endroit du parking où se trouve le véhicule.",
      "Centre-ville : signalez les rues étroites ou à sens unique autour de la collégiale.",
      "Indiquez si le véhicule a des roues bloquées ou dégonflées : le chargement se prépare différemment.",
    ],
    faq: [
      {
        q: "Intervenez-vous aussi à Mantes-la-Ville et Buchelay ?",
        a: "Oui, toutes les communes du Mantois sont couvertes : Mantes-la-Ville, Buchelay, Magnanville, Limay, Rosny-sur-Seine…",
      },
      {
        q: "Ma voiture est sur un parking du Val Fourré depuis longtemps : puis-je la faire enlever ?",
        a: "Oui, si vous en êtes le propriétaire. Préparez la carte grise et une pièce d'identité. Si des pièces ont été volées (catalyseur, moteur), dites-le : les conditions vous sont annoncées avant le déplacement.",
      },
    ],
    related: ["les-mureaux", "aubergenville", "vernon", "meulan-en-yvelines"],
    local: {
      variant: 2,
      guide: {
        title: "Le Mantois, notre voisin direct",
        paragraphs: [
          "Mantes-la-Jolie est la principale ville de l'ouest des Yvelines. Entre l'A13, la Seine et la voie ferrée, la ville est traversée par beaucoup de trafic, ce qui explique les nombreuses demandes de dépannage et de remorquage.",
          "Au Val Fourré, la plupart des véhicules immobilisés sont sur les parkings des résidences. L'accès est généralement simple pour un camion plateau ; il faut surtout savoir précisément où se trouve la voiture. Dans le centre ancien, c'est l'inverse : la voiture est souvent dans une rue étroite, et il faut trouver le bon moment pour charger sans bloquer la circulation.",
        ],
      },
      situations: {
        title: "Trois demandes fréquentes à Mantes",
        items: [
          {
            title: "Voiture dépouillée sur un parking",
            text: "Roues, catalyseur ou batterie volés : la voiture n'est plus complète. Dites-le dans la demande pour connaître les conditions avant le déplacement.",
          },
          {
            title: "Panne en sortie d'A13",
            text: "Sur l'autoroute, les dépanneurs agréés interviennent. Dès que le véhicule est en ville, nous pouvons le reprendre et l'emmener où vous voulez.",
          },
          {
            title: "Vieille voiture dans un garage de pavillon",
            text: "À Mantes-la-Ville ou Magnanville, précisez la largeur du portail et si la voiture peut être poussée jusqu'à la rue.",
          },
        ],
      },
      nearby: ["Mantes-la-Ville", "Buchelay", "Limay", "Magnanville", "Rosny-sur-Seine"],
    },
  }),
  city({
    slug: "poissy",
    description:
      "Enlèvement d'épave gratuit à Poissy (78300), dépannage et remorquage 24h/24. NJ Autos intervient depuis Les Mureaux, à une douzaine de kilomètres.",
    keywords: ["épaviste Poissy", "dépannage Poissy", "enlèvement voiture Poissy", "remorquage Poissy", "casse auto Poissy"],
    lead:
      "Poissy est à une douzaine de kilomètres des Mureaux, en remontant la Seine. Que la voiture soit en panne près de la gare, immobilisée dans une résidence de Beauregard ou à faire enlever comme épave, NJ Autos intervient rapidement.",
    access: [
      "Indiquez le quartier (centre, Beauregard, Saint-Exupéry, bords de Seine…) et le type de stationnement.",
      "Résidence avec parking souterrain : précisez la hauteur et le niveau.",
      "Zone d'activité : donnez le nom de l'entreprise et l'entrée à utiliser.",
    ],
    faq: [
      {
        q: "Pouvez-vous dépanner une voiture près de la gare de Poissy ?",
        a: "Oui. Dans ce secteur très fréquenté, l'objectif est d'abord de dégager le véhicule rapidement. Appelez directement et précisez l'endroit exact.",
      },
      {
        q: "Rachetez-vous les voitures en panne à Poissy ?",
        a: "Oui, après étude. Si la voiture garde une valeur, nous pouvons faire une offre de rachat au lieu d'un enlèvement en épave.",
        link: { href: "/rachat-vehicule", label: "Rachat de véhicule" },
      },
    ],
    related: ["saint-germain-en-laye", "conflans-sainte-honorine", "les-mureaux", "chatou"],
    local: {
      variant: 3,
      guide: {
        title: "Une ville de l'automobile, des pannes de tous les jours",
        paragraphs: [
          "Poissy est connue pour son usine automobile, mais pour les habitants, ce qui compte, c'est surtout de trouver quelqu'un vite quand la voiture tombe en panne. Entre le centre-ville, les quartiers résidentiels sur les hauteurs et les bords de Seine, les situations sont variées.",
          "Dans les résidences, les parkings souterrains sont fréquents : la hauteur à l'entrée décide souvent si le camion peut descendre ou si la voiture doit être remontée. En centre-ville, les rues sont plus étroites et le stationnement plus serré : un créneau tôt le matin ou en soirée est souvent plus simple.",
          "Pour une épave, c'est le plus facile : la voiture est enlevée gratuitement si elle est complète, et remise à un centre VHU agréé qui délivre le certificat de destruction.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre souvent à Poissy",
        items: [
          {
            title: "Batterie à plat au parking",
            text: "Un démarrage avec booster règle souvent le problème. Si ce n'est pas suffisant, le véhicule est remorqué vers un garage.",
          },
          {
            title: "Voiture de famille devenue épave",
            text: "Une voiture qui ne roule plus depuis longtemps, après un décès ou un départ : précisez qui détient la carte grise et qui pourra signer.",
          },
          {
            title: "Utilitaire d'artisan accidenté",
            text: "Remorquage vers le garage ou étude de rachat si la réparation coûte plus cher que le véhicule.",
          },
        ],
      },
      nearby: ["Carrières-sous-Poissy", "Villennes-sur-Seine", "Saint-Germain-en-Laye", "Achères", "Orgeval"],
    },
  }),
  city({
    slug: "versailles",
    description:
      "Épaviste à Versailles (78000) : enlèvement d'épave gratuit, dépannage et remorquage 24h/24, parkings souterrains et quartiers anciens compris.",
    keywords: ["épaviste Versailles", "dépannage Versailles", "enlèvement épave Versailles", "remorquage Versailles", "dépanneuse Versailles"],
    lead:
      "À Versailles, préfecture des Yvelines, les rues anciennes, les avenues très fréquentées et les nombreux parkings souterrains demandent un peu de préparation. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Précisez le quartier (Notre-Dame, Saint-Louis, Montreuil, Porchefontaine, Chantiers…) et le type de stationnement.",
      "Parking souterrain : indiquez la hauteur maximale, souvent limitée dans les immeubles anciens.",
      "Grande avenue : signalez si le véhicule gêne la circulation ou un accès.",
    ],
    faq: [
      {
        q: "Pouvez-vous intervenir dans les petites rues du quartier Saint-Louis ?",
        a: "Oui. Dans ce type de rue, il faut parfois choisir un horaire où la circulation est plus calme. Comme nous travaillons 24h/24, c'est possible.",
      },
      {
        q: "Ma voiture est dans un parking souterrain d'immeuble ancien : pouvez-vous la sortir ?",
        a: "Ces parkings ont souvent une hauteur limitée. Envoyez une photo de l'entrée : on vous dit avant de venir si le camion peut descendre ou s'il faut remonter la voiture.",
      },
    ],
    related: ["trappes", "plaisir", "boulogne-billancourt", "saint-germain-en-laye"],
    local: {
      variant: 1,
      guide: {
        title: "Une ville historique, des contraintes d'accès",
        paragraphs: [
          "Versailles n'est pas une ville comme les autres pour une dépanneuse. Les grandes avenues autour du château sont larges mais très fréquentées, tandis que les quartiers anciens ont des rues étroites et des cours d'immeubles fermées.",
          "Beaucoup de Versaillais garent leur voiture dans des parkings souterrains d'immeubles. Quand une voiture y tombe en panne ou y reste immobilisée, la question de la hauteur est décisive. Une photo du panneau à l'entrée nous permet de préparer le bon matériel.",
          "Pour une voiture qui ne roule plus depuis longtemps, l'enlèvement en épave est gratuit si elle est complète. Pour une voiture récente en panne, un remorquage vers votre garage ou une étude de rachat peuvent être plus intéressants.",
        ],
      },
      situations: {
        title: "Les cas les plus fréquents à Versailles",
        items: [
          {
            title: "Voiture bloquée au sous-sol",
            text: "Hauteur, rampe, place pour manœuvrer : ce sont les trois informations dont nous avons besoin avant de venir.",
          },
          {
            title: "Panne sur une grande avenue",
            text: "Feux de détresse, mettez-vous en sécurité et appelez. Le véhicule est dégagé puis emmené où vous le souhaitez.",
          },
          {
            title: "Voiture ancienne dans une cour",
            text: "Précisez la largeur du porche et si le véhicule peut être poussé jusqu'à la rue.",
          },
        ],
      },
      nearby: ["Le Chesnay-Rocquencourt", "Viroflay", "Buc", "Saint-Cyr-l'École", "Vélizy-Villacoublay"],
    },
  }),
  city({
    slug: "saint-germain-en-laye",
    description:
      "Enlèvement d'épave gratuit à Saint-Germain-en-Laye (78100), dépannage et remorquage 24h/24. NJ Autos intervient depuis Les Mureaux.",
    keywords: ["épaviste Saint-Germain-en-Laye", "dépannage Saint-Germain-en-Laye", "enlèvement voiture Saint-Germain", "remorquage 78100"],
    lead:
      "Saint-Germain-en-Laye est à moins de 20 km des Mureaux. Entre le centre historique, les quartiers résidentiels et la forêt, NJ Autos intervient pour enlever une épave, dépanner ou remorquer un véhicule, à toute heure.",
    access: [
      "Centre-ville : signalez les rues piétonnes ou étroites autour du château.",
      "Résidence : précisez le type de parking et qui peut ouvrir.",
      "Panne en forêt (RN13, RN184) : arrêtez-vous en sécurité et donnez un point de repère précis.",
    ],
    faq: [
      {
        q: "Intervenez-vous dans le quartier de Fourqueux ?",
        a: "Oui, tout le territoire de Saint-Germain-en-Laye est couvert, y compris Fourqueux et les quartiers proches de la forêt.",
      },
      {
        q: "Je suis en panne sur une route de la forêt : comment vous indiquer l'endroit ?",
        a: "Donnez le nom de la route et le carrefour le plus proche, ou partagez votre position par SMS après l'appel.",
      },
    ],
    related: ["poissy", "chatou", "sartrouville", "houilles", "versailles"],
    local: {
      variant: 2,
      guide: {
        title: "Centre ancien, résidences et forêt",
        paragraphs: [
          "Saint-Germain-en-Laye a trois visages pour une dépanneuse : un centre-ville historique aux rues étroites, des quartiers résidentiels avec parkings souterrains et maisons, et une grande forêt traversée par des routes fréquentées.",
          "En forêt, la priorité est la sécurité : une voiture en panne sur le bas-côté d'une route rapide doit être dégagée vite. En ville, le point clé est l'accès au véhicule, surtout dans les résidences fermées.",
          "Pour une voiture devenue épave, l'enlèvement est gratuit si elle est complète, et vous n'avez rien à faire d'autre que remettre les documents.",
        ],
      },
      situations: {
        title: "Trois situations typiques à Saint-Germain",
        items: [
          {
            title: "Panne en forêt de Saint-Germain",
            text: "Feux de détresse, gilet, et un repère précis : le dépannage est organisé en priorité.",
          },
          {
            title: "Voiture immobilisée en résidence",
            text: "Précisez le niveau du parking et la hauteur à l'entrée.",
          },
          {
            title: "Seconde voiture qui ne sert plus",
            text: "Si elle roule encore et garde une valeur, demandez une étude de rachat plutôt qu'un enlèvement en épave.",
          },
        ],
      },
      nearby: ["Le Pecq", "Mareil-Marly", "Chambourcy", "Le Mesnil-le-Roi", "Poissy"],
    },
  }),
  city({
    slug: "sartrouville",
    description:
      "Épave à Sartrouville (78500) ? Enlèvement gratuit, dépannage et remorquage 24h/24 par NJ Autos. Parkings de résidence et pavillons.",
    keywords: ["épaviste Sartrouville", "dépannage Sartrouville", "enlèvement épave Sartrouville", "remorquage Sartrouville"],
    lead:
      "Sartrouville, dans la boucle de la Seine, mêle quartiers d'immeubles et rues pavillonnaires. NJ Autos y enlève les épaves gratuitement et y dépanne ou remorque les véhicules, 24h/24.",
    access: [
      "Indiquez le quartier (Plateau, Indes, Centre, Vieux-Pays…) et le type de stationnement.",
      "Pavillon : précisez si la voiture est dans un garage, une allée ou la rue.",
      "Parking de résidence : notez qui détient la clé ou le badge.",
    ],
    faq: [
      {
        q: "Intervenez-vous dans le quartier des Indes ?",
        a: "Oui, tous les quartiers de Sartrouville sont couverts. Précisez la résidence et l'endroit exact du véhicule.",
      },
      {
        q: "Combien coûte l'enlèvement d'une épave à Sartrouville ?",
        a: "Rien, si la voiture est complète et accessible. Sinon, les conditions vous sont annoncées avant le déplacement.",
      },
    ],
    related: ["houilles", "chatou", "saint-germain-en-laye", "argenteuil"],
    local: {
      variant: 3,
      guide: {
        title: "Dans la boucle de la Seine",
        paragraphs: [
          "Sartrouville est une ville dense, entourée par la Seine. Les quartiers du Plateau et des Indes comptent beaucoup d'immeubles avec parkings collectifs, tandis que le centre et le Vieux-Pays ont davantage de maisons et de petites rues.",
          "Pour une voiture à enlever en résidence, l'accès est rarement un problème si quelqu'un peut ouvrir la barrière. En zone pavillonnaire, il faut vérifier que le camion peut s'arrêter devant la maison sans bloquer la rue.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre souvent à Sartrouville",
        items: [
          {
            title: "Voiture sur parking de résidence",
            text: "Indiquez la place et la résidence, et prévenez le gardien si besoin.",
          },
          {
            title: "Voiture dans une allée de pavillon",
            text: "Précisez la largeur du portail et si les roues tournent.",
          },
          {
            title: "Panne sur le pont de Maisons-Laffitte",
            text: "Pas de place pour s'arrêter : feux de détresse et appel immédiat.",
          },
        ],
      },
      nearby: ["Houilles", "Montesson", "Maisons-Laffitte", "Cormeilles-en-Parisis", "Carrières-sur-Seine"],
    },
  }),
  city({
    slug: "conflans-sainte-honorine",
    description:
      "Enlèvement d'épave gratuit à Conflans-Sainte-Honorine (78700), dépannage et remorquage 24h/24 par NJ Autos, tout près des Mureaux.",
    keywords: ["épaviste Conflans-Sainte-Honorine", "dépannage Conflans", "enlèvement voiture Conflans", "remorquage Conflans-Sainte-Honorine"],
    lead:
      "Conflans-Sainte-Honorine, au confluent de la Seine et de l'Oise, est à une quinzaine de minutes des Mureaux. NJ Autos y intervient pour l'enlèvement d'épave, le dépannage et le remorquage, de jour comme de nuit.",
    access: [
      "Indiquez le quartier (centre, Chennevières, Fin d'Oise, bords de Seine…).",
      "Rue en pente du vieux Conflans : signalez-le, le chargement en dépend.",
      "Précisez si le véhicule est sur un parking de résidence ou dans la rue.",
    ],
    faq: [
      {
        q: "Les rues en pente du vieux Conflans posent-elles problème ?",
        a: "Pas forcément, mais il faut le savoir pour préparer le chargement. Signalez la pente et la largeur de la rue dans votre demande.",
      },
      {
        q: "Pouvez-vous remorquer ma voiture jusqu'à un garage de Cergy ?",
        a: "Oui, le remorquage vers le garage de votre choix est possible, à Cergy comme ailleurs.",
        link: { href: "/remorquage", label: "Remorquage" },
      },
    ],
    related: ["cergy", "herblay-sur-seine", "les-mureaux", "poissy", "pontoise"],
    local: {
      variant: 1,
      guide: {
        title: "Entre Seine et Oise",
        paragraphs: [
          "Conflans-Sainte-Honorine est construite en partie sur un coteau qui descend vers la Seine. Le vieux centre a des rues en pente et étroites, alors que les quartiers plus récents, comme Chennevières, sont plus faciles d'accès.",
          "Cette géographie a une conséquence simple : avant de venir chercher un véhicule, nous avons besoin de savoir s'il est dans une rue en pente, et si ses freins et ses roues fonctionnent encore. Un véhicule aux roues bloquées sur une pente se charge différemment.",
          "La ville est aussi traversée par des axes fréquentés vers Cergy et Poissy, où les pannes sont courantes aux heures de pointe.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Conflans",
        items: [
          {
            title: "Voiture garée dans une rue en pente",
            text: "Précisez si le frein à main tient et si les roues tournent.",
          },
          {
            title: "Panne aux heures de pointe",
            text: "Mettez-vous en sécurité et appelez : le véhicule est dégagé, puis remorqué où vous le souhaitez.",
          },
          {
            title: "Voiture ancienne dans un garage",
            text: "Envoyez une photo de l'accès au garage : on vérifie avant de venir.",
          },
        ],
      },
      nearby: ["Andrésy", "Maurecourt", "Herblay-sur-Seine", "Éragny", "Achères"],
    },
  }),
  city({
    slug: "trappes",
    description:
      "Épaviste à Trappes (78190) : enlèvement d'épave gratuit, dépannage et remorquage 24h/24 dans Saint-Quentin-en-Yvelines. Intervention NJ Autos.",
    keywords: ["épaviste Trappes", "dépannage Trappes", "enlèvement épave Saint-Quentin-en-Yvelines", "remorquage Trappes"],
    lead:
      "À Trappes, au cœur de Saint-Quentin-en-Yvelines, NJ Autos enlève les épaves gratuitement et dépanne ou remorque les véhicules 24h/24. La ville est traversée par la N10, où les pannes sont fréquentes.",
    access: [
      "Indiquez le quartier (Merisiers, Plaine de Neauphle, centre…) et la résidence.",
      "Panne sur la N10 : mettez-vous en sécurité derrière le rail et appelez.",
      "Zone d'activité : précisez le nom de l'entreprise et l'accès camion.",
    ],
    faq: [
      {
        q: "Intervenez-vous dans toute l'agglomération de Saint-Quentin-en-Yvelines ?",
        a: "Oui : Trappes, Élancourt, Guyancourt, Montigny-le-Bretonneux, Voisins-le-Bretonneux, Plaisir…",
      },
      {
        q: "Ma voiture est en panne sur la N10 : que dois-je faire ?",
        a: "Feux de détresse, gilet, sortez du véhicule côté droit et éloignez-vous de la voie. Puis appelez-nous.",
      },
    ],
    related: ["plaisir", "versailles", "rambouillet"],
    local: {
      variant: 2,
      guide: {
        title: "Saint-Quentin-en-Yvelines et la N10",
        paragraphs: [
          "Trappes fait partie de l'agglomération de Saint-Quentin-en-Yvelines, ville nouvelle construite à partir des années 1970. On y trouve de grands quartiers d'immeubles avec parkings, des zones d'activité et la N10, qui coupe la ville en deux.",
          "Sur la N10, une panne peut vite devenir dangereuse : il faut sortir du véhicule et se mettre à l'abri avant d'appeler. Dans les quartiers, les véhicules immobilisés sont surtout sur les parkings de résidence, avec un accès facile pour un camion plateau.",
        ],
      },
      situations: {
        title: "Ce qu'on nous demande à Trappes",
        items: [
          {
            title: "Panne sur la N10",
            text: "Le véhicule est dégagé en priorité, puis emmené au garage, chez vous ou à la destruction.",
          },
          {
            title: "Épave aux Merisiers",
            text: "Carte grise et pièce d'identité : enlèvement gratuit si la voiture est complète.",
          },
          {
            title: "Véhicule d'entreprise hors d'usage",
            text: "Pour les zones d'activité, nous pouvons regrouper plusieurs enlèvements.",
          },
        ],
      },
      nearby: ["Élancourt", "Montigny-le-Bretonneux", "Guyancourt", "La Verrière", "Le Mesnil-Saint-Denis"],
    },
  }),
  city({
    slug: "plaisir",
    description:
      "Enlèvement d'épave gratuit à Plaisir (78370), dépannage et remorquage 24h/24. NJ Autos intervient dans les zones commerciales et les quartiers.",
    keywords: ["épaviste Plaisir", "dépannage Plaisir", "enlèvement voiture Plaisir", "remorquage Plaisir 78"],
    lead:
      "Plaisir, à l'ouest de Saint-Quentin-en-Yvelines, est connue pour ses grandes zones commerciales. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage, sur les parkings comme dans les quartiers.",
    access: [
      "Parking de centre commercial : indiquez l'enseigne la plus proche et la rangée.",
      "Quartier résidentiel : précisez le type de stationnement.",
      "Panne sur la RD30 ou la N12 : mettez-vous en sécurité avant d'appeler.",
    ],
    faq: [
      {
        q: "Ma voiture ne démarre plus sur un parking de zone commerciale : pouvez-vous venir ?",
        a: "Oui. Indiquez l'enseigne la plus proche et l'emplacement : on vient dépanner sur place ou remorquer le véhicule.",
      },
      {
        q: "Intervenez-vous aussi aux Clayes-sous-Bois ?",
        a: "Oui, comme dans toutes les communes voisines de Plaisir.",
      },
    ],
    related: ["trappes", "versailles", "les-mureaux"],
    local: {
      variant: 3,
      guide: {
        title: "Zones commerciales et quartiers résidentiels",
        paragraphs: [
          "Une bonne partie des demandes de dépannage viennent des parkings des zones commerciales à Plaisir : batterie à plat après les courses, pneu crevé, voiture qui refuse de redémarrer. Ces parkings sont faciles d'accès pour la dépanneuse, mais il faut savoir précisément où chercher.",
          "Dans les quartiers résidentiels, les situations sont plus classiques : voiture immobilisée depuis longtemps sur un parking, ou dans le garage d'une maison.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Plaisir",
        items: [
          {
            title: "Batterie à plat sur un parking",
            text: "Démarrage avec booster si possible, sinon remorquage vers un garage.",
          },
          {
            title: "Pneu crevé sans roue de secours",
            text: "Le véhicule peut être remorqué jusqu'à un garage ou un centre auto.",
          },
          {
            title: "Voiture qui ne sert plus",
            text: "Enlèvement gratuit en épave si elle est complète, ou étude de rachat si elle a encore de la valeur.",
          },
        ],
      },
      nearby: ["Les Clayes-sous-Bois", "Élancourt", "Thiverval-Grignon", "Villepreux", "Neauphle-le-Château"],
    },
  }),
  city({
    slug: "houilles",
    description:
      "Épave à Houilles (78800) ? Enlèvement gratuit, dépannage et remorquage 24h/24 par NJ Autos. Rues pavillonnaires et résidences.",
    keywords: ["épaviste Houilles", "dépannage Houilles", "enlèvement voiture Houilles", "remorquage Houilles"],
    lead:
      "Houilles est une ville surtout pavillonnaire, avec des rues étroites et peu de place pour stationner. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "À Houilles, précisez si le véhicule est dans un garage, une allée ou la rue.",
      "Rue étroite : indiquez où le camion peut s'arrêter sans bloquer la circulation.",
      "Résidence à Houilles : signalez qui peut ouvrir l'accès.",
    ],
    faq: [
      {
        q: "Ma rue est très étroite : pouvez-vous quand même venir ?",
        a: "Oui, dans la plupart des cas. Indiquez où le camion pourrait s'arrêter, et on choisit un horaire calme si besoin.",
      },
      {
        q: "Pouvez-vous sortir une voiture d'un garage de pavillon ?",
        a: "Oui, si elle peut être tirée ou poussée jusqu'à la rue. Précisez si les roues tournent et si le volant se déverrouille.",
      },
    ],
    related: ["sartrouville", "chatou", "argenteuil", "colombes"],
    local: {
      variant: 1,
      guide: {
        title: "Une ville de pavillons",
        paragraphs: [
          "À Houilles, la plupart des habitants vivent en maison, dans des rues résidentielles souvent étroites. Les voitures immobilisées se trouvent donc souvent dans un garage, une allée ou garées devant la maison.",
          "Pour la dépanneuse, la difficulté est de trouver où s'arrêter le temps du chargement. Un horaire tôt le matin ou en soirée peut faciliter les choses ; comme nous travaillons 24h/24, ce n'est pas un problème.",
          "Si la voiture est au fond d'un garage et ne roule plus, il faut pouvoir la tirer jusqu'au camion : dites-nous si les roues tournent.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre souvent à Houilles",
        items: [
          {
            title: "Voiture au fond d'un garage",
            text: "Roues libres ou bloquées, frein à main : ces détails décident de la méthode.",
          },
          {
            title: "Voiture garée devant la maison",
            text: "Le chargement est rapide si le camion peut s'arrêter à côté.",
          },
          {
            title: "Panne au départ du matin",
            text: "Batterie ou démarreur : on dépanne sur place si possible.",
          },
        ],
      },
      nearby: ["Carrières-sur-Seine", "Sartrouville", "Montesson", "Bezons", "Chatou"],
    },
  }),
  city({
    slug: "chatou",
    description:
      "Enlèvement d'épave gratuit à Chatou (78400), dépannage et remorquage 24h/24. NJ Autos intervient en bord de Seine et dans les quartiers.",
    keywords: ["épaviste Chatou", "dépannage Chatou", "enlèvement voiture Chatou", "remorquage Chatou"],
    lead:
      "Chatou, en bord de Seine, est une ville résidentielle avec beaucoup de maisons et de petites résidences. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Indiquez si le véhicule est dans une propriété, une résidence ou la rue.",
      "Propriété avec portail : précisez la largeur et si le camion peut entrer.",
      "Panne sur la N13 ou le pont de Chatou : mettez-vous en sécurité et appelez.",
    ],
    faq: [
      {
        q: "Pouvez-vous intervenir dans une propriété fermée ?",
        a: "Oui, si quelqu'un peut ouvrir et si le camion peut entrer ou s'arrêter devant le portail.",
      },
      {
        q: "Rachetez-vous les voitures de collection en panne ?",
        a: "Nous étudions tous les véhicules qui gardent une valeur. Décrivez la voiture et joignez des photos.",
        link: { href: "/rachat-vehicule", label: "Rachat de véhicule" },
      },
    ],
    related: ["houilles", "sartrouville", "rueil-malmaison", "saint-germain-en-laye"],
    local: {
      variant: 2,
      guide: {
        title: "Ville résidentielle des bords de Seine",
        paragraphs: [
          "Chatou est surtout résidentielle : maisons avec jardin, petites résidences, et la N13 qui la traverse. Les véhicules à enlever sont souvent dans des propriétés, parfois depuis longtemps.",
          "Pour une propriété, la question est simple : le camion peut-il entrer, ou faut-il amener la voiture jusqu'à la rue ? Une photo du portail et de l'allée suffit à le savoir.",
        ],
      },
      situations: {
        title: "Trois situations fréquentes à Chatou",
        items: [
          {
            title: "Voiture dans une propriété",
            text: "Précisez la largeur du portail et l'état de l'allée.",
          },
          {
            title: "Panne sur la N13",
            text: "Le véhicule est dégagé en priorité et remorqué où vous le souhaitez.",
          },
          {
            title: "Voiture d'un parent à faire partir",
            text: "Indiquez qui détient la carte grise et qui pourra signer les documents.",
          },
        ],
      },
      nearby: ["Croissy-sur-Seine", "Le Vésinet", "Montesson", "Carrières-sur-Seine", "Rueil-Malmaison"],
    },
  }),
  city({
    slug: "rambouillet",
    description:
      "Épaviste à Rambouillet (78120) : enlèvement d'épave gratuit, dépannage et remorquage dans le sud des Yvelines. NJ Autos, 24h/24.",
    keywords: ["épaviste Rambouillet", "dépannage Rambouillet", "enlèvement voiture Rambouillet", "remorquage sud Yvelines"],
    lead:
      "Rambouillet, sous-préfecture du sud des Yvelines, est entourée d'une grande forêt et de villages. NJ Autos y intervient pour l'enlèvement d'épave, le dépannage et le remorquage, en ville comme dans les communes alentour.",
    access: [
      "Village ou hameau : donnez le nom du lieu-dit et un point de repère.",
      "Propriété rurale à Rambouillet : décrivez le chemin et l'emplacement du véhicule.",
      "Panne sur la N10 ou en forêt : mettez-vous en sécurité et donnez un repère précis.",
    ],
    faq: [
      {
        q: "Combien de temps pour venir à Rambouillet depuis Les Mureaux ?",
        a: "Rambouillet est à environ 40 km à vol d'oiseau. Le délai réel dépend de l'heure et de la circulation ; il vous est donné au téléphone.",
      },
      {
        q: "Enlevez-vous les voitures dans les villages autour de Rambouillet ?",
        a: "Oui : Gazeran, Le Perray-en-Yvelines, Saint-Arnoult, Les Essarts-le-Roi… Décrivez l'accès au véhicule.",
      },
    ],
    related: ["trappes", "plaisir", "chartres", "dreux"],
    local: {
      variant: 3,
      guide: {
        title: "Le sud des Yvelines, entre forêt et villages",
        paragraphs: [
          "Autour de Rambouillet, le paysage change : forêt, champs, villages. Les véhicules immobilisés ne sont plus dans des parkings souterrains, mais dans des cours, des granges ou au fond d'un terrain.",
          "Ces enlèvements sont souvent simples, à condition que le chemin soit praticable. Après de fortes pluies, un terrain en herbe peut devenir impraticable pour un camion : dites-nous où le camion peut s'arrêter.",
          "En ville, les situations sont plus classiques : stationnement dans la rue ou en résidence.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre autour de Rambouillet",
        items: [
          {
            title: "Voiture au fond d'un terrain",
            text: "Précisez la distance entre le véhicule et le chemin, et l'état du sol.",
          },
          {
            title: "Panne en forêt de Rambouillet",
            text: "Donnez le nom de la route et le carrefour le plus proche.",
          },
          {
            title: "Véhicule de loisir hors d'usage",
            text: "Pour un camping-car ou un utilitaire, précisez le gabarit avant toute intervention.",
          },
        ],
      },
      nearby: ["Gazeran", "Le Perray-en-Yvelines", "Vieille-Église-en-Yvelines", "Saint-Arnoult-en-Yvelines", "Les Essarts-le-Roi"],
    },
  }),
  city({
    slug: "meulan-en-yvelines",
    description:
      "Enlèvement d'épave gratuit à Meulan-en-Yvelines (78250), dépannage et remorquage 24h/24. NJ Autos est juste de l'autre côté de la Seine.",
    keywords: ["épaviste Meulan", "dépannage Meulan-en-Yvelines", "enlèvement voiture Meulan", "remorquage Meulan"],
    lead:
      "Meulan-en-Yvelines est juste en face des Mureaux, de l'autre côté de la Seine. Pour une épave, une panne ou un remorquage, la dépanneuse NJ Autos est à quelques minutes.",
    access: [
      "Vieille ville : signalez les rues en pente et étroites.",
      "Précisez si le véhicule est sur l'île du Fort, dans le centre ou sur les hauteurs.",
      "Indiquez si les roues tournent et si le frein à main fonctionne.",
    ],
    faq: [
      {
        q: "Vous êtes vraiment tout près de Meulan ?",
        a: "Oui, NJ Autos est installé aux Mureaux, juste de l'autre côté du pont. C'est l'une des communes où nous pouvons intervenir le plus vite.",
      },
      {
        q: "Intervenez-vous à Hardricourt et Tessancourt ?",
        a: "Oui, comme dans toutes les communes autour de Meulan.",
      },
    ],
    related: ["les-mureaux", "aubergenville", "conflans-sainte-honorine", "cergy"],
    local: {
      variant: 1,
      guide: {
        title: "Notre voisine d'en face",
        paragraphs: [
          "Meulan-en-Yvelines est séparée des Mureaux par la Seine. La vieille ville est construite sur un coteau, avec des rues pentues et étroites, alors que les quartiers plus récents sont plus faciles d'accès.",
          "Grâce à la proximité, nous pouvons souvent intervenir très vite, même pour une panne en pleine nuit. Pour une épave, il suffit de nous dire où se trouve le véhicule et dans quel état il est.",
        ],
      },
      situations: {
        title: "Les demandes les plus fréquentes à Meulan",
        items: [
          {
            title: "Voiture garée en pente",
            text: "Précisez si le frein tient et si la rue est assez large pour le camion.",
          },
          {
            title: "Panne au pont",
            text: "Mettez-vous en sécurité, appelez : nous sommes juste à côté.",
          },
          {
            title: "Épave dans une cour",
            text: "Envoyez une photo de l'accès, on vous dit tout de suite si c'est faisable.",
          },
        ],
      },
      nearby: ["Les Mureaux", "Hardricourt", "Mézy-sur-Seine", "Tessancourt-sur-Aubette", "Évecquemont"],
    },
  }),
  city({
    slug: "aubergenville",
    description:
      "Épaviste à Aubergenville (78410) : enlèvement d'épave gratuit, dépannage et remorquage 24h/24, à quelques minutes des Mureaux.",
    keywords: ["épaviste Aubergenville", "dépannage Aubergenville", "enlèvement voiture Aubergenville", "remorquage Aubergenville"],
    lead:
      "Aubergenville est à quelques minutes des Mureaux, à côté de l'usine automobile de Flins. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Zone commerciale : indiquez l'enseigne la plus proche et l'emplacement.",
      "Quartier résidentiel : précisez si le véhicule est dans une allée, un garage ou la rue.",
      "Panne sur la RD113 ou près de l'A13 : mettez-vous en sécurité avant d'appeler.",
    ],
    faq: [
      {
        q: "Intervenez-vous sur la zone commerciale d'Aubergenville ?",
        a: "Oui. Donnez l'enseigne la plus proche et l'emplacement du véhicule sur le parking.",
      },
      {
        q: "Combien de temps pour venir à Aubergenville ?",
        a: "C'est l'une des communes les plus proches de notre base des Mureaux : le délai est en général court, et il vous est annoncé au téléphone.",
      },
    ],
    related: ["les-mureaux", "mantes-la-jolie", "meulan-en-yvelines", "plaisir"],
    local: {
      variant: 2,
      guide: {
        title: "À deux pas de notre base",
        paragraphs: [
          "Aubergenville est voisine des Mureaux. Entre la zone commerciale, les quartiers résidentiels et les axes qui mènent à l'usine de Flins et à l'A13, il y a beaucoup de circulation et donc beaucoup de pannes.",
          "La proximité de notre base permet d'intervenir vite. Pour une épave, une voiture qui ne sert plus ou un véhicule accidenté, un appel suffit souvent à tout organiser.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Aubergenville",
        items: [
          {
            title: "Panne sur un parking de magasin",
            text: "Batterie, démarreur, crevaison : dépannage sur place ou remorquage.",
          },
          {
            title: "Voiture accidentée",
            text: "Remorquage vers un garage ou, si elle est irréparable, enlèvement en épave.",
          },
          {
            title: "Voiture qui dort dans un garage",
            text: "Enlèvement gratuit si elle est complète, avec la carte grise et une pièce d'identité.",
          },
        ],
      },
      nearby: ["Flins-sur-Seine", "Épône", "Nézel", "Bouafle", "Les Mureaux"],
    },
  }),
];
