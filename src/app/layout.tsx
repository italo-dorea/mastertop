import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";
import SiteBackground from "@/components/SiteBackground";
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: {
    default: "MASTERTOP EMPREENDIMENTOS | Engenharia, Construção e Tecnologia",
    template: "%s | MASTERTOP EMPREENDIMENTOS"
  },
  description: "MASTERTOP EMPREENDIMENTOS - Referência nacional em engenharia de alta complexidade, construção civil, montagem industrial, engenharia elétrica e infraestrutura.",
  keywords: ["Mastertop", "GCEC", "Mastertop Empreendimentos", "Empreendimentos", "Engenharia", "Construção Civil", "Instalações Industriais", "Plataformas Petrolíferas", "Engenharia Elétrica", "Tecnologia", "Bahia", "Dias D'Ávila", "Escoramento Metálico", "Escoramento de Valas", "Locação de Bomba Rebaixamento", "Bomba de Rebaixamento de Lençol Freático", "MND", "Microperfuração Não Destrutiva", "HDD", "Hdd Furo Direcional", "Obras de Saneamento", "Saneamento Básico", "Solda PEAD", "Soldagem de Tubulação PEAD", "Infraestrutura"],
  authors: [{ name: "MASTERTOP" }],
  creator: "MASTERTOP",
  publisher: "MASTERTOP",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    title: "MASTERTOP EMPREENDIMENTOS | Engenharia, Construção e Tecnologia",
    description: "Referência nacional em engenharia de alta complexidade, construção civil, montagem de canteiros, engenharia elétrica e infraestrutura.",
    siteName: "MASTERTOP EMPREENDIMENTOS",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "MASTERTOP EMPREENDIMENTOS",
    description: "Referência em engenharia e construção civil de alta complexidade.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0D1A4A",
};

// Dados estruturados (entidade da empresa): Organization + LocalBusiness + WebSite.
// Telefone, endereço e horário seguem exatamente o que já consta no site.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["GeneralContractor", "LocalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      legalName: "Mastertop Empreendimentos Ltda",
      alternateName: "Mastertop",
      url: SITE_URL,
      logo: `${SITE_URL}/logo-app.png`,
      image: `${SITE_URL}/og-image.jpg`,
      description:
        "Soluções completas em engenharia e construção civil: saneamento, escoramento metálico, rebaixamento de lençol freático, perfuração direcional (MND/HDD), terraplanagem e infraestrutura.",
      telephone: "+55-71-99945-4369",
      email: "comercial@mastertopempreendimentos.com.br",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Av. Ayrton Senna, 831, Sala 04, Parque Petrópolis",
        addressLocality: "Dias d'Ávila",
        addressRegion: "BA",
        postalCode: "42850-000",
        addressCountry: "BR",
      },
      geo: { "@type": "GeoCoordinates", latitude: -12.6232445, longitude: -38.3039607 },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
      areaServed: { "@type": "AdministrativeArea", name: "Bahia" },
      sameAs: ["https://www.instagram.com/mastertopempreendimentos/"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-mastertop-dark"
        >
          Ir para o conteúdo
        </a>
        <SiteBackground />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
