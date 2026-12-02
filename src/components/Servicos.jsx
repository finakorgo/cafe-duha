import { useRef } from 'react';
import { Flame, Briefcase, PackageCheck } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const servicos = [
  {
    titulo: 'Torrefação',
    descricao:
      'Serviço de torrefação de café verde em grãos, com controle rigoroso do processo para desenvolver o aroma, o sabor e as características sensoriais desejadas pelo cliente.',
    imagem:
       '/images/servico-torrefacao.png',
    alt: 'Grãos de café sendo torrados',
    Icone: Flame,
  },
 
  {
    titulo: 'Envasamento',
    descricao:
      'Acondicionamento do café em embalagens apropriadas, com selagem, acabamento profissional e atenção total à conservação do frescor e dos aromas do produto.',
    imagem:
      '/images/servico-envasamento.png',
    alt: 'Embalagens de café prontas para comercialização',
    Icone: PackageCheck,
  },
   {
    titulo: 'Serviços de Consultoria',
    descricao:
      'Além de cafés exclusivos, ajudamos a sua cafeteria a crescer. Consultorias e acompanhamento especializado para sermos o seu aliado nos negócios.',
    imagem:
      '/images/servico-consultoria.png',
    alt: 'Café recém-moído com granulometria uniforme',
    Icone: Briefcase,
  },
];

export function Servicos() {
  const sectionRef = useRef(null);

   useGSAP(
    () => {
      gsap.fromTo(
        '.servico-card',
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.16,
          ease: 'power3.out',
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
      id="servicos"
      className="py-20 lg:py-28 bg-duha-espresso text-duha-latte"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-duha-dourado">
            Nossos Serviços
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-duha-latte">
            Soluções completas para o seu negócio.
          </h2>
          <p className="text-duha-cappuccino/85 text-base sm:text-lg font-light">
            Contrate etapas isoladas ou o ciclo completo de industrialização,
            adaptado às necessidades do seu negócio.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {servicos.map(({ titulo, descricao, imagem, alt, Icone }) => (
            <article
              key={titulo}
              className="servico-card group bg-duha-chocolate/50 border border-duha-cappuccino/15 rounded-lg overflow-hidden flex flex-col hover:border-duha-dourado/50 transition-all duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={imagem}
                  alt={alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-duha-espresso/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 w-12 h-12 rounded-lg bg-duha-dourado text-duha-espresso flex items-center justify-center shadow-lg">
                  <Icone className="w-6 h-6" />
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <h3 className="font-serif text-2xl font-bold uppercase tracking-wide text-duha-latte">
                    {titulo}
                  </h3>
                  <p className="text-sm sm:text-base text-duha-cappuccino/90 leading-relaxed">
                    {descricao}
                  </p>
                </div>

                <div className="pt-2">
                  <a
                    href="#orcamento"
                    className="inline-flex items-center text-xs font-semibold uppercase tracking-widest text-duha-dourado hover:text-duha-latte transition-colors"
                  >
                    Solicitar cotação →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

