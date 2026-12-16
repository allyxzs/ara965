# Changelog — ARA 965 · Linguagem Animal

## 1.0.0 — 2026-12-16

- Primeira versão: repertório de chamados local em TypeScript
  (Node 22+, zero dependências), família 9xx Inteligência & Pesquisa.
- Chamados fictícios simulados e rotulados (frequência, duração,
  repetições, contexto); classificação de brinquedo por centroide
  mais próximo (alarme, contato, cortejo, territorial) com margem.
- Espectrograma procedural determinístico (tempo × frequência)
  gerado pelo próprio código em SVG.
- CLI: `demo` determinística, `classificar arquivo.json`, `grafico`,
  `serve`, `--version`/`--help`.
- Clareira ao amanhecer em `127.0.0.1:9650`: pássaros nos galhos,
  balões de som em ondas e caderno de campo com a classificação.
- API JSON local: `/api/health`, `/api/demo`, `POST /api/classificar`.
- `assets/grafico.svg` conferido byte a byte no CI;
  `demo.gif`/`print.png` com PIL a partir da demo real.
- Ressalva científica: dados fictícios; não decodifica animais reais
  nem substitui pesquisa de campo.
