import Image from "next/image";
import Link from "next/link";
import { pages } from "@/content/pages";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { Container, Eyebrow, H2, Section } from "@/components/ui/primitives";
import { PhoneBig } from "@/components/ui/PhoneBig";
import { FeatureList } from "@/components/ui/FeatureList";
import { Faq } from "@/components/ui/Faq";
import { BuildingIcon, CoinsIcon, MapPinIcon, TruckIcon } from "@/components/ui/icons";
import { CallBand } from "@/components/sections/CallBand";
import { SectorList } from "@/components/sections/SectorList";
import { ContactForm } from "@/components/forms/RequestForms";

const page = pages.remorquage;

export const metadata = buildMetadata({ path: page.path, title: page.title, description: page.description });

const usages = [
  { title: "Vers votre garage", text: "Voiture en panne ou accidentée emmenée chez le garagiste ou le carrossier de votre choix." },
  { title: "Vers votre domicile", text: "Véhicule récupéré après une panne loin de chez vous, ou sorti d'un garage." },
  { title: "Longue distance", text: "Rapatriement d'une voiture depuis la Normandie, la province ou vers l'Île-de-France." },
  { title: "Achat ou vente", text: "Voiture achetée qui ne roule pas, véhicule de collection, voiture sans contrôle technique valide." },
];

const faq = [
  {
    q: "Quels véhicules pouvez-vous remorquer ?",
    a: "Les véhicules légers : citadines, berlines, SUV, monospaces et utilitaires. Le transport se fait sur camion plateau, roues sanglées, sans faire rouler le véhicule.",
  },
  {
    q: "Remorquez-vous sur de longues distances ?",
    a: "Oui, toutes distances. Pour un long trajet, on fixe ensemble la date, le lieu de départ et d'arrivée. Le prix vous est annoncé avant de vous engager.",
  },
  {
    q: "Ma voiture est surbaissée : est-ce un problème ?",
    a: "Signalez-le : le chargement se fait avec des rampes adaptées pour ne pas abîmer le bas de caisse.",
  },
  {
    q: "Puis-je monter dans la dépanneuse ?",
    a: "Demandez-le au moment de l'appel : selon le trajet et la place disponible, un passager peut parfois être pris en cabine.",
  },
];

export default function RemorquagePage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: page.label, path: page.path }]}
        eyebrow="Camion plateau · Toutes distances"
        title={page.h1}
        lead={
          <p>
            NJ Autos transporte votre voiture, votre SUV ou votre utilitaire sur camion plateau, de porte à porte :
            vers un garage, chez vous, chez un acheteur ou vers un centre VHU. En Île-de-France 24h/24, et sur
            rendez-vous pour les longues distances.
          </p>
        }
        actions={<PhoneBig placement="remorquage-hero" size="lg" caption="Remorquage" />}
      />

      <Section labelledBy="usages-title">
        <Eyebrow>Pourquoi faire remorquer</Eyebrow>
        <H2 id="usages-title">Un remorquage pour chaque situation</H2>
        <div className="mt-10">
          <FeatureList columns={4} items={usages.map((u, i) => ({ ...u, icon: [BuildingIcon, MapPinIcon, TruckIcon, CoinsIcon][i] }))} />
        </div>
      </Section>

      <Section tone="surface" labelledBy="plateau-title">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <figure className="overflow-hidden rounded-3xl border border-line bg-white">
            <Image
              src="/images/interventions/volvo.webp"
              alt="SUV noir sanglé sur le plateau de la dépanneuse NJ Autos"
              width={900}
              height={1600}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="px-4 py-3 text-xs text-muted">Transport sur plateau (photo réelle, plaque floutée).</figcaption>
          </figure>
          <div>
            <Eyebrow>Sur plateau</Eyebrow>
            <H2 id="plateau-title">Votre véhicule ne roule pas pendant le trajet</H2>
            <p className="mt-4 text-lg text-ink-3">
              Le véhicule est chargé sur le plateau et sanglé par les roues. Il ne roule pas et ne s&apos;use pas
              pendant le transport : c&apos;est la solution la plus sûre pour une voiture en panne, accidentée,
              récente ou de collection.
            </p>
            <ul className="mt-6 space-y-2 text-ink-3">
              <li>• Chargement en douceur, y compris pour un véhicule bas.</li>
              <li>• Sangles sur les roues, sans point d&apos;appui sur la carrosserie.</li>
              <li>• Intervention en parking souterrain selon la hauteur disponible.</li>
            </ul>
            <p className="mt-6 text-ink-3">
              Véhicule irréparable ?{" "}
              <Link href={pages.enlevement.path} className="font-semibold text-brand underline">
                L&apos;enlèvement d&apos;épave est gratuit
              </Link>{" "}
              s&apos;il est complet. Encore de la valeur ?{" "}
              <Link href={pages.rachat.path} className="font-semibold text-brand underline">
                Demandez une étude de rachat
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      <Section labelledBy="zone-title">
        <Eyebrow>Zones</Eyebrow>
        <H2 id="zone-title">Remorquage en Île-de-France, en Normandie et au-delà</H2>
        <p className="mt-4 max-w-2xl text-ink-3">
          Départ des Mureaux (78). Toute l&apos;Île-de-France 24h/24 ; Normandie, Centre, Hauts-de-France et Grand Est
          sur rendez-vous, et plus loin sur demande.
        </p>
        <div className="mt-8">
          <SectorList featuredOnly />
        </div>
      </Section>

      <Section tone="surface" labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow>Questions fréquentes</Eyebrow>
            <H2 id="faq-title">Remorquage : vos questions</H2>
          </div>
          <Faq items={faq} />
        </div>
      </Section>

      <section id="demande" aria-labelledby="demande-title" className="scroll-mt-20 bg-paper py-14 sm:py-20">
        <Container className="max-w-3xl">
          <H2 id="demande-title" className="!mt-0">
            Organiser un remorquage
          </H2>
          <p className="mb-6 mt-3 text-ink-3">
            Indiquez le départ, l&apos;arrivée, le véhicule et la date souhaitée : on vous rappelle avec un prix.
          </p>
          <ContactForm pagePath={page.path} />
        </Container>
      </section>

      <CallBand placement="remorquage-bottom" title="Un véhicule à transporter ? Appelez-nous" />
    </>
  );
}
