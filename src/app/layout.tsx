import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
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
    default: `${BRAND.napName} | Lavado de Tanques de Agua Potable y Motobombas en Bogotá`,
    template: `%s | ${BRAND.napName}`,
  },
  description:
    `${BRAND.napSummary}. Lavado y desinfección de tanques de agua potable (aéreos, subterráneos y membrana PVC) con Concepto Sanitario Favorable Acta ${BRAND.healthAuthorityAct}, mantenimiento de motobombas y sistemas hidroneumáticos en Bogotá y la Sabana.`,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "lavado de tanques de agua potable Bogotá",
    "desinfección de tanques de agua potable Bogotá",
    "mantenimiento sistemas hidroneumáticos Bogotá",
    "mantenimiento preventivo motobombas Bogotá",
    "certificado lavado de tanques Secretaría de Salud Bogotá",
    "concepto sanitario favorable lavado de tanques",
    "montajes hidráulicos Bogotá",
    "Servicios IG SAS",
    "Doctor Agua",
  ],
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: BRAND.siteUrl,
    siteName: BRAND.napName,
    title: `${BRAND.napName} | Lavado de Tanques y Motobombas en Bogotá D.C.`,
    description: `${BRAND.napSummary}. Concepto Sanitario Favorable Acta ${BRAND.healthAuthorityAct} de la Secretaría Distrital de Salud de Bogotá.`,
    images: [
      {
        url: "/images/paramo/hero-paramo.jpg",
        width: 1200,
        height: 630,
        alt: "Páramo del altiplano cundiboyacense, fuente de agua potable protegida por Doctor Agua en Bogotá",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.napName} | Lavado de Tanques y Motobombas en Bogotá`,
    description: `${BRAND.napSummary}. Certificación sanitaria verificable por código QR.`,
    images: ["/images/paramo/hero-paramo.jpg"],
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
