import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const image = `${protocol}://${host}/og.png`;

  return {
    title: "Compteur FSD France — vies potentielles depuis le 22 juillet 2026",
    description: "Une estimation en direct, sourcée et paramétrable de l'impact théorique du FSD Supervisé en France.",
    icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
    openGraph: {
      title: "Et si le FSD Supervisé avait été autorisé en France ?",
      description: "Le compteur théorique en direct, avec son calcul et ses limites.",
      type: "website",
      images: [{ url: image, width: 1733, height: 910, alt: "Compteur FSD France — environ 2 700 vies par an, hypothèse maximale" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Compteur FSD France",
      description: "Combien de vies auraient théoriquement pu être préservées depuis le 22 juillet 2026 ?",
      images: [image],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
