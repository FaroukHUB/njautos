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
            title: "Panne sur la N12",
            text: "Mettez-vous en sécurité et appelez.",
          },
          {
            title: "Épave en parking de résidence",
            text: "Enlèvement gratuit si elle est complète.",
          },
          {
            title: "Voiture dans un village",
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
            title: "Vieille voiture dans une ferme",
            text: "Enlèvement gratuit si elle est complète.",
          },
          {
            title: "Panne sur la N154 ou l'A11",
            text: "Mettez-vous en sécurité et appelez.",
          },
          {
            title: "Voiture dans le centre ancien",
            text: "On choisit un horaire calme pour charger.",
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
            title: "Épave en résidence",
            text: "Enlèvement gratuit si elle est complète.",
          },
          {
            title: "Voiture dans une cour de ferme",
            text: "Décrivez le chemin d'accès.",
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
      "Zone industrielle : donnez le nom de l'entreprise et l'entrée.",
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
            title: "Utilitaire hors d'usage",
            text: "Enlèvement ou rachat selon l'état.",
          },
          {
            title: "Épave en résidence",
            text: "Carte grise et pièce d'identité suffisent.",
          },
          {
            title: "Panne sur un pont",
            text: "Mettez-vous en sécurité et appelez.",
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
            title: "Panne en forêt",
            text: "Nom de la route et carrefour le plus proche.",
          },
          {
            title: "Épave en résidence",
            text: "Enlèvement gratuit si elle est complète.",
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
      "Proposez plusieurs dates.",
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
    ],
    related: ["beauvais", "arras", "saint-quentin"],
    local: {
      variant: 2,
      guide: {
        title: "La capitale picarde",
        paragraphs: [
          "Amiens est une grande ville universitaire, avec un centre ancien autour de la cathédrale et du quartier Saint-Leu, et de grands quartiers d'habitat au nord et à l'ouest.",
          "Comme la ville est à environ 100 km de notre base, les interventions sont planifiées. Pour une épave, c'est rarement un problème : on convient d'une date ensemble.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Amiens",
        items: [
          {
            title: "Voiture d'étudiant à faire partir",
            text: "Carte grise et pièce d'identité du propriétaire.",
          },
          {
            title: "Épave en résidence",
            text: "Enlèvement gratuit sur rendez-vous.",
          },
          {
            title: "Voiture accidentée à vendre",
            text: "Étude de rachat sur photos.",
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
      "Proposez plusieurs dates : les déplacements sont regroupés.",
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
    ],
    related: ["compiegne", "amiens"],
    local: {
      variant: 3,
      guide: {
        title: "Une ville de l'A26",
        paragraphs: [
          "Saint-Quentin est desservie par l'A26 et l'A29. La ville compte un centre ancien, des quartiers d'immeubles et une périphérie pavillonnaire.",
          "Les interventions y sont planifiées et regroupées avec d'autres demandes de l'Aisne ou de la Somme.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Saint-Quentin",
        items: [
          {
            title: "Épave dans une cour",
            text: "Décrivez l'accès et l'état des roues.",
          },
          {
            title: "Voiture accidentée",
            text: "Étude de rachat sur photos.",
          },
          {
            title: "Véhicule à rapatrier",
            text: "Remorquage longue distance.",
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
      "Proposez plusieurs dates.",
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
    ],
    related: ["chartres", "blois", "bourges"],
    local: {
      variant: 1,
      guide: {
        title: "De part et d'autre de la Loire",
        paragraphs: [
          "Orléans est traversée par la Loire. Au nord, le centre historique et les quartiers anciens ; au sud, le quartier de La Source, plus récent, avec ses résidences et son campus.",
          "Les interventions à Orléans sont planifiées, souvent en tournée avec d'autres demandes du Loiret.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Orléans",
        items: [
          {
            title: "Épave en résidence",
            text: "Enlèvement gratuit sur rendez-vous.",
          },
          {
            title: "Voiture d'étudiant à La Source",
            text: "Carte grise et pièce d'identité du propriétaire.",
          },
          {
            title: "Véhicule à rapatrier",
            text: "Remorquage longue distance.",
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
      "Rue en pente du centre : signalez-le.",
      "Proposez plusieurs dates.",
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
    ],
    related: ["orleans", "tours", "le-mans"],
    local: {
      variant: 2,
      guide: {
        title: "Une ville en pente sur la Loire",
        paragraphs: [
          "Le centre de Blois descend en pente vers la Loire, avec des rues étroites et des escaliers. Les quartiers nord sont plus récents, avec des résidences et des parkings.",
          "Les interventions à Blois sont planifiées et regroupées avec le Loiret et l'Indre-et-Loire.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Blois",
        items: [
          {
            title: "Voiture dans une rue en pente",
            text: "Précisez le frein et l'état des roues.",
          },
          {
            title: "Épave en résidence",
            text: "Enlèvement gratuit sur rendez-vous.",
          },
          {
            title: "Voiture à vendre",
            text: "Étude de rachat sur photos.",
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
      "Proposez plusieurs dates.",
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
    ],
    related: ["chartres", "alencon", "laval", "blois"],
    local: {
      variant: 3,
      guide: {
        title: "La grande ville de la Sarthe",
        paragraphs: [
          "Le Mans compte un centre historique, la cité Plantagenêt, aux rues pavées et étroites, et de grands quartiers d'immeubles comme les Sablons ou Bellevue. La périphérie est pavillonnaire.",
          "Les interventions au Mans sont planifiées, souvent en tournée avec l'Orne et la Mayenne.",
        ],
      },
      situations: {
        title: "Trois cas fréquents au Mans",
        items: [
          {
            title: "Épave en parking de résidence",
            text: "Enlèvement gratuit sur rendez-vous.",
          },
          {
            title: "Voiture accidentée",
            text: "Étude de rachat sur photos.",
          },
          {
            title: "Rapatriement",
            text: "Remorquage longue distance.",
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
      "Proposez plusieurs dates.",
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
    ],
    related: ["amiens", "lille"],
    local: {
      variant: 1,
      guide: {
        title: "Une ville au cœur de l'Artois",
        paragraphs: [
          "Arras est connue pour ses grandes places pavées. Autour du centre, les quartiers sont résidentiels, avec des maisons et des immeubles.",
          "Les interventions à Arras sont planifiées et regroupées avec le Nord et la Somme.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Arras",
        items: [
          {
            title: "Voiture dans le centre pavé",
            text: "Indiquez le point d'accès pour un camion.",
          },
          {
            title: "Épave dans une cour",
            text: "Enlèvement gratuit sur rendez-vous.",
          },
          {
            title: "Voiture à vendre",
            text: "Étude de rachat sur photos.",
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
      "Proposez plusieurs dates : les déplacements sont regroupés.",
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
    ],
    related: ["arras"],
    local: {
      variant: 2,
      guide: {
        title: "Une métropole dense",
        paragraphs: [
          "Lille est le cœur d'une grande métropole, avec des rues de maisons de ville étroites, des quartiers anciens et de grands parkings de résidence.",
          "Comme nous sommes en limite de zone, les interventions sont regroupées. Nous ne promettons pas de délai court : on convient d'une date ensemble.",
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
            title: "Épave en résidence",
            text: "Enlèvement gratuit sur rendez-vous.",
          },
          {
            title: "Voiture à rapatrier en Île-de-France",
            text: "Remorquage longue distance.",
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
      "Parking de résidence : précisez qui peut ouvrir.",
      "Proposez plusieurs dates.",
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
    ],
    related: ["troyes", "charleville-mezieres", "saint-quentin"],
    local: {
      variant: 3,
      guide: {
        title: "La grande ville de Champagne",
        paragraphs: [
          "Reims compte un centre historique autour de la cathédrale, de grands quartiers d'immeubles comme Croix-Rouge ou Orgeval, et une périphérie pavillonnaire.",
          "Les interventions sont planifiées et regroupées avec la Marne et les Ardennes.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Reims",
        items: [
          {
            title: "Épave en résidence",
            text: "Enlèvement gratuit sur rendez-vous.",
          },
          {
            title: "Véhicule de société en fin de vie",
            text: "Enlèvement ou rachat.",
          },
          {
            title: "Voiture à rapatrier",
            text: "Remorquage longue distance.",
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
      "Proposez plusieurs dates.",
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
    ],
    related: ["reims", "auxerre"],
    local: {
      variant: 1,
      guide: {
        title: "Un centre ancien et des quartiers récents",
        paragraphs: [
          "Le centre de Troyes a gardé beaucoup de maisons à pans de bois et de rues étroites. Autour, les quartiers d'immeubles et les zones commerciales sont plus faciles d'accès.",
          "Les interventions à Troyes sont planifiées et regroupées avec la Marne et l'Yonne.",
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
            title: "Épave en résidence",
            text: "Enlèvement gratuit sur rendez-vous.",
          },
          {
            title: "Voiture à vendre",
            text: "Étude de rachat sur photos.",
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
      "Rue en pente du centre : signalez-le.",
      "Proposez plusieurs dates.",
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
    ],
    related: ["troyes", "bourges"],
    local: {
      variant: 2,
      guide: {
        title: "Une ville sur l'Yonne",
        paragraphs: [
          "Auxerre est construite en pente au-dessus de l'Yonne, avec un centre ancien aux rues étroites. Autour, les villages viticoles ont des rues parfois très étroites.",
          "Les interventions sont planifiées et regroupées avec l'Aube et le Loiret.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Auxerre",
        items: [
          {
            title: "Voiture en pente",
            text: "Précisez le frein et l'état des roues.",
          },
          {
            title: "Épave dans un village",
            text: "Décrivez l'accès.",
          },
          {
            title: "Rapatriement",
            text: "Remorquage longue distance.",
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
    ],
    related: ["reims"],
    local: {
      variant: 3,
      guide: {
        title: "Dans un méandre de la Meuse",
        paragraphs: [
          "Charleville-Mézières réunit deux villes de part et d'autre de la Meuse. Le relief est marqué, avec des rues en pente et des quartiers sur les hauteurs.",
          "En limite de zone, les interventions sont regroupées : on convient d'une date ensemble, sans promesse de délai court.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Charleville",
        items: [
          {
            title: "Voiture garée en pente",
            text: "Précisez le frein et les roues.",
          },
          {
            title: "Épave en résidence",
            text: "Enlèvement gratuit sur rendez-vous.",
          },
          {
            title: "Voiture à vendre",
            text: "Étude de rachat sur photos.",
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
      "Proposez plusieurs dates.",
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
    ],
    related: ["le-mans", "saint-lo"],
    local: {
      variant: 1,
      guide: {
        title: "Une ville sur la Mayenne",
        paragraphs: [
          "Laval est construite de part et d'autre de la Mayenne, avec un centre ancien en pente autour du château. Les quartiers récents sont plus faciles d'accès.",
          "En limite de notre zone, les interventions sont planifiées et regroupées avec la Sarthe.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Laval",
        items: [
          {
            title: "Épave en résidence",
            text: "Enlèvement gratuit sur rendez-vous.",
          },
          {
            title: "Voiture dans une ferme",
            text: "Décrivez le chemin d'accès.",
          },
          {
            title: "Rapatriement",
            text: "Remorquage longue distance.",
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
      "Proposez plusieurs dates.",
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
    ],
    related: ["blois", "le-mans"],
    local: {
      variant: 2,
      guide: {
        title: "Entre Loire et Cher",
        paragraphs: [
          "Tours est construite entre la Loire et le Cher. Le Vieux-Tours a des rues pavées et piétonnes, les quartiers sud et nord ont des résidences et des parkings.",
          "Les interventions à Tours sont planifiées et regroupées avec le Loir-et-Cher.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Tours",
        items: [
          {
            title: "Voiture dans le Vieux-Tours",
            text: "Indiquez le point d'accès pour un camion.",
          },
          {
            title: "Épave en résidence",
            text: "Enlèvement gratuit sur rendez-vous.",
          },
          {
            title: "Voiture accidentée",
            text: "Étude de rachat sur photos.",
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
      "Proposez plusieurs dates.",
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
    ],
    related: ["orleans", "auxerre"],
    local: {
      variant: 3,
      guide: {
        title: "Au cœur du Berry",
        paragraphs: [
          "Bourges a un centre médiéval aux rues étroites autour de la cathédrale, et des quartiers plus récents au nord avec résidences et parkings.",
          "En limite de notre zone, les interventions sont regroupées : on convient d'une date ensemble.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Bourges",
        items: [
          {
            title: "Épave en résidence",
            text: "Enlèvement gratuit sur rendez-vous.",
          },
          {
            title: "Voiture dans le centre médiéval",
            text: "Indiquez le point d'accès pour un camion.",
          },
          {
            title: "Rapatriement",
            text: "Remorquage longue distance.",
          },
        ],
      },
      nearby: ["Saint-Doulchard", "Saint-Germain-du-Puy", "Trouy", "La Chapelle-Saint-Ursin", "Plaimpied-Givaudins"],
    },
  }),
];
