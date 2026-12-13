import { draftsVisible } from "@/config/env";
import { pages } from "@/content/pages";
import { hasPublishedPosts } from "@/lib/publication";

export interface NavItem {
  href: string;
  label: string;
}

export const showBlog = hasPublishedPosts() || draftsVisible;

export const mainNav: NavItem[] = [
  { href: pages.enlevement.path, label: "Épave gratuite" },
  { href: pages.depannage.path, label: "Dépannage" },
  { href: pages.remorquage.path, label: "Remorquage" },
  { href: pages.rachat.path, label: "Rachat" },
  { href: pages.rachatTaxi.path, label: "Taxis" },
  { href: pages.pros.path, label: "Pros" },
  { href: pages.zones.path, label: "Zones" },
  { href: pages.contact.path, label: "Contact" },
];


export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Services",
    items: [
      { href: pages.enlevement.path, label: "Enlèvement d'épave gratuit" },
      { href: pages.depannage.path, label: "Dépannage 24h/24" },
      { href: pages.remorquage.path, label: "Remorquage" },
      { href: pages.rachat.path, label: "Rachat de véhicule" },
      { href: pages.rachatTaxi.path, label: "Rachat de taxi" },
      { href: pages.centreVhu.path, label: "Centre VHU agréé" },
      { href: pages.pros.path, label: "Professionnels" },
    ],
  },
  {
    title: "Zones",
    items: [
      { href: "/zones-intervention/yvelines-78", label: "Épaviste Yvelines (78)" },
      { href: "/zones-intervention/val-d-oise-95", label: "Épaviste Val-d'Oise (95)" },
      { href: "/zones-intervention/paris-75", label: "Épaviste Paris (75)" },
      { href: "/zones-intervention/hauts-de-seine-92", label: "Épaviste Hauts-de-Seine (92)" },
      { href: "/zones-intervention/eure-27", label: "Épaviste Eure (27)" },
      { href: "/zones-intervention/les-mureaux", label: "Épaviste aux Mureaux" },
    ],
  },
  {
    title: "Informations",
    items: [
      { href: pages.zones.path, label: "Zones d'intervention" },
      ...(showBlog ? [{ href: pages.conseils.path, label: "Blog" }] : []),
      { href: pages.contact.path, label: "Contact" },
      { href: pages.mentions.path, label: "Mentions légales" },
      { href: pages.confidentialite.path, label: "Confidentialité" },
      { href: pages.conditions.path, label: "Conditions" },
    ],
  },
];
