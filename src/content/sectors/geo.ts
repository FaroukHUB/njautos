/**
 * Données administratives des secteurs (générées depuis @etalab/decoupage-administratif 6.1.0 :
 * codes postaux, population légale INSEE, préfectures et sous-préfectures).
 * Coordonnées : centre approximatif de la commune. `km` : distance à vol d'oiseau
 * depuis Les Mureaux (78), arrondie au kilomètre.
 */
export interface CityGeo {
  slug: string;
  name: string;
  dep: string;
  inseeCode: string;
  postalCodes: string[];
  population: number;
  status: "prefecture" | "sous-prefecture" | null;
  /** [longitude, latitude] */
  coords: [number, number];
  km: number;
}

export interface DepartmentGeo {
  code: string;
  name: string;
  slug: string;
  prefecture: string | null;
  prefectureCode: string;
  region: string;
}

export const CITY_GEO: Record<string, CityGeo> = {
 "troyes": {
  "slug": "troyes",
  "name": "Troyes",
  "dep": "10",
  "inseeCode": "10387",
  "postalCodes": [
   "10000"
  ],
  "population": 62088,
  "status": "prefecture",
  "coords": [
   4.0744,
   48.2973
  ],
  "km": 177
 },
 "caen": {
  "slug": "caen",
  "name": "Caen",
  "dep": "14",
  "inseeCode": "14118",
  "postalCodes": [
   "14000"
  ],
  "population": 109400,
  "status": "prefecture",
  "coords": [
   -0.3707,
   49.1829
  ],
  "km": 168
 },
 "bourges": {
  "slug": "bourges",
  "name": "Bourges",
  "dep": "18",
  "inseeCode": "18033",
  "postalCodes": [
   "18000"
  ],
  "population": 64186,
  "status": "prefecture",
  "coords": [
   2.3987,
   47.081
  ],
  "km": 216
 },
 "evreux": {
  "slug": "evreux",
  "name": "Évreux",
  "dep": "27",
  "inseeCode": "27229",
  "postalCodes": [
   "27000"
  ],
  "population": 49360,
  "status": "prefecture",
  "coords": [
   1.1508,
   49.0241
  ],
  "km": 56
 },
 "vernon": {
  "slug": "vernon",
  "name": "Vernon",
  "dep": "27",
  "inseeCode": "27681",
  "postalCodes": [
   "27200"
  ],
  "population": 25290,
  "status": null,
  "coords": [
   1.4847,
   49.0928
  ],
  "km": 33
 },
 "louviers": {
  "slug": "louviers",
  "name": "Louviers",
  "dep": "27",
  "inseeCode": "27375",
  "postalCodes": [
   "27400"
  ],
  "population": 18705,
  "status": null,
  "coords": [
   1.1653,
   49.2153
  ],
  "km": 60
 },
 "dreux": {
  "slug": "dreux",
  "name": "Dreux",
  "dep": "28",
  "inseeCode": "28134",
  "postalCodes": [
   "28100"
  ],
  "population": 31543,
  "status": "sous-prefecture",
  "coords": [
   1.3664,
   48.7369
  ],
  "km": 49
 },
 "chartres": {
  "slug": "chartres",
  "name": "Chartres",
  "dep": "28",
  "inseeCode": "28085",
  "postalCodes": [
   "28000"
  ],
  "population": 38324,
  "status": "prefecture",
  "coords": [
   1.489,
   48.4469
  ],
  "km": 68
 },
 "tours": {
  "slug": "tours",
  "name": "Tours",
  "dep": "37",
  "inseeCode": "37261",
  "postalCodes": [
   "37000",
   "37100",
   "37200"
  ],
  "population": 139259,
  "status": "prefecture",
  "coords": [
   0.6848,
   47.3941
  ],
  "km": 200
 },
 "blois": {
  "slug": "blois",
  "name": "Blois",
  "dep": "41",
  "inseeCode": "41018",
  "postalCodes": [
   "41000"
  ],
  "population": 47219,
  "status": "prefecture",
  "coords": [
   1.3359,
   47.5861
  ],
  "km": 162
 },
 "orleans": {
  "slug": "orleans",
  "name": "Orléans",
  "dep": "45",
  "inseeCode": "45234",
  "postalCodes": [
   "45000",
   "45100"
  ],
  "population": 116357,
  "status": "prefecture",
  "coords": [
   1.9093,
   47.903
  ],
  "km": 121
 },
 "saint-lo": {
  "slug": "saint-lo",
  "name": "Saint-Lô",
  "dep": "50",
  "inseeCode": "50502",
  "postalCodes": [
   "50000"
  ],
  "population": 19471,
  "status": "prefecture",
  "coords": [
   -1.0903,
   49.1157
  ],
  "km": 219
 },
 "reims": {
  "slug": "reims",
  "name": "Reims",
  "dep": "51",
  "inseeCode": "51454",
  "postalCodes": [
   "51100"
  ],
  "population": 177674,
  "status": "sous-prefecture",
  "coords": [
   4.0317,
   49.2583
  ],
  "km": 157
 },
 "laval": {
  "slug": "laval",
  "name": "Laval",
  "dep": "53",
  "inseeCode": "53130",
  "postalCodes": [
   "53000"
  ],
  "population": 49400,
  "status": "prefecture",
  "coords": [
   -0.7698,
   48.0706
  ],
  "km": 223
 },
 "lille": {
  "slug": "lille",
  "name": "Lille",
  "dep": "59",
  "inseeCode": "59350",
  "postalCodes": [
   "59000",
   "59160",
   "59260",
   "59777",
   "59800"
  ],
  "population": 238246,
  "status": "prefecture",
  "coords": [
   3.0573,
   50.6292
  ],
  "km": 200
 },
 "beauvais": {
  "slug": "beauvais",
  "name": "Beauvais",
  "dep": "60",
  "inseeCode": "60057",
  "postalCodes": [
   "60000"
  ],
  "population": 55550,
  "status": "prefecture",
  "coords": [
   2.0807,
   49.4295
  ],
  "km": 50
 },
 "compiegne": {
  "slug": "compiegne",
  "name": "Compiègne",
  "dep": "60",
  "inseeCode": "60159",
  "postalCodes": [
   "60200"
  ],
  "population": 40761,
  "status": "sous-prefecture",
  "coords": [
   2.8261,
   49.4179
  ],
  "km": 82
 },
 "creil": {
  "slug": "creil",
  "name": "Creil",
  "dep": "60",
  "inseeCode": "60175",
  "postalCodes": [
   "60100"
  ],
  "population": 36301,
  "status": null,
  "coords": [
   2.475,
   49.2597
  ],
  "km": 51
 },
 "alencon": {
  "slug": "alencon",
  "name": "Alençon",
  "dep": "61",
  "inseeCode": "61001",
  "postalCodes": [
   "61000"
  ],
  "population": 25490,
  "status": "prefecture",
  "coords": [
   0.0931,
   48.432
  ],
  "km": 147
 },
 "arras": {
  "slug": "arras",
  "name": "Arras",
  "dep": "62",
  "inseeCode": "62041",
  "postalCodes": [
   "62000"
  ],
  "population": 42875,
  "status": "prefecture",
  "coords": [
   2.7775,
   50.291
  ],
  "km": 157
 },
 "le-mans": {
  "slug": "le-mans",
  "name": "Le Mans",
  "dep": "72",
  "inseeCode": "72181",
  "postalCodes": [
   "72000",
   "72100"
  ],
  "population": 146249,
  "status": "prefecture",
  "coords": [
   0.1996,
   48.0061
  ],
  "km": 167
 },
 "paris": {
  "slug": "paris",
  "name": "Paris",
  "dep": "75",
  "inseeCode": "75056",
  "postalCodes": [
   "75001",
   "75002",
   "75003",
   "75004",
   "75005",
   "75006",
   "75007",
   "75008",
   "75009",
   "75010",
   "75011",
   "75012",
   "75013",
   "75014",
   "75015",
   "75016",
   "75116",
   "75017",
   "75018",
   "75019",
   "75020"
  ],
  "population": 2103778,
  "status": "prefecture",
  "coords": [
   2.3522,
   48.8566
  ],
  "km": 35
 },
 "rouen": {
  "slug": "rouen",
  "name": "Rouen",
  "dep": "76",
  "inseeCode": "76540",
  "postalCodes": [
   "76000",
   "76100"
  ],
  "population": 117662,
  "status": "prefecture",
  "coords": [
   1.0993,
   49.4432
  ],
  "km": 78
 },
 "le-havre": {
  "slug": "le-havre",
  "name": "Le Havre",
  "dep": "76",
  "inseeCode": "76351",
  "postalCodes": [
   "76600",
   "76610",
   "76620"
  ],
  "population": 166687,
  "status": "sous-prefecture",
  "coords": [
   0.1077,
   49.4944
  ],
  "km": 142
 },
 "meaux": {
  "slug": "meaux",
  "name": "Meaux",
  "dep": "77",
  "inseeCode": "77284",
  "postalCodes": [
   "77100"
  ],
  "population": 56905,
  "status": "sous-prefecture",
  "coords": [
   2.8789,
   48.9601
  ],
  "km": 71
 },
 "melun": {
  "slug": "melun",
  "name": "Melun",
  "dep": "77",
  "inseeCode": "77288",
  "postalCodes": [
   "77000"
  ],
  "population": 45995,
  "status": "prefecture",
  "coords": [
   2.6603,
   48.5394
  ],
  "km": 74
 },
 "chelles": {
  "slug": "chelles",
  "name": "Chelles",
  "dep": "77",
  "inseeCode": "77108",
  "postalCodes": [
   "77500"
  ],
  "population": 54620,
  "status": null,
  "coords": [
   2.5903,
   48.8786
  ],
  "km": 51
 },
 "pontault-combault": {
  "slug": "pontault-combault",
  "name": "Pontault-Combault",
  "dep": "77",
  "inseeCode": "77373",
  "postalCodes": [
   "77340"
  ],
  "population": 39096,
  "status": null,
  "coords": [
   2.6072,
   48.8011
  ],
  "km": 55
 },
 "les-mureaux": {
  "slug": "les-mureaux",
  "name": "Les Mureaux",
  "dep": "78",
  "inseeCode": "78440",
  "postalCodes": [
   "78130"
  ],
  "population": 34632,
  "status": null,
  "coords": [
   1.9131,
   48.9917
  ],
  "km": 0
 },
 "mantes-la-jolie": {
  "slug": "mantes-la-jolie",
  "name": "Mantes-la-Jolie",
  "dep": "78",
  "inseeCode": "78361",
  "postalCodes": [
   "78200"
  ],
  "population": 43526,
  "status": "sous-prefecture",
  "coords": [
   1.7172,
   48.9908
  ],
  "km": 14
 },
 "poissy": {
  "slug": "poissy",
  "name": "Poissy",
  "dep": "78",
  "inseeCode": "78498",
  "postalCodes": [
   "78300"
  ],
  "population": 40983,
  "status": null,
  "coords": [
   2.0469,
   48.9294
  ],
  "km": 12
 },
 "versailles": {
  "slug": "versailles",
  "name": "Versailles",
  "dep": "78",
  "inseeCode": "78646",
  "postalCodes": [
   "78000"
  ],
  "population": 84095,
  "status": "prefecture",
  "coords": [
   2.1301,
   48.8049
  ],
  "km": 26
 },
 "saint-germain-en-laye": {
  "slug": "saint-germain-en-laye",
  "name": "Saint-Germain-en-Laye",
  "dep": "78",
  "inseeCode": "78551",
  "postalCodes": [
   "78100",
   "78112"
  ],
  "population": 45931,
  "status": "sous-prefecture",
  "coords": [
   2.0939,
   48.8989
  ],
  "km": 17
 },
 "sartrouville": {
  "slug": "sartrouville",
  "name": "Sartrouville",
  "dep": "78",
  "inseeCode": "78586",
  "postalCodes": [
   "78500"
  ],
  "population": 52763,
  "status": null,
  "coords": [
   2.1592,
   48.9372
  ],
  "km": 19
 },
 "conflans-sainte-honorine": {
  "slug": "conflans-sainte-honorine",
  "name": "Conflans-Sainte-Honorine",
  "dep": "78",
  "inseeCode": "78172",
  "postalCodes": [
   "78700"
  ],
  "population": 36958,
  "status": null,
  "coords": [
   2.0961,
   48.9992
  ],
  "km": 13
 },
 "trappes": {
  "slug": "trappes",
  "name": "Trappes",
  "dep": "78",
  "inseeCode": "78621",
  "postalCodes": [
   "78190"
  ],
  "population": 34689,
  "status": null,
  "coords": [
   1.9925,
   48.7775
  ],
  "km": 25
 },
 "plaisir": {
  "slug": "plaisir",
  "name": "Plaisir",
  "dep": "78",
  "inseeCode": "78490",
  "postalCodes": [
   "78370"
  ],
  "population": 31811,
  "status": null,
  "coords": [
   1.9469,
   48.8233
  ],
  "km": 19
 },
 "houilles": {
  "slug": "houilles",
  "name": "Houilles",
  "dep": "78",
  "inseeCode": "78311",
  "postalCodes": [
   "78800"
  ],
  "population": 33983,
  "status": null,
  "coords": [
   2.1886,
   48.9261
  ],
  "km": 21
 },
 "chatou": {
  "slug": "chatou",
  "name": "Chatou",
  "dep": "78",
  "inseeCode": "78146",
  "postalCodes": [
   "78400"
  ],
  "population": 30598,
  "status": null,
  "coords": [
   2.1581,
   48.8897
  ],
  "km": 21
 },
 "rambouillet": {
  "slug": "rambouillet",
  "name": "Rambouillet",
  "dep": "78",
  "inseeCode": "78517",
  "postalCodes": [
   "78120"
  ],
  "population": 27724,
  "status": "sous-prefecture",
  "coords": [
   1.835,
   48.6439
  ],
  "km": 39
 },
 "meulan-en-yvelines": {
  "slug": "meulan-en-yvelines",
  "name": "Meulan-en-Yvelines",
  "dep": "78",
  "inseeCode": "78401",
  "postalCodes": [
   "78250"
  ],
  "population": 8950,
  "status": null,
  "coords": [
   1.9081,
   49.0072
  ],
  "km": 2
 },
 "aubergenville": {
  "slug": "aubergenville",
  "name": "Aubergenville",
  "dep": "78",
  "inseeCode": "78029",
  "postalCodes": [
   "78410"
  ],
  "population": 12723,
  "status": null,
  "coords": [
   1.8547,
   48.9597
  ],
  "km": 6
 },
 "amiens": {
  "slug": "amiens",
  "name": "Amiens",
  "dep": "80",
  "inseeCode": "80021",
  "postalCodes": [
   "80000",
   "80080",
   "80090"
  ],
  "population": 136449,
  "status": "prefecture",
  "coords": [
   2.2958,
   49.8941
  ],
  "km": 104
 },
 "auxerre": {
  "slug": "auxerre",
  "name": "Auxerre",
  "dep": "89",
  "inseeCode": "89024",
  "postalCodes": [
   "89000",
   "89290"
  ],
  "population": 35097,
  "status": "prefecture",
  "coords": [
   3.5673,
   47.7986
  ],
  "km": 180
 },
 "evry-courcouronnes": {
  "slug": "evry-courcouronnes",
  "name": "Évry-Courcouronnes",
  "dep": "91",
  "inseeCode": "91228",
  "postalCodes": [
   "91000",
   "91080"
  ],
  "population": 66919,
  "status": "prefecture",
  "coords": [
   2.4297,
   48.629
  ],
  "km": 55
 },
 "corbeil-essonnes": {
  "slug": "corbeil-essonnes",
  "name": "Corbeil-Essonnes",
  "dep": "91",
  "inseeCode": "91174",
  "postalCodes": [
   "91100"
  ],
  "population": 54471,
  "status": null,
  "coords": [
   2.4823,
   48.6139
  ],
  "km": 59
 },
 "massy": {
  "slug": "massy",
  "name": "Massy",
  "dep": "91",
  "inseeCode": "91377",
  "postalCodes": [
   "91300"
  ],
  "population": 51729,
  "status": null,
  "coords": [
   2.27,
   48.7309
  ],
  "km": 39
 },
 "savigny-sur-orge": {
  "slug": "savigny-sur-orge",
  "name": "Savigny-sur-Orge",
  "dep": "91",
  "inseeCode": "91589",
  "postalCodes": [
   "91600"
  ],
  "population": 37601,
  "status": null,
  "coords": [
   2.3486,
   48.6797
  ],
  "km": 47
 },
 "nanterre": {
  "slug": "nanterre",
  "name": "Nanterre",
  "dep": "92",
  "inseeCode": "92050",
  "postalCodes": [
   "92000"
  ],
  "population": 97783,
  "status": "prefecture",
  "coords": [
   2.2069,
   48.8924
  ],
  "km": 24
 },
 "boulogne-billancourt": {
  "slug": "boulogne-billancourt",
  "name": "Boulogne-Billancourt",
  "dep": "92",
  "inseeCode": "92012",
  "postalCodes": [
   "92100"
  ],
  "population": 119019,
  "status": "sous-prefecture",
  "coords": [
   2.24,
   48.8353
  ],
  "km": 30
 },
 "colombes": {
  "slug": "colombes",
  "name": "Colombes",
  "dep": "92",
  "inseeCode": "92025",
  "postalCodes": [
   "92700"
  ],
  "population": 91053,
  "status": null,
  "coords": [
   2.2522,
   48.9226
  ],
  "km": 26
 },
 "rueil-malmaison": {
  "slug": "rueil-malmaison",
  "name": "Rueil-Malmaison",
  "dep": "92",
  "inseeCode": "92063",
  "postalCodes": [
   "92500"
  ],
  "population": 82874,
  "status": null,
  "coords": [
   2.18,
   48.8778
  ],
  "km": 23
 },
 "courbevoie": {
  "slug": "courbevoie",
  "name": "Courbevoie",
  "dep": "92",
  "inseeCode": "92026",
  "postalCodes": [
   "92400"
  ],
  "population": 82902,
  "status": null,
  "coords": [
   2.2522,
   48.8973
  ],
  "km": 27
 },
 "saint-denis": {
  "slug": "saint-denis",
  "name": "Saint-Denis",
  "dep": "93",
  "inseeCode": "93066",
  "postalCodes": [
   "93200",
   "93210",
   "93380"
  ],
  "population": 149077,
  "status": "sous-prefecture",
  "coords": [
   2.3574,
   48.9362
  ],
  "km": 33
 },
 "montreuil": {
  "slug": "montreuil",
  "name": "Montreuil",
  "dep": "93",
  "inseeCode": "93048",
  "postalCodes": [
   "93100"
  ],
  "population": 111934,
  "status": null,
  "coords": [
   2.4433,
   48.8638
  ],
  "km": 41
 },
 "aubervilliers": {
  "slug": "aubervilliers",
  "name": "Aubervilliers",
  "dep": "93",
  "inseeCode": "93001",
  "postalCodes": [
   "93300"
  ],
  "population": 88365,
  "status": null,
  "coords": [
   2.3833,
   48.9146
  ],
  "km": 35
 },
 "aulnay-sous-bois": {
  "slug": "aulnay-sous-bois",
  "name": "Aulnay-sous-Bois",
  "dep": "93",
  "inseeCode": "93005",
  "postalCodes": [
   "93600"
  ],
  "population": 87599,
  "status": null,
  "coords": [
   2.497,
   48.9386
  ],
  "km": 43
 },
 "bobigny": {
  "slug": "bobigny",
  "name": "Bobigny",
  "dep": "93",
  "inseeCode": "93008",
  "postalCodes": [
   "93000"
  ],
  "population": 56927,
  "status": "prefecture",
  "coords": [
   2.4397,
   48.9086
  ],
  "km": 40
 },
 "creteil": {
  "slug": "creteil",
  "name": "Créteil",
  "dep": "94",
  "inseeCode": "94028",
  "postalCodes": [
   "94000"
  ],
  "population": 93397,
  "status": "prefecture",
  "coords": [
   2.4553,
   48.7904
  ],
  "km": 46
 },
 "vitry-sur-seine": {
  "slug": "vitry-sur-seine",
  "name": "Vitry-sur-Seine",
  "dep": "94",
  "inseeCode": "94081",
  "postalCodes": [
   "94400"
  ],
  "population": 93963,
  "status": null,
  "coords": [
   2.3928,
   48.7875
  ],
  "km": 42
 },
 "champigny-sur-marne": {
  "slug": "champigny-sur-marne",
  "name": "Champigny-sur-Marne",
  "dep": "94",
  "inseeCode": "94017",
  "postalCodes": [
   "94500"
  ],
  "population": 78072,
  "status": null,
  "coords": [
   2.5156,
   48.8172
  ],
  "km": 48
 },
 "saint-maur-des-fosses": {
  "slug": "saint-maur-des-fosses",
  "name": "Saint-Maur-des-Fossés",
  "dep": "94",
  "inseeCode": "94068",
  "postalCodes": [
   "94100",
   "94210"
  ],
  "population": 76572,
  "status": null,
  "coords": [
   2.4853,
   48.7939
  ],
  "km": 47
 },
 "cergy": {
  "slug": "cergy",
  "name": "Cergy",
  "dep": "95",
  "inseeCode": "95127",
  "postalCodes": [
   "95000",
   "95800"
  ],
  "population": 70906,
  "status": null,
  "coords": [
   2.0633,
   49.0364
  ],
  "km": 12
 },
 "argenteuil": {
  "slug": "argenteuil",
  "name": "Argenteuil",
  "dep": "95",
  "inseeCode": "95018",
  "postalCodes": [
   "95100"
  ],
  "population": 106130,
  "status": "sous-prefecture",
  "coords": [
   2.247,
   48.9472
  ],
  "km": 25
 },
 "pontoise": {
  "slug": "pontoise",
  "name": "Pontoise",
  "dep": "95",
  "inseeCode": "95500",
  "postalCodes": [
   "95000",
   "95300"
  ],
  "population": 31970,
  "status": "prefecture",
  "coords": [
   2.1003,
   49.0507
  ],
  "km": 15
 },
 "sarcelles": {
  "slug": "sarcelles",
  "name": "Sarcelles",
  "dep": "95",
  "inseeCode": "95585",
  "postalCodes": [
   "95200"
  ],
  "population": 59173,
  "status": "sous-prefecture",
  "coords": [
   2.3797,
   48.9972
  ],
  "km": 34
 },
 "herblay-sur-seine": {
  "slug": "herblay-sur-seine",
  "name": "Herblay-sur-Seine",
  "dep": "95",
  "inseeCode": "95306",
  "postalCodes": [
   "95220"
  ],
  "population": 31779,
  "status": null,
  "coords": [
   2.165,
   48.99
  ],
  "km": 18
 },
 "franconville": {
  "slug": "franconville",
  "name": "Franconville",
  "dep": "95",
  "inseeCode": "95252",
  "postalCodes": [
   "95130"
  ],
  "population": 37754,
  "status": null,
  "coords": [
   2.2306,
   48.9886
  ],
  "km": 23
 },
 "saint-quentin": {
  "slug": "saint-quentin",
  "name": "Saint-Quentin",
  "dep": "02",
  "inseeCode": "02691",
  "postalCodes": [
   "02100"
  ],
  "population": 52813,
  "status": "sous-prefecture",
  "coords": [
   3.2874,
   49.8465
  ],
  "km": 138
 },
 "charleville-mezieres": {
  "slug": "charleville-mezieres",
  "name": "Charleville-Mézières",
  "dep": "08",
  "inseeCode": "08105",
  "postalCodes": [
   "08000"
  ],
  "population": 45560,
  "status": "prefecture",
  "coords": [
   4.7206,
   49.7621
  ],
  "km": 221
 }
};

