import Image from "next/image";
import { heroAlt, heroImages } from "@/config/media";
import { pages } from "@/content/pages";
import { PhoneBig } from "@/components/ui/PhoneBig";
import { ButtonLink } from "@/components/ui/primitives";
import { CheckIcon } from "@/components/ui/icons";

/**
 * Hero de l'accueil : image de dépannage (illustration fournie par le porteur
 * de projet), titre, appel direct et accès au formulaire. Pas d'animation lourde.
 */
export function HeroHome() {
  const img = heroImages();
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink text-white">
      {img ? (
        <picture>
          {img.mobile ? <source media="(max-width: 767px)" srcSet={img.mobile} /> : null}
          <Image
            src={img.desktop}
            alt={heroAlt}
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-[70%_center]"
          />
        </picture>
      ) : null}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/10 max-md:bg-gradient-to-t max-md:from-ink/95 max-md:via-ink/70 max-md:to-ink/30" />
      <div className="mx-auto flex min-h-[38rem] max-w-6xl flex-col justify-end px-4 pb-14 pt-28 sm:min-h-[40rem] md:justify-center md:pb-20">
        <p className="inline-flex w-fit items-center gap-2 rounded-full bg-lime px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-ink">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand" />
          24h/24 · 7j/7 · Île-de-France
        </p>
        <h1 id="hero-title" className="mt-5 max-w-2xl text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.02em] sm:text-6xl">
          Enlèvement d&apos;épave <span className="text-brand-bright italic">gratuit</span>, dépannage et remorquage
        </h1>
        <p className="mt-5 max-w-xl text-lg text-white/85">
          Depuis Les Mureaux (78), NJ Autos intervient dans toute l&apos;Île-de-France, en Normandie et jusqu&apos;à
          200 km : épave enlevée gratuitement, voiture dépannée ou remorquée, véhicule racheté.
        </p>
        <ul className="mt-6 grid max-w-xl gap-2 text-[0.95rem] text-white/90 sm:grid-cols-2">
          {["Enlèvement gratuit si complet", "Dépannage toutes marques", "Remorquage toutes distances", "Rachat de voitures et de taxis"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <CheckIcon className="h-4 w-4 shrink-0 text-lime" />
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <PhoneBig placement="hero" size="lg" caption="Appel 24h/24" />
          <ButtonLink href={`${pages.enlevement.path}#demande`} variant="light">
            Demander un enlèvement
          </ButtonLink>
        </div>
        <p className="mt-6 text-xs text-white/50">Photo d&apos;illustration.</p>
      </div>
    </section>
  );
}
