import Link from "next/link";
import { company } from "@/config/company";
import { pages } from "@/content/pages";
import { sources } from "@/content/regulatory";
import {
  buybackInfo,
  freeConditions,
  homeFaq,
  proUses,
  roles,
  situations,
  steps,
  taxiCases,
  toVerify,
} from "@/content/home";
import { buildMetadata, localBusinessJsonLd } from "@/lib/seo";
import { guideHref, visiblePosts, visibleSectors } from "@/lib/publication";
import { PostCard } from "@/components/blog/PostCard";
import { PhoneBig } from "@/components/ui/PhoneBig";
import { ButtonLink, Eyebrow, H2, JsonLd, Section } from "@/components/ui/primitives";
import {
  AlertIcon,
  BuildingIcon,
  CheckIcon,
  CoinsIcon,
  DocIcon,
  GearIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldIcon,
  TruckIcon,
} from "@/components/ui/icons";
import { FeatureList } from "@/components/ui/FeatureList";
import { Faq } from "@/components/ui/Faq";
import { Photo, hasPhotoBlock } from "@/components/ui/Photo";
import { HeroHome } from "@/components/sections/HeroHome";
import { CoverageMap } from "@/components/sections/CoverageMap";
import { INTERVENTION_PHOTOS } from "@/config/media";
import Image from "next/image";
import { VehicleCheck } from "@/components/sections/VehicleCheck";
import { SectorList } from "@/components/sections/SectorList";
import { CallBand } from "@/components/sections/CallBand";
import { RequestSteps } from "@/components/sections/RequestSteps";
import { Marquee } from "@/components/sections/Marquee";

const page = pages.home;

export const metadata = buildMetadata({
  path: page.path,
  title: page.title,
  description: page.description,
  absoluteTitle: true,
});

