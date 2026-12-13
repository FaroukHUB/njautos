import fs from "node:fs";
import path from "node:path";

/**
 * Photos du site. Pour en mettre une en place :
 * 1. déposer le fichier dans `public/` sous le nom indiqué (`.webp`, `.jpg`
 *    ou `.png`) ;
 * 2. compléter son texte alternatif (`alt`) ci-dessous ;
 * 3. reconstruire / pousser : le fichier est détecté au build.
 *
 * Sans fichier : le hero affiche un fond dégradé et une illustration ; les
 * autres emplacements affichent un cadre « photo à venir » en prévisualisation
 * et disparaissent en production (aucune image générique n'est inventée).
 *
 * N'utiliser que des photos réelles de l'entreprise ou des images
 * correctement licenciées, jamais présentées à tort comme des photos maison.
 */

export type PhotoSlot = "hero" | "enlevement" | "acces" | "rachat";

export const photos: Record<
  PhotoSlot,
  {
    file: string;
    alt: string;
    brief: string;
    /** true = image d'illustration (non prise par l'entreprise) : une mention discrète s'affiche. */
    illustrative: boolean;
  }
> = {
  hero: {
    file: "hero-desktop",
    alt: "Un dépanneur sangle une voiture accidentée sur le plateau d'une dépanneuse, dans une rue résidentielle au coucher du soleil",
    brief: "Dépanneuse plateau chargeant une voiture hors d'usage, format paysage large (≥ 1600 px).",
    // Image d'illustration générée (fournie par le porteur de projet, 13/12/2026).
    illustrative: true,
  },
  enlevement: {
    file: "images/interventions/kadjar",
    alt: "Un SUV bleu accidenté à l'arrière, chargé sur le plateau de la dépanneuse NJ Autos",
    illustrative: false,
    brief: "Un véhicule hors d'usage en cours de chargement sur un camion plateau (format 4:3).",
  },
  acces: {
    file: "images/interventions/vivaro",
    alt: "Un utilitaire blanc chargé sur la dépanneuse NJ Autos au pied d'une résidence",
    illustrative: false,
    brief: "Un véhicule immobilisé dans un parking ou une cour, avec son accès visible (format 4:3).",
  },
  rachat: {
    file: "images/interventions/volvo",
    alt: "Un SUV noir chargé sur le plateau de la dépanneuse NJ Autos",
    illustrative: false,
    brief: "Un véhicule d'occasion examiné en vue d'un rachat : état, compteur, dommages (format 4:3).",
  },

};

const EXTENSIONS = [".webp", ".jpg", ".jpeg", ".png"];

/** Chemin public de la photo si le fichier existe, sinon `null`. Lu au build. */
export function photoSrc(slot: PhotoSlot): string | null {
  for (const ext of EXTENSIONS) {
    const name = photos[slot].file + ext;
    if (fs.existsSync(path.join(process.cwd(), "public", name))) return `/${name}`;
  }
  return null;
}

/**
 * Hero : une image paysage pour ordinateur (`public/hero-desktop.*`) et une
 * image portrait pour mobile (`public/hero-mobile.*`, facultative : à défaut,
 * l'image ordinateur est recadrée).
 */
export const heroAlt = photos.hero.alt;

function findPublic(base: string): string | null {
  for (const ext of EXTENSIONS) {
    if (fs.existsSync(path.join(process.cwd(), "public", base + ext))) return `/${base}${ext}`;
  }
  return null;
}

export function heroImages(): { desktop: string; mobile: string | null } | null {
  const desktop = findPublic("hero-desktop");
  if (!desktop) return null;
  return { desktop, mobile: findPublic("hero-mobile") };
}

/** Photos réelles d'interventions NJ Autos (plaques floutées), utilisées sur les pages locales. */
export const INTERVENTION_PHOTOS = [
  { src: "/images/interventions/vivaro.webp", width: 1200, height: 1296, alt: "Utilitaire blanc chargé sur la dépanneuse NJ Autos au pied d'une résidence" },
  { src: "/images/interventions/kadjar.webp", width: 1166, height: 1600, alt: "SUV bleu accidenté à l'arrière, chargé sur le plateau de la dépanneuse NJ Autos" },
  { src: "/images/interventions/volvo.webp", width: 900, height: 1600, alt: "SUV noir sanglé sur le plateau de la dépanneuse NJ Autos" },
  { src: "/images/interventions/bmw.webp", width: 1136, height: 1600, alt: "SUV noir accidenté chargé sur la dépanneuse NJ Autos dans une rue de ville" },
] as const;

/** Photo d'intervention attribuée de façon stable à une page (selon son slug). */
export function interventionPhoto(slug: string) {
  let h = 0;
  for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return INTERVENTION_PHOTOS[h % INTERVENTION_PHOTOS.length];
}
