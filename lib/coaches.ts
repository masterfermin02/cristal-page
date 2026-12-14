import { DEFAULT_WHATSAPP_URL } from "@/lib/constants";

export type CoachSlug = "cristal" | "joan";

export type Coach = {
  slug: CoachSlug;
  name: string;
  firstName: string;
  role: string;
  image: string;
  href: string;
  whatsAppUrl: string;
  bio: string[];
};

export const coaches: Coach[] = [
  {
    slug: "cristal",
    name: "Cristal Lopez",
    firstName: "Cristal",
    role: "Entrenadora principal",
    image: "/assets/img/team/cristal.jpeg",
    href: "/plans/cristal",
    whatsAppUrl: DEFAULT_WHATSAPP_URL,
    bio: [
      "Entrenadora personal certificada (FDFF)",
      "Certificacion nutricion y dietetica aplicada al deporte (FDFF)",
      "Atleta campeona fisiculturismo bikini wellness (2022)",
      "Taller sistemas de entrenamiento",
      "Taller suplementarios y farmacologia",
      "Taller peak week management",
    ],
  },
  {
    slug: "joan",
    name: "Joan Guzman",
    firstName: "Joan",
    role: "Performance specialist",
    image: "/assets/img/team/joan-2.jpeg",
    href: "/plans/joan",
    whatsAppUrl: "https://wa.me/+18297803248?text=",
    bio: [
      "MLB player performance specialist",
      "Sport nutrition",
      "FMS level 1",
    ],
  },
];
