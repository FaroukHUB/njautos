import Image from "next/image";
import Link from "next/link";
import { pages } from "@/content/pages";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Container, Eyebrow, H2, Notice, Section } from "@/components/ui/primitives";
import { PhoneBig } from "@/components/ui/PhoneBig";
import { FeatureList } from "@/components/ui/FeatureList";
import { Faq } from "@/components/ui/Faq";
import { AlertIcon, GearIcon, MapPinIcon, ShieldIcon, TruckIcon, PhoneIcon } from "@/components/ui/icons";
import { CallBand } from "@/components/sections/CallBand";
import { SectorList } from "@/components/sections/SectorList";
import { ContactForm } from "@/components/forms/RequestForms";

const page = pages.depannage;

export const metadata = buildMetadata({ path: page.path, title: page.title, description: page.description });

const pannes = [
  { title: "Batterie à plat", text: "La voiture ne démarre plus, les voyants s'allument à peine : démarrage avec booster sur place." },
  { title: "Crevaison", text: "Pas de roue de secours, écrou antivol perdu, jante abîmée : on remorque jusqu'au garage le plus proche ou celui de votre choix." },
  { title: "Panne moteur ou boîte", text: "Voyant moteur, fumée, bruit anormal, embrayage qui lâche : le véhicule est chargé et emmené au garage." },
  { title: "Accident", text: "Après un accrochage, si la voiture ne peut plus rouler : on la dégage et on la conduit où vous le souhaitez." },
  { title: "Panne d'essence ou erreur de carburant", text: "Gazole dans une essence ou l'inverse : ne démarrez surtout pas, on remorque le véhicule vers un garage." },
  { title: "Voiture bloquée", text: "Clés perdues, direction bloquée, frein de parking grippé : on étudie la solution avec vous au téléphone." },
];

const faq = [
  {
    q: "Êtes-vous vraiment disponibles la nuit ?",
    a: "Oui, NJ Autos répond 24h/24 et 7j/7, jours fériés compris. La nuit, le délai dépend surtout de la distance depuis Les Mureaux ; il vous est annoncé dès l'appel.",
  },
  {
    q: "Dépannez-vous sur l'autoroute ?",
    a: "Sur les autoroutes et certaines voies rapides, le dépannage est réservé à des dépanneurs agréés par le gestionnaire de la voie : utilisez les bornes d'appel orange. Une fois votre véhicule sorti de l'autoroute, nous pouvons le reprendre et le transporter où vous voulez.",
  },
  {
    q: "Combien coûte un dépannage ?",
    a: "Le prix dépend de la distance, de l'heure et de l'intervention. Il vous est annoncé au téléphone, avant le départ de la dépanneuse. Votre assurance ou votre assistance peut aussi prendre en charge tout ou partie du dépannage : vérifiez votre contrat.",
  },
  {
    q: "Dépannez-vous les utilitaires ?",
    a: "Oui, les véhicules légers : voitures, SUV, monospaces et utilitaires jusqu'au gabarit d'une camionnette. Pour un véhicule plus lourd, précisez le modèle au téléphone.",
  },
  {
    q: "Et si ma voiture n'est pas réparable ?",
    a: "On peut la remorquer chez vous, la racheter si elle garde une valeur, ou l'enlever gratuitement comme épave si elle est complète.",
    link: { href: "/enlevement-epave", label: "Enlèvement d'épave gratuit" },
  },
];

