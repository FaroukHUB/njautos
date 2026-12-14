import Image from "next/image";
import Link from "next/link";

/**
 * Logo NJ Autos tel que fourni par le porteur de projet (dépanneuse, roue dentée,
 * « NJ AUTOS », bandeau « Dépannage · Enlèvement d'épaves »), sans recadrage.
 * Bords fondus dans le noir : public/logo-njautos-full.webp, 900 × 600.
 * Toujours posé sur fond noir (en-tête et pied de page).
 */
export function Logo({ size = "header" }: { tone?: "dark" | "light"; size?: "header" | "footer" }) {
  const footer = size === "footer";
  return (
    <Link href="/" className="inline-flex shrink-0 items-center no-underline" aria-label="NJ Autos, retour à l'accueil">
      <Image
        src="/logo-njautos-full.webp"
        alt="NJ Autos — dépannage, enlèvement d'épaves"
        width={900}
        height={600}
        sizes={footer ? "240px" : "(min-width: 640px) 135px, 105px"}
        priority={!footer}
        className={footer ? "h-auto w-60" : "h-auto w-[6.5rem] sm:w-[8.5rem]"}
      />
    </Link>
  );
}
