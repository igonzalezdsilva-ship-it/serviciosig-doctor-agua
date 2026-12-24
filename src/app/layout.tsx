import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { BRAND } from "@/lib/constants";
import { buildLocalBusinessSchema } from "@/lib/seo-schema";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.siteUrl),
  title: {
    default: `${BRAND.napName} | Lavado y Desinfección de Tanques de Agua Potable en Bogotá`,
    template: `%s | ${BRAND.napName}`,
  },
  description:
    `Empresa con Concepto Sanitario Favorable de la Secretaría de Salud de Bogotá (Acta ${BRAND.healthAuthorityAct}). Lavado y desinfección de tanques de agua potable en Bogotá, mantenimiento de motobombas y sistemas hidroneumáticos, y certificado con validación QR.`,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "lavado y desinfección de tanques de agua potable en Bogotá",
    "empresa con concepto sanitario Secretaría de Salud Bogotá",
    "certificado de lavado de tanques con validación QR",
    "mantenimiento de motobombas y sistemas hidroneumáticos en Bogotá",
    "lavado de tanques de agua potable Bogotá",
    "concepto sanitario favorable Acta SQ07C-006270",
    "Decreto 1575 de 2007 Resolución 2190 de 1991",
    "Servicios IG SAS",
    "Doctor Agua",
  ],
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: BRAND.siteUrl,
    siteName: BRAND.napName,
    title: `${BRAND.napName} | Lavado y Desinfección de Tanques de Agua Potable en Bogotá`,
    description: `Concepto Sanitario Favorable Acta ${BRAND.healthAuthorityAct} (Secretaría de Salud de Bogotá). Lavado de tanques, mantenimiento de motobombas e hidroneumáticos y certificado con validación QR.`,
    images: [
      {
        url: "/images/paramo/hero-paramo.webp",
        width: 1600,
        height: 721,
        alt: "Páramo del altiplano cundiboyacense, fuente de agua potable protegida por Doctor Agua en Bogotá",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.napName} | Lavado de Tanques y Motobombas en Bogotá`,
    description: `Concepto Sanitario Favorable Acta ${BRAND.healthAuthorityAct}. Certificación sanitaria verificable por código QR.`,
    images: ["/images/paramo/hero-paramo.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = buildLocalBusinessSchema();

  return (
    <html
      lang="es-CO"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="min-h-screen bg-white font-sans text-ig-abyss antialiased">
        <GoogleAnalytics />
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-ig-abyss focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Ir al contenido principal
        </a>

        <Navbar />

        <main id="contenido-principal" className="min-h-[calc(100vh-5rem)] pt-20">
          {children}
        </main>

        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
