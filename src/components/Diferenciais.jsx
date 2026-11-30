import { useRef } from 'react';
import {
  Award,
  Layers,
  SearchCheck,
  SlidersHorizontal,
  ShieldCheck,
  Handshake,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const diferenciais = [
  {
    titulo: 'Especialização em café',
    descricao:
      'Conhecimento dedicado exclusivamente ao universo cafeeiro e às suas particularidades.',
    Icone: Award,
  },
  {
    titulo: 'Serviços integrados',
    descricao:
      'Torrefação, moagem e envasamento reunidos em um fluxo contínuo e organizado.',
    Icone: Layers,
  },
  {
    titulo: 'Atenção aos detalhes',
    descricao:
      'Acompanhamento cuidadoso desde a entrada do grão verde até o acabamento final.',
    Icone: SearchCheck,
  },
  {
    titulo: 'Flexibilidade de atendimento',
    descricao:
      'Soluções ajustadas ao perfil de produtores, marcas próprias e distribuidores.',
    Icone: SlidersHorizontal,
  },
  {
    titulo: 'Qualidade em cada etapa',
    descricao:
      'Padrão consistente em todas as fases do beneficiamento e acondicionamento.',
    Icone: ShieldCheck,
  },
  {
    titulo: 'Compromisso com o cliente',
    descricao:
      'Transparência, pontualidade e parceria para fortalecer o posicionamento da sua marca.',
    Icone: Handshake,
  },
];

export function Diferenciais() {
  const sectionRef = useRef(null);

    useGSAP(
    () => {
      gsap.fromTo(
        '.diferencial-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="diferenciais"
      className="py-20 lg:py-28 bg-duha-latte"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-duha-caramelo">
            Diferenciais
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-duha-espresso">
            Por que escolher a Café Duha?
          </h2>
          <p className="text-duha-chocolate text-base sm:text-lg">
            Unimos respeito à tradição cafeeira e rigor operacional para
            entregar resultados à altura do seu produto.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {diferenciais.map(({ titulo, descricao, Icone }) => (
            <div
              key={titulo}
              className="diferencial-card bg-white/75 p-7 rounded-xl border border-duha-cappuccino/50 hover:border-duha-caramelo transition-all duration-300 shadow-sm hover:shadow-md space-y-4"
            >
              <div className="w-12 h-12 rounded-lg bg-duha-espresso text-duha-dourado flex items-center justify-center">
                <Icone className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-duha-espresso">
                {titulo}
              </h3>
              <p className="text-sm sm:text-base text-duha-chocolate leading-relaxed">
                {descricao}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
