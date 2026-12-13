import Link from "next/link";
import { pages } from "@/content/pages";
import { departments } from "@/content/sectors/data";
import { DEP_GROUPS } from "@/content/sectors/departments";
import { getSector, isSectorRenderable, sectorPath, visibleSectors } from "@/lib/publication";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink, Eyebrow, H2, Section } from "@/components/ui/primitives";
import { CoverageMap } from "@/components/sections/CoverageMap";
import { CallBand } from "@/components/sections/CallBand";
import { ArrowIcon, MapPinIcon } from "@/components/ui/icons";

const page = pages.zones;

export const metadata = buildMetadata({ path: page.path, title: page.title, description: page.description });

export default function ZonesPage() {
  const all = visibleSectors();
  const cities = all.filter((s) => s.kind === "city");
  const byDep = departments.map((d) => {
    const sector = getSector(d.slug);
    return {
      ...d,
      sector: sector && isSectorRenderable(sector) ? sector : null,
      cities: cities
        .filter((c) => c.department?.code === d.code)
        .sort((a, b) => (a.km ?? 0) - (b.km ?? 0)),
    };
  });

  return (
    <>
      <PageHero
        crumbs={[{ name: page.label, path: page.path }]}
        eyebrow="Île-de-France · Normandie · 200 km"
        title={page.h1}
        lead={
          <p>
            Depuis Les Mureaux (78), NJ Autos couvre les {departments.length} départements de sa zone : toute
            l&apos;Île-de-France, toute la Normandie et les départements situés à environ 200 km. {cities.length} villes
            ont leur page, et toutes les autres communes sont desservies sur simple demande.
          </p>
        }
        actions={<ButtonLink href="/enlevement-epave#demande">Demander un enlèvement</ButtonLink>}
      />

      <Section tone="ink" labelledBy="carte-title">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <Eyebrow tone="light">Carte des zones</Eyebrow>
            <H2 id="carte-title">Toute la zone, département par département</H2>
            <p className="mt-5 text-white/75">
              Touchez un département pour voir ses villes, ou un point pour ouvrir la page de la ville. Le cercle
              en pointillés jaunes marque environ 200 km autour des Mureaux.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-3">
              {[
                { k: "Départements", v: departments.length },
                { k: "Villes", v: cities.length },
                { k: "Service", v: "24h/24" },
              ].map((s) => (
                <div key={s.k} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-white/60">{s.k}</dt>
                  <dd className="mt-1 text-2xl font-bold text-lime sm:text-3xl">{s.v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-white/55">
              Enlèvement d&apos;épave gratuit pour un véhicule complet et accessible. Hors Île-de-France, interventions
              sur rendez-vous.
            </p>
          </div>
          <div className="reveal-zoom rounded-[2rem] border border-white/10 bg-white/[0.03] p-3 sm:p-6">
            <CoverageMap cities={cities} className="h-auto w-full" />
            <p className="mt-2 text-right text-[0.7rem] text-white/40">
              Fond de carte : svg-maps (V. Cazanave), licence CC BY 4.0.
            </p>
          </div>
        </div>
      </Section>

      {DEP_GROUPS.map((g, gi) => {
        const deps = byDep.filter((d) => d.group === g.id);
        return (
          <Section key={g.id} tone={gi % 2 === 0 ? "surface" : "paper"} labelledBy={`groupe-${g.id}`}>
            <div className="reveal max-w-3xl">
              <Eyebrow>{g.title}</Eyebrow>
              <H2 id={`groupe-${g.id}`}>
                {g.id === "idf"
                  ? "Épaviste en Île-de-France, département par département"
                  : g.id === "normandie"
                    ? "Enlèvement d'épave en Normandie"
                    : "Dans un rayon d'environ 200 km"}
              </H2>
              <p className="mt-4 text-lg text-ink-3">{g.lead}</p>
            </div>
            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {deps.map((d) => (
                <section
                  key={d.code}
                  id={`dep-${d.code}`}
                  aria-labelledby={`dep-${d.code}-title`}
                  className="reveal scroll-mt-28 overflow-hidden rounded-3xl border border-line bg-white"
                >
                  <header className="bg-ink-grid flex items-center gap-4 px-6 py-5 text-white">
                    <span className="flex h-12 w-14 shrink-0 items-center justify-center rounded-xl bg-brand text-lg font-bold text-white">
                      {d.code}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 id={`dep-${d.code}-title`} className="truncate text-lg font-semibold tracking-tight">
                        Épaviste {d.name}
                      </h3>
                      <p className="text-sm text-white/60">
                        {d.cities.length} ville{d.cities.length > 1 ? "s" : ""} avec une page dédiée
                      </p>
                    </div>
                    {d.sector ? (
                      <Link
                        href={sectorPath(d.sector)}
                        className="hidden shrink-0 rounded-full border border-white/25 px-3 py-1.5 text-sm font-semibold text-white transition hover:border-lime hover:text-lime sm:inline-flex"
                      >
                        Voir le {d.code}
                      </Link>
                    ) : null}
                  </header>
                  <ul className="divide-y divide-line">
                    {d.sector ? (
                      <li className="sm:hidden">
                        <Link href={sectorPath(d.sector)} className="flex items-center gap-3 px-6 py-3.5 font-semibold text-brand">
                          Tout le département {d.name}
                          <ArrowIcon className="h-4 w-4" />
                        </Link>
                      </li>
                    ) : null}
                    {d.cities.map((c) => (
                      <li key={c.slug}>
                        <Link
                          href={sectorPath(c)}
                          className="group flex items-center gap-3 px-6 py-3.5 transition-colors hover:bg-surface"
                        >
                          <MapPinIcon className="h-4 w-4 shrink-0 text-brand" />
                          <span className="min-w-0 flex-1">
                            <span className="text-ink-3">Épaviste </span>
                            <span className="font-semibold text-ink">{c.locative}</span>
                          </span>
                          <span className="hidden text-xs tabular-nums text-muted sm:inline">
                            {c.km ? `${c.km} km` : "Notre base"}
                          </span>
                          <ArrowIcon className="h-4 w-4 shrink-0 text-ink/30 transition group-hover:translate-x-0.5 group-hover:text-brand" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </Section>
        );
      })}

      <Section labelledBy="regles-title">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="reveal md:col-span-3">
            <Eyebrow>Notre fonctionnement</Eyebrow>
            <H2 id="regles-title">Comment se passe une intervention selon la distance</H2>
          </div>
          {[
            {
              t: "Île-de-France : 24h/24",
              d: "Enlèvement d'épave, dépannage et remorquage à toute heure, depuis notre base des Mureaux.",
            },
            {
              t: "Plus loin : sur rendez-vous",
              d: "En Normandie et jusqu'à environ 200 km, les déplacements sont planifiés et souvent regroupés par tournée.",
            },
            {
              t: "Pas d'agence fictive",
              d: "Une seule adresse : Les Mureaux. Les autres villes sont desservies, sans fausse agence locale.",
            },
          ].map((r) => (
            <div key={r.t} className="reveal card p-7">
              <h3 className="text-lg font-semibold tracking-tight">{r.t}</h3>
              <p className="mt-2 text-[0.95rem] text-ink-3">{r.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <CallBand placement="zones" />
    </>
  );
}
