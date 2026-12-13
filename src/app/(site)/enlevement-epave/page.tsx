import Link from "next/link";
import { pages } from "@/content/pages";
import { freeOfChargeExplanation, sources } from "@/content/regulatory";
import { resolveFileLimits } from "@/lib/forms/files";
import { buildMetadata } from "@/lib/seo";
import { guideHref } from "@/lib/publication";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink, Container, Eyebrow, H2, Notice, Section } from "@/components/ui/primitives";
import { Faq } from "@/components/ui/Faq";
import { FeatureList } from "@/components/ui/FeatureList";
import { AlertIcon, GearIcon, MapPinIcon, TruckIcon } from "@/components/ui/icons";
import { RequestSteps } from "@/components/sections/RequestSteps";
import { DocumentsChecklist } from "@/components/sections/DocumentsChecklist";
import { SectorList } from "@/components/sections/SectorList";
import { CallBand } from "@/components/sections/CallBand";
import { PickupForm } from "@/components/forms/RequestForms";

const page = pages.enlevement;

export const metadata = buildMetadata({ path: page.path, title: page.title, description: page.description });

const situations = [
  { title: "Voiture en panne", text: "Moteur cassé, boîte morte, distribution lâchée : la réparation coûte plus cher que la voiture." },
  { title: "Voiture accidentée", text: "Après un choc, si vous gardez le véhicule (non cédé à l'assurance). Signalez toute opposition." },
  { title: "Voiture qui ne roule plus", text: "Immobilisée depuis des mois au parking ou au garage : pneus à plat, batterie morte, freins collés." },
  { title: "Utilitaire ou SUV", text: "Camionnette d'artisan, SUV, monospace : tous les véhicules légers passent sur notre plateau." },
];

const faq = [
  {
    q: "En combien de temps venez-vous ?",
    a: "En Île-de-France, nous travaillons 24h/24 : selon l'heure, la circulation et le planning, l'intervention peut se faire le jour même. Le délai vous est annoncé au téléphone. Plus loin, on convient d'une date ensemble.",
  },
  {
    q: "Dois-je être présent le jour de l'enlèvement ?",
    a: "Quelqu'un doit remettre les clés et les documents et donner accès au véhicule. Si ce n'est pas vous, dites-le : on organise la remise autrement.",
  },
  {
    q: "La voiture n'a plus de carte grise : que faire ?",
    a: "Une déclaration de perte (ou de vol, déposée au commissariat ou en gendarmerie) la remplace, avec un certificat de situation administrative récent.",
    link: { href: "/blog/documents-enlevement-epave", label: "La liste des documents" },
  },
  {
    q: "Faut-il envoyer une copie de la carte grise avec la demande ?",
    a: "Non. Le formulaire demande seulement si vous l'avez. Les documents sont remis le jour de l'enlèvement.",
  },
  {
    q: "Que devient le véhicule ?",
    a: "Il est remis à un centre VHU agréé, qui le dépollue, récupère les pièces réutilisables et recycle le reste. C'est lui qui délivre le certificat de destruction.",
  },
  {
    q: "Ma voiture est en sous-sol : pouvez-vous la sortir ?",
    a: "Très souvent. Donnez-nous la hauteur affichée à l'entrée du parking et le niveau : on vous dit avant de venir si la dépanneuse peut descendre ou si la voiture doit être remontée.",
  },
];

