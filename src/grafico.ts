import { espectrograma } from "./chamados.ts";
import { CHAMADOS_DEMO, resultadoDemo } from "./demo.ts";

// Espectrograma procedural do chamado C1 (alarme fictício) em SVG:
// tempo no eixo x, frequência no y, energia em tons de mata e sol.
// Determinístico byte a byte.
export function graficoSvg(): string {
  const chamado = CHAMADOS_DEMO[0];
  const { grade, freq_min_hz, freq_max_hz } = espectrograma(chamado);
  const resultado = resultadoDemo();
  const x0 = 110, y0 = 110, largura = 640, altura = 330;
  const colunas = grade[0].length, linhas = grade.length;
  const cw = largura / colunas, ch = altura / linhas;

  const cor = (v: number): string => {
    // mata escura -> verde -> amarelo-sol -> vermelho de alarme
    const paradas: Array<[number, number, number]> = [
      [24, 48, 38], [46, 111, 78], [242, 193, 78], [176, 58, 58],
    ];
    const pos = Math.min(0.999, Math.max(0, v)) * (paradas.length - 1);
    const i = Math.floor(pos), f = pos - i;
    const [r1, g1, b1] = paradas[i], [r2, g2, b2] = paradas[i + 1];
    const canal = (a: number, b: number) => Math.round(a + (b - a) * f);
    return `rgb(${canal(r1, r2)},${canal(g1, g2)},${canal(b1, b2)})`;
  };

  const partes: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="920" height="560" viewBox="0 0 920 560">`,
    `<rect width="920" height="560" fill="#eef3df"/>`,
    `<text x="460" y="48" font-family="Georgia,serif" font-size="25" fill="#23401f" text-anchor="middle">Espectrograma procedural — chamado ${chamado.id} (${chamado.especie})</text>`,
    `<text x="460" y="74" font-family="Georgia,serif" font-style="italic" font-size="14" fill="#5b6b4a" text-anchor="middle">simulação rotulada · classe de brinquedo: alarme · varredura descendente</text>`,
    `<rect x="${x0}" y="${y0}" width="${largura}" height="${altura}" fill="#183026"/>`,
  ];
  grade.forEach((fileira, linha) => {
    fileira.forEach((valor, coluna) => {
      if (valor < 0.03) return;
      partes.push(
        `<rect x="${(x0 + coluna * cw).toFixed(1)}" y="${(y0 + linha * ch).toFixed(1)}" ` +
        `width="${(cw + 0.6).toFixed(1)}" height="${(ch + 0.6).toFixed(1)}" fill="${cor(valor)}"/>`,
      );
    });
  });
  for (let i = 0; i <= 4; i++) {
    const freq = freq_min_hz + (i / 4) * (freq_max_hz - freq_min_hz);
    const y = y0 + altura - (i / 4) * altura;
    partes.push(
      `<text x="${x0 - 10}" y="${(y + 4).toFixed(1)}" font-family="monospace" font-size="12" fill="#5b6b4a" text-anchor="end">${(freq / 1000).toFixed(1)} kHz</text>`,
    );
    const tempo = (i / 4) * chamado.duracao_ms;
    partes.push(
      `<text x="${(x0 + (i / 4) * largura).toFixed(1)}" y="${y0 + altura + 22}" font-family="monospace" font-size="12" fill="#5b6b4a" text-anchor="middle">${tempo.toFixed(0)} ms</text>`,
    );
  }
  partes.push(
    `<text x="${x0 + largura / 2}" y="${y0 + altura + 46}" font-family="Georgia,serif" font-size="13" fill="#23401f" text-anchor="middle">tempo dentro do chamado</text>`,
  );
  const resumo = Object.entries(resultado.por_classe)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([classe, n]) => `${classe}: ${n}`)
    .join(" · ");
  partes.push(
    `<text x="460" y="516" font-family="Georgia,serif" font-size="15" fill="#23401f" text-anchor="middle">repertório da demo — ${resumo}</text>`,
    `<text x="460" y="540" font-family="monospace" font-size="11" fill="#7d8b6a" text-anchor="middle">dados fictícios · não decodifica animais reais · 127.0.0.1:9650</text>`,
    `</svg>`,
  );
  return partes.join("\n") + "\n";
}
