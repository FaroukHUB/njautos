import type { Sector } from "./types";
import { city } from "./shared";

/** Essonne (91) et Seine-et-Marne (77). */
export const cities9177: Sector[] = [
  city({
    slug: "evry-courcouronnes",
    description:
      "Enlèvement d'épave gratuit à Évry-Courcouronnes (91000, 91080), préfecture de l'Essonne. Dépannage et remorquage 24h/24 par NJ Autos.",
    keywords: ["épaviste Évry", "dépannage Évry-Courcouronnes", "enlèvement voiture Évry", "remorquage Évry"],
    lead:
      "Évry-Courcouronnes, préfecture de l'Essonne, est une ville nouvelle organisée autour de dalles, de parkings et de grands axes. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Indiquez le quartier (centre, Pyramides, Épinettes, Canal, Courcouronnes…).",
      "Parking sous dalle : précisez la hauteur et l'entrée à utiliser.",
      "Panne sur la Francilienne ou l'A6 : mettez-vous en sécurité avant d'appeler.",
    ],
    faq: [
      {
        q: "Intervenez-vous dans l'ancienne commune de Courcouronnes ?",
        a: "Oui, tout le territoire d'Évry-Courcouronnes est couvert, ainsi que les communes voisines.",
      },
      {
        q: "Ma voiture est en panne sur la Francilienne : que faire ?",
        a: "Feux de détresse, gilet, mettez-vous derrière la glissière, puis appelez.",
      },
    ],
    related: ["corbeil-essonnes", "savigny-sur-orge", "massy", "melun"],
    local: {
      variant: 3,
      guide: {
        title: "Une ville nouvelle sur dalles",
        paragraphs: [
          "Comme Cergy, Évry a été construite comme ville nouvelle. Le centre est organisé autour de dalles piétonnes et de parkings souterrains, tandis que les quartiers de Courcouronnes sont plus pavillonnaires.",
          "Pour une voiture garée sous une dalle, il faut trouver la bonne entrée et vérifier la hauteur. Pour une panne sur la N104 ou l'A6, la sécurité passe d'abord.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Évry",
        items: [
          {
            title: "Voiture sous une dalle",
            text: "Indiquez l'entrée du parking et la hauteur.",
          },
          {
            title: "Bloqué sur la Francilienne",
            text: "Sortez par la droite, derrière la glissière, et appelez avec le numéro de sortie.",
          },
          {
            title: "Épave aux Pyramides",
            text: "Parking sous dalle ou en surface : précisez-le dans la demande.",
          },
        ],
      },
      nearby: ["Ris-Orangis", "Lisses", "Bondoufle", "Corbeil-Essonnes", "Villabé"],
    },
  }),
  city({
    slug: "corbeil-essonnes",
    description:
      "Épaviste à Corbeil-Essonnes (91100) : enlèvement d'épave gratuit, dépannage et remorquage 24h/24, en bord de Seine. NJ Autos.",
    keywords: ["épaviste Corbeil-Essonnes", "dépannage Corbeil", "enlèvement voiture Corbeil-Essonnes", "remorquage Corbeil"],
    lead:
      "Corbeil-Essonnes, au confluent de la Seine et de l'Essonne, mêle centre ancien, grands quartiers et zones industrielles. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Indiquez le quartier (centre, Tarterêts, Montconseil, Essonnes…).",
      "Centre ancien : signalez les rues étroites ou en pente.",
      "Zone industrielle à Corbeil-Essonnes : donnez le nom de l'entreprise et l'entrée.",
    ],
    faq: [
      {
        q: "Intervenez-vous aux Tarterêts ?",
        a: "Oui, comme dans tous les quartiers de Corbeil-Essonnes.",
      },
      {
        q: "Pouvez-vous remorquer une voiture de Corbeil jusqu'aux Yvelines ?",
        a: "Oui, le remorquage vers la destination de votre choix est possible.",
        link: { href: "/remorquage", label: "Remorquage" },
      },
    ],
    related: ["evry-courcouronnes", "melun", "savigny-sur-orge"],
    local: {
      variant: 1,
      guide: {
        title: "Au confluent de la Seine et de l'Essonne",
        paragraphs: [
          "Corbeil-Essonnes a un passé industriel important, avec des zones d'activité le long de la Seine. Le centre ancien a des rues étroites, et les grands quartiers d'habitat ont des parkings collectifs.",
          "Pour chaque intervention, l'essentiel est de savoir où se trouve le véhicule et comment le camion peut s'en approcher. Dans le centre, un horaire calme facilite le chargement.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Corbeil",
        items: [
          {
            title: "Voiture dans une rue étroite du centre",
            text: "On choisit le bon horaire pour charger.",
          },
          {
            title: "Voiture oubliée sur un parking de Montconseil",
            text: "Si elle est à vous, deux documents et une signature, et elle part.",
          },
          {
            title: "Camionnette d'artisan hors service",
            text: "Rachat si elle garde une valeur, sinon enlèvement en épave.",
          },
        ],
      },
      nearby: ["Évry-Courcouronnes", "Saint-Germain-lès-Corbeil", "Le Coudray-Montceaux", "Villabé", "Saint-Pierre-du-Perray"],
    },
  }),
  city({
    slug: "massy",
    description:
      "Enlèvement d'épave gratuit à Massy (91300), dépannage et remorquage 24h/24. NJ Autos intervient près de l'A10, de l'A6 et de la gare TGV.",
    keywords: ["épaviste Massy", "dépannage Massy", "enlèvement voiture Massy", "remorquage Massy"],
    lead:
      "Massy, dans le nord de l'Essonne, est un carrefour de transports : gare TGV, A10, A6 et N20 tout près. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Indiquez le quartier (Atlantis, Opéra, Grand Ensemble, Villaine, Vilgénis…).",
      "Parking souterrain à Massy : précisez la hauteur et le niveau.",
      "Panne sur l'A10 ou la N20 : mettez-vous en sécurité avant d'appeler.",
    ],
    faq: [
      {
        q: "Ma voiture est en panne sur un parking près de la gare de Massy : pouvez-vous venir ?",
        a: "Oui. Indiquez le parking et le niveau.",
      },
      {
        q: "Intervenez-vous à Palaiseau et Antony ?",
        a: "Oui, comme dans toutes les communes voisines.",
      },
    ],
    related: ["savigny-sur-orge", "evry-courcouronnes", "versailles", "vitry-sur-seine"],
    local: {
      variant: 2,
      guide: {
        title: "Un carrefour de transports",
        paragraphs: [
          "Massy est entourée de grands axes et compte une gare TGV très fréquentée. Les pannes sur les parkings de la gare ou sur les routes qui y mènent sont courantes.",
          "La ville a aussi de grands quartiers d'immeubles avec parkings et des quartiers pavillonnaires plus calmes. L'enlèvement d'une épave y est simple si l'accès est connu.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Massy",
        items: [
          {
            title: "Voiture en panne au parking de la gare",
            text: "Indiquez le parking et le niveau : on vient dépanner ou remorquer.",
          },
          {
            title: "Panne sur l'A10",
            text: "Sur autoroute, les dépanneurs agréés interviennent ; ensuite, nous pouvons reprendre le véhicule.",
          },
          {
            title: "Voiture ventouse à Villaine",
            text: "La vôtre ? Enlèvement sans frais si moteur, pot et batterie sont en place.",
          },
        ],
      },
      nearby: ["Palaiseau", "Antony", "Chilly-Mazarin", "Verrières-le-Buisson", "Wissous"],
    },
  }),
  city({
    slug: "savigny-sur-orge",
    description:
      "Épave à Savigny-sur-Orge (91600) ? Enlèvement gratuit, dépannage et remorquage 24h/24 par NJ Autos. Pavillons et résidences.",
    keywords: ["épaviste Savigny-sur-Orge", "dépannage Savigny-sur-Orge", "enlèvement voiture Savigny", "remorquage Savigny-sur-Orge"],
    lead:
      "Savigny-sur-Orge est une ville surtout pavillonnaire, traversée par l'A6. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "À Savigny-sur-Orge, précisez si le véhicule est dans un garage, une allée ou la rue.",
      "Rue en pente vers l'Orge : signalez-le.",
      "Panne sur l'A6 : mettez-vous en sécurité avant d'appeler.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Juvisy et Viry-Châtillon ?",
        a: "Oui, comme dans toutes les communes voisines.",
      },
      {
        q: "Ma voiture est au fond de mon garage : pouvez-vous la sortir ?",
        a: "Oui, si elle peut être tirée jusqu'au camion. Dites-nous si les roues tournent.",
      },
    ],
    related: ["massy", "evry-courcouronnes", "corbeil-essonnes"],
    local: {
      variant: 3,
      guide: {
        title: "Une ville de maisons, au bord de l'A6",
        paragraphs: [
          "Savigny-sur-Orge est surtout composée de maisons, avec des rues qui descendent vers la vallée de l'Orge. L'A6 traverse la ville, ce qui génère beaucoup de pannes et d'accidents.",
          "Pour une voiture immobilisée chez vous, l'enlèvement est simple si le camion peut s'arrêter devant. Pour une panne sur l'A6, la sécurité passe d'abord.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Savigny",
        items: [
          {
            title: "Voiture dans un garage",
            text: "Roues et frein : dites-nous dans quel état ils sont.",
          },
          {
            title: "Panne sur l'A6",
            text: "Sur autoroute, utilisez les bornes d'appel ; ensuite, nous reprenons le véhicule.",
          },
          {
            title: "Voiture de retraité qu'on n'utilise plus",
            text: "Enlèvement gratuit en épave ou étude de rachat.",
          },
        ],
      },
      nearby: ["Juvisy-sur-Orge", "Viry-Châtillon", "Morangis", "Épinay-sur-Orge", "Athis-Mons"],
    },
  }),
  city({
    slug: "meaux",
    description:
      "Épaviste à Meaux (77100) : enlèvement d'épave gratuit, dépannage et remorquage 24h/24 dans le nord de la Seine-et-Marne. NJ Autos.",
    keywords: ["épaviste Meaux", "dépannage Meaux", "enlèvement voiture Meaux", "remorquage Meaux", "casse auto Meaux"],
    lead:
      "Meaux, sous-préfecture du nord de la Seine-et-Marne, est à environ 70 km des Mureaux. NJ Autos y intervient pour l'enlèvement d'épave, le dépannage et le remorquage, en ville comme dans les villages alentour.",
    access: [
      "Indiquez le quartier (centre, Beauval, Collinet, Pierre-Collinet, Saint-Faron…).",
      "Village : donnez le lieu-dit et l'accès au véhicule.",
      "Panne sur la N3 ou l'A140 : mettez-vous en sécurité avant d'appeler.",
    ],
    faq: [
      {
        q: "Intervenez-vous dans les villages autour de Meaux ?",
        a: "Oui : Trilport, Nanteuil-lès-Meaux, Crégy-lès-Meaux, Villenoy… Décrivez l'accès au véhicule.",
      },
      {
        q: "Combien de temps pour venir à Meaux ?",
        a: "Meaux est à environ 70 km des Mureaux à vol d'oiseau. Le délai réel dépend de la circulation ; il vous est donné au téléphone.",
      },
    ],
    related: ["chelles", "pontault-combault", "melun", "aulnay-sous-bois"],
    local: {
      variant: 1,
      guide: {
        title: "Le nord de la Seine-et-Marne",
        paragraphs: [
          "Meaux est la principale ville du nord du département, au bord de la Marne. Autour, les villages de la Brie et du pays de Meaux sont entourés de grandes exploitations agricoles.",
          "En ville, les situations sont urbaines : résidences, parkings, centre ancien. À la campagne, les voitures immobilisées sont dans des cours ou des hangars. Comme le trajet est plus long, nous regroupons volontiers les interventions du secteur.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre autour de Meaux",
        items: [
          {
            title: "Voiture dans une cour de ferme briarde",
            text: "Indiquez où le camion peut se garer et si le sol tient après la pluie.",
          },
          {
            title: "Épave à Beauval",
            text: "Parking de résidence : on charge sur place, puis direction un centre VHU agréé.",
          },
          {
            title: "Panne sur la N3 vers Paris",
            text: "Garez-vous sur l'accotement, passez derrière la glissière, puis donnez-nous la sortie la plus proche (Meaux, Trilport…).",
          },
        ],
      },
      nearby: ["Trilport", "Nanteuil-lès-Meaux", "Crégy-lès-Meaux", "Villenoy", "Chauconin-Neufmontiers"],
    },
  }),
  city({
    slug: "melun",
    description:
      "Enlèvement d'épave gratuit à Melun (77000), préfecture de la Seine-et-Marne. Dépannage et remorquage par NJ Autos, 24h/24.",
    keywords: ["épaviste Melun", "dépannage Melun", "enlèvement voiture Melun", "remorquage Melun"],
    lead:
      "Melun, préfecture de la Seine-et-Marne, est construite de part et d'autre de la Seine. NJ Autos y intervient pour l'enlèvement d'épave, le dépannage et le remorquage, ainsi que dans l'agglomération et les villages proches.",
    access: [
      "Indiquez le quartier (centre, Almont, Montaigu, Schuman…).",
      "Précisez si le véhicule est dans la rue, un parking ou une propriété.",
      "Panne sur l'A5 ou la N6 : mettez-vous en sécurité avant d'appeler.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Dammarie-lès-Lys et Le Mée-sur-Seine ?",
        a: "Oui, toute l'agglomération de Melun est couverte.",
      },
      {
        q: "Et vers Fontainebleau ?",
        a: "Oui, également. Le délai est un peu plus long ; il vous est annoncé au téléphone.",
      },
    ],
    related: ["corbeil-essonnes", "evry-courcouronnes", "meaux", "pontault-combault"],
    local: {
      variant: 2,
      guide: {
        title: "De part et d'autre de la Seine",
        paragraphs: [
          "Melun est coupée en deux par la Seine, avec une île au centre. Les ponts concentrent la circulation aux heures de pointe. Les quartiers d'Almont et de Montaigu comptent beaucoup d'immeubles avec parkings.",
          "Au sud, la forêt de Fontainebleau et les villages du Gâtinais commencent vite. Pour ces secteurs, une bonne description de l'accès est indispensable.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Melun",
        items: [
          {
            title: "Panne sur un pont",
            text: "Feux de détresse, mettez-vous en sécurité et appelez.",
          },
          {
            title: "Épave sur parking de résidence",
            text: "Enlèvement gratuit si vous en êtes propriétaire.",
          },
          {
            title: "Voiture dans un village",
            text: "Décrivez le chemin et l'emplacement exact.",
          },
        ],
      },
      nearby: ["Dammarie-lès-Lys", "Le Mée-sur-Seine", "Vaux-le-Pénil", "Saint-Fargeau-Ponthierry", "Savigny-le-Temple"],
    },
  }),
  city({
    slug: "chelles",
    description:
      "Épave à Chelles (77500) ? Enlèvement gratuit, dépannage et remorquage 24h/24 par NJ Autos, en bord de Marne.",
    keywords: ["épaviste Chelles", "dépannage Chelles", "enlèvement voiture Chelles", "remorquage Chelles"],
    lead:
      "Chelles, à l'ouest de la Seine-et-Marne, est une grande ville résidentielle en bord de Marne. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Indiquez le quartier (centre, Grande Prairie, Coudreaux, Mont-Chalâts…).",
      "Pavillon à Chelles : précisez si le véhicule est dans un garage ou une allée.",
      "Résidence à Chelles : signalez qui peut ouvrir l'accès.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Vaires-sur-Marne et Brou-sur-Chantereine ?",
        a: "Oui, comme dans toutes les communes voisines.",
      },
      {
        q: "L'enlèvement est-il gratuit à Chelles ?",
        a: "Oui, pour un véhicule complet et accessible.",
      },
    ],
    related: ["pontault-combault", "meaux", "aulnay-sous-bois", "champigny-sur-marne"],
    local: {
      variant: 3,
      guide: {
        title: "Ville résidentielle des bords de Marne",
        paragraphs: [
          "Chelles compte beaucoup de pavillons et plusieurs quartiers d'immeubles. Les voitures immobilisées se trouvent surtout dans des garages, des allées ou sur des parkings de résidence.",
          "Grâce à la Francilienne et à l'A4, la ville est bien reliée au reste de l'Île-de-France, ce qui facilite les interventions.",
        ],
      },
      situations: {
        title: "Ce qu'on rencontre à Chelles",
        items: [
          {
            title: "Voiture dans un garage de pavillon",
            text: "Précisez si les roues tournent.",
          },
          {
            title: "Épave à la Grande Prairie",
            text: "Rendez-vous à l'heure qui vous arrange, même tôt le matin.",
          },
          {
            title: "Arrêt forcé sur l'avenue de la Marne",
            text: "Feux de détresse allumés, restez sur le trottoir et précisez le carrefour : on vient dégager la voiture.",
          },
        ],
      },
      nearby: ["Vaires-sur-Marne", "Brou-sur-Chantereine", "Gagny", "Montfermeil", "Courtry"],
    },
  }),
  city({
    slug: "pontault-combault",
    description:
      "Enlèvement d'épave gratuit à Pontault-Combault (77340), dépannage et remorquage 24h/24 par NJ Autos, près de la Francilienne.",
    keywords: ["épaviste Pontault-Combault", "dépannage Pontault", "enlèvement voiture Pontault-Combault", "remorquage Pontault"],
    lead:
      "Pontault-Combault, en bordure de la Francilienne, mêle quartiers pavillonnaires et zones commerciales. NJ Autos y intervient 24h/24 pour l'enlèvement d'épave, le dépannage et le remorquage.",
    access: [
      "Zone commerciale : indiquez l'enseigne la plus proche.",
      "Pavillon à Pontault-Combault : précisez si le véhicule est dans un garage ou une allée.",
      "Panne sur la Francilienne : mettez-vous en sécurité avant d'appeler.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Roissy-en-Brie et Ozoir-la-Ferrière ?",
        a: "Oui, comme dans toutes les communes voisines.",
      },
      {
        q: "Rachetez-vous les voitures en panne à Pontault-Combault ?",
        a: "Oui, après étude du véhicule.",
        link: { href: "/rachat-vehicule", label: "Rachat de véhicule" },
      },
    ],
    related: ["chelles", "champigny-sur-marne", "melun", "meaux"],
    local: {
      variant: 1,
      guide: {
        title: "Pavillons et zones commerciales",
        paragraphs: [
          "Pontault-Combault est une ville résidentielle avec beaucoup de maisons, entourée de zones commerciales le long des grands axes. La Francilienne passe tout près.",
          "Sur les parkings des zones commerciales, les pannes de batterie et les crevaisons sont fréquentes. Dans les quartiers, ce sont plutôt des voitures immobilisées depuis longtemps.",
        ],
      },
      situations: {
        title: "Trois cas fréquents à Pontault",
        items: [
          {
            title: "Plus de batterie au retour des courses",
            text: "Câbles ou booster sur place ; si ça ne repart pas, direction le garage.",
          },
          {
            title: "Voiture au fond du garage depuis des années",
            text: "Pneus à plat, batterie morte : pas grave, dites seulement si les roues tournent.",
          },
          {
            title: "Arrêt sur la N104 près de Pontault",
            text: "Restez hors du véhicule, côté talus, le temps que la dépanneuse arrive.",
          },
        ],
      },
      nearby: ["Roissy-en-Brie", "Émerainville", "Ozoir-la-Ferrière", "Le Plessis-Trévise", "Lésigny"],
    },
  }),
];
