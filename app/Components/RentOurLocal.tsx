import Link from "next/link";
import { DEFAULT_WHATSAPP_URL } from "@/lib/constants";
import { RENT_AVAILABILITY, RENT_CAPACITY, rentOptions } from "@/lib/rent";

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
      </div>
    </section>
  );
};

export default RentOurLocal;