export default function EnlevementPage() {
  const limits = resolveFileLimits();
  const accessGuide = guideHref("enlevement-acces-difficile");
  return (
    <>
      <PageHero
        crumbs={[{ name: page.label, path: page.path }]}
        eyebrow="Île-de-France 24h/24 · Normandie · 200 km"
        title={page.h1}
        lead={
          <p>
            NJ Autos vient chercher votre épave gratuitement, où qu&apos;elle soit en Île-de-France : dans la rue,
            au fond d&apos;un parking ou dans un garage. Condition : le véhicule est complet (moteur, pot catalytique,
            batterie) et accessible. On vous confirme tout avant de venir.
          </p>
        }
        actions={<ButtonLink href="#demande">Demander mon enlèvement gratuit</ButtonLink>}
      />

      <Section labelledBy="situations-title">
        <Eyebrow>Véhicules enlevés</Eyebrow>
        <H2 id="situations-title">Quelles épaves enlevons-nous ?</H2>
        <div className="mt-10">
          <FeatureList items={situations.map((s, i) => ({ ...s, icon: [GearIcon, AlertIcon, TruckIcon, MapPinIcon][i] }))} columns={4} />
        </div>
        <p className="mt-6 text-sm text-muted">
          Un doute sur votre situation ? Appelez : on vous répond tout de suite, de jour comme de nuit.
        </p>
      </Section>

      <section id="demande" aria-labelledby="demande-title" className="scroll-mt-20 bg-surface py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-3xl border border-line bg-paper p-5 shadow-[0_30px_60px_-40px_rgb(11_19_16/0.35)] sm:p-9">
            <H2 id="demande-title" className="!mt-0 mb-6">
              Demande d&apos;enlèvement gratuit
            </H2>
            <PickupForm pagePath={page.path} limits={limits} />
          </div>
          <aside className="space-y-5 lg:pt-2">
            <Notice title="Ce que l'équipe confirme avant le rendez-vous">
              <ul className="mt-1 list-disc space-y-1 pl-5">
                <li>la faisabilité selon l&apos;accès et l&apos;état ;</li>
                <li>les conditions de l&apos;enlèvement (frais éventuels inclus) ;</li>
                <li>les documents à préparer selon votre situation ;</li>
                <li>la date et le créneau.</li>
              </ul>
            </Notice>
            <Notice tone="warn" title="Ce que la demande en ligne n'est pas">
              Ni un rendez-vous confirmé, ni une autorisation de destruction. Rien n&apos;est engagé
              sans votre accord.
            </Notice>
            {accessGuide ? (
              <p className="text-sm text-muted">
                Accès compliqué ?{" "}
                <Link href={accessGuide} className="underline">
                  Comment décrire un sous-sol ou un passage étroit
                </Link>
              </p>
            ) : null}
          </aside>
        </Container>
      </section>

      <Section tone="brand" labelledBy="gratuite-title">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow tone="light">Gratuité</Eyebrow>
            <H2 id="gratuite-title">Enlèvement d&apos;épave gratuit : les conditions</H2>
            <div className="prose-eco mt-4 text-white/90">
              {freeOfChargeExplanation.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-4 text-sm text-white/75">
              Sources :{" "}
              <a href={sources.f1468.url} className="underline" rel="noopener">
                Service-Public.fr
              </a>
              ,{" "}
              <a href={sources.ministere.url} className="underline" rel="noopener">
                ministère de la Transition écologique
              </a>
              .
            </p>
          </div>
          <div>
            <Eyebrow tone="light">Déroulement</Eyebrow>
            <H2>Les étapes</H2>
            <div className="mt-8">
              <RequestSteps
                tone="dark"
                columns={2}
                steps={[
                  { title: "Demande", text: "En ligne ou par téléphone." },
                  { title: "Vérification", text: "Accès, matériel, documents." },
                  { title: "Confirmation", text: "Conditions et date validées avec vous." },
                  { title: "Enlèvement", text: "Remise au centre VHU, certificat de destruction." },
                ]}
              />
            </div>
          </div>
        </div>
      </Section>

      <Section labelledBy="docs-title">
        <Eyebrow>Documents</Eyebrow>
        <H2 id="docs-title">Les documents à préparer</H2>
        <div className="mt-8">
          <DocumentsChecklist />
        </div>
      </Section>

      <CallBand placement="enlevement-mid" formHref="#demande" />

      <Section tone="mint" labelledBy="zones-title">
        <Eyebrow>Secteurs</Eyebrow>
        <H2 id="zones-title">Où intervenons-nous ?</H2>
        <p className="mt-3 max-w-2xl text-ink-3">
          Toute l&apos;Île-de-France 24h/24, la Normandie et les départements situés à environ 200 km des Mureaux
          sur rendez-vous. Indiquez votre commune dans la demande.
        </p>
        <div className="mt-6">
          <SectorList featuredOnly />
        </div>
      </Section>

      <Section labelledBy="faq-title">
        <H2 id="faq-title">Questions fréquentes sur l&apos;enlèvement</H2>
        <div className="mt-8">
          <Faq items={faq} />
        </div>
        <p className="mt-6 text-ink-3">
          Vous cherchez plutôt à vendre un véhicule qui a encore de la valeur ?{" "}
          <Link href={pages.rachat.path} className="font-semibold text-brand underline">
            Demandez une étude de rachat
          </Link>
          . Vous voulez comprendre le rôle du centre VHU ?{" "}
          <Link href={pages.centreVhu.path} className="font-semibold text-brand underline">
            Voir la prise en charge
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
