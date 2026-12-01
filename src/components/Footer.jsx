// Rodapé institucional que exibe as estatísticas de acesso persistidas no localStorage.
export default function Footer({
  totalVisitas,
  ultimoAcesso,
  ultimoVereadorConsultado,
}) {
  return (
    <footer>
      <p>Câmara Municipal de Buriti do Codô - Rua Principal, 123 - Centro</p>
      {/* Dados reativos atualizados via props a partir do estado global em App.jsx. */}
      <p id="info-acesso">
        Visitas registradas: {totalVisitas} | Último acesso: {ultimoAcesso} | Último
        parlamentar consultado: {ultimoVereadorConsultado}
      </p>
    </footer>
  );
}
