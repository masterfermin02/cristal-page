import Link from "next/link";
import { DEFAULT_WHATSAPP_URL } from "@/lib/constants";
import { RENT_AVAILABILITY, RENT_CAPACITY, rentOptions } from "@/lib/rent";

// Miniaturas ligeras; la galeria completa vive en /espacio.
const photos = [
  {
    src: "/assets/img/espacio/taller-certificados-sm.jpg",
    alt: "Participantes con sus certificados al cierre de un taller en el salón de Good Shape",
  },
  {
    src: "/assets/img/espacio/charla-publico-sm.jpg",
    alt: "Público escuchando una charla en el salón de Good Shape en Santiago",
  },
  {
    src: "/assets/img/espacio/capacitacion-grupal-sm.jpg",
    alt: "Capacitación grupal realizada en el salón de Good Shape",
  },
];

const RentOurLocal = () => {
  return (
    <section id="rent-our-local" className="section-shell py-20">
      <div className="glass-panel grid gap-8 p-8 lg:grid-cols-[1fr_0.8fr] lg:p-10">
        <div>
          <span className="section-kicker">Alquila nuestro espacio</span>
          <h2 className="section-title mt-5">Disponible para talleres y charlas.</h2>
          <div className="mt-6 space-y-4 text-base leading-7">
            <p className="text-[#d2c6c3]">
              Debido a la ubicacion estrategica y facil acceso que tenemos, nuestro espacio
              se presta para charlas, cursos, talleres y capacitaciones.
            </p>
            <p className="text-[#d2c6c3]">{RENT_CAPACITY}</p>
            <p className="text-[#d2c6c3]">{RENT_AVAILABILITY}</p>
          </div>
          <Link href="/espacio" className="secondary-cta mt-8">
            Mira cómo han usado nuestro espacio
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {rentOptions.map((option) => (
            <a
              key={option.name}
              href={DEFAULT_WHATSAPP_URL + option.message}
              target="_blank"
              rel="noopener noreferrer"
              className="stack-card block transition-opacity hover:opacity-80"
            >
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#fe0000]">{option.name}</p>
              <p className="mt-3 font-headline text-4xl font-extrabold text-white">{option.price}</p>
              <p className="mt-2 text-sm text-[#f0e4e1]">{option.hours}</p>
            </a>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-[8px] sm:gap-[16px] lg:col-span-2">
          {photos.map((photo) => (
            <Link
              key={photo.src}
              href="/espacio"
              className="block overflow-hidden rounded-[12px] border border-white/10 transition hover:border-[#fe000066] sm:rounded-[20px]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                className="block aspect-[4/3] h-auto w-full object-cover transition duration-300 hover:scale-[1.03]"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RentOurLocal;
