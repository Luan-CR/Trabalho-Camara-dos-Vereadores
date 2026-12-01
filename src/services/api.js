// Camada de comunicação assíncrona via Fetch API para consumir os JSONs estáticos de public/data/.

// Executa requisições HTTP GET tratando falhas de rede, cancelamento (AbortError) e status 4xx/5xx.
export async function requisitarJson(url, options = {}) {
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      ...options,
    });

    // O fetch não rejeita Promises em erros HTTP (4xx/5xx);
    if (!response.ok) {
      const textoErro = await response.text().catch(() => '');
      throw new Error(
        `Erro HTTP ${response.status}: ${textoErro || response.statusText}`
      );
    }
    return await response.json();
  } catch (error) {
    // Repassa AbortError sem logar erro falso quando o usuário troca de rota antes da resposta.
    if (error.name === 'AbortError') {
      throw error;
    }
    console.error(`Falha na requisição assíncrona para ${url}:`, error.message);
    throw error;
  }
}

// Busca os dados institucionais da Câmara (seções Sobre, Contato e etapas da Ouvidoria).
export async function buscarDadosCamara(signal) {
  return await requisitarJson('/data/camara.json', { signal });
}

// Busca a lista completa dos parlamentares.
export async function buscarVereadores(signal) {
  return await requisitarJson('/data/vereadores.json', { signal });
}

// Busca um vereador específico pelo ID da rota e retorna também a lista completa para sugestões.
export async function buscarVereadorPorId(id, signal) {
  const lista = await buscarVereadores(signal);
  const vereador = lista.find((item) => item.id === id) || null;
  return { vereador, todosVereadores: lista };
}

// Busca todas as notícias legislativas cadastradas.
export async function buscarNoticias(signal) {
  return await requisitarJson('/data/noticias.json', { signal });
}

// Busca uma notícia específica pelo ID da rota e retorna as demais para a seção "Outras notícias".
export async function buscarNoticiaPorId(id, signal) {
  const lista = await buscarNoticias(signal);
  const noticia = lista.find((item) => item.id === id) || null;
  return { noticia, todasNoticias: lista };
}

// Busca o cronograma de sessões plenárias ordinárias e extraordinárias.
export async function buscarSessoes(signal) {
  return await requisitarJson('/data/sessoes.json', { signal });
}

// Demonstra consulta com query parameters (?filtro=&ordenacao=) e encadeamento de Promises (.then/.catch).
export function buscarRecursosComFiltro(
  recurso,
  { filtro = '', campo = '', ordenacao = '' } = {},
  signal
) {
  const parametros = new URLSearchParams();

  if (filtro) parametros.set('filtro', filtro);
  if (ordenacao) parametros.set('ordenacao', ordenacao);

  const queryString = parametros.toString() ? `?${parametros.toString()}` : '';

  return fetch(`/data/${recurso}.json${queryString}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Erro HTTP! status: ${response.status}`);
      }
      return response.json();
    })
    .then((lista) => {
      let resultado = Array.isArray(lista) ? [...lista] : [];

      // Aplica filtro textual case-insensitive no campo escolhido quando informado.
      if (filtro && campo) {
        const termo = filtro.toLowerCase().trim();
        resultado = resultado.filter((item) =>
          String(item[campo] ?? '')
            .toLowerCase()
            .includes(termo)
        );
      }

      // Ordena alfabeticamente pelo campo solicitado respeitando acentuação local.
      if (ordenacao) {
        resultado.sort((a, b) =>
          String(a[ordenacao] ?? '').localeCompare(String(b[ordenacao] ?? ''))
        );
      }

      return resultado;
    })
    .catch((error) => {
      if (error.name !== 'AbortError') {
        console.error('Erro no pipeline de Promise chaining:', error.message);
      }
      throw error;
    });
}
