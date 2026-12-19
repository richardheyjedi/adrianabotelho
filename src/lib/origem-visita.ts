// Origem da visita (sck e UTMs): vai até o checkout e fica guardada no navegador para quem volta depois.
import { lerEscolha } from '@/lib/meta-pixel';
import { CHAVE_ORIGEM } from '@/lib/chaves-navegador';

type Origem = Record<string, string>;

const PARAMETROS = ['sck', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'src'];

/** Lê a origem no endereço da página. Sem sck, monta com fonte|campanha|meio|conteúdo a partir das UTMs. */
function origemDoEndereco(): Origem {
  const busca = new URLSearchParams(window.location.search);
  const origem: Origem = {};
  PARAMETROS.forEach((nome) => { const valor = busca.get(nome); if (valor) origem[nome] = valor; });
  if (!origem.sck) {
    const partes = ['utm_source', 'utm_campaign', 'utm_medium', 'utm_content'].map((nome) => origem[nome] ?? '');
    if (partes.some(Boolean)) origem.sck = partes.join('|');
  }
  return origem;
}

/** Guarda a origem desta visita. Quem recusou os cookies não tem a origem guardada. */
export function guardarOrigem() {
  const origem = origemDoEndereco();
  try {
    if (lerEscolha() === 'recusado') window.localStorage.removeItem(CHAVE_ORIGEM);
    else if (Object.keys(origem).length) window.localStorage.setItem(CHAVE_ORIGEM, JSON.stringify(origem));
  } catch {
    // Navegador sem acesso ao armazenamento: a origem vale só para esta visita.
  }
}

function origemGuardada(): Origem {
  try {
    const dados: unknown = JSON.parse(window.localStorage.getItem(CHAVE_ORIGEM) ?? '{}');
    return dados && typeof dados === 'object' ? dados as Origem : {};
  } catch {
    return {};
  }
}

/** Acrescenta a origem ao link do checkout, sem trocar o que o link já tem. A visita atual vale mais que a guardada. */
export function linkComOrigem(url: string) {
  const destino = new URL(url);
  const atual = origemDoEndereco();
  const origem = Object.keys(atual).length ? atual : origemGuardada();
  PARAMETROS.forEach((nome) => {
    const valor = origem[nome];
    if (typeof valor === 'string' && valor && !destino.searchParams.has(nome)) destino.searchParams.set(nome, valor);
  });
  return destino.toString();
}
