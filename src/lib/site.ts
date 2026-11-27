import type { Metadata } from "next";

// Domínio canônico único do site (o diagnóstico apontou divergência entre
// mastertop.com.br e mastertopempreendimentos.com.br). Para trocar o domínio
// principal, altere somente esta constante.
export const SITE_URL = "https://mastertopempreendimentos.com.br";

export const SITE_NAME = "Mastertop Empreendimentos";
export const DEFAULT_OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Mastertop Empreendimentos - Engenharia, construção e tecnologia",
};

interface PageMetaInput {
  title: string;
  description: string;
  path: string; // ex.: "/servicos"
}

// Metadata por página: garante canonical e og:url próprios (o openGraph de uma
// página substitui o do layout por completo, por isso repetimos as imagens).
export function pageMeta({ title, description, path }: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: path,
      siteName: SITE_NAME,
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
