import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pages } from "@/content/pages";
import Image from "next/image";
import { sectors } from "@/content/sectors/data";
import { interventionPhoto } from "@/config/media";
import type { CityExtraSection, CityLocal, CitySectionKey, Sector } from "@/content/sectors/types";
import { resolveFileLimits } from "@/lib/forms/files";
import {
  getSector,
  guideHref,
  isSectorPublished,
  isSectorRenderable,
  sectorPath,
} from "@/lib/publication";
import { buildMetadata, type Crumb } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink, Container, Eyebrow, H2, Notice, Section } from "@/components/ui/primitives";
import { RichText } from "@/components/blog/RichText";
import { Faq } from "@/components/ui/Faq";
import { RequestSteps } from "@/components/sections/RequestSteps";
import { DocumentsChecklist } from "@/components/sections/DocumentsChecklist";
import { CallBand } from "@/components/sections/CallBand";
import { PickupForm } from "@/components/forms/RequestForms";
import { AlertIcon, ArrowIcon, CheckIcon, CoinsIcon, DocIcon, MapPinIcon, TruckIcon } from "@/components/ui/icons";
import { FeatureList } from "@/components/ui/FeatureList";

/** Toutes les pages de secteur sont pré-générées ; une page non rendable renvoie un vrai 404. */
export function generateStaticParams() {
  return sectors.map((s) => ({ secteur: s.slug }));
}

function resolve(slug: string): Sector {
  const sector = getSector(slug);
  if (!sector || !isSectorRenderable(sector)) notFound();
  return sector;
}

export async function generateMetadata({ params }: PageProps<"/zones-intervention/[secteur]">): Promise<Metadata> {
  const { secteur } = await params;
  const sector = getSector(secteur);
  if (!sector || !isSectorRenderable(sector)) return { title: "Page introuvable", robots: { index: false } };
  return buildMetadata({
    path: sectorPath(sector),
    title: sector.seo.title,
    description: sector.seo.description,
    absoluteTitle: false,
    draft: !isSectorPublished(sector.status),
    holdIndex: sector.holdIndex,
  });
}

const CONDITIONS_BEFORE = [
  "si l'enlèvement est faisable compte tenu de l'accès et de l'état du véhicule ;",
  "les éventuels frais de transport ou d'intervention, ou la gratuité lorsqu'elle s'applique ;",
  "les documents à préparer selon votre situation ;",
  "la date et le créneau proposés.",
];

