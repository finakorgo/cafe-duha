import { ArrowRight, FileText } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-duha-espresso"
    >
      {/* Imagem de Fundo Local */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage: "url('/images/hero-bg.png')",
        }}
        role="img"
        aria-label="Torrador artesanal com grãos de café recém-torrados na Café Duha"
      />

      {/* Sobreposição Escura Suave para Leitura à Esquerda e Destaque da Foto à Direita */}
      <div className="absolute inset-0 bg-gradient-to-r from-duha-espresso/95 via-duha-espresso/75 to-duha-espresso/30" />

      {/* Conteúdo */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-duha-dourado/40 bg-duha-chocolate/50 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-duha-dourado" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-duha-cappuccino">
              Industrialização de Café para Terceiros
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-duha-latte leading-[1.15]">
            Transformamos café em experiências extraordinárias.
          </h1>

          <p className="text-lg sm:text-xl text-duha-cappuccino/95 font-light leading-relaxed max-w-2xl">
            Especialistas em torrefação, moagem e envasamento de café. Sua marca,
            nosso conhecimento e a qualidade que seu produto merece.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row gap-4">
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