export default function HomePage() {
  const latestPosts = visiblePosts().slice(0, 3);
  const accessGuide = guideHref("enlevement-acces-difficile");
  const docsGuide = guideHref("documents-enlevement-epave");
  const cities = visibleSectors().filter((s) => s.kind === "city");

  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      {/* A. Hero */}
      <HeroHome />

      <Marquee
        items={[
          "Enlèvement d'épave gratuit",
          "Dépannage 24h/24",
          "Remorquage toutes distances",
          "Rachat de taxis",
          "Centre VHU agréé",
          "Toute l'Île-de-France",
          "Normandie et 200 km",
        ]}
      />

      {/* Services */}
      <Section labelledBy="services-title">
        <div className="reveal max-w-3xl">
          <Eyebrow>Nos services</Eyebrow>
          <H2 id="services-title">Épave, panne, transport ou vente : un seul numéro</H2>
          <p className="mt-5 text-lg text-ink-3">
            NJ Autos est une entreprise de dépannage installée aux Mureaux, dans les Yvelines. Une dépanneuse plateau,
            un numéro joignable jour et nuit, et quatre services.
          </p>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: pages.enlevement.path, icon: TruckIcon, title: "Enlèvement d'épave", text: "Gratuit pour un véhicule complet. Remis à un centre VHU agréé qui délivre le certificat de destruction." },
            { href: pages.depannage.path, icon: AlertIcon, title: "Dépannage 24h/24", text: "Batterie, démarrage, crevaison, panne ou accident : on vient vous chercher, même la nuit." },
            { href: pages.remorquage.path, icon: MapPinIcon, title: "Remorquage", text: "Voiture, SUV ou utilitaire sur plateau, vers le garage de votre choix, toutes distances." },
            { href: pages.rachat.path, icon: CoinsIcon, title: "Rachat de véhicule", text: "Voiture en panne, accidentée, taxi à fort kilométrage : offre après étude." },
          ].map((s) => (
            <li key={s.href} className="reveal">
              <Link href={s.href} className="card group block h-full p-7">
                <span className="icon-tile draw">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold tracking-tight">{s.title}</h3>
                <p className="mt-1.5 text-ink-3">{s.text}</p>
                <span className="mt-4 inline-flex items-center gap-1 font-semibold text-brand">En savoir plus →</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* B + E. Rôle de NJ Autos et déroulement */}
      <Section labelledBy="role-title">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal">
            <Eyebrow>Qui fait quoi</Eyebrow>
            <H2 id="role-title">Un seul interlocuteur, de l&apos;appel au certificat de destruction</H2>
            <p className="mt-5 text-lg leading-relaxed text-ink-3">
              Faire enlever une épave soulève toujours les mêmes questions : est-ce faisable chez moi, est-ce
              gratuit, quels papiers, et qui détruit le véhicule ? NJ Autos y répond{" "}
              <strong className="text-ink">avant</strong> le déplacement, puis vient chercher le véhicule avec sa
              dépanneuse. La destruction elle-même relève d&apos;un centre VHU agréé.
            </p>
            <p className="mt-4 text-ink-3">
              Vous savez à chaque étape ce qui se passe ensuite : on vous confirme les conditions et
              l&apos;heure de passage, et on vous indique les documents à remettre.{" "}
              <Link href={pages.centreVhu.path} className="font-semibold text-brand underline underline-offset-4">
                Comprendre le rôle du centre VHU
              </Link>
            </p>
          </div>
          <div className="reveal-zoom relative">
            <Photo slot="enlevement" />
            <div className="float absolute -bottom-6 left-4 hidden items-center gap-3 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-[0_20px_40px_-20px_rgb(11_19_16/0.45)] backdrop-blur sm:flex">
              <span className="icon-tile draw h-10 w-10">
                <ShieldIcon className="h-5 w-5" />
              </span>
              <span className="text-sm leading-tight">
                <span className="block font-semibold">Centre VHU agréé</span>
                <span className="text-muted">Certificat de destruction</span>
              </span>
            </div>
          </div>
        </div>

        <ul className="mt-16 grid gap-4 md:grid-cols-2">
          {roles.map((r, i) => {
            const Icon = i === 0 ? PhoneIcon : ShieldIcon;
            return (
              <li key={r.who} className={`reveal ${i === 0 ? "card" : "card-dark bg-ink text-white"} p-7`}>
                <span className="icon-tile draw">
                  <Icon className="h-6 w-6" />
                </span>
                <p className={`mt-5 text-xs font-semibold uppercase tracking-[0.16em] ${i === 0 ? "text-brand" : "text-lime"}`}>
                  {r.who}
                </p>
                <h3 className="mt-1.5 text-xl font-semibold tracking-tight">{r.title}</h3>
                <ul className={`mt-4 space-y-2.5 text-[0.95rem] ${i === 0 ? "text-ink-3" : "text-white/75"}`}>
                  {r.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <CheckIcon className={`mt-0.5 h-4 w-4 shrink-0 ${i === 0 ? "text-brand" : "text-lime"}`} />
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>

        <div className="mt-24">
          <div className="reveal flex flex-wrap items-end justify-between gap-4">
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">Votre enlèvement d&apos;épave en 4 étapes</h3>
            <ButtonLink href="/enlevement-epave#demande" variant="secondary">
              Commencer ma demande
            </ButtonLink>
          </div>
          <div className="mt-8">
            <RequestSteps steps={steps} />
          </div>
          <p className="mt-6 text-sm text-muted">
            La demande en ligne n&apos;est ni un rendez-vous confirmé ni une autorisation de destruction.
            {docsGuide ? (
              <>
                {" "}
                <Link href={docsGuide} className="font-semibold text-brand underline">
                  Préparer les documents de remise
                </Link>
              </>
            ) : null}
          </p>
        </div>
      </Section>

      {/* C. Situations de véhicules */}
      <Section tone="surface" labelledBy="situations-title">
        <div className={hasPhotoBlock("acces") ? "grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]" : ""}>
          <div className="reveal">
            <Eyebrow>Véhicules hors d&apos;usage</Eyebrow>
            <H2 id="situations-title">Quels véhicules faire enlever, et quoi nous indiquer</H2>
            <p className="mt-5 max-w-3xl text-lg text-ink-3">
              Chaque situation demande des informations différentes. Plus la description est précise, plus la
              réponse est fiable. Une photo de l&apos;accès est souvent aussi utile qu&apos;une photo du
              véhicule : elle montre si un camion plateau peut approcher.
            </p>
          </div>
          <Photo slot="acces" className="reveal-zoom" />
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {situations.map((s, i) => {
            const Icon = [GearIcon, AlertIcon, TruckIcon, MapPinIcon][i] ?? CheckIcon;
            return (
              <li key={s.title} className="reveal card p-7">
                <div className="flex items-start gap-4">
                  <span className="icon-tile draw">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold leading-snug tracking-tight">{s.title}</h3>
                    <p className="mt-1.5 text-[0.95rem] text-ink-3">{s.text}</p>
                  </div>
                </div>
                <dl className="mt-5 grid gap-3 text-[0.92rem] sm:grid-cols-2">
                  <div className="rounded-xl bg-surface p-4">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">À indiquer</dt>
                    <dd className="mt-1 text-ink-2">{s.provide}</dd>
                  </div>
                  <div className="rounded-xl bg-brand-soft p-4">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-brand">Ce que l&apos;équipe vérifie</dt>
                    <dd className="mt-1 text-ink-2">{s.check}</dd>
                  </div>
                </dl>
              </li>
            );
          })}
        </ul>

        <div className="mt-16">
          <h3 className="reveal text-xl font-bold tracking-tight sm:text-2xl">Cas à vérifier avant tout rendez-vous</h3>
          <div className="mt-6">
            <FeatureList
              items={toVerify.map((t, i) => ({ ...t, icon: [AlertIcon, TruckIcon, DocIcon][i] }))}
              columns={3}
              headingLevel={4}
            />
          </div>
          {accessGuide ? (
            <p className="mt-6 text-sm">
              <Link href={accessGuide} className="font-semibold text-brand underline underline-offset-4">
                Comment décrire un sous-sol ou un accès difficile
              </Link>
            </p>
          ) : null}
        </div>
      </Section>

      {/* D. Gratuité et conditions */}
      <Section tone="brand" labelledBy="gratuite-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="reveal">
            <Eyebrow tone="light">Gratuité</Eyebrow>
            <H2 id="gratuite-title">
              Enlèvement d&apos;épave <span className="text-glow">gratuit</span> : à quelles conditions ?
            </H2>
            <p className="mt-5 text-lg text-white/80">
              L&apos;enlèvement est <strong className="text-white">gratuit</strong> lorsque les quatre conditions
              ci-contre sont réunies. Si l&apos;une d&apos;elles ne l&apos;est pas, la demande est étudiée et les
              conditions vous sont annoncées avant le rendez-vous : vous restez libre de ne pas donner suite.
            </p>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5 text-[0.95rem] leading-relaxed text-white/75 backdrop-blur">
              <p className="font-semibold text-white">Remise au centre et collecte : deux choses différentes</p>
              <p className="mt-2">
                La remise d&apos;un véhicule complet à un centre VHU est gratuite pour son détenteur. Depuis
                2024, la filière des constructeurs organise aussi une collecte sans frais des véhicules
                complets selon ses propres conditions. Notre enlèvement, lui, suit les conditions décrites ici.
              </p>
              <p className="mt-2 text-sm">
                Sources :{" "}
                <a href={sources.f1468.url} className="underline" rel="noopener">
                  Service-Public.fr
                </a>
                ,{" "}
                <a href={sources.ministere.url} className="underline" rel="noopener">
                  ministère de la Transition écologique
                </a>
              </p>
            </div>
          </div>
          <FeatureList items={freeConditions} numbered tone="dark" />
        </div>
      </Section>

      {/* E (suite). Questionnaire */}
      <Section tone="surface" labelledBy="check-title">
        <div className="reveal">
          <Eyebrow>Avant le déplacement</Eyebrow>
          <H2 id="check-title">Préparez votre demande en 5 questions</H2>
          <p className="mt-5 max-w-2xl text-lg text-ink-3">
            Répondez en un clic : vos réponses s&apos;affichent dans l&apos;encadré <strong>« Vos réponses »</strong>{" "}
            et sont reprises automatiquement dans le formulaire d&apos;enlèvement. Rien n&apos;est envoyé tant que
            vous ne validez pas la demande. Ce n&apos;est ni un accord ni un devis.
          </p>
        </div>
        <div className="mt-10">
          <VehicleCheck />
        </div>
      </Section>

      {/* Interventions réelles : vidéo et photos fournies par le porteur de projet (plaques floutées) */}
      <Section tone="ink" labelledBy="interventions-title">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="reveal">
            <Eyebrow tone="light">Sur le terrain</Eyebrow>
            <H2 id="interventions-title">Nos dernières interventions</H2>
            <p className="mt-5 text-white/75">
              Utilitaires, SUV, citadines : des véhicules accidentés, en panne ou hors d&apos;usage, chargés sur notre
              plateau en Île-de-France. Photos réelles, plaques d&apos;immatriculation floutées.
            </p>
            <div className="mt-8">
              <PhoneBig placement="home-interventions" size="md" caption="Une intervention ?" />
            </div>
          </div>
          <div className="reveal min-w-0">
            {/* Téléphone : carrousel horizontal au doigt. Tablette et ordinateur : grille. */}
            <ul
              className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden"
              aria-label="Photos et vidéo de nos interventions"
            >
              <li className="w-[78%] shrink-0 snap-center sm:row-span-2 sm:w-auto">
                <video
                  className="aspect-[3/4] h-full w-full rounded-2xl object-cover sm:aspect-[9/16]"
                  src="/images/interventions/chargement-plateau.mp4"
                  poster="/images/interventions/chargement-plateau-poster.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-label="Une voiture chargée sur le plateau de la dépanneuse NJ Autos, sous la pluie"
                />
              </li>
              {INTERVENTION_PHOTOS.map((ph) => (
                <li key={ph.src} className="w-[78%] shrink-0 snap-center sm:w-auto">
                  <Image
                    src={ph.src}
                    alt={ph.alt}
                    width={ph.width}
                    height={ph.height}
                    sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 78vw"
                    className="aspect-[3/4] h-full w-full rounded-2xl object-cover sm:aspect-[4/5]"
                  />
                </li>
              ))}
            </ul>
            <p className="mt-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/55 sm:hidden" aria-hidden="true">
              Faites glisser <span className="text-lime">→</span>
            </p>
          </div>
        </div>
      </Section>

      {/* F. Rachat de taxis */}
      <Section labelledBy="taxi-title">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="reveal">
            <Eyebrow>Chauffeurs de taxi</Eyebrow>
            <H2 id="taxi-title">
              Votre taxi a beaucoup roulé ou il est accidenté ? <span className="text-brand">On le rachète.</span>
            </H2>
            <p className="mt-5 max-w-xl text-lg text-ink-3">
              Taxi parisien ou de banlieue, VTC : fin d&apos;activité, gros kilométrage, accident ou panne.
              Décrivez votre véhicule et joignez quelques photos : on étudie le rachat et on vous répond, sans
              estimation automatique.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`${pages.rachatTaxi.path}#demande`}>Faire racheter mon taxi</ButtonLink>
              <ButtonLink href={pages.rachatTaxi.path} variant="ghost">
                Comment ça se passe
              </ButtonLink>
            </div>
          </div>
          <ul className="reveal grid gap-3 sm:grid-cols-2">
            {taxiCases.map((c) => (
              <li key={c.title} className="card p-5">
                <h3 className="flex items-center gap-2 font-semibold tracking-tight">
                  <CheckIcon className="h-5 w-5 shrink-0 text-brand" />
                  {c.title}
                </h3>
                <p className="mt-1.5 text-[0.93rem] text-ink-3">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* G + H. Rachat et professionnels */}
      <Section tone="surface">
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="reveal card flex flex-col overflow-hidden p-0">
            <Photo slot="rachat" flush />
            <div className="flex flex-1 flex-col p-7 sm:p-9">
              <span className="icon-tile draw">
                <CoinsIcon className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-[1.7rem] font-bold leading-tight tracking-tight sm:text-3xl">
                Rachat de véhicule : demander une étude
              </h2>
              <p className="mt-4 text-ink-3">
                Votre véhicule est en panne, accidenté ou très kilométré mais garde de la valeur, pour ses pièces
                ou pour une réparation ? Décrivez-le : l&apos;équipe étudie la demande et vous indique si une
                offre est possible. Le site ne calcule aucun prix automatiquement.
              </p>
              <p className="mt-5 font-semibold">Les informations utiles :</p>
              <ul className="mt-2 space-y-1.5 text-[0.95rem] text-ink-3">
                {buybackInfo.map((b) => (
                  <li key={b} className="flex gap-2">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    {b}
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-xl bg-surface p-4 text-sm text-ink-3">
                Une première réponse reste indicative : une offre définitive suppose de vérifier le véhicule. Tous
                les véhicules ne font pas l&apos;objet d&apos;une offre ; s&apos;il est hors d&apos;usage,
                l&apos;enlèvement vers le centre VHU vous est alors proposé.
              </p>
              <div className="mt-auto pt-7">
                <ButtonLink href={pages.rachat.path} variant="secondary">
                  Demander une étude de rachat
                </ButtonLink>
              </div>
            </div>
          </article>

          <article className="reveal card-dark bg-ink-grid flex flex-col p-7 text-white sm:p-9">
            <span className="icon-tile draw">
              <BuildingIcon className="h-6 w-6" />
            </span>
            <h2 className="mt-5 text-[1.7rem] font-bold leading-tight tracking-tight sm:text-3xl">
              Garages, carrossiers, dépanneurs : vos demandes groupées
            </h2>
            <p className="mt-4 text-white/75">
              Un formulaire dédié aux professionnels, sans compte à créer. Les modalités (quantités, retrait,
              fréquence) sont discutées au cas par cas.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {proUses.map((u) => (
                <li key={u.title} className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-lime/40">
                  <h3 className="font-semibold text-lime">{u.title}</h3>
                  <p className="mt-1 text-sm text-white/70">{u.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-7">
              <ButtonLink href={pages.pros.path}>Faire une demande professionnelle</ButtonLink>
            </div>
          </article>
        </div>
      </Section>

      {/* I. Zones d'intervention */}
      <Section tone="ink" labelledBy="zones-title">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="reveal">
            <Eyebrow tone="light">Zones d&apos;intervention</Eyebrow>
            <H2 id="zones-title">Épaviste en Île-de-France, en Normandie et jusqu&apos;à 200 km</H2>
            <p className="mt-5 text-white/75">
              Notre dépanneuse part des Mureaux, dans le nord des Yvelines. En Île-de-France, nous intervenons
              24h/24. En Normandie et dans les départements à environ 200 km, les déplacements se font sur
              rendez-vous.
            </p>
            <ol className="mt-7 space-y-3">
              {[
                "Les 8 départements d'Île-de-France : Paris, petite et grande couronne.",
                "Les 5 départements de Normandie, de l'Eure voisine à la Manche.",
                "16 départements à environ 200 km : Oise, Eure-et-Loir, Loiret, Marne, Somme…",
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
          <div className="reveal-zoom rounded-3xl border border-white/10 bg-white/[0.03] p-3 sm:p-5">
            <CoverageMap cities={cities} depHref={(code) => `${pages.zones.path}#dep-${code}`} className="h-auto w-full" />
          </div>
        </div>
        <div className="reveal mt-12">
          <SectorList tone="dark" featuredOnly />
          <p className="mt-6">
            <Link href={pages.zones.path} className="font-semibold text-lime underline underline-offset-4">
              Les {cities.length} villes et 29 départements desservis
            </Link>
          </p>
        </div>
      </Section>

      {/* J. Confiance : uniquement des éléments vérifiables */}
      <Section labelledBy="confiance-title">
        <div className="reveal">
          <Eyebrow>Ce que vous pouvez vérifier</Eyebrow>
          <H2 id="confiance-title">Des engagements que vous pouvez contrôler</H2>
        </div>
        <div className="mt-10">
          <FeatureList
            columns={4}
            items={[
              ...(company.phone
                ? [
                    {
                      icon: PhoneIcon,
                      title: "Un numéro joignable 24h/24",
                      text: `Le ${company.phone.value}, jour et nuit, week-ends et jours fériés compris.`,
                    },
                  ]
                : []),
              {
                icon: DocIcon,
                title: "Les conditions avant le déplacement",
                text: "Gratuité ou conditions particulières, documents et date vous sont confirmés avant le rendez-vous.",
              },
              {
                icon: ShieldIcon,
                title: "Un certificat de destruction",
                text: "Délivré par le centre VHU qui prend en charge le véhicule. Conservez-le pour votre assurance.",
              },
              {
                icon: CheckIcon,
                title: "Les règles officielles",
                text: (
                  <>
                    Nos explications renvoient aux sources officielles, comme{" "}
                    <a href={sources.f1468.url} className="underline" rel="noopener">
                      Service-Public.fr
                    </a>
                    .
                  </>
                ),
              },
            ]}
          />
        </div>

        {company.proofs.length ? (
          <div className="mt-6">
            <FeatureList columns={3} items={company.proofs.map((p) => ({ title: p.label, text: p.detail }))} />
          </div>
        ) : null}

      </Section>

      {/* Blog : les trois articles les plus récents */}
      {latestPosts.length ? (
        <Section labelledBy="blog-title">
          <div className="reveal flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Le blog</Eyebrow>
              <H2 id="blog-title">Nos conseils pour préparer votre demande</H2>
            </div>
            <ButtonLink href={pages.conseils.path} variant="ghost">
              Tous les articles
            </ButtonLink>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((p) => (
              <li key={p.slug} className="reveal">
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* K. FAQ */}
      <Section tone="surface" labelledBy="faq-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="reveal lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Questions fréquentes</Eyebrow>
            <H2 id="faq-title">Épave, dépannage, rachat : vos questions</H2>
            <p className="mt-5 text-ink-3">
              Une question qui n&apos;est pas ici ? Appelez, c&apos;est souvent le plus rapide.
            </p>
            <div className="mt-6">
              <PhoneBig placement="home-faq" size="md" caption="Appel direct" />
            </div>
          </div>
          <div className="reveal">
            <Faq items={homeFaq} />
          </div>
        </div>
      </Section>

      <CallBand placement="home-bottom" title="Une épave, une panne ? Appelez-nous, 24h/24" />
    </>
  );
}
