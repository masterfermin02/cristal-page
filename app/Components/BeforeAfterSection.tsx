import Link from "next/link";

// Cada foto ya trae el antes y el despues lado a lado.
const results = [
  { src: "/assets/img/results/resultado-1.jpg", width: 900, height: 1004, alt: "Antes y después de una clienta de Good Shape, vista frontal" },
  { src: "/assets/img/results/resultado-2.jpg", width: 900, height: 904, alt: "Antes y después de un cliente de Good Shape, vista lateral" },
  { src: "/assets/img/results/resultado-3.jpg", width: 900, height: 894, alt: "Cliente sin Good Shape y con Good Shape" },
  { src: "/assets/img/results/resultado-4.jpg", width: 900, height: 878, alt: "Antes y después de un cliente de Good Shape, vista lateral" },
  { src: "/assets/img/results/resultado-5.jpg", width: 900, height: 892, alt: "Clienta sin Good Shape y con Good Shape" },
  { src: "/assets/img/results/resultado-6.jpg", width: 900, height: 1008, alt: "Antes y después de una clienta de Good Shape, vista lateral" },
  { src: "/assets/img/results/resultado-7.jpg", width: 900, height: 820, alt: "Evaluación InBody antes y después: menos grasa corporal" },
  { src: "/assets/img/results/resultado-8.jpg", width: 900, height: 864, alt: "Evaluación InBody antes y después: más masa muscular y menos grasa" },
];

export default function BeforeAfterSection() {
  return (
    <section id="resultados" className="scroll-mt-[60px] bg-[#080808] py-20">
      <div className="section-shell">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="section-kicker">Resultados</span>
            <h2 className="mt-5 font-display text-4xl uppercase italic leading-none text-white md:text-5xl">
              ANTES Y <br />
              <span className="text-[#fe0000]">DESPUÉS</span>
            </h2>
          </div>
          <p className="max-w-md text-sm uppercase tracking-[0.2em] text-[#d2c6c3]">
            Cambios reales de personas que entrenan con nosotros.
          </p>
        </div>
        <p className="mb-4 font-body text-[12px] font-bold uppercase tracking-[0.2em] text-[#a89c99] sm:hidden">
          Desliza para ver más →
        </p>
        {/* Movil: carrusel deslizable. Desde tablet: mosaico en columnas. */}
        <div className="-mx-6 flex snap-x snap-mandatory items-start gap-[16px] overflow-x-auto px-6 pb-2 sm:mx-0 sm:block sm:columns-2 sm:gap-[16px] sm:overflow-visible sm:px-0 sm:pb-0 lg:columns-4">
          {results.map((result) => (
            <figure
              key={result.src}
              className="w-[82%] shrink-0 snap-center break-inside-avoid overflow-hidden sm:mb-[16px] sm:w-auto rounded-[20px] border border-white/10 bg-[#121212]"
            >
              <img
                src={result.src}
                alt={result.alt}
                width={result.width}
                height={result.height}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </figure>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center gap-4 text-center">
          <p className="font-body text-[15px] leading-[1.5] text-[#d2c6c3]">
            Los resultados varían según cada persona, su constancia y su punto de partida.
          </p>
          <Link href="/plans#planes" className="primary-cta">
            Quiero mi cambio
          </Link>
        </div>
      </div>
    </section>
  );
}
