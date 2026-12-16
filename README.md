# ARA 965 · Linguagem Animal

![Demonstração do ARA 965: pássaros cantando na clareira, balões de som em ondas](assets/demo.gif)

![Logo do ARA 965](assets/logo.svg)

> **Comunicação de outras espécies decodificada — numa clareira ao
> amanhecer.** Um repertório simulado de chamados fictícios, classificado
> por frequência, duração, repetições e contexto, com espectrograma
> procedural desenhado pelo próprio código.

Família **9xx Inteligência & Pesquisa** dos agentes ARA: local, privado,
sem nuvem, sem contas, sem telemetria. TypeScript no Node 22+ com
**zero dependências** (type stripping nativo, sem build).

> ⚠️ **Simulação rotulada e ressalva científica:** os chamados, as
> espécies e os moldes são fictícios, inventados para demonstração.
> Isto **não decodifica animais reais** nem substitui pesquisa de
> campo — mostra como pesquisadores organizam as medidas antes de
> qualquer conclusão.

## O que ele faz

- **Repertório de chamados fictícios**: cada chamado tem espécie
  inventada, faixa de frequência, duração, repetições, contexto e
  varredura (sobe/desce).
- **Classificação de brinquedo** por centroide mais próximo em quatro
  classes — **alarme** (curto, agudo, em rajada), **contato** (médio e
  espaçado), **cortejo** (longo e variado) e **territorial** (grave e
  insistente) — com distância, **margem** para a segunda opção e o
  lembrete de que contexto importa e o classificador não sabe disso.
- **Espectrograma procedural** tempo × frequência de um chamado, com
  harmônico e envelope, gerado em SVG determinístico pelo próprio
  código. É um desenho do modelo, não uma gravação.
- **Seus próprios chamados fictícios** em JSON.

## Exemplo conferido (saída real da demo)

```console
$ ./bin/ara965 demo
ARA 965 · Linguagem Animal — clareira ao amanhecer
SIMULAÇÃO ROTULADA: chamados fictícios inventados para demonstração. Não decodifica animais reais nem substitui pesquisa de campo.

repertório: 8 chamados fictícios classificados por centroide mais próximo
chamado C1 especie=sabiá-de-mentira classe=alarme distancia=0.352 margem=1.386 segunda=cortejo contexto="predador avistado"
chamado C2 especie=sabiá-de-mentira classe=alarme distancia=0.119 margem=1.357 segunda=cortejo contexto="predador avistado"
chamado C3 especie=tico-tico-fictício classe=contato distancia=0.040 margem=0.978 segunda=territorial contexto="bando em movimento"
chamado C4 especie=tico-tico-fictício classe=contato distancia=0.117 margem=0.858 segunda=territorial contexto="bando em movimento"
chamado C5 especie=beija-flor-inventado classe=cortejo distancia=0.080 margem=1.453 segunda=contato contexto="amanhecer na clareira"
chamado C6 especie=beija-flor-inventado classe=cortejo distancia=0.393 margem=1.073 segunda=alarme contexto="amanhecer na clareira"
chamado C7 especie=coruja-de-papel classe=territorial distancia=0.040 margem=0.978 segunda=contato contexto="poleiro da borda"
chamado C8 especie=coruja-de-papel classe=territorial distancia=0.064 margem=0.880 segunda=contato contexto="poleiro da borda"

resumo: alarme=2 contato=2 cortejo=2 territorial=2
```

## A clareira interativa

![Print da clareira com pássaros, balões de som e caderno de campo](assets/print.png)

```console
$ ./bin/ara965 serve
ARA 965 — clareira em http://127.0.0.1:9650 (só nesta máquina)
```

Céu de amanhecer, copas em camadas, quatro pássaros no galho com balões
de som em ondas concêntricas pulsando, e o caderno de campo pautado com
a classificação, as margens e os selos de resumo por classe.

![Espectrograma procedural do chamado de alarme fictício](assets/grafico.svg)

## Como rodar

Pré-requisito: Node 22.18+. Nenhuma dependência é instalada.

```console
./bin/ara965 demo                            # repertório fictício da demo
./bin/ara965 classificar exemplo/chamados.json # seus chamados em JSON
./bin/ara965 grafico assets/grafico.svg
./bin/ara965 serve                           # http://127.0.0.1:9650
./bin/ara965 --version
```

Formato do arquivo (veja `exemplo/chamados.json`):

```json
{"chamados":[{"id":"C1","especie":"sabiá-de-mentira","freq_min_hz":3400,
  "freq_max_hz":5100,"duracao_ms":170,"repeticoes":7,
  "contexto":"predador avistado","varredura":"desce"}]}
```

Com `make`: `make test`, `make demo`, `make grafico`, `make serve`,
`make assets` (regenera print/GIF com PIL a partir da demo real) e
`make check` (testes + gráfico conferido byte a byte).

## API JSON local

| Rota | Método | O que devolve |
| --- | --- | --- |
| `/api/health` | GET | `{"ok":true,"agente":"ara965","porta":9650,...}` |
| `/api/demo` | GET | classificação completa do repertório da demo |
| `/api/classificar` | POST | `{"chamados":[...]}` → mesmo formato da demo |

## Testes

9 testes (`node --test tests/*.test.ts`): demo com dois chamados de
cada classe, determinismo e margens positivas, alarme/territorial
reconhecidos, entradas inválidas recusadas, espectrograma com forma e
energia na varredura, gráfico determinístico e as rotas do servidor
(health/demo/POST/página/erros).

## Privacidade

Tudo roda em `127.0.0.1:9650`, sem rede externa, sem CDN, sem fontes
externas e sem telemetria. Nenhum som é gravado e nada sai da máquina.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
