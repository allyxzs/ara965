import { readFileSync, writeFileSync } from "node:fs";
import { classificar, type Chamado } from "./chamados.ts";
import { imprimirResultado, resultadoDemo } from "./demo.ts";
import { graficoSvg } from "./grafico.ts";
import { servir, PORTA_PADRAO } from "./servidor.ts";

const VERSAO = "1.0.0";
const AJUDA = `ARA 965 — Linguagem Animal (clareira ao amanhecer)
Repertório simulado e rotulado de chamados fictícios: frequência,
duração, repetições e contexto, com classificação de brinquedo por
centroide mais próximo e espectrograma procedural. Não decodifica
animais reais nem substitui pesquisa de campo. Tudo local.

Uso:
  ./bin/ara965 demo                        repertório fictício da demo
  ./bin/ara965 classificar arquivo.json    classifica os chamados do arquivo
  ./bin/ara965 grafico [arquivo]           espectrograma SVG (padrão: stdout)
  ./bin/ara965 serve [--porta N]           clareira web em 127.0.0.1:9650
  ./bin/ara965 --version                   versão
  ./bin/ara965 --help                      esta ajuda

Formato do arquivo (veja exemplo/chamados.json):
  {"chamados":[{"id":"C1","especie":"sabiá-de-mentira","freq_min_hz":3400,
    "freq_max_hz":5100,"duracao_ms":170,"repeticoes":7,
    "contexto":"predador avistado","varredura":"desce"}]}
`;

function main(args: string[]): number {
  const [comando, ...resto] = args;
  try {
    switch (comando) {
      case undefined:
      case "--help":
      case "-h":
      case "help":
      case "ajuda":
        console.log(AJUDA);
        return 0;
      case "--version":
      case "version":
        console.log(`ara965 ${VERSAO}`);
        return 0;
      case "demo":
        imprimirResultado(resultadoDemo());
        return 0;
      case "classificar": {
        if (!resto[0]) throw new Error("uso: classificar arquivo.json");
        const dados = JSON.parse(readFileSync(resto[0], "utf-8")) as
          | { chamados?: Chamado[] }
          | Chamado[];
        const chamados = Array.isArray(dados) ? dados : dados.chamados;
        if (!Array.isArray(chamados)) throw new Error("arquivo sem lista 'chamados'");
        imprimirResultado(classificar(chamados));
        return 0;
      }
      case "grafico": {
        const svg = graficoSvg();
        if (resto[0]) writeFileSync(resto[0], svg);
        else process.stdout.write(svg);
        return 0;
      }
      case "serve": {
        let porta = PORTA_PADRAO;
        for (let i = 0; i < resto.length; i++) {
          if (resto[i] === "--porta" && resto[i + 1]) {
            porta = Number(resto[i + 1]);
            if (!Number.isInteger(porta) || porta <= 0) {
              throw new Error(`porta inválida: ${resto[i + 1]}`);
            }
            i++;
          } else {
            throw new Error(`argumento desconhecido: ${resto[i]}`);
          }
        }
        servir(porta);
        return 0;
      }
      default:
        throw new Error(`comando desconhecido: ${comando} (tente --help)`);
    }
  } catch (e) {
    console.error(`erro: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

process.exitCode = main(process.argv.slice(2));
