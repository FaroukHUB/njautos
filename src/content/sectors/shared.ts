import type { CityLocal, FaqItem, Sector } from "./types";
import { CITY_GEO, DEPARTMENT_GEO } from "./geo";

/** Statuts confirmés par le porteur de projet (13/12/2026) : toutes les zones sont desservies. */
export const CONFIRMED = {
  targeted: true,
  serviceConfirmed: true,
  contentVerified: true,
  publicationApproved: true,
} as const;

export const CITY_MISSING: string[] = [];

export function dep(code: string): { code: string; name: string } {
  const d = DEPARTMENT_GEO.find((x) => x.code === code);
  if (!d) throw new Error(`Département inconnu : ${code}`);
  return { code: d.code, name: d.name };
}

export function depSlug(code: string): string {
  const d = DEPARTMENT_GEO.find((x) => x.code === code);
  if (!d) throw new Error(`Département inconnu : ${code}`);
  return d.slug;
}

/** « du Val-d'Oise », « des Yvelines », « de l'Eure », « de Paris »… */
export function depOf(code: string): string {
  const special: Record<string, string> = {
    "75": "de Paris",
    "78": "des Yvelines",
    "92": "des Hauts-de-Seine",
    "08": "des Ardennes",
    "27": "de l'Eure",
    "28": "de l'Eure-et-Loir",
    "02": "de l'Aisne",
    "10": "de l'Aube",
    "37": "de l'Indre-et-Loire",
    "89": "de l'Yonne",
    "91": "de l'Essonne",
    "61": "de l'Orne",
    "18": "du Cher",
  };
  return special[code] ?? `du ${dep(code).name}`;
}

const STATUS_TEXT = {
  prefecture: "la préfecture",
  "sous-prefecture": "une sous-préfecture",
} as const;

function roundPop(n: number): string {
  const r = n >= 100000 ? Math.round(n / 1000) * 1000 : Math.round(n / 100) * 100;
  return r.toLocaleString("fr-FR");
}

export interface CityInput {
  slug: string;
  /** « aux Mureaux », « au Havre »… Par défaut « à <nom> ». */
  locative?: string;
  /** Description meta (≤ 160 caractères), propre à la ville. */
  description: string;
  /** Requêtes secondaires visées. */
  keywords: string[];
  lead: string;
  access: string[];
  /** Faits vérifiables supplémentaires. */
  facts?: { text: string; source: string }[];
  faq: FaqItem[];
  related: string[];
  local: CityLocal;
  featured?: boolean;
  askArrondissement?: boolean;
}

/** Trois formulations de titre, pour que les pages ne se ressemblent pas toutes. */
function titleFor(name: string, code: string, locative: string, k: number): { title: string; h1: string } {
  const variants = [
    { title: `Épaviste ${name} (${code}) : enlèvement gratuit`, h1: `Enlèvement d'épave gratuit ${locative}` },
    { title: `Enlèvement d'épave ${name} : gratuit, 24h/24`, h1: `Épaviste ${locative} : enlèvement gratuit 24h/24` },
    { title: `Épave ${locative} ? Enlèvement gratuit`, h1: `Faire enlever une épave ${locative}, gratuitement` },
  ];
  const v = variants[k % 3];
  // Le gabarit ajoute « | NJ Autos » : on garde le titre court.
  if (v.title.length > 50) return { title: `Épaviste ${name} : enlèvement gratuit`, h1: v.h1 };
  return v;
}

function nightFaq(name: string, locative: string, k: number): FaqItem {
  const items: FaqItem[] = [
    {
      q: `Pouvez-vous venir la nuit ou le week-end ${locative} ?`,
      a: `Oui. NJ Autos répond 24h/24 et 7j/7, jours fériés compris. Pour une panne ou un accident à ${name}, appelez directement ; pour une épave qui ne gêne personne, on convient ensemble d'un créneau qui vous arrange.`,
    },
    {
      q: `Combien de temps pour une intervention ${locative} ?`,
      a: `Cela dépend de l'heure, de la circulation et du planning de la dépanneuse au moment de l'appel. Le délai vous est annoncé au téléphone, avant que vous ne vous engagiez à quoi que ce soit.`,
    },
    {
      q: `Faut-il prendre rendez-vous longtemps à l'avance ${locative} ?`,
      a: `Non. Le service fonctionne 24h/24 : un appel suffit pour une urgence, et le formulaire permet de programmer un enlèvement d'épave sans attendre un jour ouvré.`,
    },
  ];
  return items[k % 3];
}

/**
 * Villes à plus de 100 km des Mureaux : en ligne, mais en noindex et hors sitemap
 * tant que leur contenu local n'est pas enrichi (décision du 14/12/2026, après la
 * Spam Update Google des 8-9 décembre). Retirer une ville de cette liste l'ouvre à Google.
 */
export const HOLD_INDEX = new Set([
  "troyes", "caen", "bourges", "tours", "blois", "orleans", "saint-lo", "reims", "laval",
  "lille", "alencon", "arras", "le-mans", "le-havre", "amiens", "auxerre", "saint-quentin", "charleville-mezieres",
]);

let cityIndex = 0;

export function city(i: CityInput): Sector {
  const g = CITY_GEO[i.slug];
  if (!g) throw new Error(`Ville absente de geo.ts : ${i.slug}`);
  const k = cityIndex++;
  const d = dep(g.dep);
  const locative = i.locative ?? `à ${g.name}`;
  const cps = g.postalCodes;
  const cpText = cps.length > 3 ? `${cps[0]} à ${cps[cps.length - 1]}` : cps.join(", ");
  const statusText = g.status ? STATUS_TEXT[g.status] : "une commune";
  const facts: { text: string; source: string }[] = [
    {
      text: `${g.name} (${cpText}) est ${statusText} ${depOf(g.dep)} (${g.dep}).`,
      source: "Découpage administratif officiel / La Poste",
    },
    {
      text: `Environ ${roundPop(g.population)} habitants (population légale).`,
      source: "INSEE, via le référentiel Etalab",
    },
  ];
  if (g.km > 0) {
    facts.push({
      text: `À environ ${g.km} km à vol d'oiseau des Mureaux (78), où est basée la dépanneuse NJ Autos.`,
      source: "Calcul à partir des coordonnées des communes",
    });
  }
  const t = titleFor(g.name, g.dep, locative, k);
  return {
    slug: i.slug,
    name: g.name,
    kind: "city",
    locative,
    department: d,
    postalCodes: cps,
    status: { ...CONFIRMED },
    seo: {
      title: t.title,
      description: i.description,
      h1: t.h1,
      intent: `Locale transactionnelle : faire enlever, dépanner ou remorquer un véhicule ${locative}`,
      primaryQuery: `enlèvement épave ${g.name}`,
      secondaryQueries: i.keywords,
    },
    lead: i.lead,
    accessTips: i.access,
    localFacts: [...facts, ...(i.facts ?? [])],
    faq: [...i.faq, nightFaq(g.name, locative, k)],
    form: { city: g.name, postalCode: cps.length === 1 ? cps[0] : undefined, askArrondissement: i.askArrondissement },
    missing: CITY_MISSING,
    related: [...i.related, depSlug(g.dep)],
    featured: i.featured,
    local: i.local,
    km: g.km,
    holdIndex: HOLD_INDEX.has(i.slug),
  };
}
