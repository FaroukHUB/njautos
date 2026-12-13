import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Espace de gestion — NJ Autos", template: "%s — Gestion NJ Autos" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return <div className="min-h-screen bg-surface text-ink">{children}</div>;
}
