// Módulo ES6 de persistência no navegador: centraliza localStorage, sessionStorage e Cookies HTTP.

// Grava uma chave no localStorage convertendo o valor para string (armazenamento permanente).
export const salvarLocal = function (chave, valor) {
  localStorage.setItem(chave, String(valor));
};

// Lê uma chave do localStorage e usa o operador ?? para retornar o padrão quando não existir.
export const obterLocal = (chave, padrao = null) => {
  const valor = localStorage.getItem(chave);
  return valor ?? padrao;
};

// Inicializa e atualiza as 5 chaves permanentes do localStorage ao carregar a aplicação.
export function inicializarPreferenciasLocais() {
  const temaSalvo = obterLocal('temaEscuro', 'nao');
  const fonteSalva = Number(obterLocal('tamanhoFonte', '16'));
  const visitasAnteriores = Number(obterLocal('totalVisitas', '0'));
  const novoTotalVisitas = visitasAnteriores + 1;
  const dataAtual = new Date().toLocaleDateString('pt-BR');
  const ultimoConsultado = obterLocal('ultimoVereadorConsultado', 'Nenhum');
  salvarLocal('temaEscuro', temaSalvo);
  salvarLocal('tamanhoFonte', fonteSalva);
  salvarLocal('totalVisitas', novoTotalVisitas);
  salvarLocal('ultimoAcesso', dataAtual);
  salvarLocal('ultimoVereadorConsultado', ultimoConsultado);
  return {
    temaEscuro: temaSalvo === 'sim',
    tamanhoFonte: fonteSalva,
    totalVisitas: novoTotalVisitas,
    ultimoAcesso: dataAtual,
    ultimoVereadorConsultado: ultimoConsultado,
  };
}

// Grava uma chave no sessionStorage (persiste apenas enquanto a aba do navegador estiver aberta).
export const salvarSessao = function (chave, valor) {
  sessionStorage.setItem(chave, String(valor));
};

// Lê uma chave do sessionStorage retornando o valor padrão caso ainda não exista.
export const obterSessao = (chave, padrao = '') => {
  const valor = sessionStorage.getItem(chave);
  return valor ?? padrao;
};

// Inicializa as 5 chaves de estado temporário da aba atual no sessionStorage.
export function inicializarDadosSessao() {
  const secaoAtiva = obterSessao('secaoAtiva', 'todas');
  const termoBuscaNoticia = obterSessao('termoBuscaNoticia', '');
  const filtroTipoSessao = obterSessao('filtroTipoSessao', 'todas');
  const noticiasMarcadas = obterSessao('noticiasMarcadas', '0');
  const cliquesSessao = obterSessao('cliquesSessao', '0');
  salvarSessao('secaoAtiva', secaoAtiva);
  salvarSessao('termoBuscaNoticia', termoBuscaNoticia);
  salvarSessao('filtroTipoSessao', filtroTipoSessao);
  salvarSessao('noticiasMarcadas', noticiasMarcadas);
  salvarSessao('cliquesSessao', cliquesSessao);
  return {
    secaoAtiva,
    termoBuscaNoticia,
    filtroTipoSessao,
    noticiasMarcadas: Number(noticiasMarcadas),
    cliquesSessao: Number(cliquesSessao),
  };
}

// Incrementa o contador de cliques de navegação realizados na sessão atual.
export function registrarCliqueSessao() {
  const cliques = Number(obterSessao('cliquesSessao', '0')) + 1;
  salvarSessao('cliquesSessao', cliques);
  return cliques;
}

// Incrementa o total de notícias abertas para leitura durante a sessão atual.
export function incrementarNoticiasMarcadas() {
  const totalLidas = Number(obterSessao('noticiasMarcadas', '0')) + 1;
  salvarSessao('noticiasMarcadas', totalLidas);
  return totalLidas;
}

// Grava um cookie HTTP com codificação segura (encodeURIComponent), validade em dias e SameSite=Lax.
export function definirCookie(nome, valor, dias = 7) {
  const segundos = dias * 24 * 60 * 60;
  document.cookie = `${encodeURIComponent(nome)}=${encodeURIComponent(
    valor
  )}; max-age=${segundos}; path=/; SameSite=Lax`;
}

// Percorre document.cookie e decodifica o valor do cookie solicitado pelo nome.
export function lerCookie(nome, padrao = '') {
  const nomeCodificado = `${encodeURIComponent(nome)}=`;
  const partes = document.cookie.split(';');
  for (const parte of partes) {
    const item = parte.trim();
    if (item.indexOf(nomeCodificado) === 0) {
      return decodeURIComponent(item.substring(nomeCodificado.length));
    }
  }
  return padrao;
}

// Inicializa os 5 cookies HTTP usados para autopreenchimento e estatísticas da Ouvidoria.
export function inicializarCookiesOuvidoria() {
  const nomeSalvo = lerCookie('cidadaoNome', '');
  const emailSalvo = lerCookie('cidadaoEmail', '');
  const assuntoSalvo = lerCookie('ultimoAssuntoOuvidoria', '');
  const dataSalva = lerCookie('dataUltimoEnvio', 'Nenhum');
  const totalEnviadas = lerCookie('totalManifestacoesEnviadas', '0');
  definirCookie('cidadaoNome', nomeSalvo);
  definirCookie('cidadaoEmail', emailSalvo);
  definirCookie('ultimoAssuntoOuvidoria', assuntoSalvo);
  definirCookie('dataUltimoEnvio', dataSalva);
  definirCookie('totalManifestacoesEnviadas', totalEnviadas);
  return {
    cidadaoNome: nomeSalvo,
    cidadaoEmail: emailSalvo,
    ultimoAssuntoOuvidoria: assuntoSalvo,
    dataUltimoEnvio: dataSalva,
    totalManifestacoesEnviadas: Number(totalEnviadas),
  };
}

// Atualiza os 5 cookies da Ouvidoria após um envio válido e incrementa o total de manifestações.
export function registrarEnvioCookiesOuvidoria({ nome, email, assunto, dataEnvio }) {
  const totalAnterior = Number(lerCookie('totalManifestacoesEnviadas', '0'));
  const novoTotal = totalAnterior + 1;
  definirCookie('cidadaoNome', nome);
  definirCookie('cidadaoEmail', email);
  definirCookie('ultimoAssuntoOuvidoria', assunto);
  definirCookie('dataUltimoEnvio', dataEnvio);
  definirCookie('totalManifestacoesEnviadas', novoTotal);
  return novoTotal;
}

// Recupera e desserializa (JSON.parse) a lista de protocolos da Ouvidoria salvos na sessão.
export function obterProtocolosSessao() {
  try {
    const bruto = sessionStorage.getItem('protocolosOuvidoriaSessao');
    return bruto ? JSON.parse(bruto) : [];
  } catch (_erro) {
    return [];
  }
}

// Serializa (JSON.stringify) e salva os protocolos da Ouvidoria no sessionStorage.
export function salvarProtocolosSessao(lista) {
  try {
    sessionStorage.setItem('protocolosOuvidoriaSessao', JSON.stringify(lista));
  } catch (_erro) {
    // Ignora falha de cota
  }
}
