import PlansPage from "@/app/Components/PlansPage";
import { pageMetadata } from "@/lib/site";

// Las tres rutas de planes muestran lo mismo: /plans es la canonica.
export const metadata = pageMetadata({
  title: "Planes y precios: Básico, Plus y Open Gym",
  description:
    "Membresías Good Shape en Santiago: Básico y Plus con entrenamiento asistido, Flex (open gym), ofertas Duo y 90 días, y online coaching. Mira precios y condiciones.",
  path: "/plans/",
  image: "/assets/img/hero/hero2.jpg",
});

export default function Page() {
  return <PlansPage defaultCoach="cristal" />;
}
