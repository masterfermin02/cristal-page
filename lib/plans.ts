export type SessionCount = 8 | 12;

export type MembershipOption = {
  sessions: SessionCount;
  frequency: string;
  price: number;
};

export type Membership = {
  slug: "basico" | "plus";
  name: string;
  tier: string;
  tagline: string;
  featured?: boolean;
  options: MembershipOption[];
  featuresTitle: string;
  features: string[];
  note?: string;
};

export const memberships: Membership[] = [
  {
    slug: "basico",
    name: "Good Shape Básico",
    tier: "Entrenamiento",
    tagline: "Entrena con estructura, orientación y seguimiento.",
    options: [
      { sessions: 8, frequency: "2 sesiones por semana", price: 8000 },
      { sessions: 12, frequency: "3 sesiones por semana", price: 10000 },
    ],
    featuresTitle: "Incluye",
    features: [
      "Programa de entrenamiento estructurado según tus objetivos",
      "Sesiones de entrenamiento asistido de 60 minutos",
      "Orientación y corrección de técnica",
      "Evaluación inicial",
      "Seguimiento de progreso",
      "Acceso adicional para cardio mediante reservación, sujeto a disponibilidad de equipos y cupos",
    ],
    note: "El acceso adicional para cardio no incluye sesiones de entrenamiento asistido adicionales.",
  },
  {
    slug: "plus",
    name: "Good Shape Plus",
    tier: "Nutrición + recuperación",
    tagline: "Un acompañamiento más completo para transformar tu cuerpo y mejorar tu bienestar.",
    featured: true,
    options: [
      { sessions: 8, frequency: "2 sesiones por semana", price: 12500 },
      { sessions: 12, frequency: "3 sesiones por semana", price: 14500 },
    ],
    featuresTitle: "Todo lo del plan Básico, más",
    features: [
      "Plan alimenticio personalizado",
      "Evaluación y actualización mensual del plan alimenticio",
      "2 sesiones mensuales de presoterapia de 30 minutos",
      "Evaluación InBody programada",
      "Seguimiento integral de tu progreso",
    ],
  },
];

export const DUO_DISCOUNT = 0.1;
export const NINETY_DISCOUNT = 0.15;
export const NINETY_MONTHS = 3;

export type OfferRow = {
  label: string;
  regular: number;
  special: number;
  savings: number;
};

const membershipRows = (toRow: (label: string, price: number) => OfferRow): OfferRow[] =>
  memberships.flatMap((membership) =>
    membership.options.map((option) =>
      toRow(`${membership.name.replace("Good Shape ", "")} ${option.sessions}`, option.price),
    ),
  );

export const duoOffer = {
  name: "Good Shape Duo",
  badge: "10% cada mes",
  banner: "¡Dos personas, un mismo objetivo y más ahorro!",
  description:
    "Inscríbete junto a otra persona y ambos reciben un 10% de descuento mensual en su membresía. Aplica para parejas, amigos o familiares.",
  priceLabel: "por persona / mes",
  rows: membershipRows((label, price) => {
    const special = Math.round(price * (1 - DUO_DISCOUNT));
    return { label, regular: price, special, savings: price - special };
  }),
  conditions: [
    "Ambos integrantes deben inscribirse en la misma modalidad.",
    "El descuento se mantiene mientras ambos cumplan las condiciones de la promoción.",
    "El pago se realiza mensualmente.",
    "Si uno de los integrantes cancela su membresía, el otro pierde el beneficio a partir de su siguiente renovación.",
    "No acumulable con Good Shape 90.",
  ],
};

export const ninetyOffer = {
  name: "Good Shape 90",
  badge: "15% de descuento",
  banner: "¡Apuesta por ti durante 90 días!",
  description:
    "Comprométete con tu transformación durante 3 meses y recibe un 15% de descuento al pagar los tres meses completos por adelantado.",
  priceLabel: "por 3 meses",
  rows: membershipRows((label, price) => {
    const regular = price * NINETY_MONTHS;
    const special = Math.round(regular * (1 - NINETY_DISCOUNT));
    return { label, regular, special, savings: regular - special };
  }),
  conditions: [
    "Compromiso mínimo de 90 días.",
    "El pago de los tres meses debe realizarse por adelantado.",
    "El descuento aplica exclusivamente al pago completo del período.",
    "Las sesiones corresponden a cada mes y no son acumulables ni transferibles al mes siguiente.",
    "No acumulable con Good Shape Duo.",
  ],
};

export type Program = {
  slug: "online" | "athlete";
  name: string;
  tier: string;
  tagline: string;
  // null = precio aun no confirmado o personalizado: se muestra `priceFallback`.
  price: number | null;
  priceFallback: string;
  priceNote?: string;
  features: string[];
  note?: string;
  // Coach que recibe el WhatsApp; sin valor usa el numero principal.
  coach?: "joan";
};

// Good Shape Flex (open gym): se muestra junto a las membresias.
export type FlexOptionSlug = "access" | "personal";