export default function DepannagePage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: page.label, path: page.path }]}
        eyebrow="24h/24 · 7j/7 · Île-de-France"
        title={page.h1}
        lead={
          <p>
            Voiture en panne au parking, sur le bord de la route ou devant chez vous : appelez NJ Autos, on vient
            avec la dépanneuse. Démarrage sur place quand c&apos;est possible, sinon remorquage vers le garage de
            votre choix. Toutes marques, voitures et utilitaires.
          </p>
        }
        actions={<PhoneBig placement="depannage-hero" size="lg" caption="Dépannage 24h/24" />}
      />

      <Section labelledBy="pannes-title">
        <Eyebrow>Pannes prises en charge</Eyebrow>
        <H2 id="pannes-title">Que faire quand la voiture vous lâche ?</H2>
        <p className="mt-4 max-w-2xl text-lg text-ink-3">
          Mettez-vous d&apos;abord en sécurité : feux de détresse, gilet, et éloignez-vous de la circulation. Ensuite,
          appelez en indiquant où vous êtes et ce qui se passe.
        </p>
        <div className="mt-10">
          <FeatureList
            columns={3}
            items={pannes.map((p, i) => ({ ...p, icon: [AlertIcon, GearIcon, GearIcon, ShieldIcon, AlertIcon, TruckIcon][i] }))}
          />
        </div>
      </Section>

      <Section tone="ink" labelledBy="deroule-title">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Eyebrow tone="light">Comment ça se passe</Eyebrow>
            <H2 id="deroule-title">Du coup de fil au garage</H2>
            <ol className="mt-8 space-y-3">
              {[
                "Vous appelez : on vous demande où vous êtes, le modèle de la voiture et ce qui s'est passé.",
                "On vous annonce le délai et le prix avant de partir.",
                "La dépanneuse arrive : on tente le dépannage sur place (batterie, roue…).",
                "Si ce n'est pas possible, le véhicule est chargé sur le plateau et conduit où vous le souhaitez.",
              ].map((t, i) => (
                <li key={t} className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-white/85">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime text-sm font-bold text-ink">
                    {i + 1}
                  </span>
                  {t}
                </li>
              ))}
            </ol>
          </div>
          <figure className="overflow-hidden rounded-3xl border border-white/10">
            <Image
              src="/images/interventions/bmw.webp"
              alt="SUV accidenté chargé sur la dépanneuse NJ Autos dans une rue de ville"
              width={1136}
              height={1600}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="bg-white/5 px-4 py-3 text-xs text-white/60">Intervention NJ Autos (photo réelle, plaque floutée).</figcaption>
          </figure>
        </div>
      </Section>

      <Section labelledBy="zone-title">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Où intervenons-nous ?</Eyebrow>
            <H2 id="zone-title">Dépannage dans toute l&apos;Île-de-France</H2>
            <p className="mt-4 text-ink-3">
              La dépanneuse part des Mureaux (78). Les Yvelines, le Val-d&apos;Oise et l&apos;ouest parisien sont
              les plus proches, mais nous intervenons dans les huit départements franciliens, et jusqu&apos;à
              Dreux, Vernon, Évreux ou Beauvais. Plus loin, nous assurons le remorquage longue distance sur
              rendez-vous.
            </p>
            <p className="mt-4 text-ink-3">
              Voir aussi :{" "}
              <Link href={pages.remorquage.path} className="font-semibold text-brand underline">
                remorquage toutes distances
              </Link>
              .
            </p>
          </div>
          <Notice title="Les bons réflexes en cas de panne">
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>Allumez les feux de détresse et enfilez le gilet avant de sortir.</li>
              <li>Placez le triangle si vous pouvez le faire sans danger.</li>
              <li>Sur voie rapide, attendez derrière la glissière, jamais dans la voiture.</li>
              <li>Notez un repère précis : sortie, numéro de rue, enseigne.</li>
            </ul>
          </Notice>
        </div>
        <div className="mt-10">
          <SectorList featuredOnly />
        </div>
      </Section>

      <Section tone="surface" labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow>Questions fréquentes</Eyebrow>
            <H2 id="faq-title">Dépannage : vos questions</H2>
            <div className="mt-6 flex items-center gap-2 text-ink-3">
              <PhoneIcon className="h-5 w-5 text-brand" />
              Le plus rapide reste d&apos;appeler.
            </div>
          </div>
          <Faq items={faq} />
        </div>
      </Section>

      <section id="demande" aria-labelledby="demande-title" className="scroll-mt-20 bg-paper py-14 sm:py-20">
        <Container className="max-w-3xl">
          <H2 id="demande-title" className="!mt-0">
            Pas urgent ? Écrivez-nous
          </H2>
          <p className="mb-6 mt-3 text-ink-3">
            Pour une panne en cours, appelez. Pour organiser un dépannage ou poser une question, utilisez ce
            formulaire : on vous rappelle.
          </p>
          <ContactForm pagePath={page.path} />
          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <MapPinIcon className="h-4 w-4" /> NJ Autos, Les Mureaux (78)
          </p>
        </Container>
      </section>

      <CallBand placement="depannage-bottom" title="En panne ? Appelez-nous, 24h/24" />
    </>
  );
}
