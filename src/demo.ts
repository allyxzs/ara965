import { CENTROIDES, classificar, type Chamado, type Resultado } from "./chamados.ts";

// Repertório fictício fixo da demo (espécies inventadas, números
// inventados): dois chamados de cada classe de brinquedo.
export const CHAMADOS_DEMO: Chamado[] = [
  { id: "C1", especie: "sabiá-de-mentira", freq_min_hz: 3400, freq_max_hz: 5100, duracao_ms: 170, repeticoes: 7, contexto: "predador avistado", varredura: "desce" },
  { id: "C2", especie: "sabiá-de-mentira", freq_min_hz: 3300, freq_max_hz: 5000, duracao_ms: 200, repeticoes: 6, contexto: "predador avistado", varredura: "desce" },
  { id: "C3", especie: "tico-tico-fictício", freq_min_hz: 2250, freq_max_hz: 2950, duracao_ms: 300, repeticoes: 2, contexto: "bando em movimento" },
  { id: "C4", especie: "tico-tico-fictício", freq_min_hz: 2300, freq_max_hz: 2900, duracao_ms: 350, repeticoes: 2, contexto: "bando em movimento" },
  { id: "C5", especie: "beija-flor-inventado", freq_min_hz: 2700, freq_max_hz: 4100, duracao_ms: 760, repeticoes: 4, contexto: "amanhecer na clareira" },
  { id: "C6", especie: "beija-flor-inventado", freq_min_hz: 2800, freq_max_hz: 4000, duracao_ms: 690, repeticoes: 5, contexto: "amanhecer na clareira" },
  { id: "C7", especie: "coruja-de-papel", freq_min_hz: 1450, freq_max_hz: 2050, duracao_ms: 540, repeticoes: 3, contexto: "poleiro da borda", varredura: "desce" },
  { id: "C8", especie: "coruja-de-papel", freq_min_hz: 1500, freq_max_hz: 2100, duracao_ms: 500, repeticoes: 3, contexto: "poleiro da borda", varredura: "desce" },
];

export function resultadoDemo(): Resultado {
  return classificar(CHAMADOS_DEMO);
}

export function imprimirResultado(r: Resultado): void {
  console.log("ARA 965 · Linguagem Animal — clareira ao amanhecer");
  console.log(r.aviso);
  console.log("");
  console.log(`repertório: ${r.total} chamados fictícios classificados por centroide mais próximo`);
  for (const item of r.classificacoes) {
    console.log(
      `chamado ${item.id} especie=${item.especie} classe=${item.classe} ` +
      `distancia=${item.distancia.toFixed(3)} margem=${item.margem.toFixed(3)} ` +
      `segunda=${item.segunda} contexto="${item.contexto}"`,
    );
  }
  const resumo = Object.entries(r.por_classe)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([classe, n]) => `${classe}=${n}`)
    .join(" ");
  console.log(`\nresumo: ${resumo}`);
  console.log("moldes de brinquedo:");
  for (const molde of CENTROIDES) {
    console.log(`  - ${molde.classe}: ${molde.descricao}`);
  }
  console.log("\ncontexto importa: o mesmo som em contextos diferentes pode " +
    "significar coisas diferentes — o classificador de brinquedo não sabe disso.");
}
