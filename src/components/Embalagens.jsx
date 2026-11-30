import { useRef } from 'react';
import { Package, Sparkles, Tag } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Embalagens() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      tl.from('.embalagem-card', {
        y: 45,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
      }).from(
        '.embalagem-banner',
        {
          y: 25,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
        },
        '-=0.35'
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="embalagens"
      className="py-20 lg:py-28 bg-white/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-duha-caramelo">
            Nossas Embalagens
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-duha-espresso">
            Apresentação profissional que valoriza o seu produto
          </h2>
          <p className="text-duha-chocolate text-base sm:text-lg">
            Trabalhamos com formatos estratégicos para atender tanto o varejo
            especializado quanto cafeterias, escritórios e food service.
          </p>
        </div>

        {/* Cards de 250g e 1kg */}
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Opção 250g */}
          <div className="embalagem-card group bg-duha-latte rounded-xl p-8 border border-duha-cappuccino/60 shadow-lg flex flex-col items-center text-center space-y-6">
            <div className="relative w-full max-w-[280px] aspect-[3/4] rounded-xl overflow-hidden shadow-xl border border-duha-cappuccino/70 bg-[#E6D5BE]">
              <img
                src="/images/embalagem-250g.png"
                alt="Pacote de café Café Duha 250 gramas"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-duha-verde">
                <Package className="w-4 h-4" />
                <span>Formato Varejo & Empórios</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-duha-espresso">
                Pacote de 250 gramas
              </h3>
              <p className="text-sm text-duha-chocolate leading-relaxed max-w-md">
                Ideal para prateleiras de supermercados, empórios, vendas online
                e consumo doméstico, com acabamento sofisticado e selo de
                frescor.
              </p>
            </div>
          </div>

          {/* Opção 1kg */}
          <div className="embalagem-card group bg-duha-latte rounded-xl p-8 border border-duha-cappuccino/60 shadow-lg flex flex-col items-center text-center space-y-6">
            <div className="relative w-full max-w-[280px] aspect-[3/4] rounded-xl overflow-hidden shadow-xl border border-duha-cappuccino/70 bg-[#E6D5BE]">
              <img
                src="/images/embalagem-1kg.png"
                alt="Pacote de café Café Duha 1 quilograma"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-duha-verde">
                <Sparkles className="w-4 h-4" />
                <span>Formato Cafeterias & Food Service</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-duha-espresso">
                Pacote de 1 quilograma
              </h3>
              <p className="text-sm text-duha-chocolate leading-relaxed max-w-md">
                Perfeito para cafeterias, restaurantes, hotéis, escritórios e
                clientes que buscam maior volume com excelente custo-benefício.
              </p>
            </div>
          </div>
        </div>

        {/* Destaque Marcas Próprias */}
        <div className="embalagem-banner mt-12 max-w-5xl mx-auto bg-duha-espresso text-duha-latte rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-duha-dourado/40">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-duha-dourado/20 border border-duha-dourado/40 flex items-center justify-center shrink-0">
              <Tag className="w-6 h-6 text-duha-dourado" />
            </div>
            <div className="space-y-1">
              <h3 className="font-serif text-xl font-bold text-duha-dourado">
                Desenvolvimento para Marcas Próprias
              </h3>
              <p className="text-sm sm:text-base text-duha-cappuccino/90">
                Possibilidade de desenvolver embalagens personalizadas para
                marcas próprias, conforme disponibilidade e condições comerciais.
              </p>
            </div>
          </div>

          <a
            href="#orcamento"
            className="shrink-0 px-6 py-3 text-xs font-semibold uppercase tracking-widest bg-duha-dourado text-duha-espresso hover:bg-duha-caramelo hover:text-white rounded transition-colors"
          >
            Consultar Condições
          </a>
        </div>
      </div>
    </section>
  );
}
