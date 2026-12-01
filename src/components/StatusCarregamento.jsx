// Componente reutilizável para exibir feedback acessível de carregamento e erros HTTP.
export default function StatusCarregamento({
  carregando,
  erro,
  mensagemCarregando = 'Carregando dados...',
}) {
  // Exibe aviso discreto para leitores de tela (role="status") enquanto a requisição está em curso.
  if (carregando) {
    return (
      <div className="info-contato" role="status" aria-live="polite">
        <p>{mensagemCarregando}</p>
      </div>
    );
  }

  // Exibe alerta prioritário (role="alert") caso a requisição Fetch falhe ou retorne erro HTTP.
  if (erro) {
    return (
      <div className="info-contato" role="alert">
        <p className="mensagem-feedback">{erro}</p>
      </div>
    );
  }

  return null;
}
