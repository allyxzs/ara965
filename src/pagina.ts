// Clareira ao amanhecer: céu claro, copas em camadas, galho com
// pássaros e baloes de som em ondas concêntricas; caderno de campo
// pautado embaixo com a classificação. Tudo inline, sem CDN.
export const PAGINA_HTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 965 — Clareira da Linguagem Animal</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;font-family:Georgia,'Times New Roman',serif;color:#23401f;
    background:linear-gradient(180deg,#f6e8c8 0,#dcebc8 300px,#b9d6a4 560px,#8fbc7c 100%)}
  .clareira{max-width:1020px;margin:0 auto;padding:26px 16px 42px}
  .cabeca{text-align:center}
  .cabeca h1{margin:0;font-size:30px;letter-spacing:2px;text-transform:uppercase}
  .cabeca p{margin:6px 0 0;font-style:italic;color:#47603c}
  .cena{margin-top:18px;border:3px solid #5b4230;border-radius:16px;overflow:hidden;
    box-shadow:0 18px 44px rgba(35,64,31,.35);background:#f3ecd4}
  .cena svg{width:100%;height:auto;display:block}
  .onda{transform-origin:center;animation:pulsar 2.6s ease-out infinite}
  .onda2{animation-delay:.7s}.onda3{animation-delay:1.4s}
  @keyframes pulsar{0%{opacity:.95}70%{opacity:.25}100%{opacity:.95}}
  .controles{display:flex;gap:14px;justify-content:center;align-items:center;
    padding:14px;background:#f7efdb;border-top:1px dashed #b9a888;flex-wrap:wrap}
  button{background:#2e6f4e;color:#fdf6ea;border:2px solid #1f4e36;border-radius:20px;
    font-family:Georgia,serif;font-size:15px;padding:8px 22px;cursor:pointer;letter-spacing:1px}
  button:hover{background:#38855e}
  .caderno{margin-top:20px;background:#fdf6ea;border:1px solid #cbb894;border-radius:6px;
    padding:18px 22px;box-shadow:0 12px 30px rgba(35,64,31,.28);
    background-image:repeating-linear-gradient(180deg,transparent 0 25px,rgba(74,124,67,.13) 25px 26px)}
  .caderno h2{margin:0 0 10px;font-size:17px;letter-spacing:1px;text-transform:uppercase;color:#47603c}
  table{border-collapse:collapse;font-family:ui-monospace,monospace;font-size:13px;width:100%}
  th,td{padding:4px 8px;text-align:left}
  td.classe{font-weight:bold}
  .alarme{color:#b03a3a}.contato{color:#2e6f8e}.cortejo{color:#c2691e}.territorial{color:#5b4a8a}
  .resumo{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
  .selo{font-family:ui-monospace,monospace;font-size:12.5px;background:#eef3df;
    border:1px solid #a9c48f;border-radius:14px;padding:5px 13px}
  .aviso{font-family:ui-monospace,monospace;font-size:12.5px;color:#57142a;background:#fbeef0;
    border:1px dashed #b03a5b;border-radius:4px;padding:9px 13px;margin-top:16px}
  footer{margin-top:22px;text-align:center;color:#47603c;font-style:italic;font-size:13px}
</style>
</head>
<body>
<div class="clareira">
  <div class="cabeca">
    <h1>ARA 965 · Linguagem Animal</h1>
    <p>comunicação de outras espécies decodificada — numa clareira ao amanhecer</p>
  </div>
  <div class="cena" aria-label="Clareira com pássaros cantando nos galhos">
    <svg viewBox="0 0 980 380" role="img">
      <rect width="980" height="380" fill="#f6e8c8"/>
      <circle cx="856" cy="66" r="38" fill="#f2c14e"/>
      <g fill="#7fae6d"><circle cx="70" cy="120" r="86"/><circle cx="190" cy="84" r="70"/>
      <circle cx="820" cy="110" r="92"/><circle cx="700" cy="76" r="62"/></g>
      <g fill="#4a7c43"><circle cx="120" cy="170" r="78"/><circle cx="880" cy="176" r="84"/>
      <circle cx="250" cy="130" r="52"/><circle cx="740" cy="128" r="56"/></g>
      <path d="M0 330 Q240 296 490 322 T980 316 L980 380 L0 380 Z" fill="#5d9455"/>
      <path d="M60 252 Q360 214 620 240" fill="none" stroke="#5b4230" stroke-width="11" stroke-linecap="round"/>
      <path d="M330 234 Q430 196 540 204" fill="none" stroke="#5b4230" stroke-width="7" stroke-linecap="round"/>
      <g id="passaros"></g>
      <g id="baloes"></g>
    </svg>
    <div class="controles">
      <span>repertório fictício de 8 chamados, 4 classes de brinquedo</span>
      <button id="rodar" type="button">Ouvir a clareira (rodar a demo)</button>
    </div>
  </div>
  <section class="caderno">
    <h2>Caderno de campo — classificação de brinquedo</h2>
    <div id="tabela">carregando…</div>
    <div class="resumo" id="resumo"></div>
    <p class="aviso" id="aviso"></p>
  </section>
  <footer>local e privado · 127.0.0.1:9650 · nada sai desta máquina</footer>
</div>
<script>
const LUGARES = [[170,218,'#2e6f8e','#f2c14e'],[330,200,'#b03a3a','#f6e8c8'],
  [470,186,'#c2691e','#7fb069'],[590,222,'#5b4a8a','#d8e2ef']];
function desenharCena(){
  let passaros = '', baloes = '';
  LUGARES.forEach(function(lugar, i){
    const x = lugar[0], y = lugar[1], corpo = lugar[2], peito = lugar[3];
    passaros += '<g><ellipse cx="'+x+'" cy="'+y+'" rx="34" ry="22" fill="'+corpo+'"/>' +
      '<circle cx="'+(x+30)+'" cy="'+(y-18)+'" r="15" fill="'+corpo+'"/>' +
      '<polygon points="'+(x+43)+','+(y-20)+' '+(x+64)+','+(y-14)+' '+(x+43)+','+(y-8)+'" fill="#e08a2e"/>' +
      '<circle cx="'+(x+34)+'" cy="'+(y-22)+'" r="3.2" fill="#10222c"/>' +
      '<path d="M'+(x-30)+' '+(y+6)+' L'+(x-66)+' '+(y+24)+' L'+(x-26)+' '+(y+24)+' Z" fill="'+corpo+'"/>' +
      '<ellipse cx="'+(x+4)+'" cy="'+(y+4)+'" rx="19" ry="11" fill="'+peito+'"/></g>';
    for (let k = 0; k < 3; k++) {
      const r = 26 + k * 22;
      baloes += '<path class="onda onda'+(k+1)+'" d="M'+(x+74)+' '+(y-16-r*0.62)+
        ' A'+r+' '+r+' 0 0 1 '+(x+74)+' '+(y-16+r*0.62)+
        '" fill="none" stroke="#b03a3a" stroke-width="4" stroke-linecap="round" opacity="'+(0.95-k*0.28)+'"/>';
    }
  });
  document.getElementById('passaros').innerHTML = passaros;
  document.getElementById('baloes').innerHTML = baloes;
}
function desenhar(r){
  let html = '<table><tr><th>chamado</th><th>espécie (fictícia)</th><th>classe</th><th>margem</th><th>2ª opção</th><th>contexto</th></tr>';
  r.classificacoes.forEach(function(item){
    html += '<tr><td>'+item.id+'</td><td>'+item.especie+'</td>' +
      '<td class="classe '+item.classe+'">'+item.classe+'</td>' +
      '<td>'+item.margem.toFixed(3).replace('.',',')+'</td><td>'+item.segunda+'</td>' +
      '<td>'+item.contexto+'</td></tr>';
  });
  document.getElementById('tabela').innerHTML = html + '</table>';
  document.getElementById('resumo').innerHTML = Object.entries(r.por_classe)
    .sort().map(function(par){ return '<span class="selo">'+par[0]+': '+par[1]+'</span>'; }).join('');
  document.getElementById('aviso').textContent = r.aviso;
}
async function carregar(){ desenhar(await (await fetch('/api/demo')).json()); }
document.getElementById('rodar').addEventListener('click', carregar);
desenharCena();
carregar();
</script>
</body>
</html>
`;
