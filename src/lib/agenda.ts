// Lógica do pedido de agendamento (sem banco de dados).
// Os horários vêm do painel (texto livre, ex.: "09:00 às 12:00 e 14:00 às 18:00").

export type Faixa = [number, number]; // [inicio, fim] em minutos desde 00:00
export type HorariosPorDia = Record<number, Faixa[]>; // 0 = domingo ... 6 = sábado

const DIAS: Record<string, number> = {
  domingo: 0, segunda: 1, terca: 2, quarta: 3, quinta: 4, sexta: 5, sabado: 6,
};

function semAcento(texto: string): string {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

export function diaDaSemana(nome: string): number | undefined {
  const chave = semAcento(nome).replace(/[^a-z]/g, '');
  const achado = Object.keys(DIAS).find((d) => chave.startsWith(d));
  return achado === undefined ? undefined : DIAS[achado];
}

const FAIXA = /(\d{1,2})(?:[:h](\d{2})?)?\s*(?:as|a|ate|-|–)\s*(\d{1,2})(?:[:h](\d{2})?)?/g;

/** "09:00 às 12:00 e 14:00 às 18:00" -> [[540,720],[840,1080]]. "Fechado" -> []. */
export function lerFaixas(texto: string): Faixa[] {
  const t = semAcento(texto);
  const faixas: Faixa[] = [];
  for (const m of t.matchAll(FAIXA)) {
    const ini = Number(m[1]) * 60 + Number(m[2] ?? 0);
    const fim = Number(m[3]) * 60 + Number(m[4] ?? 0);
    if (Number(m[1]) <= 24 && Number(m[3]) <= 24 && Number(m[2] ?? 0) < 60 && Number(m[4] ?? 0) < 60 && fim > ini) {
      faixas.push([ini, fim]);
    }
  }
  return faixas;
}

export function lerHorarios(lista: { dia: string; horario: string }[]): HorariosPorDia {
  const resultado: HorariosPorDia = {};
  for (const item of lista) {
    const dia = diaDaSemana(item.dia);
    if (dia === undefined) continue;
    const faixas = lerFaixas(item.horario);
    if (faixas.length) resultado[dia] = faixas;
  }
  return resultado;
}

/** "1h30" -> 90, "2h" -> 120, "45 min" -> 45, "45" -> 45. Sem valor válido: usa o padrão. */
export function lerDuracao(texto: string | undefined, padrao = 60): number {
  if (!texto) return padrao;
  const t = semAcento(texto);
  const h = /(\d+)\s*h(?:\s*(\d{1,2}))?/.exec(t);
  if (h) return Number(h[1]) * 60 + Number(h[2] ?? 0) || padrao;
  const m = /(\d+)\s*(?:min|m\b)?/.exec(t);
  return m ? Number(m[1]) || padrao : padrao;
}

/** Extrai AAAA-MM-DD de "2026-12-25", "2026-12-25T00:00:00Z" ou "25/12/2026". */
export function lerData(texto: string): string | undefined {
  const iso = /(\d{4})-(\d{2})-(\d{2})/.exec(texto);
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;
  const br = /(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(texto);
  if (br) return `${br[3]}-${br[2].padStart(2, '0')}-${br[1].padStart(2, '0')}`;
  return undefined;
}

/** Horários de início possíveis: o atendimento precisa terminar dentro da faixa. */
export function gerarHorarios(faixas: Faixa[], duracao: number, intervalo: number, aPartirDe = 0): number[] {
  const horarios: number[] = [];
  for (const [ini, fim] of faixas) {
    for (let t = ini; t + duracao <= fim; t += intervalo) {
      if (t >= aPartirDe) horarios.push(t);
    }
  }
  return horarios;
}

export function formatarMinutos(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}
