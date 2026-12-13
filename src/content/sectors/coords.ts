import { CITY_GEO } from "./geo";

/** Position (longitude, latitude) du centre de chaque ville, pour les cartes. */
export const CITY_COORDS: Record<string, [number, number]> = Object.fromEntries(
  Object.values(CITY_GEO).map((c) => [c.slug, c.coords]),
);

/** Villes dont le nom est affiché en permanence sur la carte (les autres au survol). */
export const MAP_LABELS = new Set([
  "les-mureaux",
  "paris",
  "rouen",
  "le-havre",
  "caen",
  "amiens",
  "lille",
  "reims",
  "orleans",
  "chartres",
  "le-mans",
  "tours",
  "troyes",
  "beauvais",
  "evreux",
]);
