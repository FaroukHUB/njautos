import type { Sector } from "./types";
import { city } from "./shared";

/**
 * Villes des départements situés dans un rayon d'environ 200 km des Mureaux
 * (hors Île-de-France et Normandie). Proches (Dreux, Beauvais, Creil) : dépannage
 * possible ; éloignées : interventions planifiées, dit sans détour.
 */
export const citiesRayon: Sector[] = [
  city({
    slug: "dreux",
    featured: true,
    description:
      "Épaviste à Dreux (28100) : enlèvement d'épave gratuit, dépannage et remorquage par NJ Autos, à environ 50 km des Mureaux.",
    keywords: ["épaviste Dreux", "dépannage Dreux", "enlèvement voiture Dreux", "remorquage Dreux", "casse auto Dreux"],
    lead:
      "Dreux, sous-préfecture du nord de l'Eure-et-Loir, est à environ 50 km des Mureaux. NJ Autos y intervient pour l'enlèvement d'épave gratuit, le dépannage et le remorquage, en ville comme dans les villages du Drouais.",
    access: [
      "Indiquez le quartier (centre, Chamards, Bâtes, Prod'homme…) ou la commune voisine.",
      "Village du Drouais : donnez le lieu-dit et décrivez l'accès.",
      "Panne sur la N12 ou la N154 : mettez-vous en sécurité avant d'appeler.",
    ],
    faq: [
      {
        q: "Intervenez-vous rapidement à Dreux ?",
        a: "Dreux est l'une des villes hors Île-de-France les plus proches de notre base. Le délai dépend du planning ; il vous est annoncé au téléphone.",
      },
      {
        q: "Et à Vernouillet ou Chérisy ?",
        a: "Oui, comme dans toutes les communes autour de Dreux.",
      },
    ],
    related: ["chartres", "evreux", "rambouillet", "mantes-la-jolie"],
    local: {
      variant: 3,
      guide: {
        title: "Le Drouais, tout près des Yvelines",
        paragraphs: [
          "Dreux est tournée vers l'Île-de-France : beaucoup d'habitants travaillent dans les Yvelines. La ville compte des quartiers d'immeubles, un centre ancien et une périphérie pavillonnaire.",
          "Grâce à la N12, nous pouvons rejoindre Dreux assez vite depuis Les Mureaux. Pour une épave comme pour une panne, un appel suffit à organiser l'intervention.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Dreux",
        items: [
          {
            title: "Arrêt sur la N12 près de Dreux",
            text: "Voie rapide : sécurité d'abord, puis indiquez l'échangeur le plus proche pour qu'on vous localise.",
          },
          {
            title: "Épave aux Chamards",
            text: "Gratuit si complète ; préparez la carte grise barrée et votre pièce d'identité.",
          },
          {
            title: "Voiture dans un village du Drouais",
            text: "Décrivez le chemin et l'emplacement.",
          },
        ],
      },
      nearby: ["Vernouillet", "Luray", "Chérisy", "Sainte-Gemme-Moronval", "Saint-Rémy-sur-Avre"],
    },
  }),
  city({
    slug: "chartres",
    description:
      "Enlèvement d'épave gratuit à Chartres (28000), préfecture de l'Eure-et-Loir. Dépannage, remorquage et rachat de véhicules par NJ Autos.",
    keywords: ["épaviste Chartres", "dépannage Chartres", "enlèvement voiture Chartres", "remorquage Chartres"],
    lead:
      "Chartres, préfecture de l'Eure-et-Loir, est à moins de 70 km des Mureaux. NJ Autos y intervient pour l'enlèvement d'épave gratuit, le dépannage, le remorquage et le rachat de véhicules.",
    access: [
      "Indiquez le quartier (centre, Beaulieu, Madeleine, Rechèvres…) ou la commune de l'agglomération.",
      "Centre historique : signalez les rues étroites autour de la cathédrale.",
      "Ferme de Beauce : décrivez le chemin et l'emplacement du véhicule.",
    ],
    faq: [
      {
        q: "Intervenez-vous dans les fermes de Beauce autour de Chartres ?",
        a: "Oui. Décrivez le chemin d'accès, surtout après la pluie.",
      },
      {
        q: "Rachetez-vous les voitures accidentées à Chartres ?",
        a: "Oui, après étude du véhicule et des photos.",
        link: { href: "/rachat-vehicule", label: "Rachat de véhicule" },
      },
    ],
    related: ["dreux", "rambouillet", "orleans", "le-mans"],
    local: {
      variant: 1,
      guide: {
        title: "Une préfecture au milieu de la Beauce",
        paragraphs: [
          "Chartres est entourée par la Beauce, grande plaine agricole. En ville, le centre historique a des rues étroites, tandis que les quartiers de Beaulieu ou de la Madeleine ont des immeubles avec parkings.",
          "Dans les exploitations agricoles, il est fréquent de trouver de vieux véhicules immobilisés. Les accès sont faciles par temps sec, plus délicats après la pluie.",
          "Chartres est assez proche pour que nous puissions aussi intervenir pour des pannes, selon le planning.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Chartres",
        items: [
          {
            title: "Vieille citadine sous un hangar beauceron",
            text: "Même ancienne, si elle est complète, on l'enlève gratuitement.",
          },
          {
            title: "Voiture arrêtée sur la rocade de Chartres",
            text: "Placez le triangle si c'est sans danger et donnez le nom de la sortie ou de la zone commerciale voisine.",
          },
          {
            title: "Voiture garée dans la basse ville",
            text: "Rues en pente et étroites près de l'Eure : précisez le stationnement.",
          },
        ],
      },
      nearby: ["Lucé", "Mainvilliers", "Champhol", "Lèves", "Le Coudray"],
    },
  }),
  city({
    slug: "beauvais",
    description:
      "Épaviste à Beauvais (60000), préfecture de l'Oise : enlèvement d'épave gratuit, dépannage et remorquage par NJ Autos, à environ 50 km.",
    keywords: ["épaviste Beauvais", "dépannage Beauvais", "enlèvement voiture Beauvais", "remorquage Beauvais"],
    lead:
      "Beauvais, préfecture de l'Oise, est à environ 50 km des Mureaux. NJ Autos y intervient pour l'enlèvement d'épave gratuit, le dépannage et le remorquage, y compris autour de l'aéroport.",
    access: [
      "Indiquez le quartier (centre, Saint-Jean, Argentine, Saint-Lucien…).",
      "Parking de l'aéroport : précisez le parking et l'emplacement.",
      "Village du Beauvaisis : décrivez l'accès au véhicule.",
    ],
    faq: [
      {
        q: "Ma voiture ne démarre plus au parking de l'aéroport de Beauvais : pouvez-vous venir ?",
        a: "Oui. Indiquez le parking et l'emplacement ; on vient dépanner ou remorquer le véhicule.",
      },
      {
        q: "Intervenez-vous dans les villages autour de Beauvais ?",
        a: "Oui, dans tout le Beauvaisis.",
      },
    ],
    related: ["creil", "compiegne", "pontoise", "amiens"],
    local: {
      variant: 2,
      guide: {
        title: "Préfecture et aéroport",
        paragraphs: [
          "Beauvais est connue pour son aéroport, très utilisé par les compagnies à bas coût. Les voyageurs qui retrouvent leur voiture en panne au retour sont nombreux.",
          "En ville, les quartiers d'Argentine et de Saint-Jean ont beaucoup d'immeubles avec parkings ; le centre est plus ancien. Autour, les villages du Beauvaisis sont agricoles.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Beauvais",
        items: [
          {
            title: "Batterie à plat au retour de voyage",
            text: "Dépannage sur place si possible, sinon remorquage.",
          },
          {
            title: "Épave à Saint-Jean",
            text: "On vient avec le plateau ; le centre VHU délivre ensuite le certificat de destruction.",
          },
          {
            title: "Voiture dans une ferme du Beauvaisis",
            text: "Chemin, portail, place pour tourner : une photo nous fait gagner du temps.",
          },
        ],
      },
      nearby: ["Allonne", "Goincourt", "Tillé", "Warluis", "Aux Marais"],
    },
  }),
  city({
    slug: "creil",
    description:
      "Enlèvement d'épave gratuit à Creil (60100), dépannage et remorquage par NJ Autos, dans le bassin creillois, à environ 50 km des Mureaux.",
    keywords: ["épaviste Creil", "dépannage Creil", "enlèvement voiture Creil", "remorquage Creil", "épaviste Nogent-sur-Oise"],
    lead:
      "Creil, au cœur du bassin industriel du sud de l'Oise, est à environ 50 km des Mureaux. NJ Autos y intervient pour l'enlèvement d'épave gratuit, le dépannage et le remorquage.",
    access: [
      "Indiquez le quartier (centre, Rouher, Hauts de Creil…) ou la commune voisine.",
      "Zone industrielle à Creil : donnez le nom de l'entreprise et l'entrée.",
      "Panne sur la N16 : mettez-vous en sécurité avant d'appeler.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Nogent-sur-Oise et Montataire ?",
        a: "Oui, toutes les communes du bassin creillois sont couvertes.",
      },
      {
        q: "Pouvez-vous enlever plusieurs véhicules pour une entreprise ?",
        a: "Oui, un enlèvement groupé peut être organisé.",
        link: { href: "/professionnels", label: "Espace professionnels" },
      },
    ],
    related: ["beauvais", "compiegne", "sarcelles"],
    local: {
      variant: 3,
      guide: {
        title: "Un bassin industriel",
        paragraphs: [
          "Creil et les communes voisines forment un bassin industriel le long de l'Oise. On y trouve des zones d'activité, des quartiers d'immeubles sur les hauteurs et des maisons ouvrières.",
          "Pour les entreprises, nous pouvons organiser des enlèvements groupés. Pour les particuliers, l'enlèvement d'une épave est gratuit si elle est complète.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Creil",
        items: [
          {
            title: "Utilitaire d'entrepôt en fin de vie",
            text: "Pour une flotte, on enlève plusieurs véhicules dans la même journée.",
          },
          {
            title: "Voiture abandonnée aux Hauts de Creil",
            text: "Avec votre accord et la carte grise, enlèvement gratuit si elle est complète.",
          },
          {
            title: "Panne sur un pont de l'Oise",
            text: "Pas de bande d'arrêt : feux de détresse, sortez côté trottoir, puis appelez pour un dégagement rapide.",
          },
        ],
      },
      nearby: ["Nogent-sur-Oise", "Montataire", "Villers-Saint-Paul", "Chantilly", "Saint-Maximin"],
    },
  }),
  city({
    slug: "compiegne",
    description:
      "Épaviste à Compiègne (60200) : enlèvement d'épave gratuit, dépannage et remorquage par NJ Autos, à environ 80 km des Mureaux.",
    keywords: ["épaviste Compiègne", "dépannage Compiègne", "enlèvement voiture Compiègne", "remorquage Compiègne"],
    lead:
      "Compiègne, sous-préfecture de l'Oise, est bordée par une grande forêt. NJ Autos y intervient pour l'enlèvement d'épave gratuit, le dépannage et le remorquage, à environ 80 km des Mureaux.",
    access: [
      "Indiquez le quartier (centre, Royallieu, Clos-des-Roses, Bellicart…).",
      "Panne en forêt : donnez le nom de la route et un repère.",
      "Village : décrivez l'accès au véhicule.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Margny-lès-Compiègne ?",
        a: "Oui, toute l'agglomération est couverte.",
      },
      {
        q: "Combien de temps pour venir à Compiègne ?",
        a: "Compiègne est à environ 80 km des Mureaux. Le délai dépend du planning ; il vous est annoncé au téléphone.",
      },
    ],
    related: ["creil", "beauvais", "saint-quentin"],
    local: {
      variant: 1,
      guide: {
        title: "Entre ville et forêt",
        paragraphs: [
          "Compiègne est une ville historique, entourée par l'une des plus grandes forêts de France. Les routes forestières sont fréquentées, et les pannes y demandent un repère précis.",
          "En ville, le centre est ancien et les quartiers de Royallieu ou du Clos-des-Roses comptent des résidences avec parkings.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Compiègne",
        items: [
          {
            title: "Panne en forêt de Compiègne",
            text: "Nom de la route et carrefour le plus proche.",
          },
          {
            title: "Voiture immobilisée à Royallieu",
            text: "Accès par la rue ou le parking : précisez-le pour éviter un aller-retour.",
          },
          {
            title: "Remorquage vers Paris",
            text: "Possible sur rendez-vous.",
          },
        ],
      },
      nearby: ["Margny-lès-Compiègne", "Venette", "Lacroix-Saint-Ouen", "Choisy-au-Bac", "Jaux"],
    },
  }),
  city({
    slug: "amiens",
    description:
      "Enlèvement d'épave gratuit à Amiens (80000), préfecture de la Somme. Remorquage et rachat de véhicules par NJ Autos, sur rendez-vous.",
    keywords: ["épaviste Amiens", "enlèvement épave Amiens", "remorquage Amiens", "rachat voiture Amiens"],
    lead:
      "Amiens, préfecture de la Somme, est à environ 100 km des Mureaux par l'A16. NJ Autos y intervient sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage et le rachat de véhicules.",
    access: [
      "Indiquez le quartier (centre, Saint-Leu, Étouvie, Amiens-Nord, Henriville…).",
      "Rue étroite du centre : signalez-le.",
      "Donnez deux ou trois dates possibles : le passage à Amiens se cale sur une tournée.",
    ],
    faq: [
      {
        q: "Faites-vous du dépannage d'urgence à Amiens ?",
        a: "Selon le planning, parfois. Pour une urgence immédiate, on vous dit franchement si un dépanneur local sera plus rapide.",
      },
      {
        q: "L'enlèvement est-il gratuit à Amiens ?",
        a: "Oui, pour un véhicule complet et accessible.",
      },
      {
        q: "Ma voiture est garée à Saint-Leu, près des canaux : pouvez-vous venir ?",
        a: "Oui. Les rues y sont étroites : indiquez l'adresse et on choisit un horaire calme, ou on avance ensemble la voiture jusqu'à une rue plus large.",
      },
    ],
    related: ["beauvais", "arras", "saint-quentin"],
    local: {
      variant: 2,
      guide: {
        title: "La capitale picarde",
        paragraphs: [
          "Amiens est une grande ville universitaire, avec un centre ancien autour de la cathédrale et du quartier Saint-Leu, et de grands quartiers d'habitat au nord et à l'ouest.",
          "Comme la ville est à environ 100 km de notre base, les interventions sont planifiées. Pour une épave, c'est rarement un problème : on convient d'une date ensemble.",
          "Amiens, préfecture de la Somme, est construite autour de la cathédrale et du quartier Saint-Leu, aux petites rues le long des canaux. Les hortillonnages, des jardins sur l'eau accessibles en barque, occupent une partie de la ville : aucun véhicule n'y circule. Les quartiers d'Étouvie, d'Amiens-Nord ou d'Henriville sont plus faciles d'accès, et la rocade dessert l'ensemble de l'agglomération.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Amiens",
        items: [
          {
            title: "Voiture d'étudiant près du campus",
            text: "Le titulaire de la carte grise doit signer, même à distance.",
          },
          {
            title: "Voiture oubliée à Étouvie",
            text: "On convient d'une date de tournée ; préparez la carte grise et le certificat de non-gage.",
          },
          {
            title: "Sinistre gardé après l'expertise",
            text: "Vous avez gardé la voiture après l'assurance ? Décrivez les dégâts pour une offre.",
          },
        ],
      },
      nearby: ["Longueau", "Camon", "Rivery", "Salouël", "Dury"],
    },
  }),
  city({
    slug: "saint-quentin",
    description:
      "Épaviste à Saint-Quentin (02100) : enlèvement d'épave gratuit, remorquage et rachat de véhicules sur rendez-vous par NJ Autos.",
    keywords: ["épaviste Saint-Quentin", "enlèvement épave Saint-Quentin", "remorquage Saint-Quentin", "enlèvement voiture Aisne"],
    lead:
      "Saint-Quentin, plus grande ville de l'Aisne, est à environ 140 km des Mureaux. NJ Autos y intervient sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage et le rachat de véhicules.",
    access: [
      "Indiquez le quartier (centre, Europe, Faubourg d'Isle, Neuville…).",
      "Précisez si le véhicule est dans la rue, une cour ou un parking.",
      "Les trajets vers Saint-Quentin sont groupés : proposez plusieurs dates.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Gauchy et Harly ?",
        a: "Oui, sur rendez-vous, comme dans toute l'agglomération.",
      },
      {
        q: "Combien de temps faut-il attendre ?",
        a: "Le délai dépend des autres demandes du secteur ; il vous est annoncé lors de l'étude.",
      },
      {
        q: "Intervenez-vous aussi à Laon, la préfecture de l'Aisne ?",
        a: "Oui, sur rendez-vous, comme dans tout le département. Laon est perchée sur une butte : signalez si le véhicule est dans la ville haute.",
      },
    ],
    related: ["compiegne", "amiens"],
    local: {
      variant: 3,
      guide: {
        title: "Une ville de l'A26",
        paragraphs: [
          "Saint-Quentin est desservie par l'A26 et l'A29. La ville compte un centre ancien, des quartiers d'immeubles et une périphérie pavillonnaire.",
          "Les interventions y sont planifiées et regroupées avec d'autres demandes de l'Aisne ou de la Somme.",
          "Saint-Quentin est la plus grande ville de l'Aisne, mais la préfecture est Laon. Le centre s'organise autour de la basilique et de l'hôtel de ville ; les quartiers de l'Europe, du Faubourg d'Isle ou de Neuville sont résidentiels. L'A26 et l'A29 se croisent à proximité, ce qui permet d'intégrer la ville à une tournée vers le nord.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Saint-Quentin",
        items: [
          {
            title: "Épave dans une cour du Faubourg d'Isle",
            text: "Décrivez l'accès et l'état des roues.",
          },
          {
            title: "Choc avant, moteur intact",
            text: "Si le moteur tourne encore, la voiture garde souvent une valeur : demandez une étude.",
          },
          {
            title: "Voiture achetée à Saint-Quentin",
            text: "Achat d'occasion qui ne roule pas ? On la transporte jusqu'à votre garage.",
          },
        ],
      },
      nearby: ["Gauchy", "Harly", "Rouvroy", "Fayet", "Omissy"],
    },
  }),
  city({
    slug: "orleans",
    description:
      "Enlèvement d'épave gratuit à Orléans (45000, 45100), préfecture du Loiret. Remorquage et rachat de véhicules sur rendez-vous par NJ Autos.",
    keywords: ["épaviste Orléans", "enlèvement épave Orléans", "remorquage Orléans", "rachat voiture Orléans"],
    lead:
      "Orléans, préfecture du Loiret, est à environ 120 km des Mureaux. NJ Autos y intervient sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage et le rachat de véhicules, au nord comme au sud de la Loire.",
    access: [
      "Précisez si le véhicule est au nord de la Loire ou à La Source.",
      "Indiquez le quartier et le type de stationnement.",
      "Plus vos disponibilités sont larges, plus vite on peut venir à Orléans.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Fleury-les-Aubrais et Saint-Jean-de-Braye ?",
        a: "Oui, dans toute la métropole orléanaise, sur rendez-vous.",
      },
      {
        q: "Faites-vous du dépannage d'urgence à Orléans ?",
        a: "Pour une urgence immédiate, un dépanneur local sera souvent plus rapide. Nous intervenons surtout pour les épaves, le remorquage planifié et le rachat.",
      },
      {
        q: "Intervenez-vous à Olivet et à Saran ?",
        a: "Oui, comme dans toute la métropole orléanaise, sur rendez-vous. Indiquez la commune exacte et le type de stationnement.",
      },
    ],
    related: ["chartres", "blois", "bourges"],
    local: {
      variant: 1,
      guide: {
        title: "De part et d'autre de la Loire",
        paragraphs: [
          "Orléans est traversée par la Loire. Au nord, le centre historique et les quartiers anciens ; au sud, le quartier de La Source, plus récent, avec ses résidences et son campus.",
          "Les interventions à Orléans sont planifiées, souvent en tournée avec d'autres demandes du Loiret.",
          "Orléans compte deux grands ensembles urbains : le nord de la Loire, avec le centre historique, l'Argonne et les Blossières, et le quartier de La Source, au sud, construit autour de l'université. La tangentielle et l'A71 relient les deux, et la métropole regroupe des communes comme Fleury-les-Aubrais, Saran ou Olivet. À 121 km des Mureaux, Orléans est la ville du Loiret la plus simple à intégrer dans une tournée.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Orléans",
        items: [
          {
            title: "Épave au pied d'un immeuble de l'Argonne",
            text: "Indiquez la résidence et la place : passage groupé avec d'autres demandes du Loiret.",
          },
          {
            title: "Voiture laissée à La Source",
            text: "Si le propriétaire est reparti, il signe la cession à distance.",
          },
          {
            title: "Retour d'une voiture en panne vers l'Île-de-France",
            text: "Départ d'Orléans, arrivée où vous voulez : prix annoncé avant de réserver.",
          },
        ],
      },
      nearby: ["Fleury-les-Aubrais", "Saint-Jean-de-Braye", "Olivet", "Saran", "Saint-Jean-de-la-Ruelle"],
    },
  }),
  city({
    slug: "blois",
    description:
      "Épaviste à Blois (41000), préfecture du Loir-et-Cher : enlèvement d'épave gratuit, remorquage et rachat de véhicules sur rendez-vous.",
    keywords: ["épaviste Blois", "enlèvement épave Blois", "remorquage Blois", "enlèvement voiture Loir-et-Cher"],
    lead:
      "Blois, préfecture du Loir-et-Cher, est à environ 160 km des Mureaux. NJ Autos y intervient sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage et le rachat de véhicules.",
    access: [
      "Indiquez le quartier (centre, Vienne, Quinière, Coty…).",
      "Rue en pente du centre à Blois : signalez-le.",
      "Indiquez les jours où vous êtes libre : on regroupe les demandes autour de Blois.",
    ],
    faq: [
      {
        q: "L'enlèvement est-il gratuit à Blois ?",
        a: "Oui, pour un véhicule complet et accessible.",
      },
      {
        q: "Pouvez-vous rapatrier une voiture de Blois vers l'Île-de-France ?",
        a: "Oui, par remorquage longue distance.",
        link: { href: "/remorquage", label: "Remorquage" },
      },
      {
        q: "Ma voiture est garée dans une rue en escalier du vieux Blois : que faire ?",
        a: "Le plateau ne peut pas monter les escaliers : il faudra amener la voiture jusqu'à une rue carrossable si elle roule encore ou si ses roues tournent. Décrivez la situation, on cherche la solution avec vous.",
      },
    ],
    related: ["orleans", "tours", "le-mans"],
    local: {
      variant: 2,
      guide: {
        title: "Une ville en pente sur la Loire",
        paragraphs: [
          "Le centre de Blois descend en pente vers la Loire, avec des rues étroites et des escaliers. Les quartiers nord sont plus récents, avec des résidences et des parkings.",
          "Les interventions à Blois sont planifiées et regroupées avec le Loiret et l'Indre-et-Loire.",
          "Blois est construite sur les deux rives de la Loire. Rive droite, la vieille ville monte vers le château par des rues pentues et des escaliers ; rive gauche, le quartier de Vienne est plus plat. Au nord, les quartiers de la Quinière et de Coty comptent beaucoup d'immeubles avec parkings. La rocade et l'A10 permettent d'arriver sans traverser le centre historique.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Blois",
        items: [
          {
            title: "Voiture garée dans une rue qui descend vers la Loire",
            text: "Frein à main, roues, largeur de rue : ces trois infos suffisent.",
          },
          {
            title: "Voiture immobilisée quartier Quinière",
            text: "Décrivez la place de parking ; la date est fixée selon la tournée Loir-et-Cher.",
          },
          {
            title: "Seconde voiture devenue inutile",
            text: "Elle roule mais ne sert plus : estimation sur photos, sans annonce à publier.",
          },
        ],
      },
      nearby: ["Vineuil", "La Chaussée-Saint-Victor", "Saint-Gervais-la-Forêt", "Villebarou", "Saint-Sulpice-de-Pommeray"],
    },
  }),
  city({
    slug: "le-mans",
    locative: "au Mans",
    description:
      "Enlèvement d'épave gratuit au Mans (72000, 72100), préfecture de la Sarthe. Remorquage et rachat de véhicules sur rendez-vous par NJ Autos.",
    keywords: ["épaviste Le Mans", "enlèvement épave Le Mans", "remorquage Le Mans", "rachat voiture Le Mans"],
    lead:
      "Le Mans, préfecture de la Sarthe, est à environ 170 km des Mureaux par l'A11. NJ Autos y intervient sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage et le rachat de véhicules.",
    access: [
      "Indiquez le quartier (centre, Sablons, Bellevue, Ronceray…).",
      "Cité Plantagenêt : signalez les rues pavées et étroites.",
      "Une fenêtre de quelques jours suffit pour organiser le déplacement jusqu'à Le Mans.",
    ],
    faq: [
      {
        q: "Intervenez-vous dans l'agglomération mancelle ?",
        a: "Oui : Allonnes, Coulaines, Arnage… sur rendez-vous.",
      },
      {
        q: "Rachetez-vous les voitures accidentées au Mans ?",
        a: "Oui, après étude du véhicule et des photos.",
        link: { href: "/rachat-vehicule", label: "Rachat de véhicule" },
      },
      {
        q: "Intervenez-vous pendant les grands événements au Mans ?",
        a: "Les jours de grande affluence, certaines routes sont fermées ou saturées. Mieux vaut convenir d'une date en dehors de ces périodes ; dites-nous si c'est urgent.",
      },
    ],
    related: ["chartres", "alencon", "laval", "blois"],
    local: {
      variant: 3,
      guide: {
        title: "La grande ville de la Sarthe",
        paragraphs: [
          "Le Mans compte un centre historique, la cité Plantagenêt, aux rues pavées et étroites, et de grands quartiers d'immeubles comme les Sablons ou Bellevue. La périphérie est pavillonnaire.",
          "Les interventions au Mans sont planifiées, souvent en tournée avec l'Orne et la Mayenne.",
          "Le Mans est la préfecture de la Sarthe. La cité Plantagenêt, son centre historique, a des rues pavées et étroites ; les quartiers des Sablons, de Bellevue ou des Glonnières comptent beaucoup d'immeubles avec parkings. La rocade fait le tour de la ville, et l'A11 la relie directement à la région parisienne, ce qui facilite les tournées.",
        ],
      },
      situations: {
        title: "Trois cas fréquents au Mans",
        items: [
          {
            title: "Épave dans une résidence des Sablons",
            text: "Dites si le parking est fermé : on cale le passage sur la tournée sarthoise.",
          },
          {
            title: "Accrochage sur la rocade mancelle",
            text: "Carrosserie touchée, mécanique saine : une offre est souvent possible.",
          },
          {
            title: "Panne loin de chez vous",
            text: "Voiture restée au Mans après un trajet : on la ramène sur plateau.",
          },
        ],
      },
      nearby: ["Allonnes", "Coulaines", "Arnage", "Sargé-lès-le-Mans", "Changé"],
    },
  }),
  city({
    slug: "arras",
    description:
      "Épaviste à Arras (62000), préfecture du Pas-de-Calais : enlèvement d'épave gratuit, remorquage et rachat de véhicules sur rendez-vous.",
    keywords: ["épaviste Arras", "enlèvement épave Arras", "remorquage Arras", "enlèvement voiture Pas-de-Calais"],
    lead:
      "Arras, préfecture du Pas-de-Calais, est à environ 160 km des Mureaux par l'A1. NJ Autos y intervient sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage et le rachat de véhicules.",
    access: [
      "Indiquez le quartier (centre, Saint-Michel, Baudimont, Méaulens…).",
      "Centre historique : signalez les rues pavées et piétonnes.",
      "Donnez deux ou trois dates possibles : le passage à Arras se cale sur une tournée.",
    ],
    faq: [
      {
        q: "Intervenez-vous autour d'Arras ?",
        a: "Oui : Saint-Laurent-Blangy, Achicourt, Dainville… sur rendez-vous.",
      },
      {
        q: "L'enlèvement est-il gratuit à Arras ?",
        a: "Oui, pour un véhicule complet et accessible.",
      },
      {
        q: "Ma voiture est garée sur une des grandes places d'Arras : est-ce faisable ?",
        a: "Oui, en dehors des jours de marché et des heures d'affluence. Indiquez l'emplacement : on choisit le meilleur créneau avec vous.",
      },
    ],
    related: ["amiens", "lille"],
    local: {
      variant: 1,
      guide: {
        title: "Une ville au cœur de l'Artois",
        paragraphs: [
          "Arras est connue pour ses grandes places pavées. Autour du centre, les quartiers sont résidentiels, avec des maisons et des immeubles.",
          "Les interventions à Arras sont planifiées et regroupées avec le Nord et la Somme.",
          "Arras est connue pour ses deux grandes places pavées, la Grand-Place et la place des Héros, entourées de façades flamandes. Autour du centre, les quartiers résidentiels comme Saint-Michel ou Baudimont sont plus faciles d'accès. La rocade et l'A1, toute proche, facilitent l'arrivée de la dépanneuse depuis l'Île-de-France.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Arras",
        items: [
          {
            title: "Voiture près des places pavées",
            text: "Pavés et zones piétonnes : on repère ensemble l'endroit où le plateau peut s'arrêter.",
          },
          {
            title: "Vieille voiture dans une cour d'Arras",
            text: "Largeur du porche et état des roues décident du chargement : une photo suffit.",
          },
          {
            title: "Contrôle technique refusé",
            text: "Réparations trop chères avant la contre-visite ? Proposez-nous la voiture.",
          },
        ],
      },
      nearby: ["Saint-Laurent-Blangy", "Achicourt", "Dainville", "Saint-Nicolas", "Beaurains"],
    },
  }),
  city({
    slug: "lille",
    description:
      "Enlèvement d'épave gratuit à Lille (59000) et dans la métropole lilloise : remorquage et rachat de véhicules sur rendez-vous par NJ Autos.",
    keywords: ["épaviste Lille", "enlèvement épave Lille", "remorquage Lille", "rachat voiture Lille"],
    lead:
      "Lille est à environ 200 km des Mureaux, à la limite de notre zone. NJ Autos y intervient sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage longue distance et le rachat de véhicules.",
    access: [
      "Indiquez le quartier (Vieux-Lille, Wazemmes, Fives, Moulins, Lomme, Hellemmes…).",
      "Rue de maisons de ville : précisez où le camion peut s'arrêter.",
      "Pour Lille, laissez-nous une fenêtre de quelques jours : on optimise la tournée.",
    ],
    faq: [
      {
        q: "Lille fait-elle partie de votre zone ?",
        a: "Oui, en limite : Lille est à environ 200 km des Mureaux. Les interventions s'y font sur rendez-vous.",
      },
      {
        q: "Faites-vous du dépannage d'urgence à Lille ?",
        a: "Non, la distance ne le permet pas. Nous intervenons pour les épaves, le remorquage planifié et le rachat.",
      },
      {
        q: "Ma rue est en sens unique et toujours pleine : pouvez-vous quand même charger la voiture ?",
        a: "C'est souvent possible tôt le matin. Indiquez la rue et le numéro : on prévoit l'horaire le plus calme.",
      },
    ],
    related: ["arras"],
    local: {
      variant: 2,
      guide: {
        title: "Une métropole dense",
        paragraphs: [
          "Lille est le cœur d'une grande métropole, avec des rues de maisons de ville étroites, des quartiers anciens et de grands parkings de résidence.",
          "Comme nous sommes en limite de zone, les interventions sont regroupées. Nous ne promettons pas de délai court : on convient d'une date ensemble.",
          "Lille est le centre d'une métropole très dense, avec Roubaix, Tourcoing et Villeneuve-d'Ascq. Les quartiers de Wazemmes, Fives ou Moulins sont faits de maisons de ville mitoyennes et de rues étroites, où le stationnement est difficile ; le Vieux-Lille a des rues pavées. Pour un camion plateau, le point clé est de trouver où s'arrêter le temps du chargement sans bloquer la rue.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Lille",
        items: [
          {
            title: "Voiture dans une rue de maisons",
            text: "Indiquez où le camion peut s'arrêter.",
          },
          {
            title: "Voiture abandonnée à Fives ou Moulins",
            text: "Comme on vient de loin, groupez si possible avec un voisin : deux enlèvements, un seul déplacement.",
          },
          {
            title: "Déménagement Lille-Paris",
            text: "Voiture qui ne peut pas rouler : transportée sur plateau le jour de votre choix.",
          },
        ],
      },
      nearby: ["Lomme", "Hellemmes", "Villeneuve-d'Ascq", "Lambersart", "La Madeleine"],
    },
  }),
  city({
    slug: "reims",
    description:
      "Épaviste à Reims (51100) : enlèvement d'épave gratuit, remorquage et rachat de véhicules sur rendez-vous par NJ Autos, à environ 160 km.",
    keywords: ["épaviste Reims", "enlèvement épave Reims", "remorquage Reims", "rachat voiture Reims"],
    lead:
      "Reims, plus grande ville de la Marne, est à environ 160 km des Mureaux par l'A4. NJ Autos y intervient sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage et le rachat de véhicules.",
    access: [
      "Indiquez le quartier (centre, Croix-Rouge, Orgeval, Europe, Châtillons…).",
      "Parking de résidence à Reims : précisez qui peut ouvrir.",
      "Plus vos disponibilités sont larges, plus vite on peut venir à Reims.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Tinqueux et Bétheny ?",
        a: "Oui, dans toute l'agglomération rémoise, sur rendez-vous.",
      },
      {
        q: "Rachetez-vous les véhicules de société à Reims ?",
        a: "Oui, après étude.",
        link: { href: "/professionnels", label: "Espace professionnels" },
      },
      {
        q: "Pouvez-vous enlever une voiture dans un village viticole autour de Reims ?",
        a: "Oui, sur rendez-vous. Les rues des villages de la Montagne de Reims sont parfois étroites ou en pente : signalez-le.",
      },
    ],
    related: ["troyes", "charleville-mezieres", "saint-quentin"],
    local: {
      variant: 3,
      guide: {
        title: "La grande ville de Champagne",
        paragraphs: [
          "Reims compte un centre historique autour de la cathédrale, de grands quartiers d'immeubles comme Croix-Rouge ou Orgeval, et une périphérie pavillonnaire.",
          "Les interventions sont planifiées et regroupées avec la Marne et les Ardennes.",
          "Reims est la plus grande ville de la Marne, même si la préfecture est Châlons-en-Champagne. Le centre s'organise autour de la cathédrale et de la place Drouet-d'Erlon ; les quartiers de Croix-Rouge, Orgeval ou Wilson ont de nombreux immeubles avec parkings. L'A4 traverse la ville, et les communes voisines, comme Tinqueux, Bétheny ou Cormontreuil, forment une agglomération continue.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Reims",
        items: [
          {
            title: "Épave à Croix-Rouge",
            text: "Précisez la résidence et la date qui vous arrange : passage lors d'une tournée en Champagne.",
          },
          {
            title: "Véhicule de société en fin de vie",
            text: "Enlèvement ou rachat.",
          },
          {
            title: "Véhicule d'un parent à récupérer",
            text: "Succession ou maison de retraite : on transporte la voiture vers la famille.",
          },
        ],
      },
      nearby: ["Tinqueux", "Bétheny", "Saint-Brice-Courcelles", "Cormontreuil", "Bezannes"],
    },
  }),
  city({
    slug: "troyes",
    description:
      "Enlèvement d'épave gratuit à Troyes (10000), préfecture de l'Aube. Remorquage et rachat de véhicules sur rendez-vous par NJ Autos.",
    keywords: ["épaviste Troyes", "enlèvement épave Troyes", "remorquage Troyes", "rachat voiture Troyes"],
    lead:
      "Troyes, préfecture de l'Aube, est à environ 180 km des Mureaux par l'A5. NJ Autos y intervient sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage et le rachat de véhicules.",
    access: [
      "Indiquez le quartier (centre, Chartreux, Point-du-Jour, Jules-Guesde…).",
      "Centre ancien : signalez les rues étroites ou piétonnes.",
      "Indiquez les jours où vous êtes libre : on regroupe les demandes autour de Troyes.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Sainte-Savine et La Chapelle-Saint-Luc ?",
        a: "Oui, dans toute l'agglomération troyenne, sur rendez-vous.",
      },
      {
        q: "L'enlèvement est-il gratuit à Troyes ?",
        a: "Oui, pour un véhicule complet et accessible.",
      },
      {
        q: "Ma voiture est dans le « bouchon » de Troyes : pouvez-vous y accéder ?",
        a: "Souvent oui, en choisissant un horaire où les rues piétonnes et commerçantes sont calmes. Indiquez la rue : on vous dit si le plateau peut s'approcher ou s'il faut avancer la voiture jusqu'à un boulevard.",
      },
    ],
    related: ["reims", "auxerre"],
    local: {
      variant: 1,
      guide: {
        title: "Un centre ancien et des quartiers récents",
        paragraphs: [
          "Le centre de Troyes a gardé beaucoup de maisons à pans de bois et de rues étroites. Autour, les quartiers d'immeubles et les zones commerciales sont plus faciles d'accès.",
          "Les interventions à Troyes sont planifiées et regroupées avec la Marne et l'Yonne.",
          "Le périmètre de Troyes s'étend bien au-delà du « bouchon de Champagne », le centre historique dont la forme rappelle un bouchon. Sainte-Savine, La Chapelle-Saint-Luc ou Saint-André-les-Vergers forment avec Troyes une agglomération continue, reliée par une rocade. Pour une épave dans l'un de ces quartiers, indiquer la commune exacte évite toute confusion, car les noms de rues se ressemblent d'une commune à l'autre.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Troyes",
        items: [
          {
            title: "Voiture dans une rue étroite",
            text: "Indiquez le point d'accès le plus proche.",
          },
          {
            title: "Voiture qui ne roule plus aux Chartreux",
            text: "On fixe une date ensemble ; le jour J, il suffit de remettre clés et documents.",
          },
          {
            title: "Boîte de vitesses à refaire",
            text: "Devis trop élevé : on étudie le rachat en l'état à partir de la panne décrite.",
          },
        ],
      },
      nearby: ["Sainte-Savine", "La Chapelle-Saint-Luc", "Saint-André-les-Vergers", "Pont-Sainte-Marie", "Saint-Julien-les-Villas"],
    },
  }),
  city({
    slug: "auxerre",
    description:
      "Épaviste à Auxerre (89000), préfecture de l'Yonne : enlèvement d'épave gratuit, remorquage et rachat de véhicules sur rendez-vous.",
    keywords: ["épaviste Auxerre", "enlèvement épave Auxerre", "remorquage Auxerre", "enlèvement voiture Yonne"],
    lead:
      "Auxerre, préfecture de l'Yonne, est à environ 180 km des Mureaux par l'A6. NJ Autos y intervient sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage et le rachat de véhicules.",
    access: [
      "Indiquez le quartier (centre, Rive Droite, Sainte-Geneviève, Saint-Siméon…).",
      "Rue en pente du centre à Auxerre : signalez-le.",
      "Une fenêtre de quelques jours suffit pour organiser le déplacement jusqu'à Auxerre.",
    ],
    faq: [
      {
        q: "Intervenez-vous dans les villages viticoles autour d'Auxerre ?",
        a: "Oui, sur rendez-vous. Signalez les rues étroites ou en pente.",
      },
      {
        q: "Pouvez-vous ramener une voiture d'Auxerre vers Paris ?",
        a: "Oui, par remorquage longue distance.",
        link: { href: "/remorquage", label: "Remorquage" },
      },
      {
        q: "Pouvez-vous venir dans un village du Chablisien ?",
        a: "Oui, sur rendez-vous, lors d'une tournée dans l'Yonne. Signalez les rues étroites ou très pentues.",
      },
    ],
    related: ["troyes", "bourges"],
    local: {
      variant: 2,
      guide: {
        title: "Une ville sur l'Yonne",
        paragraphs: [
          "Auxerre est construite en pente au-dessus de l'Yonne, avec un centre ancien aux rues étroites. Autour, les villages viticoles ont des rues parfois très étroites.",
          "Les interventions sont planifiées et regroupées avec l'Aube et le Loiret.",
          "Auxerre, préfecture de l'Yonne, est bâtie en amphithéâtre au-dessus de l'Yonne, avec un centre ancien aux rues pentues autour de la cathédrale Saint-Étienne. Rive droite, les quartiers sont plus plats ; Sainte-Geneviève et Saint-Siméon comptent des immeubles avec parkings. L'A6 passe à l'est de la ville, et les villages viticoles de l'Auxerrois et du Chablisien sont tout proches.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Auxerre",
        items: [
          {
            title: "Voiture sur les hauteurs d'Auxerre",
            text: "Signalez une forte pente : le plateau se positionne en conséquence.",
          },
          {
            title: "Épave dans un village",
            text: "Décrivez l'accès.",
          },
          {
            title: "Voiture de collection à transporter",
            text: "Chargement doux sur plateau pour un véhicule ancien ou bas de caisse.",
          },
        ],
      },
      nearby: ["Monéteau", "Saint-Georges-sur-Baulche", "Perrigny", "Appoigny", "Augy"],
    },
  }),
  city({
    slug: "charleville-mezieres",
    description:
      "Enlèvement d'épave gratuit à Charleville-Mézières (08000), préfecture des Ardennes. Remorquage et rachat sur rendez-vous par NJ Autos.",
    keywords: ["épaviste Charleville-Mézières", "enlèvement épave Charleville", "remorquage Charleville-Mézières", "enlèvement voiture Ardennes"],
    lead:
      "Charleville-Mézières, préfecture des Ardennes, est à un peu plus de 200 km des Mureaux, en limite de notre zone. NJ Autos y intervient sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage et le rachat.",
    access: [
      "Précisez si le véhicule est côté Charleville ou côté Mézières, et le quartier.",
      "Accès en pente : signalez-le.",
      "Proposez plusieurs dates : les tournées sont groupées avec la Marne.",
    ],
    faq: [
      {
        q: "Charleville-Mézières fait-elle partie de votre zone ?",
        a: "Oui, en limite. Les interventions s'y font sur rendez-vous, en tournée.",
      },
      {
        q: "L'enlèvement est-il gratuit malgré la distance ?",
        a: "Oui, pour un véhicule complet et accessible.",
      },
      {
        q: "Pouvez-vous intervenir dans les villages de la vallée de la Meuse ?",
        a: "Oui, sur rendez-vous, lors d'une tournée groupée avec la Marne. Décrivez bien l'accès : certaines routes sont étroites et sinueuses.",
      },
    ],
    related: ["reims"],
    local: {
      variant: 3,
      guide: {
        title: "Dans un méandre de la Meuse",
        paragraphs: [
          "Charleville-Mézières réunit deux villes de part et d'autre de la Meuse. Le relief est marqué, avec des rues en pente et des quartiers sur les hauteurs.",
          "En limite de zone, les interventions sont regroupées : on convient d'une date ensemble, sans promesse de délai court.",
          "Charleville-Mézières réunit depuis 1966 deux villes séparées par un méandre de la Meuse. Côté Charleville, la place Ducale et les rues rectilignes ; côté Mézières, les remparts et des quartiers plus récents comme la Ronde-Couture. Le relief des Ardennes fait que beaucoup de rues sont en pente, ce qui compte pour charger une voiture qui ne freine plus.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Charleville",
        items: [
          {
            title: "Voiture garée sur un coteau de la Meuse",
            text: "Précisez le frein et les roues.",
          },
          {
            title: "Épave côté Mézières",
            text: "Signalez une rue en pente : le chargement se prépare différemment sur ce relief.",
          },
          {
            title: "Diesel en fin de course",
            text: "Kilométrage élevé, injecteurs fatigués : décrivez-la, on vous répond.",
          },
        ],
      },
      nearby: ["Villers-Semeuse", "Prix-lès-Mézières", "Warcq", "Montcy-Notre-Dame", "Aiglemont"],
    },
  }),
  city({
    slug: "laval",
    description:
      "Épaviste à Laval (53000), préfecture de la Mayenne : enlèvement d'épave gratuit, remorquage et rachat de véhicules sur rendez-vous.",
    keywords: ["épaviste Laval", "enlèvement épave Laval", "remorquage Laval", "enlèvement voiture Mayenne"],
    lead:
      "Laval, préfecture de la Mayenne, est à environ 220 km des Mureaux, en limite de notre zone. NJ Autos y intervient sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage longue distance et le rachat.",
    access: [
      "Indiquez le quartier (centre, Saint-Nicolas, Hilard, Pommeraies…).",
      "Centre ancien en pente : signalez-le.",
      "Donnez deux ou trois dates possibles : le passage à Laval se cale sur une tournée.",
    ],
    faq: [
      {
        q: "Laval fait-elle partie de votre zone ?",
        a: "Oui, en limite. Les interventions s'y font sur rendez-vous.",
      },
      {
        q: "Faites-vous du dépannage d'urgence à Laval ?",
        a: "Non, la distance ne le permet pas.",
      },
      {
        q: "Laval est loin des Mureaux : l'enlèvement reste-t-il gratuit ?",
        a: "Oui, pour un véhicule complet et accessible. La seule différence est l'organisation : on vient lors d'une tournée, à une date convenue avec vous.",
      },
    ],
    related: ["le-mans", "saint-lo"],
    local: {
      variant: 1,
      guide: {
        title: "Une ville sur la Mayenne",
        paragraphs: [
          "Laval est construite de part et d'autre de la Mayenne, avec un centre ancien en pente autour du château. Les quartiers récents sont plus faciles d'accès.",
          "En limite de notre zone, les interventions sont planifiées et regroupées avec la Sarthe.",
          "Laval s'étend des deux côtés de la Mayenne. Le vieux Laval, autour du château, a des rues en pente et pavées ; les quartiers récents, comme Saint-Nicolas ou les Pommeraies, sont plus faciles d'accès. La rocade fait le tour de l'agglomération, et l'A81 la relie au Mans, d'où arrive généralement la dépanneuse lors des tournées.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Laval",
        items: [
          {
            title: "Voiture à faire partir à Saint-Nicolas",
            text: "Gratuit si elle est complète ; date calée avec la tournée Sarthe-Mayenne.",
          },
          {
            title: "Voiture dans une ferme mayennaise",
            text: "Indiquez si le chemin est carrossable toute l'année.",
          },
          {
            title: "Utilitaire à ramener à l'atelier",
            text: "Transport longue distance vers votre garage habituel, sur rendez-vous.",
          },
        ],
      },
      nearby: ["Saint-Berthevin", "Changé", "Bonchamp-lès-Laval", "L'Huisserie", "Louverné"],
    },
  }),
  city({
    slug: "tours",
    description:
      "Enlèvement d'épave gratuit à Tours (37000), préfecture de l'Indre-et-Loire. Remorquage et rachat de véhicules sur rendez-vous par NJ Autos.",
    keywords: ["épaviste Tours", "enlèvement épave Tours", "remorquage Tours", "rachat voiture Tours"],
    lead:
      "Tours, préfecture de l'Indre-et-Loire, est à environ 200 km des Mureaux par l'A10. NJ Autos y intervient sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage et le rachat de véhicules.",
    access: [
      "Indiquez le quartier (centre, Vieux-Tours, Tours-Nord, Sanitas, Deux-Lions…).",
      "Vieux-Tours : signalez les rues pavées et piétonnes.",
      "Plus vos disponibilités sont larges, plus vite on peut venir à Tours.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Joué-lès-Tours et Saint-Cyr-sur-Loire ?",
        a: "Oui, dans toute la métropole tourangelle, sur rendez-vous.",
      },
      {
        q: "L'enlèvement est-il gratuit à Tours ?",
        a: "Oui, pour un véhicule complet et accessible.",
      },
      {
        q: "Ma voiture est en panne de l'autre côté de la Loire, à Tours-Nord : est-ce plus compliqué ?",
        a: "Non. Tours-Nord est résidentiel et accessible. Indiquez simplement la rue et le type de stationnement.",
      },
    ],
    related: ["blois", "le-mans"],
    local: {
      variant: 2,
      guide: {
        title: "Entre Loire et Cher",
        paragraphs: [
          "Tours est construite entre la Loire et le Cher. Le Vieux-Tours a des rues pavées et piétonnes, les quartiers sud et nord ont des résidences et des parkings.",
          "Les interventions à Tours sont planifiées et regroupées avec le Loir-et-Cher.",
          "Tours s'étend entre la Loire au nord et le Cher au sud. Le Vieux-Tours, autour de la place Plumereau, a des rues pavées et souvent piétonnes ; le quartier des Deux-Lions et Tours-Sud sont plus récents ; Tours-Nord, sur le plateau au-delà du pont Wilson, est surtout résidentiel. Le périphérique et l'A10, qui traverse l'agglomération, permettent d'atteindre chaque secteur sans passer par le centre.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Tours",
        items: [
          {
            title: "Voiture garée dans le Vieux-Tours",
            text: "Rues étroites autour de la place Plumereau : on choisit un créneau tôt le matin.",
          },
          {
            title: "Épave aux Deux-Lions",
            text: "Parking de résidence : prévenez le gardien pour l'accès le jour de la tournée.",
          },
          {
            title: "Voiture grêlée ou inondée",
            text: "Dégâts de carrosserie ou d'eau : photos à l'appui, offre après étude.",
          },
        ],
      },
      nearby: ["Joué-lès-Tours", "Saint-Cyr-sur-Loire", "Saint-Pierre-des-Corps", "Saint-Avertin", "Chambray-lès-Tours"],
    },
  }),
  city({
    slug: "bourges",
    description:
      "Épaviste à Bourges (18000), préfecture du Cher : enlèvement d'épave gratuit, remorquage et rachat de véhicules sur rendez-vous par NJ Autos.",
    keywords: ["épaviste Bourges", "enlèvement épave Bourges", "remorquage Bourges", "enlèvement voiture Cher"],
    lead:
      "Bourges, préfecture du Cher, est à environ 215 km des Mureaux, en limite de notre zone. NJ Autos y intervient sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage longue distance et le rachat.",
    access: [
      "Indiquez le quartier (centre, Aéroport, Chancellerie, Gibjoncs…).",
      "Centre médiéval : signalez les rues étroites.",
      "Indiquez les jours où vous êtes libre : on regroupe les demandes autour de Bourges.",
    ],
    faq: [
      {
        q: "Bourges fait-elle partie de votre zone ?",
        a: "Oui, en limite. Les interventions s'y font sur rendez-vous, en tournée avec le Loiret.",
      },
      {
        q: "Faites-vous du dépannage d'urgence à Bourges ?",
        a: "Non, la distance ne le permet pas.",
      },
      {
        q: "Combien de temps faut-il attendre pour un enlèvement à Bourges ?",
        a: "Bourges est en limite de zone : on regroupe les demandes du Cher, du Loiret et du Loir-et-Cher. Le délai dépend de ces autres demandes et vous est annoncé dès l'étude.",
      },
    ],
    related: ["orleans", "auxerre"],
    local: {
      variant: 3,
      guide: {
        title: "Au cœur du Berry",
        paragraphs: [
          "Bourges a un centre médiéval aux rues étroites autour de la cathédrale, et des quartiers plus récents au nord avec résidences et parkings.",
          "En limite de notre zone, les interventions sont regroupées : on convient d'une date ensemble.",
          "Bourges s'organise autour de sa cathédrale, classée au patrimoine mondial, et d'un centre médiéval où les rues sont étroites. Les quartiers nord, comme les Gibjoncs ou la Chancellerie, sont plus récents et faciles d'accès, tandis que la rocade contourne la ville. Les marais de l'Yèvre, au pied de la cathédrale, sont des jardins surtout accessibles à pied : une voiture garée à proximité est parfois difficile à approcher.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Bourges",
        items: [
          {
            title: "Voiture immobilisée aux Gibjoncs",
            text: "Indiquez le bâtiment ; enlèvement groupé avec le Loiret et le Loir-et-Cher.",
          },
          {
            title: "Voiture près de la cathédrale",
            text: "Ruelles médiévales : indiquez la rue carrossable la plus proche.",
          },
          {
            title: "Voiture achetée dans le Berry",
            text: "Elle ne roule pas encore ? Transport sur plateau jusqu'à chez vous.",
          },
        ],
      },
      nearby: ["Saint-Doulchard", "Saint-Germain-du-Puy", "Trouy", "La Chapelle-Saint-Ursin", "Plaimpied-Givaudins"],
    },
  }),
];
