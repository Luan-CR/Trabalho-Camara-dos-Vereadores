# Portal Institucional da Câmara Municipal de Buriti do Codô (SPA)

Aplicação web *Single-Page Application* (SPA) desenvolvida para o **Trabalho 03 (Avaliação Final)** da disciplina de **Programação para a Web I** (Bacharelado em Sistemas de Informação — UFPI), ministrada pelo Prof. Evandro J. R. Silva.
## Integrantes da Equipe

- **Gustavo Antônio de Sousa**
- **Luan Cristian da Silva Rufino**
- **Nilson Bruno dos Santos Lima**
- **Rian de Oliveira Leal**
---

## 1. Conjunto de Ferramentas Utilizadas
- **Bundler / Build Tool:** [Vite](https://vite.dev/) (`^6.0.1`) com `@vitejs/plugin-react` (`^4.3.4`)
- **Framework JavaScript & Roteamento SPA:** [React](https://react.dev/) (`^18.3.1`) e [React Router DOM](https://reactrouter.com/) (`^6.28.0`)
- **Framework CSS:** [Tailwind CSS](https://tailwindcss.com/) (`^4.0.0` via `@tailwindcss/vite`) integrado às variáveis institucionais de Modo Claro/Escuro
- **Linter:** [ESLint](https://eslint.org/) (`^9.15.0`) com plugins `eslint-plugin-react`, `eslint-plugin-react-hooks` e `eslint-plugin-react-refresh`
- **Formatter:** [Prettier](https://prettier.io/) (`^3.3.3`) integrado ao ESLint via `eslint-config-prettier`
---

## 2. Estrutura de Diretórios do Projeto

```text
Trabalho-Pweb/
├── public/
│ ├── data/
│ │ ├── camara.json # Dados institucionais (Sobre, Contato e Ouvidoria)
│ │ ├── noticias.json # 6 matérias legislativas completas
│ │ ├── sessoes.json # 7 sessões plenárias (Ordinárias e Extraordinárias)
│ │ └── vereadores.json # 4 parlamentares da Mesa Diretora e Projetos de Lei
│ └── Imagens/ # Brasão municipal, foto panorâmica e retratos oficiais
├── src/
│ ├── components/
│ │ ├── ContatoSection.jsx
│ │ ├── Footer.jsx
│ │ ├── Header.jsx
│ │ ├── NoticiasSection.jsx
│ │ ├── OuvidoriaSection.jsx
│ │ ├── SessoesSection.jsx
│ │ ├── Sidebar.jsx
│ │ ├── SobreSection.jsx
│ │ ├── StatusCarregamento.jsx
│ │ └── VereadoresSection.jsx
│ ├── pages/
│ │ ├── NoticiaDetalhePage.jsx
│ │ └── VereadorDetalhePage.jsx
│ ├── services/
│ │ └── api.js # Comunicação assíncrona via Fetch API (HTTP GET)
│ ├── styles/
│ │ └── global.css # Import do Tailwind CSS, variáveis e Modo Escuro
│ ├── utils/
│ │ └── storage.js # Persistência: 5 localStorage, 5 sessionStorage e 5 cookies
│ ├── App.jsx # Componente raiz e definição das rotas SPA
│ └── main.jsx # Ponto de entrada React e BrowserRouter
├── .prettierrc
├── CHANGELOG.txt
├── eslint.config.js
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

---

## 3. Pré-requisitos e Instruções de Execução

### Pré-requisitos

- **Node.js** (versão 18, 20 LTS ou 22 LTS) e **npm** instalados.

### Passo a Passo para Executar o Projeto Localmente

1. **Instalar as dependências do projeto:**
Abra o terminal na pasta raiz do projeto e execute:
```bash
npm install
```
2. **Iniciar o servidor de desenvolvimento (Vite):**
```bash
npm run dev
```
Em seguida, acesse no navegador o endereço exibido no terminal (por padrão: `http://localhost:5173`).
3. **Executar o Linter (ESLint) e o Formatter (Prettier):**
```bash
npm run lint
npm run format
```
4. **Gerar a versão otimizada de produção (Build):**
```bash
npm run build
npm run preview
```