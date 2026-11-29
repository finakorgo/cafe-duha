import { LogoDuha } from './LogoDuha';
import { siteConfig } from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="bg-duha-espresso text-duha-latte border-t border-duha-dourado/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-12 gap-10 pb-10 border-b border-duha-chocolate">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <LogoDuha size="sm" />
              <span className="font-serif text-2xl font-bold tracking-wider text-duha-latte">
                CAFÉ DUHA
              </span>
            </div>
            <p className="text-sm text-duha-cappuccino/85 leading-relaxed max-w-sm">
              Especialistas em prestação de serviços de torrefação, moagem e
              envasamento de café para produtores, empreendedores,
              distribuidores e marcas próprias.
            </p>
            <p className="font-serif italic text-duha-dourado text-sm pt-1">
              “Café Duha — A essência do café em cada detalhe.”
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-duha-dourado">
              Navegação
            </h4>
            <ul className="space-y-2 text-sm text-duha-cappuccino/85">
              <li><a href="#inicio" className="hover:text-duha-dourado transition-colors">Início</a></li>
              <li><a href="#empresa" className="hover:text-duha-dourado transition-colors">A Empresa</a></li>
              <li><a href="#servicos" className="hover:text-duha-dourado transition-colors">Serviços</a></li>
              <li><a href="#embalagens" className="hover:text-duha-dourado transition-colors">Embalagens</a></li>
              <li><a href="#diferenciais" className="hover:text-duha-dourado transition-colors">Diferenciais</a></li>
              <li><a href="#orcamento" className="hover:text-duha-dourado transition-colors">Solicitar Orçamento</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-duha-dourado">
              Contato & Redes Sociais
            </h4>
            <p className="text-sm text-duha-cappuccino/85">{siteConfig.telefoneExibicao}</p>
            <p className="text-sm text-duha-cappuccino/85">
              {siteConfig.emailComercial || siteConfig.emailExibicao}
            </p>
            <p className="text-sm text-duha-cappuccino/85">{siteConfig.endereco}</p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={siteConfig.redesSociais.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-duha-dourado/40 flex items-center justify-center text-duha-dourado hover:bg-duha-dourado hover:text-duha-espresso transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={siteConfig.redesSociais.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-duha-dourado/40 flex items-center justify-center text-duha-dourado hover:bg-duha-dourado hover:text-duha-espresso transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-duha-cappuccino/70">
          <p>© {new Date().getFullYear()} Café Duha. Todos os direitos reservados.</p>
          <p>Torrefação, Moagem e Envasamento de Café.</p>
        </div>
      </div>
    </footer>
  );
}