export default async function SectorPage({ params }: PageProps<"/zones-intervention/[secteur]">) {
  const { secteur } = await params;
  const sector = resolve(secteur);

  const crumbs: Crumb[] = [{ name: pages.zones.label, path: pages.zones.path }];
  const depSector =
    sector.kind === "city" ? sectors.find((s) => s.kind === "department" && s.department?.code === sector.department?.code) : undefined;
  if (depSector && isSectorRenderable(depSector)) crumbs.push({ name: `${depSector.name} (${depSector.department?.code})`, path: sectorPath(depSector) });
  crumbs.push({ name: sector.name, path: sectorPath(sector) });

  const related = sector.related
    .map((slug) => getSector(slug))
    .filter((s): s is Sector => Boolean(s && isSectorRenderable(s)));
  const depCities =
    sector.kind === "department"
      ? sectors
          .filter((s) => s.kind === "city" && s.department?.code === sector.department?.code && isSectorRenderable(s))
          .sort((a, b) => (a.km ?? 0) - (b.km ?? 0))
      : [];

  return (
    <>

      <PageHero
        crumbs={crumbs}
        eyebrow={
          sector.kind === "department"
            ? `Département ${sector.department?.code} · ${(sector.km ?? 0) <= 60 ? "24h/24" : "sur rendez-vous"}`
            : sector.department
              ? `${sector.department.name} (${sector.department.code})${sector.km ? ` · ${sector.km} km des Mureaux` : " · Notre base"}`
              : "Zone"
        }
        title={sector.seo.h1}
        lead={<p>{sector.lead}</p>}
      />

      {sector.local ? (
        <CityBody sector={sector} local={sector.local} />
      ) : (
        <>
          <Section labelledBy="services-title">
            <Eyebrow>Ce que vous pouvez demander</Eyebrow>
            <H2 id="services-title">Nos services {sector.locative}</H2>
            <ServiceGrid locative={sector.locative} far={(sector.km ?? 0) > 100} />
            {!sector.status.serviceConfirmed ? (
              <p className="mt-6 text-sm text-muted">
                La disponibilité de chaque service sur ce secteur est confirmée lors de l&apos;étude de votre
                demande.
              </p>
            ) : null}
          </Section>

          <Section tone="mint" labelledBy="acces-title">
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <Eyebrow>Décrire le véhicule et son accès</Eyebrow>
                <H2 id="acces-title">Ce qui permet une réponse fiable</H2>
                <ul className="mt-6 space-y-3">
                  {sector.accessTips.map((t) => (
                    <li key={t} className="flex gap-3 rounded-2xl border border-line bg-white p-4">
                      <span aria-hidden="true" className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-brand" />
                      <span className="text-ink-3">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <Eyebrow>Avant le rendez-vous</Eyebrow>
                <H2>Ce qui vous est confirmé</H2>
                <ul className="prose-eco mt-4 text-ink-3">
                  {CONDITIONS_BEFORE.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
                <Notice tone="warn">
                  Un créneau souhaité n&apos;est pas un rendez-vous confirmé, et la demande en ligne
                  n&apos;autorise pas la destruction du véhicule.
                </Notice>
              </div>
            </div>
          </Section>

          {sector.depContent ? (
            <Section labelledBy="dep-content-title">
              <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
                <div className="reveal">
                  <Eyebrow>Le département</Eyebrow>
                  <H2 id="dep-content-title">{sector.depContent.title}</H2>
                  <div className="prose-eco mt-5 text-lg text-ink-3">
                    {sector.depContent.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {sector.depContent.roads ? <p className="mt-4 text-sm text-muted">{sector.depContent.roads}</p> : null}
                </div>
                <aside className="reveal">
                  <InterventionPhoto slug={sector.slug} />
                </aside>
              </div>
            </Section>
          ) : null}

          {depCities.length ? (
            <Section tone="mint" labelledBy="villes-title">
              <Eyebrow>Villes</Eyebrow>
              <H2 id="villes-title">Épaviste dans les villes {depOfLabel(sector)}</H2>
              <p className="mt-4 max-w-2xl text-ink-3">
                Chaque ville a sa page, avec ses conseils d&apos;accès et ses questions fréquentes. Votre commune
                n&apos;y figure pas ? Elle est desservie quand même : indiquez-la dans le formulaire.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {depCities.map((c) => (
                  <li key={c.slug}>
                    <Link href={sectorPath(c)} className="card group flex items-center gap-3 p-4">
                      <MapPinIcon className="h-5 w-5 shrink-0 text-brand" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold">Épaviste {c.locative}</span>
                        <span className="block text-sm text-muted">
                          {c.postalCodes[0]}
                          {c.km ? ` · ${c.km} km des Mureaux` : " · notre base"}
                        </span>
                      </span>
                      <ArrowIcon className="h-4 w-4 shrink-0 text-ink/30 transition group-hover:translate-x-0.5 group-hover:text-brand" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}

          <Section tone="ink" labelledBy="deroule-title">
            <Eyebrow tone="light">Déroulement</Eyebrow>
            <H2 id="deroule-title">De la demande au certificat de destruction</H2>
            <div className="mt-10">
              <RequestSteps tone="dark" />
            </div>
          </Section>

          <section id="demande" aria-labelledby="demande-title" className="scroll-mt-20 bg-surface py-14 sm:py-20">
            <Container className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
              <div className="rounded-3xl border border-line bg-paper p-5 shadow-[0_30px_60px_-40px_rgb(11_19_16/0.35)] sm:p-9">
                <H2 id="demande-title" className="!mt-0 mb-2">
                  Demande d&apos;enlèvement gratuit {sector.locative}
                </H2>
                <p className="mb-6 text-sm text-muted">
                  La commune est préremplie : modifiez-la si le véhicule se trouve ailleurs.
                </p>
                <PickupForm
                  pagePath={sectorPath(sector)}
                  sector={sector.slug}
                  defaultCity={sector.form.city}
                  defaultPostalCode={sector.form.postalCode}
                  askArrondissement={sector.form.askArrondissement}
                  limits={resolveFileLimits()}
                />
              </div>
              <aside className="space-y-5">
                {sector.localFacts.length ? (
                  <div className="card p-6">
                    <h3 className="font-bold">Repères pour ce secteur</h3>
                    <ul className="mt-3 space-y-3 text-[0.95rem]">
                      {sector.localFacts.map((f) => (
                        <li key={f.text}>
                          <p className="text-ink-3">{f.text}</p>
                          <p className="mt-0.5 text-xs text-muted">Source : {f.source}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </aside>
            </Container>
          </section>

          <Section labelledBy="docs-title">
            <Eyebrow>Documents</Eyebrow>
            <H2 id="docs-title">Documents et cas particuliers</H2>
            <div className="mt-8">
              <DocumentsChecklist />
            </div>
          </Section>

          {sector.faq.length ? (
            <Section tone="mint" labelledBy="faq-title">
              <H2 id="faq-title">Questions fréquentes {sector.locative}</H2>
              <div className="mt-8">
                <Faq items={sector.faq} />
              </div>
            </Section>
          ) : null}
        </>
      )}

      <Section labelledBy="liens-title">
        <H2 id="liens-title" className="text-2xl sm:text-3xl">
          Voir aussi
        </H2>
        <ul className="mt-5 flex flex-wrap gap-2.5">
          <li>
            <Link href={pages.zones.path} className="inline-flex rounded-full border border-line bg-white px-4 py-2 font-medium transition hover:-translate-y-0.5 hover:border-ink">
              Toutes les zones d&apos;intervention
            </Link>
          </li>
          {related.map((s) => (
            <li key={s.slug}>
              <Link href={sectorPath(s)} className="inline-flex rounded-full border border-line bg-white px-4 py-2 font-medium transition hover:-translate-y-0.5 hover:border-ink">
                {s.kind === "city" ? `Épaviste ${s.locative}` : `Épaviste ${s.name} (${s.department?.code})`}
              </Link>
            </li>
          ))}
          {[pages.enlevement, pages.depannage, pages.remorquage, pages.rachat].map((pg) => (
            <li key={pg.path}>
              <Link href={pg.path} className="inline-flex rounded-full border border-line bg-white px-4 py-2 font-medium transition hover:-translate-y-0.5 hover:border-ink">
                {pg.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href={pages.centreVhu.path} className="inline-flex rounded-full border border-line bg-white px-4 py-2 font-medium transition hover:-translate-y-0.5 hover:border-ink">
              Rôle du centre VHU
            </Link>
          </li>
        </ul>
      </Section>

      <CallBand placement={`secteur-${sector.slug}`} formHref="#demande" />
    </>
  );
}

function ServiceCard({
  href,
  icon: Icon,
  title,
  text,
}: {
  href: string;
  icon: (p: { className?: string }) => React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <li>
      <Link href={href} className="card group block h-full p-7">
        <span className="icon-tile draw">
          <Icon className="h-6 w-6" />
        </span>
        <h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3>
        <p className="mt-1.5 text-ink-3">{text}</p>
      </Link>
    </li>
  );
}

/** Les quatre services, avec ancre de lien propre à la zone. */
function ServiceGrid({ locative, far = false }: { locative: string; far?: boolean }) {
  return (
    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <ServiceCard
        href="#demande"
        icon={TruckIcon}
        title="Enlèvement d'épave gratuit"
        text={`Véhicule complet en panne, accidenté ou hors d'usage, enlevé ${locative} et remis à un centre VHU agréé.`}
      />
      <ServiceCard
        href={pages.depannage.path}
        icon={AlertIcon}
        title={far ? "Dépannage et transport" : "Dépannage 24h/24"}
        text={
          far
            ? "Ici, interventions sur rendez-vous : véhicule en panne récupéré et transporté. Urgences 24h/24 en Île-de-France."
            : "Batterie, démarrage, crevaison, panne sur la route : on vient, de jour comme de nuit."
        }
      />
      <ServiceCard
        href={pages.remorquage.path}
        icon={TruckIcon}
        title="Remorquage"
        text="Sur camion plateau, vers le garage de votre choix, votre domicile ou un centre VHU."
      />
      <ServiceCard
        href={pages.rachat.path}
        icon={CoinsIcon}
        title="Rachat de véhicule"
        text="Voiture en panne, accidentée ou taxi en fin de carrière : offre après étude."
      />
    </ul>
  );
}

/** Photo réelle d'une intervention NJ Autos (plaques floutées). */
function InterventionPhoto({ slug }: { slug: string }) {
  const ph = interventionPhoto(slug);
  return (
    <figure className="overflow-hidden rounded-3xl border border-line bg-surface">
      <Image src={ph.src} alt={ph.alt} width={ph.width} height={ph.height} sizes="(min-width: 1024px) 30vw, 100vw" className="aspect-[4/5] w-full object-cover" />
      <figcaption className="px-4 py-3 text-xs text-muted">Intervention NJ Autos (photo réelle, plaque floutée).</figcaption>
    </figure>
  );
}

function depOfLabel(sector: Sector): string {
  const l = sector.locative;
  if (l.startsWith("dans les ")) return "des " + l.slice(9);
  if (l.startsWith("dans le ")) return "du " + l.slice(8);
  if (l.startsWith("dans la ")) return "de la " + l.slice(8);
  if (l.startsWith("dans l'")) return "de l'" + l.slice(7);
  if (l.startsWith("en ")) return "de " + l.slice(3);
  if (l.startsWith("à ")) return "de " + l.slice(2);
  return l;
}

/**
 * Corps d'une page de ville : contenu propre à la commune (article, situations,
 * conseils, FAQ) et ordre des sections variable selon la ville, pour que les
 * pages locales ne soient pas des copies les unes des autres. Les informations
 * communes (étapes, documents) sont résumées et renvoient aux pages dédiées.
 */
function CityBody({ sector, local }: { sector: Sector; local: CityLocal }) {
  const v = local.variant;
  const name = sector.name;

  const guide = (tone: "paper" | "surface") => (
    <Section key="guide" tone={tone} labelledBy="guide-title">
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="reveal">
          <Eyebrow>{["Bon à savoir", "Notre éclairage", "Le contexte local"][v - 1]}</Eyebrow>
          <H2 id="guide-title">{local.guide.title}</H2>
          <div className="prose-eco mt-5 text-lg text-ink-3">
            {local.guide.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <aside className="reveal space-y-4 lg:pt-16">
          <div className="card p-6">
            <p className="flex items-center gap-2 font-semibold">
              <MapPinIcon className="h-5 w-5 text-brand" />
              {name} en bref
            </p>
            <ul className="mt-3 space-y-3 text-[0.95rem]">
              {sector.localFacts.map((f) => (
                <li key={f.text}>
                  <p className="text-ink-3">{f.text}</p>
                  <p className="mt-0.5 text-xs text-muted">Source : {f.source}</p>
                </li>
              ))}
            </ul>
          </div>
          {local.nearby.length ? (
            <div className="card-dark bg-ink p-6 text-white">
              <p className="font-semibold">Communes voisines également desservies</p>
              <p className="mt-2 text-[0.95rem] text-white/75">
                {local.nearby.map((n, k) => {
                  const target = sectors.find((s) => s.kind === "city" && s.name === n);
                  return (
                    <span key={n}>
                      {k ? " · " : null}
                      {target ? (
                        <Link href={sectorPath(target)} className="font-semibold text-lime underline">
                          {n}
                        </Link>
                      ) : (
                        n
                      )}
                    </span>
                  );
                })}
                . Indiquez toujours la commune et le code postal exacts du véhicule.
              </p>
            </div>
          ) : null}
          <InterventionPhoto slug={sector.slug} />
        </aside>
      </div>
    </Section>
  );

  const situations = (tone: "paper" | "surface") => (
    <Section key="situations" tone={tone} labelledBy="situations-title">
      <div className="reveal">
        <Eyebrow>{["Cas fréquents", "Situations locales", "Exemples concrets"][v - 1]}</Eyebrow>
        <H2 id="situations-title">{local.situations.title}</H2>
      </div>
      <div className="mt-10">
        <FeatureList
          columns={3}
          items={local.situations.items.map((it, i) => ({
            ...it,
            icon: [[TruckIcon, AlertIcon, DocIcon], [AlertIcon, DocIcon, TruckIcon], [DocIcon, TruckIcon, AlertIcon]][v - 1][i],
          }))}
        />
      </div>
    </Section>
  );

  const access = (tone: "paper" | "surface") => (
    <Section key="access" tone={tone} labelledBy="acces-title">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="reveal">
          <Eyebrow>Décrire le véhicule et son accès</Eyebrow>
          <H2 id="acces-title">
            {[`Ce qui permet une réponse fiable ${sector.locative}`, `Les détails qui comptent ${sector.locative}`, `Avant d'écrire : l'accès ${sector.locative}`][v - 1]}
          </H2>
          <ul className="mt-6 space-y-3">
            {sector.accessTips.map((t) => (
              <li key={t} className="flex gap-3 rounded-2xl border border-line bg-white p-4">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                  <CheckIcon className="h-3 w-3" />
                </span>
                <span className="text-ink-3">{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal card-dark bg-ink-grid self-start p-7 text-white">
          <p className="text-lg font-semibold">Confirmé avec vous avant le rendez-vous</p>
          <p className="mt-3 text-white/75">
            Faisabilité, conditions (gratuité pour un véhicule complet et accessible), documents et date : rien
            n&apos;est engagé sans votre accord, et la demande en ligne n&apos;autorise pas la destruction.
          </p>
          <p className="mt-4 text-sm text-white/60">
            Déroulement complet :{" "}
            <Link href={pages.enlevement.path} className="font-semibold text-lime underline">
              enlèvement d&apos;épave
            </Link>{" "}
            · documents :{" "}
            <Link href={`${pages.centreVhu.path}#docs-title`} className="font-semibold text-lime underline">
              ce qu&apos;il faut préparer
            </Link>
          </p>
        </div>
      </div>
    </Section>
  );

  const form = (
    <section
      key="form"
      id="demande"
      aria-labelledby="demande-title"
      className="scroll-mt-20 bg-surface py-16 sm:py-24"
    >
      <Container className={local.hideFormAside ? "" : "grid gap-10 lg:grid-cols-[1.5fr_1fr]"}>
        <div
          className={`rounded-3xl border border-line bg-paper p-5 shadow-[0_30px_60px_-40px_rgb(11_19_16/0.35)] sm:p-9${
            local.hideFormAside ? " mx-auto max-w-3xl" : ""
          }`}
        >
          <H2 id="demande-title" className="!mt-0 mb-2">
            {[`Demande d'enlèvement ${sector.locative}`, `Votre demande pour ${name}`, `Faire enlever un véhicule ${sector.locative}`][v - 1]}
          </H2>
          <p className="mb-6 text-sm text-muted">
            La commune est préremplie : modifiez-la si le véhicule se trouve ailleurs.
          </p>
          <PickupForm
            pagePath={sectorPath(sector)}
            sector={sector.slug}
            defaultCity={sector.form.city}
            defaultPostalCode={sector.form.postalCode}
            askArrondissement={sector.form.askArrondissement}
            limits={resolveFileLimits()}
          />
        </div>
        {local.hideFormAside ? null : (
          <aside className="space-y-4 lg:pt-2">
            <div className="card p-6">
              <span className="icon-tile draw h-10 w-10">
                <CoinsIcon className="h-5 w-5" />
              </span>
              <p className="mt-4 font-semibold">En panne maintenant, ou un véhicule à vendre ?</p>
              <p className="mt-1.5 text-[0.95rem] text-ink-3">
                Ce formulaire concerne l&apos;enlèvement. Pour une panne, appelez directement : nous répondons
                24h/24. Pour une étude de rachat, utilisez le formulaire dédié.
              </p>
              <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
                <Link href={pages.rachatTaxi.path} className="text-brand underline">
                  Rachat de taxi
                </Link>
                <Link href={pages.rachat.path} className="inline-flex items-center gap-1 text-brand underline">
                  <CoinsIcon className="h-4 w-4" />
                  Étude de rachat
                </Link>
              </p>
            </div>
          </aside>
        )}
      </Container>
    </section>
  );

  const extra = (s: CityExtraSection, tone: "paper" | "surface") => {
    const links = (s.links ?? []).flatMap((l) => {
      const href = guideHref(l.guide);
      return href ? [{ label: l.label, href: l.anchor ? `${href}#${l.anchor}` : href }] : [];
    });
    return (
      <Section key={`extra:${s.id}`} tone={tone} labelledBy={`${s.id}-title`}>
        <div className="reveal max-w-3xl">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <H2 id={`${s.id}-title`}>{s.title}</H2>
          {s.paragraphs?.length ? (
            <div className="prose-eco mt-5 text-lg text-ink-3">
              {s.paragraphs.map((p) => (
                <p key={p}>
                  <RichText text={p} />
                </p>
              ))}
            </div>
          ) : null}
        </div>
        {s.blocks?.length ? (
          <div className={`mt-8 grid gap-4 ${s.blocks.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
            {s.blocks.map((b) => (
              <div key={b.title} className="reveal card p-6">
                <h3 className="text-lg font-semibold tracking-tight">{b.title}</h3>
                <div className="prose-eco text-[0.95rem] text-ink-3">
                  {b.paragraphs?.map((p) => (
                    <p key={p}>
                      <RichText text={p} />
                    </p>
                  ))}
                  {b.list?.length ? (
                    <ul>
                      {b.list.map((li) => (
                        <li key={li}>
                          <RichText text={li} />
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        ) : null}
        {links.length || s.sources ? (
          <div className="prose-eco mt-6 max-w-3xl text-sm text-ink-3">
            {links.length ? (
              <p>
                Pour aller plus loin :{" "}
                {links.map((l, k) => (
                  <span key={l.href}>
                    {k ? " · " : null}
                    <Link href={l.href}>{l.label}</Link>
                  </span>
                ))}
              </p>
            ) : null}
            {s.sources ? (
              <p className="text-muted">
                <RichText text={s.sources} />
              </p>
            ) : null}
          </div>
        ) : null}
        {s.formCta ? (
          <div className="mt-8">
            <ButtonLink href="#demande">{s.formCta}</ButtonLink>
          </div>
        ) : null}
      </Section>
    );
  };

  const services = (tone: "paper" | "surface") => (
    <Section key="services" tone={tone} labelledBy="services-title">
      <div className="reveal max-w-3xl">
        <Eyebrow>{["Nos services", "Ce que l'on fait pour vous", "Quatre services, 24h/24"][v - 1]}</Eyebrow>
        <H2 id="services-title">
          {[`Épave, panne ou remorquage ${sector.locative}`, `Tout ce que NJ Autos fait ${sector.locative}`, `Quel service ${sector.locative} ?`][v - 1]}
        </H2>
      </div>
      <ServiceGrid locative={sector.locative} far={(sector.km ?? 0) > 100} />
    </Section>
  );

  const faq = (tone: "paper" | "surface") =>
    sector.faq.length ? (
      <Section key="faq" tone={tone} labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="reveal">
            <Eyebrow>Questions fréquentes</Eyebrow>
            <H2 id="faq-title">
              {[`Vos questions ${sector.locative}`, `On nous demande souvent ${sector.locative}`, `Questions fréquentes ${sector.locative}`][v - 1]}
            </H2>
          </div>
          <div className="reveal">
            <Faq items={sector.faq} />
          </div>
        </div>
      </Section>
    ) : null;

  const order: CitySectionKey[] = local.order ?? {
    1: ["guide", "services", "situations", "access", "form", "faq"] as CitySectionKey[],
    2: ["services", "situations", "form", "guide", "access", "faq"] as CitySectionKey[],
    3: ["access", "guide", "form", "services", "situations", "faq"] as CitySectionKey[],
  }[v];

  // Ordre explicite : le fond alterne aussi autour du formulaire (fond « surface »).
  const tones = order.reduce<("paper" | "surface")[]>((acc, key, k) => {
    const prev = k ? acc[k - 1] : "surface";
    acc.push(key === "form" ? "surface" : prev === "paper" ? "surface" : "paper");
    return acc;
  }, []);

  let i = 0;
  return (
    <>
      {order.map((key, k) => {
        if (key === "form") return form;
        const tone = local.order ? tones[k] : i++ % 2 === 0 ? "paper" : "surface";
        if (key.startsWith("extra:")) {
          const s = local.extraSections?.find((x) => `extra:${x.id}` === key);
          return s ? extra(s, tone) : null;
        }
        if (key === "guide") return guide(tone);
        if (key === "situations") return situations(tone);
        if (key === "access") return access(tone);
        if (key === "services") return services(tone);
        return faq(tone);
      })}
    </>
  );
}
