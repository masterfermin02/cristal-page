import type { Metadata } from "next";

// Dominio publico del sitio, sin "/" final. NEXT_PUBLIC_SITE_URL lo
// reemplaza si hace falta (por ejemplo, en un entorno de pruebas).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://goodshapesti.com").replace(/\/+$/, "");

export const SITE_NAME = "Good Shape";
export const SITE_LOCATION = "Santiago, República Dominicana";
export const SITE_DESCRIPTION =
  "Good Shape es un estudio de entrenamiento personal en Santiago, República Dominicana: entrenamiento asistido, nutrición, open gym y online coaching.";

// Rutas publicas, usadas por el sitemap.
export const SITE_PATHS = ["/", "/plans/", "/espacio/"];

export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  return {
    title,
    description,
    ...(SITE_URL && { alternates: { canonical: path } }),
    openGraph: {
      title,
      description,
      siteName: SITE_NAME,
      locale: "es_DO",
      type: "website",
      ...(SITE_URL && { url: path }),
      ...(SITE_URL && image && { images: [{ url: image }] }),
    },
    twitter: {
      card: SITE_URL && image ? "summary_large_image" : "summary",
      title,
      description,
    },
  };
}
