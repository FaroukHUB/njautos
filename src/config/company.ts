/**
 * Informations de l'entreprise — SOURCE UNIQUE.
 *
 * Règle : une valeur inconnue reste `null`. Elle n'est jamais remplacée par une
 * valeur "plausible". Les composants affichent un texte neutre ou masquent le
 * bloc quand la donnée manque. La liste de ce qui bloque la publication est
 * calculée dans `src/lib/launch-readiness.ts`.
 */

export type VerifiedValue<T> = {
  value: T;
  /** D'où vient l'information (qui, quand). */
  source: string;
};

export type VhuSituation =
  /** L'entreprise exploite elle-même un centre VHU (statut à prouver). */
  | "own-centre"
  /** L'entreprise organise l'enlèvement et remet le véhicule à un centre VHU agréé
   *  (plusieurs centres selon le secteur, non nommés sur le site depuis le 24/11/2026). */
  | "partner-centre"
  /** Situation pas encore précisée. */
  | "to-define";

export interface PartnerCentre {
  /** Déclaration du porteur de projet : un partenariat existe avec un centre VHU agréé. */
  declared: VerifiedValue<boolean> | null;
  /** Raison sociale du centre partenaire. */
  name: string | null;
  /** Numéro d'agrément préfectoral / d'enregistrement ICPE du centre. */
  agrementNumber: string | null;
  /** Préfecture ayant délivré l'agrément / l'enregistrement. */
  issuingAuthority: string | null;
  /** Commune du centre (jamais présentée comme une implantation NJ Autos). */
  city: string | null;
}

export interface CompanyConfig {
  brandName: string;
  /** La marque est encore provisoire. */
  brandIsProvisional: boolean;
  legalName: string | null;
  legalForm: string | null;
  siret: string | null;
  vatNumber: string | null;
  registeredAddress: string | null;
  publicationDirector: string | null;
  phone: (VerifiedValue<string> & { e164: string }) | null;
  /** Numéro WhatsApp au format international sans "+" (ex. 33612345678). */
  whatsapp: VerifiedValue<string> | null;
  email: VerifiedValue<string> | null;
  /** Adresse d'accueil du public. `null` = pas d'adresse publiée. */
  publicAddress: string | null;
  openingHours: string | null;
  vhu: {
    situation: VhuSituation;
    situationSource: string;
    partner: PartnerCentre;
  };
  pickup: {
    /** Conditions de gratuité réellement appliquées. `null` = à confirmer au cas par cas. */
    freeConditions: string | null;
    /** Capacités logistiques confirmées (plateau, treuil, sous-sol…). */
    confirmedCapabilities: string[];
  };
  /** Hébergeur du site (mentions légales). */
  host: string | null;
  /** Preuves commerciales vérifiées (avis réels, interventions documentées…). Vide = bloc masqué. */
  proofs: { label: string; detail: string; source: string }[];
}

export const company: CompanyConfig = {
  brandName: "NJ Autos",
  brandIsProvisional: false,
  legalName: "Monsieur Khalil JERIDI (NJ Autos)",
  legalForm: "Entrepreneur individuel",
  siret: "890 453 582 00037",
  // Numéro intracommunautaire attribué, mais l'entreprise n'est pas soumise à la TVA
  // (déclaration du porteur de projet, 13/12/2026) : factures sans TVA.
  vatNumber: null,
  // Adresse affichée UNIQUEMENT dans les mentions légales (demande du 13/12/2026).
  registeredAddress: "54 route de Verneuil, 78130 Les Mureaux",
  publicationDirector: "Khalil JERIDI",
  phone: {
    value: "07 65 87 87 63",
    e164: "+33765878763",
    source: "Fourni par le porteur de projet, 13/12/2026",
  },
  whatsapp: null,
  email: {
    value: "contact@njautos.fr",
    source: "Fourni par le porteur de projet, 13/12/2026",
  },
  publicAddress: null,
  openingHours: "24h/24, 7j/7",
  vhu: {
    situation: "partner-centre",
    situationSource:
      "Déclaration du porteur de projet (13/12/2026) : véhicules remis à des centres VHU agréés, non nommés sur le site.",
    partner: {
      declared: {
        value: true,
        source: "Déclaration du porteur de projet, 13/12/2026",
      },
      name: null,
      agrementNumber: null,
      issuingAuthority: null,
      city: null,
    },
  },
  pickup: {
    freeConditions:
      "Enlèvement gratuit pour un véhicule complet (moteur, pot catalytique, batterie) et accessible dans des conditions normales.",
    confirmedCapabilities: ["Camion plateau", "Dépannage toutes marques", "Remorquage toutes distances"],
  },
  host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
  proofs: [],
};

/** Siège (Les Mureaux) : point de départ des distances affichées sur les pages locales. */
export const BASE = { city: "Les Mureaux", postalCode: "78130", lat: 48.9917, lon: 1.9131 } as const;

export function telHref(): string | null {
  return company.phone ? `tel:${company.phone.e164}` : null;
}

/** Lien du numéro affiché : WhatsApp s'il est configuré, sinon appel. */
export function contactHref(): string | null {
  return whatsappHref() ?? telHref();
}

export function whatsappHref(prefill?: string): string | null {
  if (!company.whatsapp) return null;
  const text = prefill ? `?text=${encodeURIComponent(prefill)}` : "";
  return `https://wa.me/${company.whatsapp.value}${text}`;
}