export const DEPARTMENT_GEO: DepartmentGeo[] = [
 {
  "code": "02",
  "name": "Aisne",
  "slug": "aisne-02",
  "prefecture": "Laon",
  "prefectureCode": "02408",
  "region": "32"
 },
 {
  "code": "08",
  "name": "Ardennes",
  "slug": "ardennes-08",
  "prefecture": "Charleville-Mézières",
  "prefectureCode": "08105",
  "region": "44"
 },
 {
  "code": "10",
  "name": "Aube",
  "slug": "aube-10",
  "prefecture": "Troyes",
  "prefectureCode": "10387",
  "region": "44"
 },
 {
  "code": "14",
  "name": "Calvados",
  "slug": "calvados-14",
  "prefecture": "Caen",
  "prefectureCode": "14118",
  "region": "28"
 },
 {
  "code": "18",
  "name": "Cher",
  "slug": "cher-18",
  "prefecture": "Bourges",
  "prefectureCode": "18033",
  "region": "24"
 },
 {
  "code": "27",
  "name": "Eure",
  "slug": "eure-27",
  "prefecture": "Évreux",
  "prefectureCode": "27229",
  "region": "28"
 },
 {
  "code": "28",
  "name": "Eure-et-Loir",
  "slug": "eure-et-loir-28",
  "prefecture": "Chartres",
  "prefectureCode": "28085",
  "region": "24"
 },
 {
  "code": "37",
  "name": "Indre-et-Loire",
  "slug": "indre-et-loire-37",
  "prefecture": "Tours",
  "prefectureCode": "37261",
  "region": "24"
 },
 {
  "code": "41",
  "name": "Loir-et-Cher",
  "slug": "loir-et-cher-41",
  "prefecture": "Blois",
  "prefectureCode": "41018",
  "region": "24"
 },
 {
  "code": "45",
  "name": "Loiret",
  "slug": "loiret-45",
  "prefecture": "Orléans",
  "prefectureCode": "45234",
  "region": "24"
 },
 {
  "code": "50",
  "name": "Manche",
  "slug": "manche-50",
  "prefecture": "Saint-Lô",
  "prefectureCode": "50502",
  "region": "28"
 },
 {
  "code": "51",
  "name": "Marne",
  "slug": "marne-51",
  "prefecture": "Châlons-en-Champagne",
  "prefectureCode": "51108",
  "region": "44"
 },
 {
  "code": "53",
  "name": "Mayenne",
  "slug": "mayenne-53",
  "prefecture": "Laval",
  "prefectureCode": "53130",
  "region": "52"
 },
 {
  "code": "59",
  "name": "Nord",
  "slug": "nord-59",
  "prefecture": "Lille",
  "prefectureCode": "59350",
  "region": "32"
 },
 {
  "code": "60",
  "name": "Oise",
  "slug": "oise-60",
  "prefecture": "Beauvais",
  "prefectureCode": "60057",
  "region": "32"
 },
 {
  "code": "61",
  "name": "Orne",
  "slug": "orne-61",
  "prefecture": "Alençon",
  "prefectureCode": "61001",
  "region": "28"
 },
 {
  "code": "62",
  "name": "Pas-de-Calais",
  "slug": "pas-de-calais-62",
  "prefecture": "Arras",
  "prefectureCode": "62041",
  "region": "32"
 },
 {
  "code": "72",
  "name": "Sarthe",
  "slug": "sarthe-72",
  "prefecture": "Le Mans",
  "prefectureCode": "72181",
  "region": "52"
 },
 {
  "code": "75",
  "name": "Paris",
  "slug": "paris-75",
  "prefecture": "Paris",
  "prefectureCode": "75056",
  "region": "11"
 },
 {
  "code": "76",
  "name": "Seine-Maritime",
  "slug": "seine-maritime-76",
  "prefecture": "Rouen",
  "prefectureCode": "76540",
  "region": "28"
 },
 {
  "code": "77",
  "name": "Seine-et-Marne",
  "slug": "seine-et-marne-77",
  "prefecture": "Melun",
  "prefectureCode": "77288",
  "region": "11"
 },
 {
  "code": "78",
  "name": "Yvelines",
  "slug": "yvelines-78",
  "prefecture": "Versailles",
  "prefectureCode": "78646",
  "region": "11"
 },
 {
  "code": "80",
  "name": "Somme",
  "slug": "somme-80",
  "prefecture": "Amiens",
  "prefectureCode": "80021",
  "region": "32"
 },
 {
  "code": "89",
  "name": "Yonne",
  "slug": "yonne-89",
  "prefecture": "Auxerre",
  "prefectureCode": "89024",
  "region": "27"
 },
 {
  "code": "91",
  "name": "Essonne",
  "slug": "essonne-91",
  "prefecture": "Évry-Courcouronnes",
  "prefectureCode": "91228",
  "region": "11"
 },
 {
  "code": "92",
  "name": "Hauts-de-Seine",
  "slug": "hauts-de-seine-92",
  "prefecture": "Nanterre",
  "prefectureCode": "92050",
  "region": "11"
 },
 {
  "code": "93",
  "name": "Seine-Saint-Denis",
  "slug": "seine-saint-denis-93",
  "prefecture": "Bobigny",
  "prefectureCode": "93008",
  "region": "11"
 },
 {
  "code": "94",
  "name": "Val-de-Marne",
  "slug": "val-de-marne-94",
  "prefecture": "Créteil",
  "prefectureCode": "94028",
  "region": "11"
 },
 {
  "code": "95",
  "name": "Val-d'Oise",
  "slug": "val-d-oise-95",
  "prefecture": "Pontoise",
  "prefectureCode": "95500",
  "region": "11"
 }
];
