import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { LogoDuha } from "./LogoDuha";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "A Empresa", href: "#empresa" },
  { label: "Serviços", href: "#servicos" },
  { label: "Embalagens", href: "#embalagens" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Contato", href: "#contato" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-duha-espresso/95 backdrop-blur-md shadow-lg py-3"
          : "bg-duha-espresso/80 backdrop-blur-sm py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logotipo */}
        <a href="#inicio" className="flex items-center gap-3 group">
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
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-duha-latte/90 hover:text-duha-dourado transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Desktop */}
        <div className="hidden lg:block">
          <a
            href="#orcamento"
            className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-duha-espresso bg-duha-dourado hover:bg-duha-caramelo hover:text-white rounded transition-colors duration-300"
          >
            Solicitar Orçamento
          </a>
        </div>

        {/* Botão Menu Mobile */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          className="lg:hidden p-2 text-duha-latte hover:text-duha-dourado transition-colors"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menu Mobile Dropdown */}
      {menuOpen && (
        <div className="lg:hidden bg-duha-espresso border-t border-duha-chocolate px-6 py-6 space-y-4">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-base font-medium text-duha-latte hover:text-duha-dourado py-1 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2">
            <a
              href="#orcamento"
              onClick={() => setMenuOpen(false)}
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
