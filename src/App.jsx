import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Empresa } from './components/Empresa';
import { Servicos } from './components/Servicos';
import { Embalagens } from './components/Embalagens';
import { Diferenciais } from './components/Diferenciais';
import { Processo } from './components/Processo';
import { Orcamento } from './components/Orcamento';
import { Contato } from './components/Contato';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-duha-latte text-duha-espresso font-sans">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Empresa />
        <Servicos />
        <Embalagens />
        <Diferenciais />
        <Processo />
        <Orcamento />
        <Contato />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

