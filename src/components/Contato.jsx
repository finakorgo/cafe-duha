import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function Contato() {
  const numeroLimpo = siteConfig.whatsappNumero.replace(/\D/g, '');
  const whatsappHref = numeroLimpo ? `https://wa.me{numeroLimpo}` : '#orcamento';

  return (
    <section id="contato" className="py-20 lg:py-24 bg-white/70 border-t border-duha-cappuccino/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-duha-caramelo">
              Contato
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-duha-espresso">
              Fale com a {siteConfig.nomeEmpresa}
            </h2>
            <p className="text-duha-chocolate leading-relaxed">
              Entre em contato com nossa equipe comercial para esclarecer
              dúvidas sobre processos, prazos e atendimento para a sua marca.
            </p>

            <div className="pt-2 flex items-center gap-4">
              <a
                href={siteConfig.redesSociais.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Café Duha"
                className="w-11 h-11 rounded-full bg-duha-espresso text-duha-dourado hover:bg-duha-caramelo hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={siteConfig.redesSociais.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Café Duha"
                className="w-11 h-11 rounded-full bg-duha-espresso text-duha-dourado hover:bg-duha-caramelo hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            <div className="bg-duha-latte p-6 rounded-xl border border-duha-cappuccino/60 space-y-2">
              <div className="w-10 h-10 rounded-lg bg-duha-espresso text-duha-dourado flex items-center justify-center mb-3">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-duha-espresso">
                Telefone e WhatsApp
              </h3>
              <p className="text-sm text-duha-chocolate">{siteConfig.telefoneExibicao}</p>
              <a
                href={whatsappHref}
                target={numeroLimpo ? '_blank' : undefined}
                rel={numeroLimpo ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-duha-verde hover:underline pt-1"
              >
                <MessageCircle className="w-4 h-4" />
                {siteConfig.whatsappExibicao}
              </a>
            </div>

            <div className="bg-duha-latte p-6 rounded-xl border border-duha-cappuccino/60 space-y-2">
              <div className="w-10 h-10 rounded-lg bg-duha-espresso text-duha-dourado flex items-center justify-center mb-3">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-duha-espresso">
                E-mail Comercial
              </h3>
              <p className="text-sm text-duha-chocolate break-all">
                {siteConfig.emailComercial || siteConfig.emailExibicao}
              </p>
            </div>

            <div className="sm:col-span-2 bg-duha-latte p-6 rounded-xl border border-duha-cappuccino/60 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-duha-espresso text-duha-dourado flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-duha-espresso">
                  Endereço
                </h3>
                <p className="text-sm text-duha-chocolate mt-1">{siteConfig.endereco}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
