import type { Sector } from "./types";
import { city } from "./shared";

/**
 * Val-d'Oise (95), Paris (75), Hauts-de-Seine (92), Seine-Saint-Denis (93)
 * et Val-de-Marne (94). Un texte propre à chaque commune.
 */
export const citiesIdf: Sector[] = [
  // ---------------------------------------------------------------- Val-d'Oise
  city({
    slug: "cergy",
    featured: true,
    description:
      "Épaviste à Cergy (95000) : enlèvement d'épave gratuit, dépannage et remorquage 24h/24, parkings souterrains et dalles compris. NJ Autos.",
    keywords: ["épaviste Cergy", "dépannage Cergy", "enlèvement épave Cergy-Pontoise", "remorquage Cergy", "casse auto Cergy"],
    lead:
      "Cergy est à une douzaine de kilomètres des Mureaux. Dans cette ville nouvelle construite autour de dalles et de parkings souterrains, NJ Autos enlève les épaves gratuitement, dépanne et remorque les véhicules, 24h/24.",
    access: [
      "Indiquez le quartier (Grand Centre, Saint-Christophe, Axe Majeur, Hauts-de-Cergy, Le Village…).",
      "Parking souterrain sous dalle : précisez la hauteur maximale et le niveau.",
      "Précisez si le véhicule est accessible depuis une rue ouverte aux voitures, et non depuis une dalle piétonne.",
    ],
    faq: [
      {
        q: "Ma voiture est dans un parking sous dalle : pouvez-vous la sortir ?",
        a: "Souvent oui, mais la hauteur est parfois limitée. Envoyez une photo de l'entrée du parking : on vérifie avant de venir si le camion peut descendre.",
      },
      {
        q: "Intervenez-vous à Cergy-le-Haut ?",
        a: "Oui, tous les quartiers de Cergy et toutes les communes de l'agglomération sont couverts.",
      },
    ],
    related: ["pontoise", "conflans-sainte-honorine", "herblay-sur-seine", "les-mureaux", "franconville"],
    local: {
      variant: 2,
      guide: {
        title: "Une ville sur dalle, des accès à préparer",
        paragraphs: [
          "Cergy a été construite comme ville nouvelle, avec des quartiers organisés autour de dalles piétonnes et de parkings souterrains. Pour une dépanneuse, cela signifie que la voiture est rarement garée dans une rue classique : il faut trouver l'entrée du parking, vérifier la hauteur et savoir à quel niveau se trouve le véhicule.",
          "Dans les quartiers plus récents, comme les Hauts-de-Cergy, et dans le Village, les accès sont plus simples, avec davantage de stationnement en surface et de maisons.",
          "La proximité des Mureaux nous permet d'intervenir vite à Cergy, que ce soit pour une panne en pleine nuit ou pour enlever une épave à une heure qui vous arrange.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre souvent à Cergy",
        items: [
          {
            title: "Voiture coincée sous une dalle de Cergy",
            text: "Hauteur, niveau, rampe : avec ces trois informations, on sait si le camion peut descendre.",
          },
          {
            title: "Voiture d'étudiant qui ne sert plus",
            text: "Fin d'études, départ de la région : l'enlèvement est gratuit si elle est complète. Préparez la carte grise.",
          },
          {
            title: "Panne sur l'A15",
            text: "Mettez-vous en sécurité derrière la glissière, puis appelez.",
          },
        ],
      },
      nearby: ["Pontoise", "Osny", "Vauréal", "Jouy-le-Moutier", "Éragny"],
    },
  }),
  city({
    slug: "pontoise",
    description:
      "Enlèvement d'épave gratuit à Pontoise (95000, 95300), dépannage et remorquage 24h/24. NJ Autos intervient dans la préfecture du Val-d'Oise.",
    keywords: ["épaviste Pontoise", "dépannage Pontoise", "enlèvement voiture Pontoise", "remorquage Pontoise"],
    lead:
      "Pontoise, préfecture du Val-d'Oise, est construite sur un coteau au-dessus de l'Oise. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage, de la vieille ville aux quartiers résidentiels.",
    access: [
      "Vieille ville : signalez les rues pavées, en pente ou étroites.",
      "Indiquez le quartier (centre, Marcouville, Les Louvrais, Saint-Martin…).",
      "Précisez si le véhicule est dans un parking collectif et qui peut ouvrir.",
    ],
    faq: [
      {
        q: "Les rues en pente de la vieille ville posent-elles problème ?",
        a: "Pas forcément, mais il faut le savoir à l'avance pour préparer le chargement. Précisez si la voiture freine encore et si ses roues tournent.",
      },
      {
        q: "Intervenez-vous à Osny et Saint-Ouen-l'Aumône ?",
        a: "Oui, comme dans toutes les communes autour de Pontoise.",
      },
    ],
    related: ["cergy", "conflans-sainte-honorine", "herblay-sur-seine", "beauvais"],
    local: {
      variant: 3,
      guide: {
        title: "Une vieille ville perchée",
        paragraphs: [
          "Le centre historique de Pontoise est perché sur un coteau, avec des rues pavées et pentues qui descendent vers l'Oise. Les quartiers plus récents, comme Marcouville ou Les Louvrais, ont des immeubles avec parkings et sont plus faciles d'accès.",
          "Pour une voiture immobilisée dans une rue en pente, la sécurité du chargement est la priorité : il faut savoir si le frein à main tient et si les roues sont libres. Pour une voiture en parking de résidence, il suffit de savoir qui peut ouvrir.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Pontoise",
        items: [
          {
            title: "Voiture garée dans la vieille ville pentue",
            text: "Frein, roues, largeur de la rue : ces détails décident de la méthode de chargement.",
          },
          {
            title: "Épave aux Louvrais",
            text: "Indiquez la résidence et la place ; on passe à l'heure convenue.",
          },
          {
            title: "Panne sur la N14 ou l'A15",
            text: "Le véhicule est dégagé en priorité, puis remorqué où vous voulez.",
          },
        ],
      },
      nearby: ["Cergy", "Osny", "Saint-Ouen-l'Aumône", "Éragny", "Ennery"],
    },
  }),
  city({
    slug: "argenteuil",
    description:
      "Épave à Argenteuil (95100) ? Enlèvement gratuit, dépannage et remorquage 24h/24 par NJ Autos. Parkings de résidence, rues et pavillons.",
    keywords: ["épaviste Argenteuil", "dépannage Argenteuil", "enlèvement épave Argenteuil", "remorquage Argenteuil", "casse auto Argenteuil"],
    lead:
      "Argenteuil est la plus grande ville du Val-d'Oise. Des quartiers du Val-d'Argent aux coteaux pavillonnaires d'Orgemont, NJ Autos enlève les épaves gratuitement, dépanne et remorque les véhicules, de jour comme de nuit.",
    access: [
      "Indiquez le quartier (Val-d'Argent, Orgemont, centre, Coteaux, Joliot-Curie…).",
      "Parking de résidence : précisez la résidence et qui peut ouvrir.",
      "Rue pavillonnaire en pente : signalez-le.",
    ],
    faq: [
      {
        q: "Intervenez-vous dans le quartier du Val-d'Argent ?",
        a: "Oui, comme dans tous les quartiers d'Argenteuil. Précisez la résidence et l'emplacement du véhicule.",
      },
      {
        q: "Ma voiture a été vandalisée et n'a plus de roues : pouvez-vous l'enlever ?",
        a: "Oui, mais un véhicule sans roues se charge différemment et n'est plus complet. Dites-le dans la demande : les conditions vous sont annoncées avant le déplacement.",
      },
    ],
    related: ["sarcelles", "franconville", "colombes", "houilles", "herblay-sur-seine"],
    local: {
      variant: 1,
      guide: {
        title: "La grande ville du Val-d'Oise",
        paragraphs: [
          "Argenteuil compte plus de 100 000 habitants, avec des quartiers très différents. Le Val-d'Argent et Joliot-Curie ont beaucoup d'immeubles et de parkings collectifs ; Orgemont et les Coteaux sont plus pavillonnaires, avec des rues parfois pentues.",
          "Dans les grandes résidences, les voitures immobilisées depuis longtemps sont fréquentes. Si c'est la vôtre, l'enlèvement est simple et gratuit pour un véhicule complet. Si des pièces ont été volées, il faut le dire pour connaître les conditions avant le déplacement.",
          "Sur les grands axes qui traversent la ville vers Paris et La Défense, les pannes aux heures de pointe sont courantes : dans ce cas, appelez directement.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre souvent à Argenteuil",
        items: [
          {
            title: "Voiture vandalisée sur un parking",
            text: "Roues, vitres, catalyseur : signalez ce qui manque pour connaître les conditions.",
          },
          {
            title: "Voiture dans une rue en pente",
            text: "Précisez si le frein tient et si la rue est assez large.",
          },
          {
            title: "Panne sur l'A15 ou la RD311",
            text: "Le véhicule est dégagé, puis remorqué au garage ou chez vous.",
          },
        ],
      },
      nearby: ["Bezons", "Sannois", "Cormeilles-en-Parisis", "Épinay-sur-Seine", "Colombes"],
    },
  }),
  city({
    slug: "sarcelles",
    description:
      "Enlèvement d'épave gratuit à Sarcelles (95200), dépannage et remorquage 24h/24. NJ Autos intervient dans tous les quartiers et zones d'activité.",
    keywords: ["épaviste Sarcelles", "dépannage Sarcelles", "enlèvement voiture Sarcelles", "remorquage Sarcelles"],
    lead:
      "À Sarcelles, sous-préfecture de l'est du Val-d'Oise, NJ Autos intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage, des grands ensembles au Village.",
    access: [
      "Indiquez le quartier (Lochères, Village, Rosiers-Chantepie, Flanades…) et la résidence.",
      "Parking collectif : précisez l'emplacement du véhicule.",
      "Zone d'activité : donnez le nom de l'entreprise et l'entrée camion.",
    ],
    faq: [
      {
        q: "Intervenez-vous aussi à Garges-lès-Gonesse et Villiers-le-Bel ?",
        a: "Oui, toutes les communes autour de Sarcelles sont couvertes.",
      },
      {
        q: "L'enlèvement est-il gratuit à Sarcelles ?",
        a: "Oui, pour un véhicule complet (moteur, pot catalytique, batterie) et accessible.",
      },
    ],
    related: ["argenteuil", "saint-denis", "franconville", "aulnay-sous-bois"],
    local: {
      variant: 2,
      guide: {
        title: "Grands ensembles et vieux village",
        paragraphs: [
          "Sarcelles est connue pour son grand ensemble des Lochères, l'un des premiers de France, mais la ville compte aussi un vieux village et des quartiers pavillonnaires. Les situations sont donc variées.",
          "Dans les résidences, les voitures immobilisées sont sur des parkings en surface, faciles d'accès pour un camion plateau. Dans le Village, les rues sont plus étroites : il faut trouver où s'arrêter le temps du chargement.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Sarcelles",
        items: [
          {
            title: "Épave aux Lochères",
            text: "Carte grise et pièce d'identité suffisent pour un enlèvement gratuit si elle est complète.",
          },
          {
            title: "Panne en partant au travail",
            text: "Batterie, démarreur : dépannage sur place si possible.",
          },
          {
            title: "Utilitaire hors d'usage",
            text: "Pour un artisan, étude de rachat ou enlèvement selon l'état.",
          },
        ],
      },
      nearby: ["Garges-lès-Gonesse", "Villiers-le-Bel", "Saint-Brice-sous-Forêt", "Arnouville", "Pierrefitte-sur-Seine"],
    },
  }),
  city({
    slug: "herblay-sur-seine",
    description:
      "Épaviste à Herblay-sur-Seine (95220) : enlèvement d'épave gratuit, dépannage et remorquage 24h/24. NJ Autos, à moins de 20 km.",
    keywords: ["épaviste Herblay", "dépannage Herblay-sur-Seine", "enlèvement voiture Herblay", "remorquage Herblay"],
    lead:
      "Herblay-sur-Seine, en bord de Seine face à Conflans, est une ville surtout résidentielle. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Précisez si le véhicule est dans une maison, une résidence ou la rue.",
      "Bords de Seine : signalez les chemins étroits ou les rues en impasse.",
      "Indiquez si les roues tournent et si les clés sont disponibles.",
    ],
    faq: [
      {
        q: "Intervenez-vous près des bords de Seine à Herblay ?",
        a: "Oui. Certaines rues sont étroites ou en impasse : précisez-le pour qu'on prépare l'accès.",
      },
      {
        q: "Pouvez-vous remorquer ma voiture jusqu'à un garage de Franconville ?",
        a: "Oui, vers le garage de votre choix.",
        link: { href: "/remorquage", label: "Remorquage" },
      },
    ],
    related: ["conflans-sainte-honorine", "franconville", "cergy", "argenteuil"],
    local: {
      variant: 3,
      guide: {
        title: "Ville résidentielle en bord de Seine",
        paragraphs: [
          "Herblay-sur-Seine est surtout faite de maisons et de petites résidences, avec des rues qui descendent vers la Seine. Beaucoup de véhicules immobilisés se trouvent dans des garages ou des allées privées.",
          "Le plus important est de savoir si le camion peut s'approcher et si la voiture peut être déplacée jusqu'à lui. Une photo de l'accès suffit souvent.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Herblay",
        items: [
          {
            title: "Voiture dans un garage près des bords de Seine",
            text: "Roues libres ou bloquées : dites-le, le chargement en dépend.",
          },
          {
            title: "Rue en impasse",
            text: "Indiquez où le camion peut faire demi-tour.",
          },
          {
            title: "Voiture arrêtée sur la RD14",
            text: "Axe très chargé : sortez côté trottoir et indiquez le magasin ou le rond-point le plus proche.",
          },
        ],
      },
      nearby: ["Montigny-lès-Cormeilles", "Pierrelaye", "Conflans-Sainte-Honorine", "La Frette-sur-Seine", "Beauchamp"],
    },
  }),
  city({
    slug: "franconville",
    description:
      "Enlèvement d'épave gratuit à Franconville (95130), dépannage et remorquage 24h/24 par NJ Autos, dans la vallée de Montmorency.",
    keywords: ["épaviste Franconville", "dépannage Franconville", "enlèvement voiture Franconville", "remorquage Franconville"],
    lead:
      "Franconville, dans la vallée de Montmorency, est traversée par la RD14, un axe très fréquenté. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Indiquez le quartier et si le véhicule est dans une maison, une résidence ou la rue.",
      "Panne sur la RD14 : mettez-vous en sécurité et appelez.",
      "Zone commerciale : précisez l'enseigne la plus proche.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Ermont et Sannois ?",
        a: "Oui, comme dans toutes les communes voisines de Franconville.",
      },
      {
        q: "Rachetez-vous les voitures en panne à Franconville ?",
        a: "Oui, après étude. Décrivez la panne et joignez des photos.",
        link: { href: "/rachat-vehicule", label: "Rachat de véhicule" },
      },
    ],
    related: ["herblay-sur-seine", "argenteuil", "sarcelles", "cergy"],
    local: {
      variant: 1,
      guide: {
        title: "Au bord d'un axe très fréquenté",
        paragraphs: [
          "Franconville est une ville résidentielle, avec beaucoup de maisons et de petites résidences, mais elle est traversée par la RD14, où la circulation est dense. Les pannes y sont fréquentes, surtout aux heures de pointe.",
          "Pour une voiture immobilisée dans une rue résidentielle, l'enlèvement est simple. Pour une panne sur un grand axe, la priorité est de dégager le véhicule le plus vite possible.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Franconville",
        items: [
          {
            title: "Panne sur la RD14",
            text: "Le véhicule est dégagé, puis remorqué vers un garage ou chez vous.",
          },
          {
            title: "Ancienne voiture familiale",
            text: "Enlèvement gratuit en épave ou étude de rachat selon sa valeur.",
          },
          {
            title: "Ne démarre plus un matin d'hiver",
            text: "Le froid achève les batteries usées : démarrage sur place, puis conseil.",
          },
        ],
      },
      nearby: ["Ermont", "Sannois", "Le Plessis-Bouchard", "Montigny-lès-Cormeilles", "Eaubonne"],
    },
  }),

  // ---------------------------------------------------------------- Paris
  city({
    slug: "paris",
    featured: true,
    askArrondissement: true,
    description:
      "Épaviste à Paris : enlèvement d'épave gratuit, dépannage et remorquage 24h/24 dans les 20 arrondissements, rue et parkings souterrains. NJ Autos.",
    keywords: ["épaviste Paris", "dépannage voiture Paris", "enlèvement épave Paris gratuit", "remorquage Paris", "dépanneuse Paris 24h/24"],
    lead:
      "Une voiture en panne ou une épave doit souvent être déplacée vite à Paris : stationnement payant, risque de fourrière, parkings souterrains étroits. NJ Autos intervient dans les 20 arrondissements, 24h/24, pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Indiquez l'arrondissement : l'adresse précise n'est demandée qu'au moment de fixer l'heure.",
      "Parking souterrain : notez la hauteur maximale, le niveau et les horaires d'ouverture.",
      "Véhicule dans la rue : précisez s'il gêne et s'il a reçu un avis de la préfecture de police.",
    ],
    faq: [
      {
        q: "Combien coûte l'enlèvement d'une épave à Paris ?",
        a: "Rien, si la voiture est complète et accessible. Si elle est incomplète ou très difficile à sortir, les conditions vous sont annoncées avant le déplacement.",
      },
      {
        q: "Pouvez-vous intervenir la nuit dans Paris ?",
        a: "Oui. C'est même souvent le meilleur moment pour charger une voiture dans une rue étroite ou très passante.",
      },
    ],
    related: ["boulogne-billancourt", "saint-denis", "montreuil", "vitry-sur-seine", "courbevoie"],
    local: {
      variant: 3,
      guide: {
        title: "Enlever ou dépanner une voiture dans Paris",
        paragraphs: [
          "Paris compte 20 arrondissements aux contraintes très différentes. Dans les arrondissements centraux, les rues sont étroites et la circulation dense ; dans les arrondissements périphériques, les grands ensembles et les parkings de résidence sont plus nombreux.",
          "Une voiture immobilisée dans la rue ne peut pas rester longtemps : le stationnement est payant et la fourrière peut intervenir. Si votre voiture ne roule plus, mieux vaut la faire enlever avant. Si elle est déjà en fourrière, il faut d'abord la récupérer auprès de la préfecture de police.",
          "En parking souterrain, ce sont les hauteurs et les rampes qui comptent. Certains parkings publics ferment la nuit : vérifiez les horaires avant de nous appeler.",
        ],
      },
      situations: {
        title: "Les situations les plus fréquentes à Paris",
        items: [
          {
            title: "Voiture en panne dans la rue",
            text: "Appelez directement : le véhicule est dégagé rapidement et emmené où vous le souhaitez.",
          },
          {
            title: "Épave au fond d'un parking",
            text: "Hauteur, niveau, horaires d'ouverture : avec ces informations, on prépare le bon matériel.",
          },
          {
            title: "Taxi en fin de carrière",
            text: "Gros kilométrage, accident, panne : demandez une étude de rachat de taxi.",
          },
        ],
      },
      nearby: ["Boulogne-Billancourt", "Saint-Denis", "Montreuil", "Neuilly-sur-Seine", "Ivry-sur-Seine"],
    },
  }),

  // ---------------------------------------------------------------- Hauts-de-Seine
  city({
    slug: "nanterre",
    description:
      "Enlèvement d'épave gratuit à Nanterre (92000), dépannage et remorquage 24h/24. NJ Autos intervient depuis Les Mureaux par l'A14.",
    keywords: ["épaviste Nanterre", "dépannage Nanterre", "enlèvement voiture Nanterre", "remorquage Nanterre"],
    lead:
      "Nanterre, préfecture des Hauts-de-Seine, est à environ 25 km des Mureaux par l'A14. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage, des quartiers résidentiels aux abords de La Défense.",
    access: [
      "Indiquez le quartier (centre, Parc, Université, Petit-Nanterre, Chemin de l'Île…).",
      "Parking souterrain à Nanterre : précisez la hauteur et le niveau.",
      "Près de La Défense ou de l'A86 : signalez si le véhicule gêne la circulation.",
    ],
    faq: [
      {
        q: "Intervenez-vous près de La Défense ?",
        a: "Oui. Dans ce secteur, un créneau en soirée ou tôt le matin est souvent plus simple : nous travaillons 24h/24.",
      },
      {
        q: "Ma voiture est dans un parking de bureaux fermé le week-end : comment faire ?",
        a: "Prévenez le gestionnaire du parking et choisissez un créneau où l'accès est ouvert. Indiquez-le dans votre demande.",
      },
    ],
    related: ["rueil-malmaison", "colombes", "courbevoie", "chatou"],
    local: {
      variant: 1,
      guide: {
        title: "Entre quartiers résidentiels et La Défense",
        paragraphs: [
          "Nanterre est une ville contrastée : quartiers résidentiels avec maisons et petites résidences, grands ensembles, campus universitaire et, à l'est, les tours de La Défense. Les situations de panne et d'épave y sont donc très variées.",
          "Près de La Défense et de l'A86, la circulation est intense. Une voiture en panne doit être dégagée vite. Dans les quartiers résidentiels, il y a plus de temps : on peut choisir un créneau qui vous arrange.",
          "Beaucoup de voitures sont garées en sous-sol : la hauteur à l'entrée du parking est l'information la plus utile.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Nanterre",
        items: [
          {
            title: "Arrêt près de la sortie A86",
            text: "Mettez-vous en retrait de la circulation ; on dégage la voiture vers un endroit sûr.",
          },
          {
            title: "Voiture en parking de bureaux",
            text: "Prévenez le gestionnaire et choisissez un créneau d'ouverture.",
          },
          {
            title: "Épave en résidence",
            text: "Enlèvement gratuit pour un véhicule complet, avec la carte grise.",
          },
        ],
      },
      nearby: ["Rueil-Malmaison", "Puteaux", "Suresnes", "Colombes", "La Garenne-Colombes"],
    },
  }),
  city({
    slug: "boulogne-billancourt",
    description:
      "Épaviste à Boulogne-Billancourt (92100) : enlèvement d'épave gratuit, dépannage et remorquage 24h/24, parkings souterrains compris.",
    keywords: ["épaviste Boulogne-Billancourt", "dépannage Boulogne", "enlèvement voiture Boulogne-Billancourt", "remorquage Boulogne"],
    lead:
      "À Boulogne-Billancourt, la plupart des voitures sont garées en sous-sol. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage, en préparant chaque intervention selon l'accès au parking.",
    access: [
      "Parking souterrain : notez la hauteur maximale et le niveau.",
      "Indiquez le quartier (Centre, Billancourt, Silly-Gallieni, Point-du-Jour…).",
      "Rue très passante : signalez si le véhicule gêne.",
    ],
    faq: [
      {
        q: "Les parkings de Boulogne sont souvent bas : pouvez-vous quand même intervenir ?",
        a: "Si le camion ne peut pas descendre, la voiture peut parfois être remontée jusqu'à la rue. Indiquez si ses roues tournent et si la direction fonctionne.",
      },
      {
        q: "Rachetez-vous les voitures récentes en panne ?",
        a: "Oui, après étude. Une voiture récente en panne a souvent plus de valeur qu'on ne le pense.",
        link: { href: "/rachat-vehicule", label: "Rachat de véhicule" },
      },
    ],
    related: ["paris", "versailles", "rueil-malmaison", "courbevoie"],
    local: {
      variant: 2,
      guide: {
        title: "Une ville en sous-sol",
        paragraphs: [
          "Boulogne-Billancourt est très dense, avec peu de stationnement en surface. La majorité des véhicules immobilisés sont donc dans des parkings souterrains de résidences ou de bureaux.",
          "La hauteur maximale, la forme de la rampe et la place pour manœuvrer décident si le camion peut descendre. Une photo de l'entrée du parking, avec le panneau de hauteur, nous permet de vous répondre avant de venir.",
        ],
      },
      situations: {
        title: "Trois situations typiques à Boulogne",
        items: [
          {
            title: "Voiture au deuxième sous-sol",
            text: "Si le camion ne peut pas descendre, la voiture est remontée si ses roues et sa direction le permettent.",
          },
          {
            title: "Voiture de société en fin de vie",
            text: "Enlèvement ou rachat, avec un passage groupé si plusieurs véhicules sont concernés.",
          },
          {
            title: "Panne sur les quais",
            text: "Mettez-vous en sécurité, appelez : le véhicule est dégagé rapidement.",
          },
        ],
      },
      nearby: ["Issy-les-Moulineaux", "Sèvres", "Saint-Cloud", "Meudon", "Paris 16e"],
    },
  }),
  city({
    slug: "colombes",
    description:
      "Enlèvement d'épave gratuit à Colombes (92700), dépannage et remorquage 24h/24 par NJ Autos. Pavillons, résidences et zones d'activité.",
    keywords: ["épaviste Colombes", "dépannage Colombes", "enlèvement voiture Colombes", "remorquage Colombes"],
    lead:
      "Colombes, dans la boucle nord de la Seine, mêle pavillons, résidences et zones d'activité. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Indiquez le quartier (centre, Petit-Colombes, Fossés-Jean, Europe…).",
      "Pavillon à Colombes : précisez si le véhicule est dans un garage ou une allée.",
      "Parking de résidence à Colombes : signalez qui peut ouvrir.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Bois-Colombes et La Garenne-Colombes ?",
        a: "Oui, toutes les communes voisines sont couvertes.",
      },
      {
        q: "Ma voiture est au fond de mon garage et ne roule plus : est-ce possible ?",
        a: "Oui, si elle peut être tirée jusqu'au camion. Dites-nous si les roues tournent.",
      },
    ],
    related: ["nanterre", "courbevoie", "argenteuil", "houilles"],
    local: {
      variant: 3,
      guide: {
        title: "Pavillons et résidences",
        paragraphs: [
          "Colombes est une grande ville résidentielle, avec beaucoup de maisons dans le centre et des quartiers d'immeubles comme les Fossés-Jean. Les véhicules à enlever sont souvent dans des garages de pavillon ou sur des parkings de résidence.",
          "Pour un garage de pavillon, il faut vérifier que la voiture peut être sortie. Pour un parking, il faut savoir qui peut ouvrir. Dans les deux cas, une photo de l'accès simplifie tout.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Colombes",
        items: [
          {
            title: "Voiture dans un garage du Petit-Colombes",
            text: "Précisez la largeur de la porte et l'état des roues.",
          },
          {
            title: "Épave aux Fossés-Jean",
            text: "Enlèvement gratuit si vous en êtes propriétaire et qu'elle est complète.",
          },
          {
            title: "Immobilisé sur l'A86 côté Colombes",
            text: "Gilet sur le dos, derrière la glissière, puis appel : on reprend le véhicule dès qu'il est sur une voie accessible.",
          },
        ],
      },
      nearby: ["Bois-Colombes", "La Garenne-Colombes", "Gennevilliers", "Nanterre", "Asnières-sur-Seine"],
    },
  }),
  city({
    slug: "rueil-malmaison",
    description:
      "Épave à Rueil-Malmaison (92500) ? Enlèvement gratuit, dépannage et remorquage 24h/24 par NJ Autos, à environ 25 km des Mureaux.",
    keywords: ["épaviste Rueil-Malmaison", "dépannage Rueil", "enlèvement voiture Rueil-Malmaison", "remorquage Rueil"],
    lead:
      "Rueil-Malmaison est l'une des villes des Hauts-de-Seine les plus proches des Mureaux. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage, du centre aux quartiers résidentiels des coteaux.",
    access: [
      "Indiquez le quartier (centre, Buzenval, Plaine, Bords de Seine…).",
      "Coteaux : signalez les rues en pente et étroites.",
      "Parking souterrain à Rueil-Malmaison : précisez la hauteur et le niveau.",
    ],
    faq: [
      {
        q: "Intervenez-vous dans les quartiers en hauteur de Rueil ?",
        a: "Oui. Précisez si la rue est en pente et si la voiture freine encore.",
      },
      {
        q: "Pouvez-vous remorquer une voiture de Rueil vers la Normandie ?",
        a: "Oui, le remorquage longue distance fait partie de nos services.",
        link: { href: "/remorquage", label: "Remorquage" },
      },
    ],
    related: ["nanterre", "chatou", "boulogne-billancourt", "saint-germain-en-laye"],
    local: {
      variant: 1,
      guide: {
        title: "Des bords de Seine aux coteaux",
        paragraphs: [
          "Rueil-Malmaison s'étend des bords de Seine jusqu'aux coteaux boisés du sud. Les quartiers bas sont plus denses, avec des résidences et parkings ; les quartiers hauts sont pavillonnaires, avec des rues en pente.",
          "Pour une voiture immobilisée dans une rue en pente, nous avons besoin de savoir si le frein tient et si les roues tournent. Pour une voiture en sous-sol, la hauteur du parking suffit souvent.",
          "Rueil étant proche des Mureaux par la N13, les délais y sont en général raisonnables.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Rueil",
        items: [
          {
            title: "Voiture sur les coteaux de Buzenval",
            text: "Frein et roues : ces détails décident de la méthode.",
          },
          {
            title: "Voiture en parking de résidence",
            text: "Hauteur et niveau : envoyez une photo de l'entrée.",
          },
          {
            title: "Calé sur la N13 vers Bougival",
            text: "Mettez-vous hors de la chaussée et repérez la station ou le carrefour le plus proche avant d'appeler.",
          },
        ],
      },
      nearby: ["Nanterre", "Suresnes", "Bougival", "La Celle-Saint-Cloud", "Chatou"],
    },
  }),
  city({
    slug: "courbevoie",
    description:
      "Enlèvement d'épave gratuit à Courbevoie (92400), dépannage et remorquage 24h/24. NJ Autos intervient en sous-sol et autour de La Défense.",
    keywords: ["épaviste Courbevoie", "dépannage Courbevoie", "enlèvement voiture Courbevoie", "remorquage La Défense"],
    lead:
      "Courbevoie, au pied de La Défense, est une ville très dense où les voitures sont garées en sous-sol. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Parking souterrain : notez la hauteur, le niveau et le type de rampe.",
      "Indiquez le quartier (Bécon, Faubourg de l'Arche, Cœur de ville…).",
      "Près de La Défense : choisissez un créneau calme si possible.",
    ],
    faq: [
      {
        q: "Intervenez-vous sur la dalle de La Défense ?",
        a: "La dalle est piétonne : nous intervenons dans les parkings souterrains et les rues accessibles aux véhicules. Précisez l'entrée de parking à utiliser.",
      },
      {
        q: "Combien coûte l'enlèvement d'une épave à Courbevoie ?",
        a: "Rien, pour un véhicule complet et accessible.",
      },
    ],
    related: ["nanterre", "colombes", "boulogne-billancourt", "paris"],
    local: {
      variant: 2,
      guide: {
        title: "Au pied des tours",
        paragraphs: [
          "Courbevoie est l'une des villes les plus denses de France. Avec La Défense à l'ouest, les parkings souterrains de résidences et de bureaux sont partout.",
          "Dans ces parkings, la hauteur et les rampes en spirale peuvent compliquer les choses. Quand le camion ne peut pas descendre, la voiture peut être remontée si elle roule encore un peu ou si ses roues tournent.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Courbevoie",
        items: [
          {
            title: "Voiture bloquée en sous-sol",
            text: "Hauteur, rampe, niveau : les trois informations à nous donner.",
          },
          {
            title: "Véhicule de société",
            text: "Enlèvement ou rachat, avec passage groupé possible.",
          },
          {
            title: "Panne en sortie de parking",
            text: "Appelez : le véhicule est dégagé rapidement.",
          },
        ],
      },
      nearby: ["Puteaux", "La Garenne-Colombes", "Asnières-sur-Seine", "Levallois-Perret", "Neuilly-sur-Seine"],
    },
  }),

  // ---------------------------------------------------------------- Seine-Saint-Denis
  city({
    slug: "saint-denis",
    description:
      "Épaviste à Saint-Denis (93200) : enlèvement d'épave gratuit, dépannage et remorquage 24h/24, résidences et zones d'activité. NJ Autos.",
    keywords: ["épaviste Saint-Denis", "dépannage Saint-Denis", "enlèvement épave Saint-Denis", "remorquage Saint-Denis 93"],
    lead:
      "Saint-Denis est l'une des plus grandes villes d'Île-de-France. Des quartiers résidentiels à la Plaine Saint-Denis, NJ Autos enlève les épaves gratuitement, dépanne et remorque les véhicules, 24h/24.",
    access: [
      "Indiquez le quartier (centre, Plaine, Franc-Moisin, Floréal, Pleyel…).",
      "Zone d'activité de la Plaine : donnez le nom de l'entreprise et l'entrée camion.",
      "Panne sur l'A1 ou l'A86 : mettez-vous en sécurité avant d'appeler.",
    ],
    faq: [
      {
        q: "Intervenez-vous pour les entreprises de la Plaine Saint-Denis ?",
        a: "Oui : enlèvement de véhicules hors d'usage, remorquage et rachat, avec passages groupés possibles.",
        link: { href: "/professionnels", label: "Espace professionnels" },
      },
      {
        q: "Ma voiture est en panne près du Stade de France un soir de match : pouvez-vous venir ?",
        a: "Oui, mais la circulation et les fermetures de rues ces soirs-là peuvent rallonger le délai. Il vous sera annoncé au téléphone.",
      },
    ],
    related: ["aubervilliers", "paris", "sarcelles", "bobigny"],
    local: {
      variant: 3,
      guide: {
        title: "Une grande ville, entre habitat et activité",
        paragraphs: [
          "Saint-Denis compte près de 150 000 habitants. La ville mêle centre ancien, grands ensembles, quartiers pavillonnaires et l'immense Plaine Saint-Denis, avec ses bureaux, entrepôts et ateliers.",
          "Pour les particuliers, les situations sont classiques : voiture immobilisée sur un parking de résidence ou dans la rue. Pour les professionnels de la Plaine, ce sont souvent des utilitaires ou des véhicules de flotte à faire enlever ou racheter.",
          "Les grands axes qui traversent la ville, comme l'A1 et l'A86, sont très chargés : en cas de panne, la sécurité passe avant tout.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Saint-Denis",
        items: [
          {
            title: "Utilitaire hors d'usage à la Plaine",
            text: "Enlèvement gratuit s'il est complet, ou étude de rachat s'il garde une valeur.",
          },
          {
            title: "Voiture sur un parking de cité",
            text: "Carte grise et pièce d'identité, et l'enlèvement est organisé.",
          },
          {
            title: "Panne sur l'A1",
            text: "Mettez-vous en sécurité derrière la glissière et appelez.",
          },
        ],
      },
      nearby: ["Saint-Ouen-sur-Seine", "Aubervilliers", "Épinay-sur-Seine", "Pierrefitte-sur-Seine", "Stains"],
    },
  }),
  city({
    slug: "aubervilliers",
    description:
      "Enlèvement d'épave gratuit à Aubervilliers (93300), dépannage et remorquage 24h/24. NJ Autos intervient pour particuliers et professionnels.",
    keywords: ["épaviste Aubervilliers", "dépannage Aubervilliers", "enlèvement voiture Aubervilliers", "remorquage Aubervilliers"],
    lead:
      "Aubervilliers, aux portes de Paris, compte beaucoup d'entreprises, d'entrepôts et de commerces de gros. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage, pour les particuliers comme pour les professionnels.",
    access: [
      "Zone d'entrepôts : donnez le nom de l'entreprise et l'entrée camion.",
      "Résidence à Aubervilliers : précisez l'emplacement du véhicule et qui peut ouvrir.",
      "Rue étroite à Aubervilliers : indiquez où le camion peut s'arrêter.",
    ],
    faq: [
      {
        q: "Enlevez-vous les utilitaires des commerçants d'Aubervilliers ?",
        a: "Oui. Pour plusieurs véhicules, un passage groupé peut être organisé. Utilisez le formulaire professionnel.",
        link: { href: "/professionnels", label: "Espace professionnels" },
      },
      {
        q: "L'enlèvement est-il gratuit à Aubervilliers ?",
        a: "Oui, pour un véhicule complet et accessible.",
      },
    ],
    related: ["saint-denis", "paris", "bobigny", "aulnay-sous-bois"],
    local: {
      variant: 1,
      guide: {
        title: "Commerces de gros et quartiers denses",
        paragraphs: [
          "Aubervilliers est connue pour ses commerces de gros et ses entrepôts, qui génèrent beaucoup de passages de camionnettes. Les utilitaires hors d'usage y sont fréquents.",
          "Les quartiers résidentiels sont denses, avec des immeubles et des rues parfois étroites. Pour charger un véhicule, il faut souvent trouver le bon horaire. Comme nous travaillons 24h/24, c'est possible.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Aubervilliers",
        items: [
          {
            title: "Camionnette en panne devant un entrepôt",
            text: "Remorquage vers un garage ou rachat si la réparation n'en vaut pas la peine.",
          },
          {
            title: "Voiture abandonnée par son propriétaire",
            text: "Sans accord du propriétaire, il faut passer par la procédure officielle. Avec son accord, c'est simple.",
          },
          {
            title: "En panne sur un boulevard d'Auber",
            text: "Avenue Jean-Jaurès, boulevard Félix-Faure : indiquez le numéro devant lequel vous êtes, on se gare à côté.",
          },
        ],
      },
      nearby: ["Pantin", "La Courneuve", "Saint-Denis", "Paris 19e", "Bobigny"],
    },
  }),
  city({
    slug: "montreuil",
    description:
      "Épave à Montreuil (93100) ? Enlèvement gratuit, dépannage et remorquage 24h/24 par NJ Autos. Rues étroites, cours et résidences.",
    keywords: ["épaviste Montreuil", "dépannage Montreuil", "enlèvement voiture Montreuil", "remorquage Montreuil 93"],
    lead:
      "Montreuil, à l'est de Paris, est une grande ville aux rues souvent étroites, avec des ateliers, des cours et des résidences. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Indiquez le quartier (Bas-Montreuil, Croix-de-Chavaux, Murs-à-Pêches, Haut-Montreuil…).",
      "Cour ou passage : précisez la largeur de l'entrée.",
      "Rue étroite à Montreuil : indiquez où le camion peut s'arrêter.",
    ],
    faq: [
      {
        q: "Ma voiture est dans une cour du Bas-Montreuil : pouvez-vous la sortir ?",
        a: "Si le porche est assez large et si la voiture peut être déplacée, oui. Envoyez une photo de l'entrée.",
      },
      {
        q: "Intervenez-vous à Bagnolet et Romainville ?",
        a: "Oui, comme dans toutes les communes voisines.",
      },
    ],
    related: ["paris", "bobigny", "champigny-sur-marne", "aulnay-sous-bois"],
    local: {
      variant: 2,
      guide: {
        title: "Cours, ateliers et rues étroites",
        paragraphs: [
          "Montreuil a gardé beaucoup d'anciens ateliers, de cours et de passages, surtout dans le Bas-Montreuil. Les voitures immobilisées y sont parfois garées dans des endroits difficiles d'accès.",
          "Dans le Haut-Montreuil, l'habitat est plus récent, avec des résidences et des parkings collectifs. Dans tous les cas, une photo de l'accès nous permet de savoir avant de venir si le chargement est possible.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Montreuil",
        items: [
          {
            title: "Voiture dans une cour",
            text: "Largeur du porche, état des roues : on vérifie avant de venir.",
          },
          {
            title: "Voiture garée dans une rue étroite",
            text: "On choisit un horaire calme pour charger sans bloquer la rue.",
          },
          {
            title: "Utilitaire d'artisan",
            text: "Enlèvement ou rachat selon l'état et la valeur.",
          },
        ],
      },
      nearby: ["Bagnolet", "Vincennes", "Romainville", "Rosny-sous-Bois", "Fontenay-sous-Bois"],
    },
  }),
  city({
    slug: "aulnay-sous-bois",
    description:
      "Enlèvement d'épave gratuit à Aulnay-sous-Bois (93600), dépannage et remorquage 24h/24. NJ Autos intervient dans tous les quartiers.",
    keywords: ["épaviste Aulnay-sous-Bois", "dépannage Aulnay", "enlèvement voiture Aulnay-sous-Bois", "remorquage Aulnay"],
    lead:
      "Aulnay-sous-Bois mêle quartiers pavillonnaires au sud et grands ensembles au nord. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Indiquez le quartier (Vieux-Pays, Mitry, Rose-des-Vents, Gros-Saule, Ambourget…).",
      "Pavillon à Aulnay-sous-Bois : précisez si le véhicule est dans un garage ou une allée.",
      "Parking de résidence à Aulnay-sous-Bois : signalez qui peut ouvrir.",
    ],
    faq: [
      {
        q: "Intervenez-vous dans les quartiers nord d'Aulnay ?",
        a: "Oui, tous les quartiers sont couverts. Précisez la résidence et l'emplacement du véhicule.",
      },
      {
        q: "Ma voiture est en panne sur l'A3 : que faire ?",
        a: "Mettez-vous en sécurité derrière la glissière, gilet sur le dos, puis appelez.",
      },
    ],
    related: ["bobigny", "sarcelles", "montreuil", "chelles"],
    local: {
      variant: 3,
      guide: {
        title: "Deux visages dans une même ville",
        paragraphs: [
          "Aulnay-sous-Bois est coupée en deux par l'autoroute et la voie ferrée : au sud, des quartiers pavillonnaires ; au nord, de grands ensembles et des zones d'activité. Les situations d'enlèvement sont donc très différentes d'un quartier à l'autre.",
          "Au sud, les voitures immobilisées sont souvent dans des garages ou des allées. Au nord, sur des parkings de résidence. Dans les deux cas, l'enlèvement est gratuit pour un véhicule complet.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Aulnay",
        items: [
          {
            title: "Voiture dans une allée du Vieux-Pays",
            text: "Précisez la largeur du portail et l'état des roues.",
          },
          {
            title: "Épave à la Rose-des-Vents",
            text: "Carte grise et pièce d'identité pour un enlèvement gratuit.",
          },
          {
            title: "Bloqué sur l'A3",
            text: "Passez derrière la glissière ; sur autoroute, appelez la borne orange, puis nous pour la suite du transport.",
          },
        ],
      },
      nearby: ["Sevran", "Villepinte", "Le Blanc-Mesnil", "Bondy", "Livry-Gargan"],
    },
  }),
  city({
    slug: "bobigny",
    description:
      "Épaviste à Bobigny (93000), préfecture de la Seine-Saint-Denis : enlèvement d'épave gratuit, dépannage et remorquage 24h/24. NJ Autos.",
    keywords: ["épaviste Bobigny", "dépannage Bobigny", "enlèvement voiture Bobigny", "remorquage Bobigny"],
    lead:
      "Bobigny, préfecture de la Seine-Saint-Denis, est traversée par l'A86 et de grands boulevards. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Indiquez le quartier (centre, Abreuvoir, Karl-Marx, Pont-de-Pierre…) et la résidence.",
      "Parking souterrain ou sur dalle : précisez la hauteur et l'accès.",
      "Panne sur l'A86 ou la N186 : mettez-vous en sécurité avant d'appeler.",
    ],
    faq: [
      {
        q: "Intervenez-vous près de la préfecture de Bobigny ?",
        a: "Oui, comme partout dans la ville. Précisez l'endroit exact du véhicule.",
      },
      {
        q: "Rachetez-vous les voitures accidentées à Bobigny ?",
        a: "Oui, après étude du véhicule et des photos.",
        link: { href: "/rachat-vehicule", label: "Rachat de véhicule" },
      },
    ],
    related: ["aubervilliers", "montreuil", "aulnay-sous-bois", "saint-denis"],
    local: {
      variant: 1,
      guide: {
        title: "Une préfecture traversée par l'A86",
        paragraphs: [
          "Bobigny est une ville de grands ensembles, de dalles et d'administrations, traversée par l'A86 et de larges boulevards. Les véhicules immobilisés se trouvent souvent sur des parkings de résidence ou en sous-sol.",
          "Sur l'A86, les pannes sont fréquentes et dangereuses : mettez-vous en sécurité avant toute chose. En ville, l'enlèvement d'une épave est simple si l'accès est connu.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Bobigny",
        items: [
          {
            title: "Panne sur l'A86",
            text: "Gilet, glissière, appel : le véhicule est dégagé en priorité.",
          },
          {
            title: "Voiture sous la dalle de l'Abreuvoir",
            text: "Précisez la hauteur et l'entrée du parking.",
          },
          {
            title: "Voiture remplacée par une neuve",
            text: "Enlèvement gratuit si elle est complète, ou étude de rachat.",
          },
        ],
      },
      nearby: ["Drancy", "Pantin", "Noisy-le-Sec", "Bondy", "Romainville"],
    },
  }),

  // ---------------------------------------------------------------- Val-de-Marne
  city({
    slug: "creteil",
    description:
      "Enlèvement d'épave gratuit à Créteil (94000), préfecture du Val-de-Marne. Dépannage et remorquage 24h/24 par NJ Autos.",
    keywords: ["épaviste Créteil", "dépannage Créteil", "enlèvement voiture Créteil", "remorquage Créteil"],
    lead:
      "Créteil, préfecture du Val-de-Marne, a été en grande partie construite autour de son lac, avec des quartiers d'immeubles et de nombreux parkings. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Indiquez le quartier (Mont-Mesly, Palais, Lac, Échat, Vieux-Créteil…).",
      "Parking souterrain à Créteil : précisez la hauteur et le niveau.",
      "Panne sur l'A86 ou la RN406 : mettez-vous en sécurité avant d'appeler.",
    ],
    faq: [
      {
        q: "Intervenez-vous près du centre commercial de Créteil ?",
        a: "Oui. Indiquez le parking et la zone où se trouve le véhicule.",
      },
      {
        q: "L'enlèvement est-il gratuit à Créteil ?",
        a: "Oui, pour un véhicule complet et accessible.",
      },
    ],
    related: ["saint-maur-des-fosses", "vitry-sur-seine", "champigny-sur-marne", "evry-courcouronnes"],
    local: {
      variant: 2,
      guide: {
        title: "Ville nouvelle et vieux village",
        paragraphs: [
          "Créteil a beaucoup grandi à partir des années 1960 : quartiers d'immeubles, dalles, parkings souterrains et grand centre commercial. Le Vieux-Créteil, au bord de la Marne, a gardé des rues plus anciennes.",
          "Dans les quartiers récents, les parkings souterrains sont fréquents : la hauteur est l'information la plus utile. Dans le Vieux-Créteil, ce sont les rues étroites qu'il faut anticiper.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Créteil",
        items: [
          {
            title: "Voiture en parking souterrain",
            text: "Hauteur, niveau, rampe : envoyez une photo de l'entrée.",
          },
          {
            title: "Panne au centre commercial",
            text: "Batterie ou crevaison : dépannage sur place ou remorquage.",
          },
          {
            title: "Panne à l'échangeur de Créteil",
            text: "Restez hors des voies, notez la sortie (Créteil-Université, Pompadour…) et appelez.",
          },
        ],
      },
      nearby: ["Maisons-Alfort", "Bonneuil-sur-Marne", "Saint-Maur-des-Fossés", "Alfortville", "Choisy-le-Roi"],
    },
  }),
  city({
    slug: "vitry-sur-seine",
    description:
      "Épaviste à Vitry-sur-Seine (94400) : enlèvement d'épave gratuit, dépannage et remorquage 24h/24, résidences et zones d'activité. NJ Autos.",
    keywords: ["épaviste Vitry-sur-Seine", "dépannage Vitry", "enlèvement voiture Vitry-sur-Seine", "remorquage Vitry"],
    lead:
      "Vitry-sur-Seine, au sud de Paris, compte de grandes zones d'activité le long de la Seine et beaucoup de résidences. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Indiquez le quartier (centre, Port-à-l'Anglais, Plateau, Balzac, Ardoines…).",
      "Zone d'activité des Ardoines : donnez le nom de l'entreprise.",
      "Résidence à Vitry-sur-Seine : précisez l'emplacement du véhicule et qui peut ouvrir.",
    ],
    faq: [
      {
        q: "Intervenez-vous dans les zones d'activité de Vitry ?",
        a: "Oui, pour les entreprises comme pour les particuliers. Plusieurs véhicules peuvent être enlevés le même jour.",
        link: { href: "/professionnels", label: "Espace professionnels" },
      },
      {
        q: "Pouvez-vous dépanner ma voiture sur la RD5 ?",
        a: "Oui. Mettez-vous en sécurité et appelez en précisant l'endroit.",
      },
    ],
    related: ["creteil", "paris", "saint-maur-des-fosses", "massy"],
    local: {
      variant: 3,
      guide: {
        title: "Entre la Seine et le plateau",
        paragraphs: [
          "Vitry-sur-Seine s'étend des bords de Seine, occupés par des zones d'activité, jusqu'au plateau, plus résidentiel. Les grands ensembles et les quartiers pavillonnaires se côtoient.",
          "Pour les professionnels des zones d'activité, les enlèvements groupés font gagner du temps. Pour les particuliers, l'enlèvement d'une épave est gratuit si elle est complète.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Vitry",
        items: [
          {
            title: "Fin de flotte aux Ardoines",
            text: "Plusieurs véhicules à sortir : un seul rendez-vous, chargements enchaînés.",
          },
          {
            title: "Épave au Plateau",
            text: "Le gardien peut ouvrir à votre place si vous n'êtes pas disponible.",
          },
          {
            title: "Arrêt sur la RD5 (avenue de Paris)",
            text: "Rabattez-vous sur le côté, gilet enfilé, et donnez l'arrêt de tram ou de bus le plus proche.",
          },
        ],
      },
      nearby: ["Ivry-sur-Seine", "Villejuif", "Choisy-le-Roi", "Thiais", "Alfortville"],
    },
  }),
  city({
    slug: "champigny-sur-marne",
    description:
      "Enlèvement d'épave gratuit à Champigny-sur-Marne (94500), dépannage et remorquage 24h/24 par NJ Autos. Pavillons et résidences.",
    keywords: ["épaviste Champigny-sur-Marne", "dépannage Champigny", "enlèvement voiture Champigny", "remorquage Champigny"],
    lead:
      "Champigny-sur-Marne, en bord de Marne, est une grande ville avec beaucoup de pavillons et plusieurs grands quartiers d'habitat. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Indiquez le quartier (centre, Bois-l'Abbé, Mordacs, Coeuilly, Plant…).",
      "Pavillon à Champigny-sur-Marne : précisez si le véhicule est dans un garage ou une allée.",
      "Panne sur l'A4 : mettez-vous en sécurité avant d'appeler.",
    ],
    faq: [
      {
        q: "Intervenez-vous au Bois-l'Abbé ?",
        a: "Oui, comme dans tous les quartiers de Champigny.",
      },
      {
        q: "Pouvez-vous sortir une voiture d'un garage en sous-sol de pavillon ?",
        a: "Si la rampe n'est pas trop raide et que la voiture peut être tirée, oui. Envoyez une photo de l'accès.",
      },
    ],
    related: ["saint-maur-des-fosses", "creteil", "pontault-combault", "montreuil"],
    local: {
      variant: 1,
      guide: {
        title: "Une grande ville pavillonnaire",
        paragraphs: [
          "Champigny-sur-Marne compte beaucoup de maisons, souvent avec garage, et quelques grands quartiers d'immeubles. Les voitures immobilisées se trouvent souvent dans des garages, parfois en sous-sol de pavillon avec une rampe raide.",
          "Avant de venir, nous vérifions avec vous que la voiture peut être sortie : roues, direction, pente de la rampe. Une photo suffit souvent.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Champigny",
        items: [
          {
            title: "Garage en sous-sol de pavillon",
            text: "Pente de la rampe et état des roues décident de la méthode.",
          },
          {
            title: "Voiture garée sur le trottoir du pavillon",
            text: "Enlèvement rapide si le camion peut s'arrêter à côté.",
          },
          {
            title: "Arrêt d'urgence sur l'A4",
            text: "Sortez côté droit, éloignez-vous des voies ; une fois la voiture évacuée de l'autoroute, on la conduit au garage.",
          },
        ],
      },
      nearby: ["Chennevières-sur-Marne", "Villiers-sur-Marne", "Le Plessis-Trévise", "Joinville-le-Pont", "Saint-Maur-des-Fossés"],
    },
  }),
  city({
    slug: "saint-maur-des-fosses",
    description:
      "Épave à Saint-Maur-des-Fossés (94100, 94210) ? Enlèvement gratuit, dépannage et remorquage 24h/24 par NJ Autos, dans la boucle de la Marne.",
    keywords: ["épaviste Saint-Maur-des-Fossés", "dépannage Saint-Maur", "enlèvement voiture Saint-Maur", "remorquage Saint-Maur"],
    lead:
      "Saint-Maur-des-Fossés, dans une boucle de la Marne, est une ville très résidentielle, avec beaucoup de maisons et de rues calmes. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Indiquez le quartier (Adamville, La Varenne, Le Parc, Saint-Maur-Créteil…).",
      "Propriété : précisez la largeur du portail et l'emplacement du véhicule.",
      "Rue étroite à Saint-Maur-des-Fossés : indiquez où le camion peut s'arrêter.",
    ],
    faq: [
      {
        q: "Intervenez-vous à La Varenne-Saint-Hilaire ?",
        a: "Oui, comme dans tous les quartiers de Saint-Maur.",
      },
      {
        q: "Rachetez-vous les voitures anciennes en bon état ?",
        a: "Oui, après étude. Décrivez la voiture et joignez des photos.",
        link: { href: "/rachat-vehicule", label: "Rachat de véhicule" },
      },
    ],
    related: ["champigny-sur-marne", "creteil", "vitry-sur-seine"],
    local: {
      variant: 2,
      guide: {
        title: "Une ville de maisons dans la boucle de la Marne",
        paragraphs: [
          "Saint-Maur-des-Fossés est presque entièrement entourée par la Marne. La ville est surtout résidentielle, avec beaucoup de maisons et de propriétés. Les voitures immobilisées y sont souvent dans des garages ou des allées privées, parfois depuis longtemps.",
          "Pour une propriété, il faut savoir si le camion peut entrer ou s'il doit s'arrêter dans la rue. Les ponts sur la Marne peuvent ralentir la circulation aux heures de pointe : un créneau souple aide.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Saint-Maur",
        items: [
          {
            title: "Voiture dans une propriété à La Varenne",
            text: "Largeur du portail et état de l'allée : envoyez une photo.",
          },
          {
            title: "Voiture d'un parent",
            text: "Précisez qui détient la carte grise et qui peut signer.",
          },
          {
            title: "Voiture ancienne",
            text: "Si elle a de la valeur, demandez une étude de rachat.",
          },
        ],
      },
      nearby: ["Joinville-le-Pont", "Créteil", "Champigny-sur-Marne", "Bonneuil-sur-Marne", "Maisons-Alfort"],
    },
  }),
];
