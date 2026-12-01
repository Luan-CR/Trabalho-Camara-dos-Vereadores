// Barra lateral retrátil de navegação SPA usando NavLink do React Router DOM.
import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { salvarSessao, registrarCliqueSessao } from '../utils/storage.js';

// Lista declarativa das seções do portal com identificador, rótulo e rota correspondente.
const ITENS_MENU = [
  { id: 'todas', rotulo: 'Geral', caminho: '/' },
  { id: 'sobre', rotulo: 'Sobre', caminho: '/sobre' },
  { id: 'vereadores', rotulo: 'Vereadores', caminho: '/vereadores' },
  { id: 'noticias', rotulo: 'Notícias', caminho: '/noticias' },
  { id: 'sessoes', rotulo: 'Sessões', caminho: '/sessoes' },
  { id: 'contato', rotulo: 'Contato', caminho: '/contato' },
  { id: 'ouvidoria', rotulo: 'Ouvidoria', caminho: '/ouvidoria' },
];

export default function Sidebar() {
  // Controla se a barra lateral está recolhida ou expandida na tela.
  const [recolhida, setRecolhida] = useState(false);
  const location = useLocation();

  // Salva a seção ativa e incrementa o contador de cliques da sessão no sessionStorage.
  const handleNavegacao = (idSecao) => {
    salvarSessao('secaoAtiva', idSecao);
    registrarCliqueSessao();
  };

  // Mantém o item ativo destacado mesmo quando o usuário abre rotas internas (:id).
  const verificarAtivo = (item, isActive) => {
    if (item.id === 'vereadores' && location.pathname.startsWith('/vereadores')) {
      return true;
    }

    if (item.id === 'noticias' && location.pathname.startsWith('/noticias')) {
      return true;
    }

    return isActive;
  };

  return (
    <nav
      className={`sidebar ${recolhida ? 'sidebar-recolhida' : ''}`}
      aria-label="Menu principal"
    >
      {/* Botão que recolhe ou expande os links do menu lateral. */}
      <button
        type="button"
        id="btn-menu"
        className="btn-menu"
        onClick={() => setRecolhida((ant) => !ant)}
      >
        {recolhida ? 'Mostrar menu' : 'Ocultar menu'}
      </button>

      <p className="titulo-sidebar">Seções</p>

      <ul>
        {ITENS_MENU.map((item) => (
          <li key={item.id}>
            {/* NavLink navega sem recarregar a página e aplica a classe link-ativo na rota atual. */}
            <NavLink
              to={item.caminho}
              end={item.caminho === '/'}
              className={({ isActive }) =>
                verificarAtivo(item, isActive) ? 'link-ativo' : ''
              }
              onClick={() => handleNavegacao(item.id)}
            >
              {item.rotulo}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
