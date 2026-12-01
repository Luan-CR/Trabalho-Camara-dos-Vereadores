// Componente raiz da SPA: centraliza o estado global, acessibilidade e as rotas da aplicação.
import { useState, useEffect, useCallback } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import Footer from './components/Footer.jsx';
import SobreSection from './components/SobreSection.jsx';
import VereadoresSection from './components/VereadoresSection.jsx';
import NoticiasSection from './components/NoticiasSection.jsx';
import SessoesSection from './components/SessoesSection.jsx';
import ContatoSection from './components/ContatoSection.jsx';
import OuvidoriaSection from './components/OuvidoriaSection.jsx';
import NoticiaDetalhePage from './pages/NoticiaDetalhePage.jsx';
import VereadorDetalhePage from './pages/VereadorDetalhePage.jsx';
import {
  salvarLocal,
  obterLocal,
  inicializarPreferenciasLocais,
  inicializarDadosSessao,
} from './utils/storage.js';

// Página exibida quando o usuário acessa uma rota inexistente (Erro 404).
function PaginaNaoEncontrada() {
  return (
    <section>
      <Link to="/" className="link-voltar">
        ← Voltar para a página inicial
      </Link>
      <h2>Página não encontrada (Erro 404)</h2>
      <p>A rota solicitada não existe no Portal da Câmara Municipal de Buriti do Codô.</p>
    </section>
  );
}

// Cache por carregamento para evitar contagem dupla de visitas no StrictMode em dev.
let prefsIniciaisCache = null;

export default function App() {
  // Estados globais elevados para sincronizar Header, seções e Footer.
  const [temaEscuro, setTemaEscuro] = useState(() => obterLocal('temaEscuro', 'nao') === 'sim');
  const [tamanhoFonte, setTamanhoFonte] = useState(() => Number(obterLocal('tamanhoFonte', '16')));
  const [totalVisitas, setTotalVisitas] = useState(1);
  const [ultimoAcesso, setUltimoAcesso] = useState('');
  const [ultimoVereadorConsultado, setUltimoVereadorConsultado] = useState('Nenhum');
  const location = useLocation();

  // Carrega preferências do localStorage e inicializa chaves da sessão uma vez por carregamento.
  useEffect(() => {
    if (!prefsIniciaisCache) {
      prefsIniciaisCache = inicializarPreferenciasLocais();
      inicializarDadosSessao();
    }
    setTemaEscuro(prefsIniciaisCache.temaEscuro);
    setTamanhoFonte(prefsIniciaisCache.tamanhoFonte);
    setTotalVisitas(prefsIniciaisCache.totalVisitas);
    setUltimoAcesso(prefsIniciaisCache.ultimoAcesso);
    setUltimoVereadorConsultado(prefsIniciaisCache.ultimoVereadorConsultado);
  }, []);

  // Aplica rolagem suave ao topo e restaura o título padrão fora das páginas de detalhe.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (
      !location.pathname.startsWith('/noticias/') &&
      !location.pathname.startsWith('/vereadores/')
    ) {
      document.title = 'Câmara Municipal de Buriti do Codô';
    }
  }, [location.pathname]);

  // Sincroniza a classe CSS do Modo Escuro no <body> e persiste no localStorage.
  useEffect(() => {
    if (temaEscuro) {
      document.body.classList.add('tema-escuro');
    } else {
      document.body.classList.remove('tema-escuro');
    }
    salvarLocal('temaEscuro', temaEscuro ? 'sim' : 'nao');
  }, [temaEscuro]);

  // Aplica o tamanho da fonte no <body> e salva a preferência no localStorage.
  useEffect(() => {
    document.body.style.fontSize = `${tamanhoFonte}px`;
    salvarLocal('tamanhoFonte', tamanhoFonte);
  }, [tamanhoFonte]);

  // Alterna entre Modo Claro e Modo Escuro invertendo o estado booleano atual.
  const alternarTema = () => {
    setTemaEscuro((anterior) => !anterior);
  };

  // Ajusta a fonte em passos de 2px respeitando os limites de acessibilidade (12px a 22px).
  const alterarTamanhoFonte = (passo = 2) => {
    setTamanhoFonte((atual) => {
      let novo = atual + passo;
      if (novo < 12) novo = 12;
      if (novo > 22) novo = 22;
      return novo;
    });
  };

  // Restaura as configurações visuais de acessibilidade para os valores padrão.
  const restaurarPadrao = () => {
    setTemaEscuro(false);
    setTamanhoFonte(16);
  };

  // Atualiza o último vereador consultado no localStorage e no rodapé; useCallback evita re-renderizações.
  const atualizarUltimoVereador = useCallback((nome) => {
    salvarLocal('ultimoVereadorConsultado', nome);
    setUltimoVereadorConsultado(obterLocal('ultimoVereadorConsultado', nome));
  }, []);

  return (
    <div>
      {/* Link de acessibilidade para pular direto ao conteúdo principal via teclado. */}
      <a href="#conteudo" className="pular-conteudo">
        Pular para o conteúdo
      </a>

      <Header
        temaEscuro={temaEscuro}
        tamanhoFonte={tamanhoFonte}
        onAlternarTema={alternarTema}
        onAlterarFonte={alterarTamanhoFonte}
        onRestaurarPadrao={restaurarPadrao}
      />

      <div className="pagina-container">
        <Sidebar />
        <main id="conteudo">
          {/* Mapa de rotas client-side da SPA gerenciado pelo React Router DOM. */}
          <Routes>
            {/* Rota inicial (Visão Geral): renderiza todas as seções institucionais juntas. */}
            <Route
              path="/"
              element={
                <>
                  <SobreSection />
                  <VereadoresSection
                    onVereadorConsultado={atualizarUltimoVereador}
                  />
                  <NoticiasSection />
                  <SessoesSection />
                  <ContatoSection />
                  <OuvidoriaSection />
                </>
              }
            />
            <Route path="/sobre" element={<SobreSection />} />
            <Route
              path="/vereadores"
              element={
                <VereadoresSection
                  onVereadorConsultado={atualizarUltimoVereador}
                />
              }
            />
            {/* Rota dinâmica de perfil individual do vereador identificada pelo parâmetro :id. */}
            <Route
              path="/vereadores/:id"
              element={
                <VereadorDetalhePage
                  onVereadorConsultado={atualizarUltimoVereador}
                />
              }
            />
            <Route path="/noticias" element={<NoticiasSection />} />
            {/* Rota dinâmica de leitura completa da notícia identificada pelo parâmetro :id. */}
            <Route path="/noticias/:id" element={<NoticiaDetalhePage />} />
            <Route path="/sessoes" element={<SessoesSection />} />
            <Route path="/contato" element={<ContatoSection />} />
            <Route path="/ouvidoria" element={<OuvidoriaSection />} />
            {/* Rota coringa (*) captura endereços inválidos e exibe a página 404. */}
            <Route path="*" element={<PaginaNaoEncontrada />} />
          </Routes>
        </main>
      </div>

      <Footer
        totalVisitas={totalVisitas}
        ultimoAcesso={ultimoAcesso}
        ultimoVereadorConsultado={ultimoVereadorConsultado}
      />
    </div>
  );
}
