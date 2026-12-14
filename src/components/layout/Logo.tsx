import Image from "next/image";
import Link from "next/link";

/**
 * Logo NJ Autos (fichier fourni par le porteur de projet : noir, argent et or).
 * - En-tête : le mot « NJ AUTOS » seul, bords fondus dans le noir de l'en-tête
 *   (public/logo-njautos-header.webp, 973 × 141).
 * - Pied de page : le logo complet avec la dépanneuse
 *   (public/logo-njautos-full.webp, 900 × 600).
 * Les deux sont posés sur fond noir.
 */
export function Logo({ size = "header" }: { tone?: "dark" | "light"; size?: "header" | "footer" }) {
  const footer = size === "footer";
  return (
    <Link href="/" className="inline-flex min-w-0 shrink items-center no-underline" aria-label="NJ Autos, retour à l'accueil">
      {footer ? (
        <Image src="/logo-njautos-full.webp" alt="NJ Autos" width={900} height={600} sizes="240px" className="h-auto w-60" />
      ) : (
        <Image
          src="/logo-njautos-header.webp"
          alt="NJ Autos"
          width={973}
          height={141}
          sizes="(min-width: 640px) 290px, 200px"
          priority
          className="h-auto w-[12.5rem] sm:w-[18rem]"
        />
      )}
    </Link>
  );
}
