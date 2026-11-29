import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function WhatsAppButton() {
  const numeroLimpo = siteConfig.whatsappNumero.replace(/\D/g, '');
  const href = numeroLimpo
    ? `https://wa.me{numeroLimpo}?text=${encodeURIComponent(
        'Olá! Gostaria de saber mais sobre os serviços de torrefação, moagem e envasamento da Café Duha.'
      )}`
    : '#orcamento';

  return (
    <a
      href={href}
      target={numeroLimpo ? '_blank' : undefined}
      rel={numeroLimpo ? 'noopener noreferrer' : undefined}
      aria-label="Falar com a Café Duha no WhatsApp"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-duha-verde hover:bg-duha-espresso text-white shadow-2xl border-2 border-duha-dourado/60 flex items-center justify-center transition-transform duration-300 hover:scale-110"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
}
