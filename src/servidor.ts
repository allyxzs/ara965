import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { classificar, type Chamado } from "./chamados.ts";
import { resultadoDemo } from "./demo.ts";
import { PAGINA_HTML } from "./pagina.ts";

export const PORTA_PADRAO = 9650;

function json(res: ServerResponse, status: number, valor: unknown): void {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(valor));
}

async function lerCorpo(req: IncomingMessage): Promise<string> {
  const partes: Buffer[] = [];
  let total = 0;
  for await (const parte of req) {
    total += (parte as Buffer).length;
    if (total > 256 * 1024) throw new Error("corpo grande demais (máx. 256 KB)");
    partes.push(parte as Buffer);
  }
  return Buffer.concat(partes).toString("utf-8");
}

export function criarServidor(): Server {
  return createServer(async (req, res) => {
    const rota = (req.url ?? "/").split("?")[0];
    try {
      if (rota === "/" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
        res.end(PAGINA_HTML);
      } else if (rota === "/api/health" && req.method === "GET") {
        json(res, 200, {
          ok: true, status: "ok", agente: "ara965",
          nome: "Linguagem Animal", porta: PORTA_PADRAO, simulacao: true,
        });
      } else if (rota === "/api/demo" && req.method === "GET") {
        json(res, 200, resultadoDemo());
      } else if (rota === "/api/classificar" && req.method === "POST") {
        const corpo = JSON.parse(await lerCorpo(req)) as { chamados?: Chamado[] } | Chamado[];
        const chamados = Array.isArray(corpo) ? corpo : corpo.chamados;
        if (!Array.isArray(chamados)) {
          json(res, 400, { erro: "campo 'chamados' (lista) obrigatório" });
          return;
        }
        json(res, 200, classificar(chamados));
      } else if (rota === "/api/classificar" || rota === "/api/demo" || rota === "/api/health" || rota === "/") {
        json(res, 405, { erro: "método não permitido" });
      } else {
        json(res, 404, { erro: "rota desconhecida" });
      }
    } catch (e) {
      json(res, 400, { erro: e instanceof Error ? e.message : String(e) });
    }
  });
}

export function servir(porta: number = PORTA_PADRAO): Server {
  const servidor = criarServidor();
  servidor.listen(porta, "127.0.0.1", () => {
    console.log(`ARA 965 — clareira em http://127.0.0.1:${porta} (só nesta máquina)`);
    console.log("Simulação rotulada: chamados fictícios, nenhum animal real.");
  });
  return servidor;
}
