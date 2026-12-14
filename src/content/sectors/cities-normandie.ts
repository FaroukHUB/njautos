import type { Sector } from "./types";
import { city } from "./shared";

/**
 * Normandie : Eure (27), Seine-Maritime (76), Calvados (14), Orne (61), Manche (50).
 * Plus on s'éloigne des Mureaux, plus les interventions sont planifiées :
 * les textes le disent honnêtement, sans promettre de délai.
 */
export const citiesNormandie: Sector[] = [
  city({
    slug: "vernon",
    featured: true,
    description:
      "Épaviste à Vernon (27200) : enlèvement d'épave gratuit, dépannage et remorquage par NJ Autos, à une trentaine de kilomètres des Mureaux par l'A13.",
    keywords: ["épaviste Vernon", "dépannage Vernon", "enlèvement voiture Vernon", "remorquage Vernon 27", "casse auto Vernon"],
    lead:
      "Vernon est la première grande ville normande en descendant la Seine depuis les Yvelines, à une trentaine de kilomètres des Mureaux. NJ Autos y intervient régulièrement pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Indiquez le quartier (centre, Vernonnet, Les Valmeux, Boutardes…) ou la commune voisine.",
      "Rue en pente vers la Seine : signalez-le.",
      "Panne sur l'A13 : utilisez les bornes d'appel ; nous reprenons le véhicule une fois sorti de l'autoroute.",
    ],
    faq: [
      {
        q: "Intervenez-vous souvent à Vernon ?",
        a: "Oui. C'est l'une des villes hors Île-de-France les plus proches de notre base des Mureaux, à une trentaine de kilomètres.",
      },
      {
        q: "Et à Saint-Marcel ou Gaillon ?",
        a: "Oui, comme dans toutes les communes autour de Vernon.",
      },
    ],
    related: ["evreux", "mantes-la-jolie", "louviers", "les-mureaux"],
    local: {
      variant: 2,
      guide: {
        title: "La porte de la Normandie",
        paragraphs: [
          "Vernon est séparée de Vernonnet par la Seine. La ville mêle centre ancien, quartiers d'immeubles et zones pavillonnaires sur les hauteurs. L'A13 passe tout près, ce qui en fait un point d'accès facile depuis Les Mureaux.",
          "Pour une épave, l'enlèvement est gratuit si le véhicule est complet. Pour une panne, nous pouvons souvent intervenir dans la journée, voire plus vite selon le planning.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Vernon",
        items: [
          {
            title: "Voiture garée sur les hauteurs de Vernon",
            text: "Précisez si le frein tient et si les roues tournent.",
          },
          {
            title: "Panne à la sortie Vernon de l'A13",
            text: "Une fois sorti de l'autoroute, le véhicule est remorqué où vous voulez.",
          },
          {
            title: "Épave dans un jardin",
            text: "Décrivez l'accès : largeur du portail, état du sol.",
          },
        ],
      },
      nearby: ["Saint-Marcel", "Saint-Just", "Gaillon", "Pacy-sur-Eure", "Giverny"],
    },
  }),
  city({
    slug: "evreux",
    description:
      "Enlèvement d'épave gratuit à Évreux (27000), préfecture de l'Eure. Dépannage, remorquage et rachat de véhicules par NJ Autos.",
    keywords: ["épaviste Évreux", "dépannage Évreux", "enlèvement voiture Évreux", "remorquage Évreux", "casse auto Évreux"],
    lead:
      "Évreux, préfecture de l'Eure, est à moins de 60 km des Mureaux. NJ Autos y intervient pour l'enlèvement d'épave, le dépannage, le remorquage et le rachat de véhicules, en ville comme dans les communes alentour.",
    access: [
      "Indiquez le quartier (centre, Madeleine, Nétreville, La Forêt…).",
      "Commune rurale proche : donnez le lieu-dit et l'accès au véhicule.",
      "Panne sur la N13 ou la N154 : mettez-vous en sécurité avant d'appeler.",
    ],
    faq: [
      {
        q: "Combien de temps pour venir à Évreux ?",
        a: "Évreux est à environ 56 km des Mureaux à vol d'oiseau. Le délai dépend du planning et de l'heure ; il vous est annoncé au téléphone.",
      },
      {
        q: "Rachetez-vous les voitures en panne à Évreux ?",
        a: "Oui, après étude. Décrivez le véhicule et joignez des photos.",
        link: { href: "/rachat-vehicule", label: "Rachat de véhicule" },
      },
    ],
    related: ["vernon", "louviers", "dreux", "rouen"],
    local: {
      variant: 1,
      guide: {
        title: "Préfecture de l'Eure, à moins d'une heure des Mureaux",
        paragraphs: [
          "Évreux est la plus grande ville de l'Eure. Le quartier de la Madeleine et celui de Nétreville comptent beaucoup d'immeubles avec parkings, le centre a des rues plus anciennes, et la périphérie est pavillonnaire.",
          "Autour de la ville, les communes rurales du plateau de Saint-André et de la vallée de l'Iton ont souvent des véhicules hors d'usage stockés dans des cours ou des hangars.",
          "Comme Évreux est reliée aux Yvelines par la N13, nous y intervenons régulièrement, pour une épave comme pour une panne.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Évreux",
        items: [
          {
            title: "Épave en parking de résidence",
            text: "Carte grise et pièce d'identité : l'enlèvement est gratuit si elle est complète.",
          },
          {
            title: "Voiture dans un village de l'Iton",
            text: "Donnez le lieu-dit et la largeur du portail.",
          },
          {
            title: "Panne sur la rocade d'Évreux",
            text: "Repérez la sortie (Navarre, Saint-Michel…) et mettez-vous à l'écart avant d'appeler.",
          },
        ],
      },
      nearby: ["Gravigny", "Guichainville", "Saint-Sébastien-de-Morsent", "Arnières-sur-Iton", "Le Vieil-Évreux"],
    },
  }),
  city({
    slug: "louviers",
    description:
      "Épave à Louviers (27400) ? Enlèvement gratuit, dépannage et remorquage par NJ Autos, entre Évreux et Rouen, à environ 60 km des Mureaux.",
    keywords: ["épaviste Louviers", "dépannage Louviers", "enlèvement voiture Louviers", "remorquage Louviers", "épaviste Val-de-Reuil"],
    lead:
      "Louviers, dans la vallée de l'Eure, est voisine de Val-de-Reuil et de l'A13. NJ Autos y intervient pour l'enlèvement d'épave, le dépannage et le remorquage, à environ 60 km des Mureaux.",
    access: [
      "Indiquez le quartier ou la commune voisine (Val-de-Reuil, Incarville, Pinterville…).",
      "Zone d'activité : donnez le nom de l'entreprise et l'entrée.",
      "Centre ancien : signalez les rues étroites.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Val-de-Reuil ?",
        a: "Oui, Val-de-Reuil et toutes les communes de l'agglomération sont couvertes.",
      },
      {
        q: "L'enlèvement est-il gratuit à Louviers ?",
        a: "Oui, pour un véhicule complet et accessible.",
      },
    ],
    related: ["evreux", "rouen", "vernon"],
    local: {
      variant: 3,
      guide: {
        title: "Entre l'Eure et l'A13",
        paragraphs: [
          "Louviers est une ville ancienne, avec un centre aux rues étroites, voisine de Val-de-Reuil, ville nouvelle aux zones d'activité importantes. L'A13 passe à proximité.",
          "Pour les particuliers, l'enlèvement d'une épave est simple et gratuit si le véhicule est complet. Pour les entreprises de Val-de-Reuil, des enlèvements groupés sont possibles.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre autour de Louviers",
        items: [
          {
            title: "Véhicule d'entreprise à Val-de-Reuil",
            text: "Rachat ou enlèvement selon son état, même pour un véhicule sans carte grise à jour : on vous dit quoi préparer.",
          },
          {
            title: "Voiture dans une ruelle du centre",
            text: "On se gare au plus près et on choisit un horaire sans livraisons.",
          },
          {
            title: "Panne près de l'A13",
            text: "Une fois sorti de l'autoroute, le véhicule est remorqué.",
          },
        ],
      },
      nearby: ["Val-de-Reuil", "Incarville", "Pinterville", "Le Vaudreuil", "Acquigny"],
    },
  }),
  city({
    slug: "rouen",
    featured: true,
    description:
      "Épaviste à Rouen (76000, 76100) : enlèvement d'épave gratuit, remorquage et rachat de véhicules par NJ Autos, à moins de 80 km des Mureaux.",
    keywords: ["épaviste Rouen", "enlèvement épave Rouen", "remorquage Rouen", "rachat voiture Rouen", "casse auto Rouen"],
    lead:
      "Rouen, préfecture de la Normandie et de la Seine-Maritime, est à moins de 80 km des Mureaux par l'A13. NJ Autos y intervient pour l'enlèvement d'épave gratuit, le remorquage et le rachat de véhicules, rive droite comme rive gauche.",
    access: [
      "Précisez la rive (droite ou gauche) et le quartier.",
      "Centre historique : signalez les rues pavées, étroites ou piétonnes.",
      "Parking souterrain : indiquez la hauteur et le niveau.",
    ],
    faq: [
      {
        q: "Intervenez-vous dans toute la métropole de Rouen ?",
        a: "Oui : Sotteville-lès-Rouen, Le Grand-Quevilly, Saint-Étienne-du-Rouvray, Mont-Saint-Aignan… Les interventions sont planifiées selon le secteur.",
      },
      {
        q: "Faites-vous du dépannage d'urgence à Rouen ?",
        a: "Selon le planning, c'est parfois possible dans la journée. Pour une urgence immédiate, on vous dit franchement si un dépanneur local sera plus rapide.",
      },
    ],
    related: ["louviers", "evreux", "le-havre", "vernon"],
    local: {
      variant: 2,
      guide: {
        title: "Une grande métropole sur la Seine",
        paragraphs: [
          "Rouen est coupée en deux par la Seine. La rive droite concentre le centre historique, aux rues étroites et souvent piétonnes ; la rive gauche est plus récente, avec des quartiers d'immeubles et de grandes zones d'activité.",
          "Pour un enlèvement dans le centre ancien, il faut trouver un point d'accès pour le camion. En périphérie, les parkings de résidence et les zones d'activité sont plus simples.",
          "Rouen étant à environ 80 km de notre base, les interventions sont organisées à l'avance, souvent en regroupant plusieurs demandes de la métropole.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Rouen",
        items: [
          {
            title: "Voiture dans le centre ancien",
            text: "Indiquez la rue et le point d'accès le plus proche pour un camion.",
          },
          {
            title: "Véhicule accidenté à racheter",
            text: "Décrivez les dégâts, joignez des photos : offre après étude.",
          },
          {
            title: "Voiture à ramener de Rouen",
            text: "Panne après un week-end en Normandie : transport sur plateau jusqu'à chez vous.",
          },
        ],
      },
      nearby: ["Sotteville-lès-Rouen", "Le Petit-Quevilly", "Mont-Saint-Aignan", "Bihorel", "Saint-Étienne-du-Rouvray"],
    },
  }),
  city({
    slug: "le-havre",
    locative: "au Havre",
    description:
      "Enlèvement d'épave gratuit au Havre (76600) : remorquage et rachat de véhicules par NJ Autos, sur rendez-vous depuis Les Mureaux.",
    keywords: ["épaviste Le Havre", "enlèvement épave Le Havre", "remorquage Le Havre", "rachat voiture Le Havre"],
    lead:
      "Le Havre est à environ 140 km des Mureaux, à l'embouchure de la Seine. NJ Autos y intervient sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage longue distance et le rachat de véhicules.",
    access: [
      "Indiquez le quartier (centre reconstruit, Sanvic, Mont-Gaillard, Caucriauville…) : ville basse ou ville haute.",
      "Zone portuaire : donnez le nom de l'entreprise et l'entrée camion.",
      "Les trajets vers Le Havre sont groupés : proposez plusieurs dates.",
    ],
    faq: [
      {
        q: "Combien de temps faut-il pour une intervention au Havre ?",
        a: "Les déplacements au Havre sont planifiés et regroupés. Le délai dépend des autres demandes du secteur ; il vous est annoncé lors de l'étude.",
      },
      {
        q: "L'enlèvement est-il gratuit malgré la distance ?",
        a: "Oui, pour un véhicule complet et accessible.",
      },
      {
        q: "Ma voiture est dans la ville haute du Havre : est-ce plus compliqué ?",
        a: "Parfois, à cause des rues en pente. Indiquez la rue et si la voiture freine encore : on prépare le chargement en conséquence.",
      },
    ],
    related: ["rouen", "caen"],
    local: {
      variant: 1,
      guide: {
        title: "Ville basse, ville haute et port",
        paragraphs: [
          "Le Havre est divisée entre la ville basse, reconstruite après la guerre avec de larges avenues, et la ville haute, sur le plateau, plus pavillonnaire. Le port et ses zones industrielles occupent une grande partie de l'estuaire.",
          "Les larges avenues de la ville basse facilitent le chargement. Sur le plateau, il faut parfois préciser la rue et l'accès. Pour les entreprises du port, des enlèvements groupés sont possibles.",
          "Le Havre a été reconstruit après la guerre par Auguste Perret : le centre, classé au patrimoine mondial, est fait de larges avenues en béton, faciles pour un camion plateau. La ville haute, reliée par des rues en pente et un funiculaire, est plus résidentielle. Le port et sa zone industrielle s'étendent le long de l'estuaire, à l'est.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre au Havre",
        items: [
          {
            title: "Épave à Caucriauville",
            text: "Enlèvement gratuit si elle est complète, sur rendez-vous.",
          },
          {
            title: "Véhicules d'entreprise portuaire",
            text: "Enlèvement groupé ou rachat.",
          },
          {
            title: "Voiture à ramener vers Paris",
            text: "Transport sur plateau du Havre à l'Île-de-France, roues sanglées, date convenue.",
          },
        ],
      },
      nearby: ["Montivilliers", "Harfleur", "Sainte-Adresse", "Gonfreville-l'Orcher", "Octeville-sur-Mer"],
    },
  }),
  city({
    slug: "caen",
    description:
      "Épaviste à Caen (14000), préfecture du Calvados : enlèvement d'épave gratuit, remorquage et rachat de véhicules sur rendez-vous par NJ Autos.",
    keywords: ["épaviste Caen", "enlèvement épave Caen", "remorquage Caen", "rachat voiture Caen"],
    lead:
      "Caen, préfecture du Calvados, est à environ 170 km des Mureaux par l'A13. NJ Autos y intervient sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage longue distance et le rachat de véhicules.",
    access: [
      "Indiquez le quartier (centre, Grâce-de-Dieu, Chemin Vert, Folie-Couvrechef…) ou la commune de l'agglomération.",
      "Parking de résidence à Caen : précisez qui peut ouvrir.",
      "Proposez plusieurs créneaux : les déplacements sont regroupés.",
    ],
    faq: [
      {
        q: "Intervenez-vous dans l'agglomération caennaise ?",
        a: "Oui : Hérouville-Saint-Clair, Mondeville, Ifs, Bretteville-sur-Odon… sur rendez-vous.",
      },
      {
        q: "Faites-vous du dépannage d'urgence à Caen ?",
        a: "Non, la distance est trop grande. Nous intervenons pour les épaves, le remorquage planifié et le rachat.",
      },
      {
        q: "Pouvez-vous enlever une voiture d'étudiant restée sur le campus de Caen ?",
        a: "Oui, si le titulaire de la carte grise donne son accord et signe les documents, même à distance. Le campus a ses propres règles d'accès : prévenez le service concerné avant le passage.",
      },
    ],
    related: ["le-havre", "alencon", "saint-lo"],
    local: {
      variant: 3,
      guide: {
        title: "Des interventions planifiées dans le Calvados",
        paragraphs: [
          "Caen est une grande ville universitaire, avec des quartiers d'immeubles, un centre reconstruit après la guerre et une périphérie pavillonnaire. Beaucoup d'étudiants y laissent une voiture en fin d'études.",
          "Comme la ville est loin de notre base, nous organisons les interventions par tournée. Un créneau souple permet de vous proposer une date plus rapidement.",
          "Caen a été en grande partie reconstruite après 1944 : le centre aux immeubles de pierre claire côtoie des quartiers plus récents comme la Grâce-de-Dieu, le Chemin Vert ou la Pierre-Heuzé. Le boulevard périphérique fait le tour de la ville et dessert les communes voisines, Hérouville-Saint-Clair en tête. C'est par là qu'arrive la dépanneuse, ce qui rend les quartiers proches du périphérique plus simples à desservir.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Caen",
        items: [
          {
            title: "Voiture d'étudiant abandonnée",
            text: "Carte grise et pièce d'identité du propriétaire sont nécessaires.",
          },
          {
            title: "Voiture abandonnée à la Grâce-de-Dieu",
            text: "Le propriétaire doit fournir la carte grise ; date fixée sur la tournée normande.",
          },
          {
            title: "Voiture d'étudiant à ramener",
            text: "Fin d'études à Caen : on rapatrie la voiture chez les parents.",
          },
        ],
      },
      nearby: ["Hérouville-Saint-Clair", "Mondeville", "Ifs", "Bretteville-sur-Odon", "Colombelles"],
    },
  }),
  city({
    slug: "alencon",
    description:
      "Enlèvement d'épave gratuit à Alençon (61000), préfecture de l'Orne. Remorquage et rachat de véhicules sur rendez-vous par NJ Autos.",
    keywords: ["épaviste Alençon", "enlèvement épave Alençon", "remorquage Alençon", "enlèvement voiture Orne"],
    lead:
      "Alençon, préfecture de l'Orne, est à environ 150 km des Mureaux. NJ Autos y intervient sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage et le rachat de véhicules, en ville et dans les communes rurales alentour.",
    access: [
      "Indiquez le quartier ou la commune (Damigny, Saint-Germain-du-Corbéis, Condé-sur-Sarthe…).",
      "Propriété rurale à Alençon : décrivez le chemin et l'emplacement du véhicule.",
      "Une fenêtre de quelques jours suffit pour organiser le déplacement jusqu'à Alençon.",
    ],
    faq: [
      {
        q: "Intervenez-vous dans les villages autour d'Alençon ?",
        a: "Oui, sur rendez-vous. Décrivez bien l'accès au véhicule.",
      },
      {
        q: "Une vieille voiture est dans ma grange depuis des années : la reprenez-vous ?",
        a: "Oui. Si elle est complète, l'enlèvement est gratuit. Sinon, les conditions vous sont annoncées avant le déplacement.",
      },
      {
        q: "Intervenez-vous du côté de la Sarthe, autour d'Alençon ?",
        a: "Oui. L'agglomération déborde sur la Sarthe (Saint-Germain-du-Corbéis, Arçonnay) : on intervient de part et d'autre, sur rendez-vous.",
      },
    ],
    related: ["caen", "le-mans", "chartres"],
    local: {
      variant: 2,
      guide: {
        title: "Une préfecture au cœur d'un territoire rural",
        paragraphs: [
          "Alençon est une ville moyenne, entourée de campagnes et de forêts. Les véhicules hors d'usage s'y trouvent souvent sur des propriétés privées, dans des cours ou des granges.",
          "Les interventions sont planifiées, parfois en tournée avec la Sarthe voisine. Une bonne description de l'accès permet d'enlever le véhicule du premier coup.",
          "Alençon est la préfecture de l'Orne, à la limite de la Sarthe. Le centre ancien, autour de la place du Palais et de la Grande Rue, a des rues étroites ; le quartier de Perseigne, au nord-est, et celui de Courteille ont davantage d'immeubles avec parkings. Les communes voisines, comme Damigny ou Saint-Germain-du-Corbéis, sont reliées par une rocade, et l'A28 passe à l'est de la ville.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre autour d'Alençon",
        items: [
          {
            title: "Voiture dans une grange",
            text: "Précisez si elle est sur ses roues et si on peut la tirer dehors.",
          },
          {
            title: "Épave à Perseigne",
            text: "Gratuit si complète ; passage groupé avec la Sarthe voisine.",
          },
          {
            title: "Remorquage vers un garage",
            text: "Sur rendez-vous, vers la destination de votre choix.",
          },
        ],
      },
      nearby: ["Damigny", "Saint-Germain-du-Corbéis", "Condé-sur-Sarthe", "Valframbert", "Cerisé"],
    },
  }),
  city({
    slug: "saint-lo",
    description:
      "Épaviste à Saint-Lô (50000), préfecture de la Manche : enlèvement d'épave gratuit, remorquage et rachat de véhicules sur rendez-vous.",
    keywords: ["épaviste Saint-Lô", "enlèvement épave Saint-Lô", "enlèvement voiture Manche", "remorquage Saint-Lô"],
    lead:
      "Saint-Lô, préfecture de la Manche, est à un peu plus de 200 km des Mureaux. NJ Autos y intervient sur rendez-vous pour l'enlèvement gratuit des épaves, le remorquage longue distance et le rachat de véhicules.",
    access: [
      "Indiquez la commune ou le lieu-dit, avec un repère visible.",
      "Décrivez le chemin et l'endroit où le camion peut se garer.",
      "Proposez plusieurs dates : les interventions sont regroupées.",
    ],
    faq: [
      {
        q: "Faites-vous du dépannage d'urgence à Saint-Lô ?",
        a: "Non, la distance est trop grande. Nous intervenons sur rendez-vous pour les épaves, le remorquage et le rachat.",
      },
      {
        q: "L'enlèvement est-il gratuit dans la Manche ?",
        a: "Oui, pour un véhicule complet et accessible.",
      },
      {
        q: "Pouvez-vous venir dans un hameau autour de Saint-Lô ?",
        a: "Oui, sur rendez-vous. Donnez le lieu-dit, la commune déléguée s'il y en a une, et un repère visible depuis la route.",
      },
    ],
    related: ["caen", "laval"],
    local: {
      variant: 1,
      guide: {
        title: "Au cœur du bocage",
        paragraphs: [
          "Saint-Lô est une ville moyenne, entourée par le bocage normand. Les véhicules à enlever sont souvent dans des fermes ou des propriétés rurales, au bout de chemins bordés de haies.",
          "Nous ne promettons pas d'intervention rapide à Saint-Lô : la distance ne le permet pas. En revanche, pour une épave, un rachat ou un remorquage planifié, nous organisons le déplacement avec vous.",
          "Saint-Lô, presque entièrement détruite en 1944, a été reconstruite sur son éperon rocheux au-dessus de la Vire. Le centre est perché, avec des rues qui descendent vers la rivière ; la périphérie, vers Agneaux ou Saint-Georges-Montcocq, est plus plate. Autour, le bocage est fait de petites routes et de chemins creux, ce qui demande une description précise de l'accès.",
        ],
      },
      situations: {
        title: "Trois cas fréquents autour de Saint-Lô",
        items: [
          {
            title: "Voiture au bout d'un chemin bordé de haies",
            text: "Précisez la longueur du chemin et s'il est empierré ou en terre.",
          },
          {
            title: "Véhicule à rapatrier",
            text: "Remorquage longue distance vers l'Île-de-France ou ailleurs.",
          },
          {
            title: "Voiture accidentée dans le bocage",
            text: "Envoyez cinq photos (avant, arrière, côtés, compteur) : réponse sur dossier.",
          },
        ],
      },
      nearby: ["Agneaux", "Saint-Georges-Montcocq", "Baudre", "Le Mesnil-Rouxelin", "La Barre-de-Semilly"],
    },
  }),
];
