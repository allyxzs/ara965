// Núcleo do ARA 965: repertório SIMULADO de chamados fictícios e
// classificação de brinquedo por centroide mais próximo. Nenhum som
// real é gravado ou analisado; os números são inventados para
// mostrar como pesquisadores organizam frequência, duração,
// repetições e contexto antes de qualquer conclusão científica.

export const AVISO =
  "SIMULAÇÃO ROTULADA: chamados fictícios inventados para demonstração. " +
  "Não decodifica animais reais nem substitui pesquisa de campo.";

export interface Chamado {
  id: string;
  especie: string;
  freq_min_hz: number;
  freq_max_hz: number;
  duracao_ms: number;
  repeticoes: number;
  contexto: string;
  varredura?: string; // "sobe" (padrão) ou "desce"
}

export interface Classificacao {
  id: string;
  especie: string;
  contexto: string;
  classe: string;
  distancia: number;
  margem: number;
  segunda: string;
}

export interface Resultado {
  agente: string;
  simulacao: boolean;
  aviso: string;
  total: number;
  classificacoes: Classificacao[];
  por_classe: Record<string, number>;
  por_contexto: Record<string, number>;
}

interface Centroide {
  classe: string;
  freq_centro_hz: number;
  largura_hz: number;
  duracao_ms: number;
  repeticoes: number;
  descricao: string;
}

// Moldes de brinquedo (valores didáticos, não medidas de espécie alguma).
export const CENTROIDES: Centroide[] = [
  { classe: "alarme", freq_centro_hz: 4200, largura_hz: 1800, duracao_ms: 180, repeticoes: 6,
    descricao: "curto, agudo, largo e repetido em rajada" },
  { classe: "contato", freq_centro_hz: 2600, largura_hz: 700, duracao_ms: 320, repeticoes: 2,
    descricao: "médio, estreito e espaçado, para manter o grupo junto" },
  { classe: "cortejo", freq_centro_hz: 3400, largura_hz: 1400, duracao_ms: 720, repeticoes: 4,
    descricao: "longo, variado e repetido em frase" },
  { classe: "territorial", freq_centro_hz: 1750, largura_hz: 600, duracao_ms: 520, repeticoes: 3,
    descricao: "grave, estreito e insistente no mesmo poleiro" },
];

function vetor(freqCentro: number, largura: number, duracao: number, repeticoes: number): number[] {
  // Escalas didáticas: 1 kHz, 1 kHz, 500 ms e 3 repetições valem ~1.
  return [freqCentro / 1000, largura / 1000, duracao / 500, repeticoes / 3];
}

export function validarChamado(c: Chamado, indice: number): void {
  const onde = `chamado ${indice + 1} (${c?.id ?? "sem id"})`;
  if (!c || typeof c.id !== "string" || c.id.trim() === "") throw new Error(`${onde}: id obrigatório`);
  if (typeof c.especie !== "string" || c.especie.trim() === "") throw new Error(`${onde}: especie obrigatória`);
  for (const campo of ["freq_min_hz", "freq_max_hz", "duracao_ms", "repeticoes"] as const) {
    if (typeof c[campo] !== "number" || !Number.isFinite(c[campo]) || c[campo] <= 0) {
      throw new Error(`${onde}: ${campo} deve ser número positivo`);
    }
  }
  if (c.freq_max_hz <= c.freq_min_hz) throw new Error(`${onde}: freq_max_hz deve passar freq_min_hz`);
  if (c.freq_max_hz > 20000) throw new Error(`${onde}: frequência acima de 20 kHz fora do brinquedo`);
  if (c.duracao_ms > 10000) throw new Error(`${onde}: duracao_ms acima de 10 s fora do brinquedo`);
  if (!Number.isInteger(c.repeticoes) || c.repeticoes > 50) {
    throw new Error(`${onde}: repeticoes deve ser inteiro entre 1 e 50`);
  }
  if (c.varredura !== undefined && c.varredura !== "sobe" && c.varredura !== "desce") {
    throw new Error(`${onde}: varredura deve ser "sobe" ou "desce"`);
  }
}

export function classificarUm(c: Chamado): Classificacao {
  const centro = (c.freq_min_hz + c.freq_max_hz) / 2;
  const largura = c.freq_max_hz - c.freq_min_hz;
  const v = vetor(centro, largura, c.duracao_ms, c.repeticoes);
  const distancias = CENTROIDES.map((molde) => {
    const m = vetor(molde.freq_centro_hz, molde.largura_hz, molde.duracao_ms, molde.repeticoes);
    const d = Math.sqrt(v.reduce((soma, x, i) => soma + (x - m[i]) ** 2, 0));
    return { classe: molde.classe, distancia: d };
  }).sort((a, b) => a.distancia - b.distancia);
  return {
    id: c.id,
    especie: c.especie,
    contexto: c.contexto || "sem contexto",
    classe: distancias[0].classe,
    distancia: Number(distancias[0].distancia.toFixed(4)),
    margem: Number((distancias[1].distancia - distancias[0].distancia).toFixed(4)),
    segunda: distancias[1].classe,
  };
}

export function classificar(chamados: Chamado[]): Resultado {
  if (!Array.isArray(chamados) || chamados.length === 0) {
    throw new Error("informe ao menos um chamado");
  }
  if (chamados.length > 200) throw new Error("no máximo 200 chamados por vez");
  chamados.forEach(validarChamado);
  const classificacoes = chamados.map(classificarUm);
  const porClasse: Record<string, number> = {};
  const porContexto: Record<string, number> = {};
  for (const item of classificacoes) {
    porClasse[item.classe] = (porClasse[item.classe] ?? 0) + 1;
    porContexto[item.contexto] = (porContexto[item.contexto] ?? 0) + 1;
  }
  return {
    agente: "ara965",
    simulacao: true,
    aviso: AVISO,
    total: classificacoes.length,
    classificacoes,
    por_classe: porClasse,
    por_contexto: porContexto,
  };
}

// Espectrograma procedural determinístico: grade tempo × frequência
// com a energia concentrada na varredura do chamado (+ 1 harmônico).
// Intensidades em [0, 1]; é um desenho do modelo, não uma gravação.
export function espectrograma(
  c: Chamado,
  colunas = 28,
  linhas = 18,
): { grade: number[][]; freq_min_hz: number; freq_max_hz: number } {
  validarChamado(c, 0);
  const fMin = Math.max(200, c.freq_min_hz - 900);
  const fMax = c.freq_max_hz + 900;
  const grade: number[][] = [];
  for (let linha = 0; linha < linhas; linha++) {
    const freq = fMax - ((linha + 0.5) / linhas) * (fMax - fMin);
    const fileira: number[] = [];
    for (let coluna = 0; coluna < colunas; coluna++) {
      const t = colunas === 1 ? 0 : coluna / (colunas - 1);
      const fracao = c.varredura === "desce" ? 1 - t : t;
      const instantanea = c.freq_min_hz + fracao * (c.freq_max_hz - c.freq_min_hz);
      const envelope = Math.sin(Math.PI * Math.min(1, Math.max(0, t))) ** 0.7;
      const principal = Math.exp(-((freq - instantanea) ** 2) / (2 * 260 ** 2));
      const harmonico = 0.45 * Math.exp(-((freq - instantanea * 1.5) ** 2) / (2 * 320 ** 2));
      const ruido = 0.04 * ((linha * 31 + coluna * 17) % 7) / 6;
      fileira.push(Number(Math.min(1, envelope * (principal + harmonico) + ruido).toFixed(4)));
    }
    grade.push(fileira);
  }
  return { grade, freq_min_hz: fMin, freq_max_hz: fMax };
}
