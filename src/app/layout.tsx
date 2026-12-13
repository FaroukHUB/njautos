import type { Metadata, Viewport } from "next";
import { Barlow } from "next/font/google";
import { SiteAnalytics } from "@/components/layout/SiteAnalytics";
import { company } from "@/config/company";
import { indexingAllowed, siteEnv, siteUrl } from "@/config/env";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "NJ Autos — Enlèvement d'épave gratuit, dépannage et remorquage en Île-de-France",
    template: "%s | NJ Autos",
  },
  applicationName: company.brandName,
  formatDetection: { telephone: false },
  robots: indexingAllowed ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0d",
  width: "device-width",
  initialScale: 1,
};

/** Racine commune : le site public est dans (site), l'espace de gestion dans admin. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${barlow.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}
