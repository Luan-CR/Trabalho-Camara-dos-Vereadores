// Cabeçalho institucional com brasão e painel suspenso de configurações de acessibilidade.
import { useState, useEffect, useRef } from 'react';

export default function Header({
  temaEscuro,
  tamanhoFonte,
  onAlternarTema,
  onAlterarFonte,
  onRestaurarPadrao,
}) {
  // Controla se o menu suspenso de acessibilidade está aberto ou oculto.
  const [painelAberto, setPainelAberto] = useState(false);
  const containerRef = useRef(null);

  // Registra um ouvinte global de clique no document para fechar o painel ao clicar fora dele.
  useEffect(() => {
    const fecharAoClicarFora = () => {
      setPainelAberto(false);
    };

    document.addEventListener('click', fecharAoClicarFora);
    // Remove o ouvinte ao desmontar o componente para evitar vazamento de memória.
    return () => {
      document.removeEventListener('click', fecharAoClicarFora);
    };
  }, []);

  // Alterna o painel e usa stopPropagation para o clique não fechar o menu imediatamente.
  const alternarPainel = (event) => {
    event.stopPropagation();
    setPainelAberto((anterior) => !anterior);
  };

  // Impede que cliques dentro do painel se propaguem até o document e fechem o menu.
  const impedirPropagacaoPainel = (event) => {
    event.stopPropagation();
  };

  return (
    <header>
      <div className="cabecalho-container">
        <img
          src="/Imagens/Buriti-do-codo.png"
          id="BuritiLogo"
          alt="Brasão da Câmara Municipal de Buriti do Codô"
        />
        <div className="cabecalho-texto">
          <h1>Câmara Municipal de Buriti do Codô</h1>
          <p id="subtitulo-camara">
            Trabalhando junto com a população por uma cidade melhor
          </p>
        </div>
      </div>

      {/* Painel de acessibilidade: alterna Modo Escuro, tamanho da fonte e restaura padrão. */}
      <div className="config-container" ref={containerRef}>
        <button
          type="button"
          id="btn-config"
          className="btn-config"
          onClick={alternarPainel}
        >
          Configurações
        </button>

        <div
          id="painel-config"
          className={`painel-config ${painelAberto ? '' : 'oculto'}`}
          onClick={impedirPropagacaoPainel}
        >
          <div className="item-config">
            <span>Tema:</span>
            <button
              type="button"
              id="btn-tema"
              className="btn-acao"
              onClick={onAlternarTema}
            >
              {temaEscuro ? 'Modo Claro' : 'Modo Escuro'}
            </button>
          </div>

          <div className="item-config">
            <span>Fonte:</span>
            <div className="controles-fonte">
              <button
                type="button"
                id="btn-diminuir-fonte"
                className="btn-acao"
                onClick={() => onAlterarFonte(-2)}
              >
                A-
              </button>
              <span id="valor-fonte">{tamanhoFonte}px</span>
              <button
                type="button"
                id="btn-aumentar-fonte"
                className="btn-acao"
                onClick={() => onAlterarFonte(2)}
              >
                A+
              </button>
            </div>
          </div>

          <div className="item-config">
            <button
              type="button"
              id="btn-restaurar-config"
              className="btn-acao btn-restaurar"
              onClick={onRestaurarPadrao}
            >
              Restaurar padrão
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
