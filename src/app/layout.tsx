import "@/styles/globals.css";

import { type Metadata } from "next";
import { Geist, Outfit, Gloock } from "next/font/google";

export const metadata: Metadata = {
  title: "BKRY - Panadería Francesa en Honduras | Lo artesanal es lo nuestro",
  description:
    "BKRY - Panadería francesa artesanal en San Pedro Sula, Honduras desde 2014. Lo artesanal es lo nuestro. Descubre nuestros panes, pasteles y dulces hechos con amor y tradición francesa.",
  keywords: [
    "panadería francesa",
    "pan artesanal",
    "pasteles",
    "dulces",
    "BKRY",
    "panadería artesanal",
    "San Pedro Sula",
    "Honduras",
    "panadería Honduras",
  ],
  authors: [{ name: "BKRY" }],
  creator: "BKRY",
  publisher: "BKRY",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
  openGraph: {
    title: "BKRY - Panadería Francesa en Honduras",
    description:
      "Lo artesanal es lo nuestro desde 2014. Panadería francesa con tradición y calidad en San Pedro Sula, Honduras.",
    type: "website",
    locale: "es_HN",
  },
  twitter: {
    card: "summary_large_image",
    title: "BKRY - Panadería Francesa en Honduras",
    description:
      "Lo artesanal es lo nuestro desde 2014 - San Pedro Sula, Honduras",
  },
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const gloock = Gloock({
  subsets: ["latin"],
  variable: "--font-gloock",
  weight: "400",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${geist.variable} ${outfit.variable} ${gloock.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
