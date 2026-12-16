import assert from "node:assert/strict";
import test from "node:test";
import { criarServidor } from "../src/servidor.ts";

async function comServidor(fn: (base: string) => Promise<void>): Promise<void> {
  const servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  const porta = typeof endereco === "object" && endereco ? endereco.port : 0;
  try {
    await fn(`http://127.0.0.1:${porta}`);
  } finally {
    servidor.close();
  }
}

test("health, demo e página", async () => {
  await comServidor(async (base) => {
    const health = await (await fetch(`${base}/api/health`)).json() as Record<string, unknown>;
    assert.equal(health.ok, true);
    assert.equal(health.agente, "ara965");
    assert.equal(health.porta, 9650);

    const demo = await (await fetch(`${base}/api/demo`)).json() as { total: number };
    assert.equal(demo.total, 8);

    const pagina = await (await fetch(`${base}/`)).text();
    assert.match(pagina, /Clareira/);
    assert.match(pagina, /Caderno de campo/);
  });
});

test("POST classificar e erros", async () => {
  await comServidor(async (base) => {
    const resposta = await fetch(`${base}/api/classificar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chamados: [{
          id: "T1", especie: "teste fictício", freq_min_hz: 2250, freq_max_hz: 2950,
          duracao_ms: 300, repeticoes: 2, contexto: "teste",
        }],
      }),
    });
    assert.equal(resposta.status, 200);
    const corpo = await resposta.json() as { classificacoes: Array<{ classe: string }> };
    assert.equal(corpo.classificacoes[0].classe, "contato");

    const vazio = await fetch(`${base}/api/classificar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chamados: [] }),
    });
    assert.equal(vazio.status, 400);

    assert.equal((await fetch(`${base}/nada`)).status, 404);
    assert.equal(
      (await fetch(`${base}/api/demo`, { method: "DELETE" })).status,
      405,
    );
  });
});
