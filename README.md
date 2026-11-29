# Café Duha — Site Institucional

Site institucional moderno, responsivo e profissional desenvolvido para a **Café Duha**, empresa especializada na prestação de serviços de **torrefação, moagem e envasamento de café** para produtores, empreendedores, distribuidores e marcas próprias.

> *"Café Duha — A essência do café em cada detalhe."*

---

## Tecnologias Utilizadas

- **React.js** (estrutura modular baseada em componentes reutilizáveis)
- **Vite** (ambiente de desenvolvimento e empacotamento otimizado)
- **Tailwind CSS v4** (estilização responsiva e paleta de cores customizada)
- **Lucide React** (ícones de interface)
- **HTML5 Semântico & CSS3** (animações suaves e boas práticas de SEO)

---

## Identidade Visual

A paleta de cores e a tipografia foram inspiradas na cultura internacional de cafés especiais e torrefações artesanais:

| Cor | Código Hex | Aplicação |
| :--- | :--- | :--- |
| **Marrom Café Espresso** | `#3B2418` | Fundos escuros, cabeçalho, rodapé e textos principais |
| **Marrom Chocolate** | `#593B2A` | Textos secundários e superfícies de contraste |
| **Caramelo** | `#B77942` | Destaques, subtítulos e estados de interação |
| **Bege Cappuccino** | `#D7BE9E` | Bordas suaves e textos sobre fundos escuros |
| **Creme Latte** | `#F2E8D8` | Fundo principal das seções claras |
| **Verde Café** | `#52634B` | Selos, ícones de destaque e botão de WhatsApp |
| **Dourado Suave** | `#C6A15B` | Botões principais (CTA), logotipo animado e detalhes |

- **Tipografia:** `Playfair Display` (títulos) e `Inter` (textos e formulários).

---

## Estrutura do Projeto

```text
cafe-duha/
├── public/
│   └── images/
│       ├── embalagem-250g.png    # Mockup embalagem 250g
│       └── embalagem-1kg.png     # Mockup embalagem 1kg
├── src/
│   ├── components/
│   │   ├── Contato.jsx           # Informações comerciais e redes sociais
│   │   ├── Diferenciais.jsx      # Seção "Por que escolher a Café Duha?"
│   │   ├── Embalagens.jsx        # Apresentação pacotes 250g, 1kg e marcas próprias
│   │   ├── Empresa.jsx           # Apresentação institucional e compromissos
│   │   ├── Footer.jsx            # Rodapé institucional
│   │   ├── Header.jsx            # Menu fixo responsivo
│   │   ├── Hero.jsx              # Seção inicial de impacto
│   │   ├── LogoDuha.jsx          # Emblema vetorial animado (sol nascente)
│   │   ├── Orcamento.jsx         # Formulário com validação e envio via WhatsApp/E-mail
│   │   ├── Processo.jsx          # Linha do tempo em 5 etapas
│   │   ├── Servicos.jsx          # Cards de Torrefação, Moagem e Envasamento
│   │   └── WhatsAppButton.jsx    # Botão flutuante de atendimento
│   ├── config/
│   │   └── siteConfig.js         # Arquivo centralizado para dados de contato
│   ├── App.jsx                   # Composição principal da página
│   ├── index.css                 # Configuração Tailwind v4 e animações
│   └── main.jsx                  # Ponto de entrada da aplicação
├── index.html                    # Fontes Google e meta tags de SEO / Open Graph
└── package.json
```

---

## Como Configurar os Dados de Contato

Para ativar o envio real de orçamentos e exibir os canais oficiais da empresa, edite o arquivo **`src/config/siteConfig.js`**:

```javascript
export const siteConfig = {
  nomeEmpresa: 'Café Duha',
  whatsappNumero: '5500000000000', // DDI + DDD + número (apenas dígitos)
  whatsappExibicao: '(00) 00000-0000',
  telefoneExibicao: '(00) 0000-0000',
  emailComercial: 'comercial@cafeduha.com.br',
  emailExibicao: 'comercial@cafeduha.com.br',
  endereco: 'Endereço completo da empresa',
  redesSociais: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
};
```

---

## Como Executar Localmente

1. **Clone o repositório:**
   ```bash
   git clone https://github.com
   cd cafe-duha
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

4. **Acesse no navegador:**
   Abra o endereço exibido no terminal (geralmente `http://localhost:5173`).

5. **Gerar versão de produção (Build):**
   ```bash
   npm run build
   ```
