import { useRef } from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export function Hero() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-badge', { y: 20, opacity: 0, duration: 0.6 })
        .from('.hero-title', { y: 30, opacity: 0, duration: 0.8 }, '-=0.3')
        .from('.hero-subtitle', { y: 25, opacity: 0, duration: 0.7 }, '-=0.4')
        .from('.hero-actions', { y: 20, opacity: 0, duration: 0.6 }, '-=0.3');

      // Movimento sutil contínuo na imagem de fundo
      gsap.to('.hero-bg', {
        scale: 1.12,
        duration: 18,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="inicio"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-duha-espresso"
    >
      {/* Imagem de Fundo Local */}
      <div
        className="hero-bg absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage: "url('/images/hero-bg.png')",
        }}
        role="img"
        aria-label="Torrador artesanal com grãos de café recém-torrados na Café Duha"
      />

      {/* Sobreposição Escura */}
      <div className="absolute inset-0 bg-gradient-to-r from-duha-espresso/95 via-duha-espresso/75 to-duha-espresso/30" />

      {/* Conteúdo */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl space-y-6">
          
          <h1 className="hero-title font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-duha-latte leading-[1.15]">
            Transformamos café em experiências extraordinárias.
          </h1>

          <p className="hero-subtitle text-lg sm:text-xl text-duha-cappuccino/95 font-light leading-relaxed max-w-2xl">
            Especialistas em torrefação, moagem e envasamento de café. Sua marca,
            nosso conhecimento e a qualidade que seu produto merece.
          </p>

          <div className="hero-actions pt-4 flex flex-col sm:flex-row gap-4">
            <a
              href="#servicos"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 text-xs sm:text-sm font-semibold uppercase tracking-widest text-duha-espresso bg-duha-dourado hover:bg-duha-caramelo hover:text-white rounded transition-all duration-300 shadow-lg"
            >
              Conheça Nossos Serviços
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#orcamento"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 text-xs sm:text-sm font-semibold uppercase tracking-widest text-duha-latte border border-duha-cappuccino/50 hover:border-duha-dourado hover:bg-duha-chocolate/50 rounded transition-all duration-300"
            >
              <FileText className="w-4 h-4 text-duha-dourado" />
              Solicite um Orçamento
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

