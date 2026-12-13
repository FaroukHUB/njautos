import Image from "next/image";
import Link from "next/link";

/**
 * Logo NJ Autos (fichier fourni par le porteur de projet, fond transparent :
 * public/logo-njautos-600.png, 600 × 219). Sur fond sombre, il est posé sur une
 * pastille blanche pour garder le « NJ » argenté lisible.
 */
export function Logo({ tone = "dark", size = "header" }: { tone?: "dark" | "light"; size?: "header" | "footer" }) {
  const img = size === "footer" ? "h-16 w-auto" : "h-11 w-auto sm:h-12";
  return (
    <Link href="/" className="inline-flex shrink-0 items-center no-underline" aria-label="NJ Autos, retour à l'accueil">
      <span className={`shrink-0 ${tone === "light" ? "rounded-2xl bg-white px-3 py-2" : ""}`}>
        <Image
          src="/logo-njautos-600.png"
          alt="NJ Autos"
          width={600}
          height={219}
          sizes={size === "footer" ? "180px" : "132px"}
          priority={size === "header"}
          className={img}
        />
      </span>
    </Link>
  );
}