export const flexPlan = {
  slug: "flex",
  name: "Good Shape Flex",
  tier: "Open Gym",
  tagline: "Tu entrenamiento, a tu ritmo.",
  options: [
    {
      slug: "access" as FlexOptionSlug,
      name: "Flex Access",
      price: 2000,
      features: [
        "Acceso independiente a las instalaciones",
        "Inducción inicial para el uso de los equipos",
      ],
      excludes: ["Sin rutina personalizada", "Sin nutrición", "Sin entrenamiento asistido ni supervisión continua"],
    },
    {
      slug: "personal" as FlexOptionSlug,
      name: "Flex Personal",
      price: 4000,
      features: [
        "Incluye Flex Access",
        "Rutina personalizada según objetivos",
        "Acceso a aplicación para consultar las rutinas y ejercicios asignados",
      ],
      excludes: ["No incluye nutrición ni entrenamiento asistido presencial"],
    },
  ],
  hours: ["10:00 a. m. – 4:00 p. m.", "7:00 p. m. – 9:00 p. m."],
  hoursNote:
    "Acceso libre dentro de esos horarios, sin necesidad de reservar una hora específica, sujeto a la capacidad de las instalaciones.",
};

export const programs: Program[] = [
  {
    slug: "online",
    name: "Online Coaching",
    tier: "Remoto",
    tagline: "Tu entrenamiento te acompaña donde estés.",
    // Se mantiene igual que el plan anterior: precios en dolares por periodo.
    price: null,
    priceFallback: "US$120",
    priceNote: "4 semanas · US$300 por 12 semanas",
    features: [
      "Evaluación inicial",
      "Plan nutricional personalizado",
      "Programa de entrenamiento adaptado a su condición física y su objetivo",
      "Acceso a la aplicación de seguimiento",
      "Rutinas con videos de ejemplo",
      "Guía de suplementación",
      "Atención diaria al cliente vía WhatsApp",
      "Seguimiento 1 vez a la semana vía WhatsApp",
      "Evaluación de seguimiento 1 vez al mes",
    ],
  },
  {
    slug: "athlete",
    name: "Good Shape Athlete",
    tier: "Rendimiento deportivo",
    tagline: "Entrena para rendir al máximo.",
    price: null,
    priceFallback: "Precio personalizado",
    coach: "joan",
    features: [
      "Evaluación física inicial",
      "Planificación de fuerza y acondicionamiento",
      "Desarrollo de potencia",
      "Trabajo de movilidad y estabilidad",
      "Entrenamiento de capacidades físicas específicas según la disciplina",
      "Seguimiento de indicadores de rendimiento",
      "Programación adaptada a la disciplina deportiva y al calendario competitivo",
    ],
    note: "Inversión según las necesidades, objetivos y requerimientos del atleta.",
  },
];

export const policies: { title: string; intro?: string; items: string[]; outro?: string }[] = [
  {
    title: "Frecuencia y sesiones",
    items: [
      "8 sesiones mensuales: 2 por semana.",
      "12 sesiones mensuales: 3 por semana.",
      "Cada sesión tiene una duración de 60 minutos.",
      "Seleccionas tus días y horarios habituales al inscribirte.",
    ],
  },
  {
    title: "Cambios de horario y reprogramaciones",
    intro:
      "En Good Shape entendemos que pueden surgir imprevistos. Por eso, queremos ofrecerte cierta flexibilidad sin comprometer la organización de tus entrenamientos.",
    items: [
      "Las solicitudes de reprogramación deben realizarse con un mínimo de 12 horas de anticipación.",
      "Cada cliente dispone de 2 reprogramaciones justificadas y sin cargo adicional por mes.",
      "A partir de la tercera reprogramación dentro del mismo mes, se aplicará un cargo de RD$500 por cada cambio autorizado.",
      "Todas las reprogramaciones están sujetas a disponibilidad y deben realizarse dentro de la misma semana.",
      "Las inasistencias sin previo aviso dentro del plazo establecido se considerarán sesiones utilizadas.",
      "Las sesiones no utilizadas no son acumulables ni transferibles al mes siguiente.",
    ],
    outro:
      "Nuestro compromiso es brindarte flexibilidad, manteniendo la organización y calidad de tu experiencia de entrenamiento.",
  },
  {
    title: "Situaciones excepcionales",
    items: ["Las situaciones excepcionales justificadas podrán ser evaluadas por Good Shape."],
  },
];

export const planNames = [
  ...memberships.map((membership) => membership.name.replace("Good Shape ", "")),
  "Duo",
  "Good Shape 90",
  "Flex",
  ...programs.map((program) => program.name.replace("Good Shape ", "")),
];

export function formatPrice(amount: number): string {
  return `RD$${amount.toLocaleString("en-US")}`;
}

export function programPrice(program: Program): string {
  return program.price === null ? program.priceFallback : formatPrice(program.price);
}
