import type { Sector } from "./types";
import { departmentSectors } from "./departments";
import { cities78 } from "./cities-78";
import { citiesIdf } from "./cities-idf";
import { cities9177 } from "./cities-91-77";
import { citiesNormandie } from "./cities-normandie";
import { citiesRayon } from "./cities-rayon";
import { DEPARTMENT_GEO } from "./geo";

/**
 * Secteurs NJ Autos (13/12/2026) : 29 départements et 70 villes, tous confirmés
 * par le porteur de projet. Les pages de département listent leurs villes.
 */
export const sectors: Sector[] = [
  ...departmentSectors,
  ...cities78,
  ...citiesIdf,
  ...cities9177,
  ...citiesNormandie,
  ...citiesRayon,
];

/** Ordre d'affichage des départements : Île-de-France, Normandie, puis rayon de 200 km. */
const ORDER = ["78", "95", "92", "75", "93", "94", "91", "77", "27", "76", "14", "61", "50", "28", "60", "80", "45", "02", "41", "72", "62", "51", "89", "10", "59", "08", "53", "37", "18"];

export const departments = ORDER.map((code) => {
  const g = DEPARTMENT_GEO.find((d) => d.code === code)!;
  const s = departmentSectors.find((d) => d.department?.code === code)!;
  return { code, name: g.name, slug: g.slug, group: s.group, serviceConfirmed: true };
});
