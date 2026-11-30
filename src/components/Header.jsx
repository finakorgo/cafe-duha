import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { LogoDuha } from './LogoDuha';

const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'A Empresa', href: '#empresa' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Embalagens', href: '#embalagens' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Contato', href: '#contato' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#inicio');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Detecta qual seção está visível na tela para iluminar o item correspondente
      const scrollPosition = window.scrollY + 140;
      for (const link of navLinks) {
        const section = document.querySelector(link.href);
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveHref(link.href);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectLink = (href) => {
    setActiveHref(href);
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-duha-espresso/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-duha-espresso/80 backdrop-blur-sm py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logotipo */}
        <a
          href="#inicio"
          onClick={() => handleSelectLink('#inicio')}
          className="flex items-center gap-3 group"
        >
          <LogoDuha />
          <div className="flex flex-col p-1">
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-duha-latte">
              CAFÉ DUHA
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-duha-cappuccino/80">
              Torrefação & Industrialização
            </span>
          </div>
        </a>

        {/* Navegação Desktop */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleSelectLink(link.href)}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-duha-dourado font-semibold'
                    : 'text-duha-latte/90 hover:text-duha-dourado'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* CTA Desktop */}
        <div className="hidden lg:block">
          <a
            href="#orcamento"
            onClick={() => handleSelectLink('#orcamento')}
            className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-duha-espresso bg-duha-dourado hover:bg-duha-caramelo hover:text-white rounded transition-colors duration-300"
          >
            Solicitar Orçamento
          </a>
        </div>

        {/* Botão Menu Mobile */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          className="lg:hidden p-2 text-duha-latte hover:text-duha-dourado transition-colors"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menu Mobile Dropdown */}
      {menuOpen && (
        <div className="lg:hidden bg-duha-espresso border-t border-duha-chocolate px-6 py-6 space-y-4">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleSelectLink(link.href)}
                  className={`text-base font-medium py-1 transition-colors ${
                    isActive
                      ? 'text-duha-dourado font-semibold'
                      : 'text-duha-latte hover:text-duha-dourado'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          <div className="pt-2">
            <a
              href="#orcamento"
              onClick={() => handleSelectLink('#orcamento')}
              className="block w-full text-center px-5 py-3 text-xs font-semibold uppercase tracking-widest text-duha-espresso bg-duha-dourado hover:bg-duha-caramelo hover:text-white rounded transition-colors"
            >
              Solicitar Orçamento
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

