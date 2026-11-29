import { useState } from 'react';
import { MessageCircle, Mail, AlertCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const initialForm = {
  nome: '',
  empresa: '',
  telefone: '',
  email: '',
  quantidadeSacas: '',
  servico: 'Todos',
  embalagem: '250 g',
  mensagem: '',
};

export function Orcamento() {
  const [formData, setFormData] = useState(initialForm);
  const [erros, setErros] = useState({});
  const [avisoConfig, setAvisoConfig] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (erros[name]) {
      setErros((prev) => ({ ...prev, [name]: '' }));
    }
    if (avisoConfig) setAvisoConfig('');
  };

  const validar = () => {
    const novosErros = {};
    if (!formData.nome.trim()) novosErros.nome = 'Informe seu nome completo.';
    if (!formData.empresa.trim()) novosErros.empresa = 'Informe o nome da empresa.';
    if (!formData.telefone.trim()) novosErros.telefone = 'Informe um telefone ou WhatsApp.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      novosErros.email = 'Informe um e-mail válido.';
    }
    if (!formData.quantidadeSacas || Number(formData.quantidadeSacas) <= 0) {
      novosErros.quantidadeSacas = 'Informe a quantidade estimada em sacas de 60 kg.';
    }
    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const montarTextoSolicitacao = () => {
    return [
      `*SOLICITAÇÃO DE ORÇAMENTO — ${siteConfig.nomeEmpresa.toUpperCase()}*`,
      '',
      `*Nome:* ${formData.nome}`,
      `*Empresa:* ${formData.empresa}`,
      `*Telefone/WhatsApp:* ${formData.telefone}`,
      `*E-mail:* ${formData.email}`,
      `*Quantidade estimada:* ${formData.quantidadeSacas} saca(s) de 60 kg`,
      `*Serviço desejado:* ${formData.servico}`,
      `*Embalagem desejada:* ${formData.embalagem}`,
      formData.mensagem ? `*Mensagem adicional:* ${formData.mensagem}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const enviarPorWhatsApp = (e) => {
    e.preventDefault();
    if (!validar()) return;

    const numeroLimpo = siteConfig.whatsappNumero.replace(/\D/g, '');
    if (!numeroLimpo) {
      setAvisoConfig(
        'A integração com o WhatsApp comercial ainda não foi configurada em src/config/siteConfig.js. Nenhum envio foi simulado.'
      );
      return;
    }

    const texto = encodeURIComponent(montarTextoSolicitacao());
    window.open(`https://wa.me{numeroLimpo}?text=${texto}`, '_blank', 'noopener,noreferrer');
  };

  const enviarPorEmail = () => {
    if (!validar()) return;

    if (!siteConfig.emailComercial.trim()) {
      setAvisoConfig(
        'O e-mail comercial de destino ainda não foi configurado em src/config/siteConfig.js. Nenhum envio foi simulado.'
      );
      return;
    }

    const assunto = encodeURIComponent(`Solicitação de Orçamento - ${formData.empresa}`);
    const corpo = encodeURIComponent(montarTextoSolicitacao().replace(/\*/g, ''));
    window.location.href = `mailto:${siteConfig.emailComercial}?subject=${assunto}&body=${corpo}`;
  };

  return (
    <section id="orcamento" className="py-20 lg:py-28 bg-duha-latte">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-duha-caramelo">
            Orçamento Personalizado
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-duha-espresso">
            Solicite um orçamento
          </h2>
          <p className="text-duha-chocolate text-base sm:text-lg">
            Preencha os detalhes do seu projeto de torrefação, moagem ou
            envasamento para receber uma proposta comercial.
          </p>
        </div>

        <form
          onSubmit={enviarPorWhatsApp}
          noValidate
          className="bg-white/85 rounded-2xl p-6 sm:p-10 shadow-xl border border-duha-cappuccino/60 space-y-6"
        >
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="nome" className="block text-xs font-semibold uppercase tracking-wider text-duha-espresso mb-2">
                Nome completo *
              </label>
              <input
                id="nome"
                name="nome"
                type="text"
                value={formData.nome}
                onChange={handleChange}
                placeholder="Seu nome"
                className="w-full px-4 py-3 rounded-lg bg-duha-latte/50 border border-duha-cappuccino focus:border-duha-caramelo focus:outline-none text-duha-espresso"
              />
              {erros.nome && <p className="text-xs text-red-700 mt-1">{erros.nome}</p>}
            </div>

            <div>
              <label htmlFor="empresa" className="block text-xs font-semibold uppercase tracking-wider text-duha-espresso mb-2">
                Nome da empresa *
              </label>
              <input
                id="empresa"
                name="empresa"
                type="text"
                value={formData.empresa}
                onChange={handleChange}
                placeholder="Sua marca ou empresa"
                className="w-full px-4 py-3 rounded-lg bg-duha-latte/50 border border-duha-cappuccino focus:border-duha-caramelo focus:outline-none text-duha-espresso"
              />
              {erros.empresa && <p className="text-xs text-red-700 mt-1">{erros.empresa}</p>}
            </div>

            <div>
              <label htmlFor="telefone" className="block text-xs font-semibold uppercase tracking-wider text-duha-espresso mb-2">
                Telefone / WhatsApp *
              </label>
              <input
                id="telefone"
                name="telefone"
                type="tel"
                value={formData.telefone}
                onChange={handleChange}
                placeholder="(00) 00000-0000"
                className="w-full px-4 py-3 rounded-lg bg-duha-latte/50 border border-duha-cappuccino focus:border-duha-caramelo focus:outline-none text-duha-espresso"
              />
              {erros.telefone && <p className="text-xs text-red-700 mt-1">{erros.telefone}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-duha-espresso mb-2">
                E-mail *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="voce@suaempresa.com.br"
                className="w-full px-4 py-3 rounded-lg bg-duha-latte/50 border border-duha-cappuccino focus:border-duha-caramelo focus:outline-none text-duha-espresso"
              />
              {erros.email && <p className="text-xs text-red-700 mt-1">{erros.email}</p>}
            </div>

            <div>
              <label htmlFor="quantidadeSacas" className="block text-xs font-semibold uppercase tracking-wider text-duha-espresso mb-2">
                Quantidade estimada (sacas de 60 kg) *
              </label>
              <input
                id="quantidadeSacas"
                name="quantidadeSacas"
                type="number"
                min="1"
                value={formData.quantidadeSacas}
                onChange={handleChange}
                placeholder="Ex: 10"
                className="w-full px-4 py-3 rounded-lg bg-duha-latte/50 border border-duha-cappuccino focus:border-duha-caramelo focus:outline-none text-duha-espresso"
              />
              {erros.quantidadeSacas && (
                <p className="text-xs text-red-700 mt-1">{erros.quantidadeSacas}</p>
              )}
            </div>

            <div>
              <label htmlFor="servico" className="block text-xs font-semibold uppercase tracking-wider text-duha-espresso mb-2">
                 Serviço desejado
              </label>
               
               <select
                id="servico"
                name="servico"
                value={formData.servico}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-duha-latte/50 border border-duha-cappuccino focus:border-duha-caramelo focus:outline-none text-duha-espresso"
              >
                <option value="Torrefação">Torrefação</option>
                <option value="Moagem">Moagem</option>
                <option value="Envasamento">Envasamento</option>
                <option value="Todos">Todos (Torrefação, Moagem e Envasamento)</option>
              </select>
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-duha-espresso mb-3">
              Embalagem desejada
            </span>
            <div className="grid grid-cols-2 gap-4 max-w-md">
              {['250 g', '1 kg'].map((opcao) => {
                const selecionada = formData.embalagem === opcao;
                return (
                  <button
                    key={opcao}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, embalagem: opcao }))}
                    className={`flex items-center justify-center gap-2 p-3.5 rounded-lg border font-medium transition-all cursor-pointer ${
                      selecionada
                        ? 'bg-duha-espresso text-duha-dourado border-duha-espresso'
                        : 'bg-duha-latte/40 text-duha-espresso border-duha-cappuccino hover:border-duha-caramelo'
                    }`}
                  >
                    Pacote de {opcao}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="mensagem" className="block text-xs font-semibold uppercase tracking-wider text-duha-espresso mb-2">
              Mensagem adicional
            </label>
            <textarea
              id="mensagem"
              name="mensagem"
              rows={4}
              value={formData.mensagem}
              onChange={handleChange}
              placeholder="Descreva detalhes sobre o perfil de torra, granulometria ou projeto de marca própria..."
              className="w-full px-4 py-3 rounded-lg bg-duha-latte/50 border border-duha-cappuccino focus:border-duha-caramelo focus:outline-none text-duha-espresso"
            />
          </div>

          {avisoConfig && (
            <div
              role="alert"
              className="flex items-start gap-3 p-4 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 text-sm"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-amber-700" />
              <p>{avisoConfig}</p>
            </div>
          )}

          <div className="pt-2 flex flex-col sm:flex-row gap-4">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 text-xs sm:text-sm font-semibold uppercase tracking-widest text-duha-espresso bg-duha-dourado hover:bg-duha-caramelo hover:text-white rounded-lg transition-colors shadow-md cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              Enviar Solicitação de Orçamento
            </button>

            <button
              type="button"
              onClick={enviarPorEmail}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 text-xs sm:text-sm font-semibold uppercase tracking-widest text-duha-espresso border border-duha-espresso/40 hover:bg-duha-espresso hover:text-duha-latte rounded-lg transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              Enviar por E-mail
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
 