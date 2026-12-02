import { CheckCircle2 } from 'lucide-react';

const compromissos = [
  'Seleção e qualidade da matéria-prima.',
  'Processos cuidadosos de torrefação.',
  'Moagem conforme a necessidade do cliente.',
  'Padronização e qualidade do produto final.',
  'Envasamento e apresentação profissional.',
];

export function Empresa() {
  return (
    <section id="empresa" className="py-20 lg:py-28 bg-duha-latte">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Imagem */}
          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-2xl border border-duha-cappuccino/50">
              <img
                src="/images/empresa-torrefacao.png"
                alt="Preparação e seleção cuidadosa de café na Café Duha"
                className="w-full h-full object-cover object-[50%_28%]"
                loading="lazy"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-6 -right-6 bg-duha-espresso text-duha-latte p-6 rounded-lg shadow-xl max-w-xs border border-duha-dourado/30">
              <p className="font-serif text-lg italic text-duha-dourado">
                “Sua marca com o cuidado artesanal e a precisão da industrialização profissional.”
              </p>
            </div>
          </div>

          {/* Conteúdo */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-duha-caramelo">
              A Empresa
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-duha-espresso leading-tight">
              A tradição do café, a excelência do processo.
            </h2>

            <p className="text-base sm:text-lg text-duha-chocolate leading-relaxed">
             Dentro de uma cafeteria, entre conversas e xicaras, surgiu uma ideia, movida por paixões e sonhos, e, aliando a vivências e mundos completamente distintos, surgiu o <strong>Café DUHA</strong> torrefação de cafés especiais. E, sobre essa luz, deu-se o despertar de uma grande união.
            </p>

            <p className="text-base text-duha-chocolate/90 leading-relaxed">
             Somos especializados em extrair o melhor do nosso produto, atuamos em cada etapa com rigor técnico e respeito às características sensoriais de cada lote, entregando consistência e valor agregado em cada linha do nosso café.
            </p>

            <div className="pt-2 space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-duha-espresso">
                Nosso compromisso:
              </h3>
              <ul className="space-y-3">
                {compromissos.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-duha-verde shrink-0 mt-0.5" />
                    <span className="text-duha-chocolate font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
