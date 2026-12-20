// Jornadas de alquiler del espacio para talleres, charlas y capacitaciones.
const rentMessage = (name: string, detail: string) =>
  encodeURIComponent(
    `Hola, estoy interesado/a en alquilar su espacio para un taller o charla. Me gustaría consultar disponibilidad para la ${name} (${detail}). Mensaje enviado desde el sitio web.`,
  );

export const rentOptions = [
  { name: "Jornada corta", price: "$350", hours: "8 horas", message: rentMessage("Jornada Corta", "8 horas - $350") },
  {
    name: "Jornada extendida",
    price: "$500",
    hours: "12 horas",
    message: rentMessage("Jornada Extendida", "12 horas - $500"),
  },
];

export const RENT_CAPACITY = "Capacidad para más de 50 personas.";
export const RENT_AVAILABILITY =
  "Disponible viernes, sábados y domingos con al menos 15 días de anticipación.";
