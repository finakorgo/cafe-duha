import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const etapas = [
  {
    numero: "01",
    titulo: "Cafés Especiais",
    descricao:
      "Nossos cafés especiais são selecionados com rigor e atenção a cada detalhe, priorizando qualidade, aroma e sabor.",
  },
  {
    numero: "02",
    titulo: "Recebimento do café verde beneficiado",
    descricao: "Conferência e preparo inicial dos grãos enviados pelo cliente.",
  },
  {
    numero: "03",
    titulo: "Preparação e torrefação",
    descricao:
      "Controle térmico para extrair o melhor perfil sensorial de cada lote.",
  },

  {
    numero: "04",
    titulo: "Envasamento",
    descricao: "Acondicionamento e selagem em pacotes de 250g ou 1kg.",
  },
  {
    numero: "05",
    titulo: "Produto final pronto para comercialização",
    descricao:
      "Lote finalizado, padronizado e pronto para chegar ao seu consumidor.",
  },
];

export function Processo() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".etapa-item", {
        y: 35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="py-20 lg:py-28 bg-duha-chocolate text-duha-latte"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-duha-dourado">
            Nosso Processo
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-duha-latte">
            Do grão verde ao produto pronto para o mercado
          </h2>
          <p className="text-duha-cappuccino/85 text-base sm:text-lg font-light">
            Cinco etapas estruturadas com rastreabilidade e cuidado técnico.
          </p>
        </div>

        {/* Linha do tempo Horizontal (Desktop) / Vertical (Mobile) */}
        <div className="relative">
          {/* Linha conectora Desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-0 right-0 h-0.5 bg-duha-dourado/30"
          />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-6 relative">
            {etapas.map((etapa, index) => (
              <div
                key={etapa.numero}
                className="etapa-item relative flex lg:flex-col items-start lg:items-center lg:text-center gap-5 lg:gap-4"
              >
                {/* Linha conectora Vertical Mobile */}
                {index < etapas.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="lg:hidden absolute left-7 top-16 bottom-[-2rem] w-0.5 bg-duha-dourado/30"
                  />
                )}

                {/* Círculo Numerado */}
                <div className="relative z-10 w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-duha-espresso border-2 border-duha-dourado flex items-center justify-center shrink-0 shadow-lg">
                  <span className="font-serif text-lg lg:text-xl font-bold text-duha-dourado">
                    {etapa.numero}
                  </span>
                </div>

                {/* Texto da Etapa */}
                <div className="space-y-2 pt-1 lg:pt-2">
                  <h3 className="font-serif text-lg font-bold text-duha-latte leading-snug">
                    {etapa.titulo}
                  </h3>
                  <p className="text-sm text-duha-cappuccino/85 leading-relaxed">
                    {etapa.descricao}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
