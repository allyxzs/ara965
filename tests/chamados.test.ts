import assert from "node:assert/strict";
import test from "node:test";
import { classificar, classificarUm, espectrograma } from "../src/chamados.ts";
import { CHAMADOS_DEMO, resultadoDemo } from "../src/demo.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo classifica dois chamados de cada classe", () => {
  const r = resultadoDemo();
  assert.equal(r.total, 8);
  assert.deepEqual(r.por_classe, { alarme: 2, contato: 2, cortejo: 2, territorial: 2 });
  assert.equal(r.simulacao, true);
  assert.match(r.aviso, /Não decodifica animais reais/);
});

test("demo é determinística e margens são positivas", () => {
  assert.deepEqual(resultadoDemo(), resultadoDemo());
  for (const item of resultadoDemo().classificacoes) {
    assert.ok(item.margem > 0, `${item.id} sem margem`);
    assert.notEqual(item.classe, item.segunda);
  }
});

test("chamado agudo, curto e repetido cai em alarme", () => {
  const item = classificarUm({
    id: "X1", especie: "teste fictício", freq_min_hz: 3500, freq_max_hz: 5200,
    duracao_ms: 160, repeticoes: 8, contexto: "teste",
  });
  assert.equal(item.classe, "alarme");
});

test("chamado grave e insistente cai em territorial", () => {
  const item = classificarUm({
    id: "X2", especie: "teste fictício", freq_min_hz: 1400, freq_max_hz: 2000,
    duracao_ms: 560, repeticoes: 3, contexto: "teste",
  });
  assert.equal(item.classe, "territorial");
});

test("entradas inválidas são recusadas", () => {
  assert.throws(() => classificar([]), /ao menos um/);
  assert.throws(
    () => classificar([{ ...CHAMADOS_DEMO[0], freq_max_hz: 100 }]),
    /freq_max_hz/,
  );
  assert.throws(
    () => classificar([{ ...CHAMADOS_DEMO[0], repeticoes: 0 }]),
    /repeticoes/,
  );
  assert.throws(
    () => classificar([{ ...CHAMADOS_DEMO[0], varredura: "rodopia" }]),
    /varredura/,
  );
});

test("espectrograma procedural tem forma e energia na varredura", () => {
  const { grade, freq_min_hz, freq_max_hz } = espectrograma(CHAMADOS_DEMO[0]);
  assert.equal(grade.length, 18);
  assert.equal(grade[0].length, 28);
  assert.ok(freq_max_hz > freq_min_hz);
  const maximo = Math.max(...grade.flat());
  assert.ok(maximo > 0.8 && maximo <= 1);
  assert.deepEqual(espectrograma(CHAMADOS_DEMO[0]), espectrograma(CHAMADOS_DEMO[0]));
});

test("gráfico SVG é determinístico e rotulado", () => {
  const svg = graficoSvg();
  assert.equal(svg, graficoSvg());
  assert.ok(svg.startsWith("<svg"));
  assert.match(svg, /simulação rotulada/);
  assert.match(svg, /Espectrograma procedural/);
});
