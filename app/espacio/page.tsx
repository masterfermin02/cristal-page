import Link from "next/link";
import Script from "next/script";
import { Menu } from "@/app/Components/Menu";
import ContactMe from "@/app/Components/ContactMe";
import { DEFAULT_WHATSAPP_MESSAGE, DEFAULT_WHATSAPP_URL } from "@/lib/constants";
import { RENT_AVAILABILITY, RENT_CAPACITY, rentOptions } from "@/lib/rent";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Alquiler de espacio para talleres y charlas en Santiago",
  description:
    "Alquila el salón de Good Shape en Santiago para talleres, charlas, cursos y capacitaciones. Capacidad para más de 50 personas. Mira cómo otros lo han usado.",
  path: "/espacio/",
  image: "/assets/img/espacio/taller-certificados.jpg",
});

const events = [
  {
    src: "/assets/img/espacio/taller-certificados.jpg",
    width: 1600,
    height: 1200,
    title: "Talleres con certificación",
    alt: "Grupo de participantes mostrando sus certificados al cierre de un taller en el salón de Good Shape",
  },
  {
    src: "/assets/img/espacio/charla-publico.jpg",
    width: 1600,
    height: 1200,
    title: "Charlas y conferencias",
    alt: "Público sentado escuchando una charla con proyector en el salón de Good Shape en Santiago",
  },
  {
    src: "/assets/img/espacio/capacitacion-grupal.jpg",
    width: 1290,
    height: 860,
    title: "Capacitaciones para equipos",
    alt: "Instructor dirigiendo una capacitación grupal en el salón de Good Shape",
  },
  {
    src: "/assets/img/espacio/encuentro-grupal.jpg",
    width: 1290,
    height: 865,
    title: "Encuentros y actividades grupales",
    alt: "Foto grupal de los participantes de una actividad realizada en Good Shape",
  },
];

export default function EspacioPage() {
  return (
    <div>
      <Script async src="https://www.googletagmanager.com/gtag/js?id=G-GGH6RKNP9W" />
      <Script id="gtag-espacio">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-GGH6RKNP9W');
        `}
      </Script>
      <Menu whatsAppUrl={DEFAULT_WHATSAPP_URL} message={DEFAULT_WHATSAPP_MESSAGE} />
      <div className="pb-12">
        <section className="bg-[#080808] pb-16 pt-28">
          <div className="section-shell">
            <Link
              href="/#rent-our-local"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.22em] text-[#d2c6c3] transition hover:text-[#fe0000]"
            >
              <span aria-hidden="true">←</span>
              Volver al inicio
            </Link>
            <div className="mt-10 max-w-3xl">
              <span className="section-kicker">Alquila nuestro espacio</span>
              <h1 className="section-title mt-5">
                Tu taller o charla <span className="text-[#fe0000]">en Good Shape</span>
              </h1>
              <p className="mt-6 font-body text-[17px] leading-[1.6] text-[#d2c6c3]">
                Nuestro salón en Plaza Dommyn Mall, Santiago, se adapta para charlas, cursos, talleres y
                capacitaciones. Así lo han usado otras personas y organizaciones.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="eventos-title" className="section-shell py-16">
          <h2
            id="eventos-title"
            className="font-display text-4xl uppercase italic leading-none text-white md:text-5xl"
          >
            Eventos en <span className="text-[#fe0000]">nuestro espacio</span>
          </h2>
          <div className="mt-10 grid gap-[24px] md:grid-cols-2">
            {events.map((event, index) => (
              <figure
                key={event.src}
                className="overflow-hidden rounded-[24px] border border-white/10 bg-[#121212]"
              >
                <img
                  src={event.src}
                  alt={event.alt}
                  width={event.width}
                  height={event.height}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="block aspect-[4/3] h-auto w-full object-cover"
                />
                <figcaption className="px-5 py-4">
                  <h3 className="font-body text-[16px] font-bold text-white">{event.title}</h3>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section aria-labelledby="montaje-title" className="section-shell py-16">
          <div className="glass-panel grid items-center gap-8 p-6 md:grid-cols-[320px_1fr] md:p-10">
            <video
              className="mx-auto block w-full max-w-[320px] rounded-[20px] border border-white/10 bg-black"
              controls
              muted
              loop
              playsInline
              preload="none"
              poster="/assets/img/espacio/montaje-sillas.jpg"
              width={720}
              height={1280}
              aria-label="Video del salón de Good Shape montado con sillas para un evento"
            >
              <source src="/assets/img/espacio/montaje-sillas.mp4" type="video/mp4" />
            </video>
            <div>
              <h2
                id="montaje-title"
                className="font-display text-4xl uppercase italic leading-none text-white md:text-5xl"
              >
                Montaje <span className="text-[#fe0000]">a tu medida</span>
              </h2>
              <ul className="mt-6 space-y-3 font-body text-[16px] leading-[1.6] text-[#d2c6c3] [&>li]:!list-disc pl-5">
                <li>{RENT_CAPACITY}</li>
                <li>{RENT_AVAILABILITY}</li>
                <li>Ubicación céntrica y de fácil acceso en Plaza Dommyn Mall, Santiago.</li>
                <li>Espacio climatizado, apto para proyector y sillas tipo auditorio.</li>
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="tarifas-title" className="section-shell py-16">
          <h2
            id="tarifas-title"
            className="font-display text-4xl uppercase italic leading-none text-white md:text-5xl"
          >
            Tarifas de <span className="text-[#fe0000]">alquiler</span>
          </h2>
          <div className="mt-10 grid gap-[24px] sm:grid-cols-2">
            {rentOptions.map((option) => (
              <div key={option.name} className="glass-panel flex flex-col p-7">
                <h3 className="text-[12px] font-bold uppercase tracking-[0.24em] text-[#fe0000]">{option.name}</h3>
                <p className="mt-3 font-headline text-4xl font-extrabold text-white">{option.price}</p>
                <p className="mt-2 font-body text-[14px] text-[#f0e4e1]">{option.hours}</p>
                <a
                  href={DEFAULT_WHATSAPP_URL + option.message}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-cta mt-6 text-center"
                >
                  Consultar disponibilidad
                </a>
              </div>
            ))}
          </div>
        </section>
        <ContactMe />
      </div>
    </div>
  );
}
