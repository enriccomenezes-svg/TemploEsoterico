/* Instrumentos do Templo Esotérico: páginas novas que se plugam no roteador de index.html.
   Cada rota: TEMPLO_ROTAS[nome] = {nome, render(parametro, ctx)} e devolve o título da aba.
   ctx (window.TEMPLO) traz os artigos, os helpers de texto e a memória do leitor. */
(function () {
const F = window.TEMPLO_FERRAMENTAS = [
  {id: 'cronologia', nome: 'Cronologia ilustrada', sym: 'ouroboros', desc: 'Quatro mil anos de saber oculto, era por era, com os marcos de cada artigo.', chaves: 'linha do tempo datas historia eras'},
  {id: 'mapa', nome: 'Mapa histórico', sym: 'estrela-oito', desc: 'Onde nasceram as tradições, de Tebas a Mortlake, numa carta do Mediterrâneo.', chaves: 'geografia lugares cidades carta'},
  {id: 'genealogia', nome: 'Genealogia das tradições', sym: 'arvore-da-vida', desc: 'Quem herdou o quê: as linhagens do Egito ao Renascimento.', chaves: 'arvore genealogica influencias linhagens'},
  {id: 'conexoes', nome: 'Mapa de conexões', sym: 'flor-da-vida', desc: 'A rede de citações entre os artigos, para ver como os temas se tocam.', chaves: 'grafo rede conhecimento relacoes links'},
  {id: 'observatorio', nome: 'Observatório', sym: 'zodiaco', desc: 'O céu de agora: os sete planetas, a fase da Lua, o decano e a hora planetária.', chaves: 'astronomia planetas ceu lua hoje horas'},
  {id: 'simbolario', nome: 'Explorador de símbolos', sym: 'heptagrama', desc: 'Os 64 símbolos do templo, agrupados e explicados.', chaves: 'simbolos glifos sinais'},
  {id: 'gravuras', nome: 'Galeria de gravuras', sym: 'olho-providencia', desc: 'Manuscritos, gravuras e relíquias em domínio público.', chaves: 'imagens ilustracoes manuscritos'},
  {id: 'comparador', nome: 'Comparador de tradições', sym: 'vesica-piscis', desc: 'Duas ou três tradições lado a lado, campo por campo.', chaves: 'comparar diferencas semelhancas'},
  {id: 'quiz', nome: 'Questionários', sym: 'tetraktys', desc: 'Perguntas tiradas dos artigos, com a resposta e o caminho para ler mais.', chaves: 'quiz teste perguntas exame'},
  {id: 'descoberta', nome: 'Descoberta', sym: 'copas', desc: 'Três cartas viradas: escolha uma e leia ao acaso.', chaves: 'aleatorio acaso sorte'},
  {id: 'estante', nome: 'Sua estante', sym: 'tabua-esmeralda', desc: 'Favoritos, histórico de leitura e progresso pelas categorias.', chaves: 'favoritos historico lidos progresso'}
];
const R = window.TEMPLO_ROTAS = window.TEMPLO_ROTAS || {};
const X = () => window.TEMPLO;
const G = '︎';
const CHALD = ['saturno', 'jupiter', 'marte', 'sol', 'venus', 'mercurio', 'lua'];
const GLI = ['♄', '♃', '♂', '☉', '♀', '☿', '☽'];
const ZN = ['Áries', 'Touro', 'Gêmeos', 'Câncer', 'Leão', 'Virgem', 'Libra', 'Escorpião', 'Sagitário', 'Capricórnio', 'Aquário', 'Peixes'];
const CORCAT = {tradicoes: 'var(--rub)', textos: 'var(--gold)', figuras: 'var(--verde)', simbolos: 'var(--lapis)'};
let relogio = 0;
const limpa = () => { if (relogio) { clearInterval(relogio); relogio = 0; } };
const cab = (titulo, sub, sym) => { const {sy} = X(); return `<div class="crumb"><a href="#inicio">Início</a> › <a href="#explorar">Explorar</a></div><div class="pageh ferr-h">${sym ? sy(sym) : ''}<div><h1>${titulo}</h1><p>${sub}</p></div></div>`; };
const pagina = (html, cls = '') => { limpa(); X().main.innerHTML = `<section class="band ${cls}"><div class="wrap">${html}</div></section>`; return X().main; };
const fmtAno2 = y => y < 0 ? `${-y} a.C.` : `${y}`;
const embaralha = (L, seed) => { const a = L.slice(); let s = seed || Math.random() * 1e9; const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor((seed ? rnd() : Math.random()) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ════════ EXPLORAR ════════ */
R.explorar = {nome: 'Explorar', render() {
  const {A, C, D, byId, esc, sy, orn, wm} = X();
  const subs = D.subcats || {};
  const arvore = C.map(c => `<section class="ex-cat rv"><h2><a href="#cat-${c.id}">${esc(c.nome)}</a></h2>${(subs[c.id] || []).map(s => `<h3>${esc(s.nome)}</h3><ul>${s.artigos.filter(id => byId[id]).map(id => `<li><a href="#${id}">${esc(byId[id].t)}</a></li>`).join('')}</ul>`).join('')}</section>`).join('');
  const m = pagina(`${cab('Explorar o templo', `${A.length} artigos, ${F.length} instrumentos e uma única biblioteca. Escolha um caminho.`, 'estrela-oito')}
    ${orn()}
    <div class="cards" style="margin-top:24px">${F.map(t => `<a class="card rv" href="#${t.id}">${sy(t.sym)}<h3>${esc(t.nome)}</h3><p>${esc(t.desc)}</p>${sy(t.sym, 'big')}</a>`).join('')}</div>
    <div class="sec-h" style="margin-top:54px"><h2>Categorias e subcategorias</h2><p>O sumário completo da enciclopédia.</p></div>
    <div class="ex-tree">${arvore}</div>`, 'wmh');
  m.querySelector('section').insertAdjacentHTML('afterbegin', wm('flor-da-vida', 'right:-260px;top:-200px'));
  return 'Explorar';
}};

/* ════════ DESCOBERTA ════════ */
R.descoberta = {nome: 'Descoberta', render() {
  const {A, hist, esc, sy, fmt, TEMA, catOf, gravDe, GRAV} = X();
  const dar = () => {
    const lidos = hist.lidos(), pool = A.filter(a => !lidos.has(a.id));
    const tres = embaralha(pool.length >= 3 ? pool : A).slice(0, 3);
    const box = document.getElementById('cartas');
    box.innerHTML = tres.map((a, k) => {
      const g = gravDe(a.id)[0];
      return `<div class="carta" style="--k:${k}"><button class="carta-in" type="button" aria-label="Virar a carta ${k + 1}"><span class="verso">${sy(['copas', 'espadas', 'paus', 'ouros'][k % 4])}<b>${['I', 'II', 'III'][k]}</b></span><span class="frente">${g ? `<img src="imagens/${GRAV[g].arq}" alt="" loading="lazy">` : `<span class="frente-sym">${sy(TEMA[a.id] || 'estrela-oito')}</span>`}<small>${esc(catOf[a.c].nome)}</small><strong>${esc(a.t)}</strong></span></button><div class="carta-txt" hidden><p>${fmt(a.lead)}</p><a class="btn" href="#${a.id}">Ler o artigo</a></div></div>`;
    }).join('');
    box.querySelectorAll('.carta-in').forEach(b => b.addEventListener('click', () => { const c = b.parentElement; c.classList.add('virada'); b.setAttribute('aria-label', 'Carta virada'); c.querySelector('.carta-txt').hidden = false; }));
  };
  pagina(`${cab('Descoberta', 'Três cartas viradas para baixo, tiradas entre os artigos que você ainda não leu. Vire uma e deixe o acaso escolher a leitura.', 'copas')}
    <div class="cartas" id="cartas"></div>
    <p style="text-align:center;margin-top:28px"><button class="btn sec" type="button" id="redar">Embaralhar de novo</button></p>`);
  dar();
  document.getElementById('redar').addEventListener('click', dar);
  return 'Descoberta';
}};

/* ════════ OBSERVATÓRIO: posições aproximadas (algoritmos de Paul Schlyter) ════════ */
const rad = Math.PI / 180, grau = 180 / Math.PI;
const rev = x => ((x % 360) + 360) % 360;
const diaJ = dt => dt.getTime() / 864e5 + 2440587.5 - 2451543.5;
function kepler(M, e) { let E = M + e * grau * Math.sin(M * rad) * (1 + e * Math.cos(M * rad)); for (let i = 0; i < 6; i++) E -= (E - e * grau * Math.sin(E * rad) - M) / (1 - e * Math.cos(E * rad)); return E; }
function orbita(N, i, w, a, e, M) {
  const E = kepler(rev(M), e), xv = a * (Math.cos(E * rad) - e), yv = a * Math.sqrt(1 - e * e) * Math.sin(E * rad);
  const v = Math.atan2(yv, xv) * grau, r = Math.hypot(xv, yv), vw = (v + w) * rad, Nr = N * rad, ir = i * rad;
  return {x: r * (Math.cos(Nr) * Math.cos(vw) - Math.sin(Nr) * Math.sin(vw) * Math.cos(ir)), y: r * (Math.sin(Nr) * Math.cos(vw) + Math.cos(Nr) * Math.sin(vw) * Math.cos(ir)), z: r * Math.sin(vw) * Math.sin(ir), r};
}
function astroSol(d) {
  const w = 282.9404 + 4.70935e-5 * d, e = 0.016709 - 1.151e-9 * d, M = rev(356.0470 + 0.9856002585 * d), E = kepler(M, e);
  const xv = Math.cos(E * rad) - e, yv = Math.sqrt(1 - e * e) * Math.sin(E * rad), lon = rev(Math.atan2(yv, xv) * grau + w), r = Math.hypot(xv, yv);
  return {lon, r, M, L: rev(M + w), x: r * Math.cos(lon * rad), y: r * Math.sin(lon * rad)};
}
function astroLua(d, S) {
  const N = 125.1228 - 0.0529538083 * d, w = 318.0634 + 0.1643573223 * d, M = rev(115.3654 + 13.0649929509 * d);
  const p = orbita(N, 5.1454, w, 60.2666, 0.0549, M), s = x => Math.sin(x * rad);
  const Lm = rev(N + w + M), D = Lm - S.L, Fm = Lm - N;
  return rev(Math.atan2(p.y, p.x) * grau - 1.274 * s(M - 2 * D) + 0.658 * s(2 * D) - 0.186 * s(S.M) - 0.059 * s(2 * M - 2 * D) - 0.057 * s(M - 2 * D + S.M) + 0.053 * s(M + 2 * D) + 0.046 * s(2 * D - S.M) + 0.041 * s(M - S.M) - 0.035 * s(D) - 0.031 * s(M + S.M) - 0.015 * s(2 * Fm - 2 * D) + 0.011 * s(M - 4 * D));
}
const ELEM = {
  mercurio: d => [48.3313 + 3.24587e-5 * d, 7.0047 + 5e-8 * d, 29.1241 + 1.01444e-5 * d, 0.387098, 0.205635 + 5.59e-10 * d, 168.6562 + 4.0923344368 * d],
  venus: d => [76.6799 + 2.4659e-5 * d, 3.3946 + 2.75e-8 * d, 54.891 + 1.38374e-5 * d, 0.72333, 0.006773 - 1.302e-9 * d, 48.0052 + 1.6021302244 * d],
  marte: d => [49.5574 + 2.11081e-5 * d, 1.8497 - 1.78e-8 * d, 286.5016 + 2.92961e-5 * d, 1.523688, 0.093405 + 2.516e-9 * d, 18.6021 + 0.5240207766 * d],
  jupiter: d => [100.4542 + 2.76854e-5 * d, 1.303 - 1.557e-7 * d, 273.8777 + 1.64505e-5 * d, 5.20256, 0.048498 + 4.469e-9 * d, 19.895 + 0.0830853001 * d],
  saturno: d => [113.6634 + 2.3898e-5 * d, 2.4886 - 1.081e-7 * d, 339.3939 + 2.97661e-5 * d, 9.55475, 0.055546 - 9.499e-9 * d, 316.967 + 0.0334442282 * d]
};
function astroPlaneta(id, d, S) {
  const p = orbita(...ELEM[id](d));
  let lon = Math.atan2(p.y, p.x) * grau;
  const lat = Math.asin(p.z / p.r);
  if (id === 'jupiter' || id === 'saturno') {
    const Mj = rev(19.895 + 0.0830853001 * d), Ms = rev(316.967 + 0.0334442282 * d), s = x => Math.sin(x * rad), c = x => Math.cos(x * rad);
    lon += id === 'jupiter'
      ? -0.332 * s(2 * Mj - 5 * Ms - 67.6) - 0.056 * s(2 * Mj - 2 * Ms + 21) + 0.042 * s(3 * Mj - 5 * Ms + 21) - 0.036 * s(Mj - 2 * Ms) + 0.022 * c(Mj - Ms) + 0.023 * s(2 * Mj - 3 * Ms + 52) - 0.016 * s(Mj - 5 * Ms - 69)
      : 0.812 * s(2 * Mj - 5 * Ms - 67.6) - 0.229 * c(2 * Mj - 4 * Ms - 2) + 0.119 * s(Mj - 2 * Ms - 3) + 0.046 * s(2 * Mj - 6 * Ms - 69) + 0.014 * s(Mj - 3 * Ms + 32);
  }
  const xh = p.r * Math.cos(lon * rad) * Math.cos(lat), yh = p.r * Math.sin(lon * rad) * Math.cos(lat);
  return rev(Math.atan2(yh + S.y, xh + S.x) * grau);
}
function longitudes(dt) {
  const d = diaJ(dt), S = astroSol(d);
  const o = {sol: S.lon, lua: astroLua(d, S)};
  ['mercurio', 'venus', 'marte', 'jupiter', 'saturno'].forEach(id => { o[id] = astroPlaneta(id, d, S); });
  return o;
}
function sol24(dia, lat, lon) {
  const ut0 = Date.UTC(dia.getFullYear(), dia.getMonth(), dia.getDate());
  const d = ut0 / 864e5 + 2440587.5 - 2451543.5 + 0.5 - lon / 360, S = astroSol(d);
  const ecl = (23.4393 - 3.563e-7 * d) * rad;
  const xe = S.r * Math.cos(S.lon * rad), ye = S.r * Math.sin(S.lon * rad) * Math.cos(ecl), ze = S.r * Math.sin(S.lon * rad) * Math.sin(ecl);
  const RA = rev(Math.atan2(ye, xe) * grau), dec = Math.atan2(ze, Math.hypot(xe, ye));
  let tr = (RA - rev(S.L + 180) - lon) / 15; tr = ((tr % 24) + 24) % 24;
  const cosH = (Math.sin(-0.833 * rad) - Math.sin(lat * rad) * Math.sin(dec)) / (Math.cos(lat * rad) * Math.cos(dec));
  if (cosH > 1 || cosH < -1) return null;
  const H = Math.acos(cosH) * grau / 15.04107;
  return {nasce: new Date(ut0 + (tr - H) * 36e5), poe: new Date(ut0 + (tr + H) * 36e5)};
}
const REG_DIA = [3, 6, 2, 5, 1, 4, 0]; // regente de domingo..sábado, índice na ordem caldeia
function horasPlanetarias(t, lat, lon) {
  const hoje = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  const ontem = new Date(hoje); ontem.setDate(ontem.getDate() - 1);
  const amanha = new Date(hoje); amanha.setDate(amanha.getDate() + 1);
  const s0 = sol24(hoje, lat, lon), sY = sol24(ontem, lat, lon), s1 = sol24(amanha, lat, lon);
  if (!s0 || !sY || !s1) return null;
  let base, ini, fimDia, fimNoite;
  if (t >= s0.nasce) { base = hoje; ini = s0.nasce; fimDia = s0.poe; fimNoite = s1.nasce; }
  else { base = ontem; ini = sY.nasce; fimDia = sY.poe; fimNoite = s0.nasce; }
  const reg = REG_DIA[base.getDay()], lista = [];
  for (let n = 0; n < 24; n++) {
    const diurna = n < 12, a = diurna ? ini : fimDia, b = diurna ? fimDia : fimNoite, k = diurna ? n : n - 12, len = (b - a) / 12;
    lista.push({n, p: (reg + n) % 7, de: new Date(+a + k * len), ate: new Date(+a + (k + 1) * len), diurna});
  }
  return {lista, atual: lista.find(h => t >= h.de && t < h.ate) || lista[0], reg, base, nasce: ini, poe: fimDia};
}
const CIDADES = [['São Paulo', -23.55, -46.63], ['Rio de Janeiro', -22.91, -43.17], ['Brasília', -15.79, -47.88], ['Belo Horizonte', -19.92, -43.94], ['Salvador', -12.97, -38.5], ['Recife', -8.05, -34.88], ['Fortaleza', -3.72, -38.54], ['Belém', -1.46, -48.5], ['Manaus', -3.12, -60.02], ['Curitiba', -25.43, -49.27], ['Porto Alegre', -30.03, -51.23], ['Lisboa', 38.72, -9.14], ['Porto', 41.15, -8.61], ['Luanda', -8.84, 13.23], ['Maputo', -25.97, 32.57], ['Alexandria', 31.2, 29.92], ['Atenas', 37.98, 23.73], ['Florença', 43.77, 11.25]];
const grauTxt = l => { const s = Math.floor(l / 30), g = l % 30; return `${Math.floor(g)}°${String(Math.floor((g % 1) * 60)).padStart(2, '0')}′ ${ZN[s]}`; };
const hm = d => d.toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'});
const FASES = ['Lua nova', 'Lua crescente', 'Quarto crescente', 'Crescente gibosa', 'Lua cheia', 'Minguante gibosa', 'Quarto minguante', 'Lua minguante'];
function luaSVG(E, cx, cy, r, sul) {
  const k = Math.abs(Math.cos(E * rad)) * r, cresc = E < 180;
  const lit = cresc
    ? `M${cx} ${cy - r}A${r} ${r} 0 0 1 ${cx} ${cy + r}A${k.toFixed(2)} ${r} 0 0 ${E < 90 ? 0 : 1} ${cx} ${cy - r}Z`
    : `M${cx} ${cy - r}A${r} ${r} 0 0 0 ${cx} ${cy + r}A${k.toFixed(2)} ${r} 0 0 ${E < 270 ? 0 : 1} ${cx} ${cy - r}Z`;
  return `<g${sul ? ` transform="translate(${2 * cx} 0) scale(-1 1)"` : ''}><circle cx="${cx}" cy="${cy}" r="${r}" fill="#2a2321" stroke="var(--gold)"/><path d="${lit}" fill="#efe8dc"/></g>`;
}
R.observatorio = {nome: 'Observatório', render() {
  const {esc, PL, store, sy} = X();
  const cid = store.get('obs-cidade', 0);
  const agora = new Date(), loc = new Date(agora - agora.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
  const m = pagina(`${cab('Observatório', 'O céu calculado para o instante escolhido: onde estão os sete planetas dos antigos no zodíaco, em que decano está o Sol, qual a fase da Lua e qual planeta rege a hora.', 'zodiaco')}
    <div class="obs-ctl">
      <label class="campo">Data e hora<input type="datetime-local" id="obs-t" value="${loc}"></label>
      <label class="campo">Lugar (para nascer e pôr do Sol)<select id="obs-c">${CIDADES.map(([n], k) => `<option value="${k}"${k === cid ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label>
      <button class="btn sec" type="button" id="obs-agora">Agora</button>
    </div>
    <div class="obs" id="obs"></div>
    <p class="nota" style="margin-top:22px">Cálculo aproximado, com as fórmulas de Paul Schlyter (\"How to compute planetary positions\"): erro típico de um a dois graus, suficiente para o signo e o decano. Zodíaco tropical, como na astrologia helenística. Horas planetárias desiguais, contadas do nascer ao pôr do Sol e do pôr ao nascer, no fuso horário deste aparelho.</p>`);
  const tIn = m.querySelector('#obs-t'), cIn = m.querySelector('#obs-c'), out = m.querySelector('#obs');
  let vivo = true;
  const desenha = () => {
    if (!document.body.contains(out)) { limpa(); return; }
    const t = vivo ? new Date() : new Date(tIn.value);
    if (isNaN(t)) return;
    const [cn, lat, lon] = CIDADES[+cIn.value] || CIDADES[0];
    const L = longitudes(t), L2 = longitudes(new Date(+t + 864e5 / 2)), L1 = longitudes(new Date(+t - 864e5 / 2));
    const retro = id => { const dd = ((L2[id] - L1[id] + 540) % 360) - 180; return dd < 0; };
    const E = rev(L.lua - L.sol), ilum = (1 - Math.cos(E * rad)) / 2, fase = FASES[Math.floor(((E + 22.5) % 360) / 45)];
    const sSig = Math.floor(L.sol / 30), sDec = Math.floor((L.sol % 30) / 10), dk = sSig * 3 + sDec, decReg = (2 + dk) % 7;
    const HP = horasPlanetarias(t, lat, lon);
    // roda
    const C = 260, P = (r, a) => [C + r * Math.cos((a - 90) * rad), C + r * Math.sin((a - 90) * rad)];
    let w = `<circle cx="${C}" cy="${C}" r="252" fill="var(--tint)" stroke="var(--ink)" stroke-width="1.4"/><circle cx="${C}" cy="${C}" r="206" fill="var(--bg)" stroke="var(--ink)"/><circle cx="${C}" cy="${C}" r="190" fill="var(--bg)" stroke="var(--rule)"/><circle cx="${C}" cy="${C}" r="118" fill="var(--tint)" stroke="var(--ink)"/>`;
    const [a1x, a1y] = P(206, dk * 10), [a2x, a2y] = P(206, dk * 10 + 10), [b2x, b2y] = P(190, dk * 10 + 10), [b1x, b1y] = P(190, dk * 10);
    w += `<path d="M${a1x} ${a1y}A206 206 0 0 1 ${a2x} ${a2y}L${b2x} ${b2y}A190 190 0 0 0 ${b1x} ${b1y}Z" fill="var(--rub)" opacity=".85"/>`;
    for (let k = 0; k < 360; k += 10) { const [x1, y1] = P(k % 30 ? 206 : 252, k), [x2, y2] = P(190, k); w += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--ink)" stroke-width="${k % 30 ? .6 : 1.2}"/>`; }
    for (let k = 0; k < 12; k++) { const [x, y] = P(229, k * 30 + 15); w += `<text x="${x}" y="${y}" font-size="24" text-anchor="middle" dominant-baseline="central" fill="var(--gold)" class="gl">${['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'][k]}${G}</text>`; }
    const ord = CHALD.map((id, k) => ({id, k, l: L[id]})).sort((a, b) => a.l - b.l);
    let ult = -99, faixa = 0;
    ord.forEach(o => { faixa = o.l - ult < 9 ? faixa + 1 : 0; ult = o.l; o.r = 166 - faixa * 26; });
    ord.forEach(o => { const [x, y] = P(o.r, o.l), [tx, ty] = P(190, o.l); w += `<line x1="${tx}" y1="${ty}" x2="${x}" y2="${y}" stroke="var(--rule)"/><circle cx="${x}" cy="${y}" r="15" fill="var(--bg)" stroke="${o.id === 'sol' ? 'var(--rub)' : 'var(--ink)'}"/><text x="${x}" y="${y}" font-size="17" text-anchor="middle" dominant-baseline="central" fill="${o.id === 'sol' ? 'var(--rub)' : 'var(--ink)'}" class="gl">${GLI[o.k]}${G}</text>${retro(o.id) && o.id !== 'sol' && o.id !== 'lua' ? `<text x="${x + 16}" y="${y - 12}" font-size="11" fill="var(--rub)">℞</text>` : ''}`; });
    w += luaSVG(E, C, C - 14, 44, lat < 0) + `<text x="${C}" y="${C + 50}" font-size="15" text-anchor="middle" fill="var(--ink)" font-weight="700">${fase}</text><text x="${C}" y="${C + 70}" font-size="13" text-anchor="middle" fill="var(--soft)">${Math.round(ilum * 100)}% iluminada</text>`;
    const dias = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
    const linhas = CHALD.map((id, k) => `<tr${id === 'sol' ? ' class="on"' : ''}><td class="g">${GLI[k]}${G}</td><td><a href="#sete-planetas">${PL[k].n}</a></td><td>${grauTxt(L[id])}</td><td>${id === 'sol' || id === 'lua' ? '<em>direto</em>' : retro(id) ? '<b style="color:var(--rub);font-weight:500">retrógrado ℞</b>' : '<em>direto</em>'}</td><td><em>${PL[k].m}</em></td></tr>`).join('');
    out.innerHTML = `<div class="obs-roda"><svg viewBox="0 0 520 520" role="img" aria-label="Posições dos planetas no zodíaco">${w}</svg><p class="nota" style="text-align:center">Áries no topo, signos em sentido horário. Em vermelho, o decano em que está o Sol.</p></div>
      <div class="obs-dados">
        <div class="obs-cards">
          <div class="obs-card"><span class="k">Decano do Sol</span><b>${['1º', '2º', '3º'][sDec]} decano de ${ZN[sSig]}</b><small>regente caldeu: <span class="gl">${GLI[decReg]}${G}</span> ${PL[decReg].n} · <a href="#decanos">o que são os decanos</a></small></div>
          <div class="obs-card"><span class="k">A Lua</span><b>${fase}</b><small>em ${grauTxt(L.lua)} · ${Math.round(ilum * 100)}% iluminada · cerca de ${Math.round(E / 360 * 29.53)} dias desde a lua nova</small></div>
          ${HP ? `<div class="obs-card"><span class="k">Dia planetário</span><b>${dias[HP.base.getDay()]}, dia de <span class="gl">${GLI[HP.reg]}${G}</span> ${PL[HP.reg].n}</b><small>${esc(cn)}: o Sol nasceu às ${hm(HP.nasce)} e se põe às ${hm(HP.poe)}</small></div>
          <div class="obs-card destaque"><span class="k">Hora planetária</span><b><span class="gl">${GLI[HP.atual.p]}${G}</span> ${PL[HP.atual.p].n}</b><small>${HP.atual.n + 1}ª hora do dia planetário, ${HP.atual.diurna ? 'diurna' : 'noturna'}, de ${hm(HP.atual.de)} a ${hm(HP.atual.ate)}</small></div>` : `<div class="obs-card"><span class="k">Horas planetárias</span><small>O Sol não nasce ou não se põe neste dia nesta latitude.</small></div>`}
        </div>
        <table class="pt obs-tab"><thead><tr><th></th><th>Planeta</th><th>Posição</th><th>Movimento</th><th>Metal</th></tr></thead><tbody>${linhas}</tbody></table>
        ${HP ? `<details class="obs-horas"><summary>As 24 horas planetárias deste dia</summary><ol>${HP.lista.map(h => `<li class="${h === HP.atual ? 'on' : ''}${h.diurna ? '' : ' noite'}"><span class="gl">${GLI[h.p]}${G}</span> ${PL[h.p].n}<small>${hm(h.de)}–${hm(h.ate)}</small></li>`).join('')}</ol></details>` : ''}
        <p class="nota">Leia sobre <a href="#sete-planetas">os sete planetas</a>, <a href="#astrologia">a astrologia helenística</a> e <a href="#picatrix">o Picatrix</a>, que mandava escolher a hora do astro certo para cada obra.</p>
      </div>`;
  };
  tIn.addEventListener('input', () => { vivo = false; desenha(); });
  cIn.addEventListener('change', () => { store.set('obs-cidade', +cIn.value); desenha(); });
  m.querySelector('#obs-agora').addEventListener('click', () => { vivo = true; const n = new Date(); tIn.value = new Date(n - n.getTimezoneOffset() * 6e4).toISOString().slice(0, 16); desenha(); });
  desenha();
  relogio = setInterval(() => { if (vivo) desenha(); }, 60000);
  return 'Observatório';
}};
R.observatorio._calc = {longitudes, horasPlanetarias, sol24};

/* ════════ MAPA HISTÓRICO ════════ */
const LON0 = -11, LAT0 = 55, KX = 22.57 * 0.777, KY = 22.57;
const prj = (lat, lon) => [(lon - LON0) * KX, (LAT0 - lat) * KY];
const caminho = (L, fecha = true) => { const p = L.map(([la, lo]) => prj(la, lo)); let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`; for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i]; d += `Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`; } return d + `L${p[p.length - 1][0].toFixed(1)} ${p[p.length - 1][1].toFixed(1)}` + (fecha ? 'Z' : ''); };
/* Litorais simplificados (latitude, longitude): esboço cartográfico, não levantamento preciso */
const MARES = {
  atlantico: [[55, -11], [55, 8.3], [54, 8.6], [53.5, 7], [53.2, 5], [52, 4.2], [51.3, 3], [50.9, 1.6], [50.1, 1.4], [49.7, .2], [49.4, -.5], [49.7, -1.6], [48.6, -1.5], [48.8, -3], [48.4, -4.8], [47.8, -4.2], [47.2, -2.2], [46.2, -1.2], [45, -1.2], [43.5, -1.5], [43.4, -3.8], [43.6, -5.8], [43.6, -8], [43, -9.3], [42, -8.9], [41, -8.7], [40, -8.9], [38.7, -9.5], [38.4, -8.8], [37, -8.9], [37, -7.5], [36.7, -6.4], [36, -5.6], [35.8, -5.9], [35, -6.3], [34, -6.8], [33.6, -7.6], [32.3, -9.3], [31, -9.8], [30.4, -9.6], [29, -10.3], [28.3, -11]],
  mediterraneo: [[36, -5.6], [36.4, -5], [36.7, -4.4], [36.7, -2.9], [36.8, -2], [37.6, -.7], [38.3, -.5], [38.8, .2], [39.5, -.3], [40.5, .5], [41.1, 1.2], [41.4, 2.2], [42, 3.2], [42.5, 3.1], [43.2, 3.2], [43.4, 4.4], [43.1, 5.9], [43.5, 7], [43.8, 7.6], [44.4, 8.8], [44.1, 9.8], [43.4, 10.4], [42.4, 11.2], [41.9, 12.2], [41.2, 13.5], [40.8, 14.2], [40.3, 14.9], [40, 15.6], [39.4, 16.1], [38.9, 16.2], [38.2, 15.6], [37.9, 15.7], [38, 16.1], [38.9, 16.6], [38.9, 17.1], [39.5, 17.1], [40.1, 16.6], [40.5, 17.2], [40, 18.4], [40.6, 18], [41.1, 17], [41.9, 16], [42, 15.2], [42.6, 14.1], [43.6, 13.5], [44.2, 12.4], [44.9, 12.4], [45.4, 12.3], [45.8, 13.2], [45.6, 13.8], [45.1, 13.6], [44.8, 14], [45.3, 14.3], [44.5, 15.1], [43.5, 16.4], [43, 17.5], [42.4, 18.5], [41.9, 19.4], [41, 19.4], [40.4, 19.5], [39.6, 20.1], [38.8, 20.8], [38.3, 21.4], [38.2, 22.1], [38, 22.8], [37.6, 21.7], [37, 21.6], [36.8, 22.1], [36.4, 22.5], [37, 22.9], [36.5, 23.1], [37.4, 23.2], [37.6, 23.2], [37.9, 23], [38, 23.5], [37.7, 24], [38.2, 24], [38.6, 23.3], [38.9, 22.8], [39.4, 23.2], [40, 22.6], [40.5, 22.7], [40.6, 22.9], [40.2, 23.4], [40.4, 24], [40.9, 24.4], [40.9, 25.5], [40.6, 26.1], [40.0, 26.2], [39.5, 26.1], [38.7, 26.8], [38.4, 27.1], [37.9, 27.3], [37.6, 27.1], [37, 27.3], [36.7, 28], [36.6, 29.1], [36.2, 29.6], [36.3, 30.5], [36.8, 30.7], [36.8, 31.5], [36.2, 32.5], [36.1, 33.4], [36.6, 34.2], [36.8, 34.7], [36.8, 35.8], [36.5, 35.8], [36, 35.9], [35.5, 35.8], [34.8, 35.9], [34, 35.6], [33.5, 35.4], [33, 35.1], [32.5, 34.9], [31.8, 34.6], [31.3, 34.2], [31.1, 33.6], [31.1, 32.6], [31.5, 31.9], [31.5, 31], [31.2, 30], [31, 29.5], [30.9, 28.5], [31.2, 27.3], [31.6, 25.2], [32.6, 23.1], [32.8, 22], [32.9, 21], [32.3, 20.1], [31, 20], [30.3, 19.5], [30.6, 18.5], [31.3, 16.5], [31.9, 15.2], [32.6, 14.4], [32.8, 13], [33.2, 11.5], [33.7, 10.9], [33.6, 10.4], [34.3, 10], [35, 11.1], [35.8, 10.6], [36.4, 10.6], [36.9, 11.1], [37.1, 10.2], [37.3, 9.8], [37, 9], [36.9, 7.8], [36.9, 6.3], [36.7, 5], [36.8, 3], [36.5, 2.3], [36.3, 1.2], [35.8, 0], [35.3, -1.2], [35.1, -2.2], [35.3, -3], [35.2, -4], [35.6, -5.3], [35.8, -5.9]],
  marmara: [[40.6, 26.6], [40.9, 27.5], [41, 28.9], [41.2, 29.1], [40.9, 29.3], [40.4, 29], [40.3, 27.4], [40.1, 26.5]],
  negro: [[41.2, 29.1], [41.4, 28.2], [42, 28], [42.7, 27.7], [43.4, 28.1], [44.2, 28.7], [45.2, 29.7], [46.5, 30.8], [46.6, 32], [46, 33.5], [45.3, 32.5], [44.4, 33.6], [44.8, 35], [45, 35.4], [45.3, 36.5], [45, 37.3], [44.6, 38], [43.6, 39.8], [42.6, 41.5], [41.5, 41.6], [41, 39.7], [41.1, 37.8], [41.4, 36.3], [42, 35.1], [41.9, 33.5], [41.2, 31.4], [41.1, 29.9]],
  vermelho: [[29.9, 32.6], [29, 32.7], [27.9, 33.6], [27.3, 33.9], [26, 34.3], [24, 35.6], [23, 35.9], [23, 38.9], [24.5, 37.5], [26, 36.5], [27.5, 35.5], [28, 34.9], [29.5, 34.95], [28.2, 34.4], [27.9, 34.3], [29.9, 32.6]],
  persico: [[30.4, 46], [30, 47.5], [29, 48.2], [28, 48.8], [27, 50], [26, 50.5], [23, 52], [23, 46]]
};
const ILHAS = [
  [[51.1, 1.4], [51.4, .6], [52, 1.7], [52.9, 1.7], [53.6, .2], [54.6, -1.2], [55, -1.6], [55, -3], [54.5, -3.5], [53.9, -3], [53.3, -3.1], [53.4, -4.5], [52.8, -4.7], [52.1, -4.7], [51.7, -5.2], [51.6, -4], [51.4, -3.2], [51.2, -4.2], [50.6, -4.7], [50.1, -5.6], [50.3, -4.1], [50.6, -3.4], [50.7, -2], [50.8, -.8], [50.8, .3]],
  [[55, -7.3], [54.6, -5.6], [53.8, -6.2], [53.3, -6.1], [52.2, -6.3], [51.6, -8.5], [51.6, -9.8], [52.2, -10.3], [53.3, -9.9], [54.2, -10], [54.6, -8.6], [55, -8.3]],
  [[38.2, 12.4], [38.1, 13.4], [38.3, 15.6], [37.6, 15.2], [36.7, 15.1], [36.9, 14.4], [37.6, 12.6]],
  [[41.2, 9.2], [40.9, 9.7], [39.2, 9.6], [38.9, 8.6], [39.9, 8.4], [40.9, 8.2]],
  [[43, 9.4], [42.4, 9.5], [41.4, 9.2], [41.9, 8.6], [42.6, 8.6]],
  [[35.5, 23.6], [35.6, 24.3], [35.4, 25], [35.3, 26.3], [35, 26.1], [35, 24.7], [35.2, 23.5]],
  [[35.2, 32.3], [35.4, 33], [35.7, 34.6], [35.3, 34], [34.6, 33.7], [34.6, 32.8], [35, 32.3]],
  [[39.9, 3.1], [39.4, 3.3], [39.3, 2.7], [39.6, 2.4]],
  [[38.9, 24.6], [38.1, 24.6], [38.4, 23.6], [38.9, 23.2]],
  [[36.4, 28.2], [36.1, 28.1], [35.9, 27.8], [36.3, 27.7]]
];
const RIOS = [[[31.5, 30.4], [30.9, 31], [30.05, 31.25], [29, 31.1], [28, 30.8], [27.18, 31.18], [26.56, 31.75], [26.1, 32.3], [26.15, 32.7], [25.7, 32.64], [24.9, 32.9], [24.09, 32.9], [23, 32.8]],
  [[39, 38.5], [37, 38], [36, 38.2], [35, 40.4], [34.4, 41], [33.4, 43], [32.5, 44.4], [31.4, 45.6], [30.4, 46]],
  [[38, 40.2], [37.3, 42.4], [36.3, 43.2], [35, 43.5], [33.3, 44.4], [32, 45.6], [31, 46.2]],
  [[47.6, 7.6], [48.6, 7.8], [50, 8.2], [50.9, 6.9], [51.8, 6.1], [51.9, 4.5]]];
const ERAS = [['todas', 'Todas', -9999, 9999], ['egito', 'Egito faraônico', -9999, -333], ['grecia', 'Grécia e helenismo', -800, -31], ['roma', 'Roma e Antiguidade tardia', -30, 600], ['medieval', 'Idade Média', 601, 1399], ['renasc', 'Renascimento', 1400, 9999]];
const ROT = {eleusis: [-8, -6, 'end'], atenas: [8, 14, 'start'], siena: [8, 14, 'start'], florenca: [-8, 12, 'end'], tebas: [8, 12, 'start'], dendera: [8, -4, 'start'], 'nag-hammadi': [-8, 4, 'end'], panopolis: [-8, 4, 'end'], licopolis: [-8, 4, 'end'], hermopolis: [-8, 4, 'end'], saqqara: [-8, 4, 'end'], alexandria: [-8, -8, 'end'], apameia: [-8, 4, 'end'], calcis: [8, 4, 'start'], ostia: [-8, 10, 'end'], roma: [8, -6, 'start'], crotona: [8, 10, 'start'], metaponto: [8, -4, 'start'], hiponio: [-8, 4, 'end'], mantua: [-8, -6, 'end'], veneza: [8, -6, 'start'], ferrara: [8, 2, 'start'], einsiedeln: [6, 14, 'start'], basileia: [-8, -4, 'end'], salzburgo: [8, 4, 'start'], grenoble: [-8, 8, 'end'], lyon: [-8, 0, 'end'], provenca: [0, 18, 'middle'], girona: [-8, 12, 'end'], castela: [0, 18, 'middle'], andalus: [0, 18, 'middle'], colonia: [-8, 4, 'end'], praga: [8, 4, 'start'], londres: [8, 4, 'start'], samos: [8, 8, 'start'], derveni: [0, -10, 'middle'], constantinopla: [0, -10, 'middle'], sidon: [-8, 4, 'end'], safed: [8, 6, 'start'], harran: [8, 4, 'start'], babilonia: [-8, 4, 'end']};
R.mapa = {nome: 'Mapa histórico', render(par) {
  const {D, byId, esc, fmt, sy, gravDe, GRAV} = X();
  const LG = D.lugares || [];
  const hachura = `<pattern id="ondas" width="18" height="9" patternUnits="userSpaceOnUse"><path d="M0 6q4.5-4 9 0t9 0" fill="none" stroke="var(--mapa-onda)" stroke-width=".7"/></pattern>`;
  const [rx, ry] = prj(46.5, -7.5);
  let rosa = `<g transform="translate(${rx.toFixed(0)} ${ry.toFixed(0)})" class="rosa">`;
  for (let k = 0; k < 16; k++) { const a = k * 22.5 * rad, r = k % 4 ? (k % 2 ? 26 : 36) : 54, w = k % 4 ? 5 : 8; rosa += `<path d="M0 0L${(Math.sin(a - .35) * w).toFixed(1)} ${(-Math.cos(a - .35) * w).toFixed(1)}L${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}Z" fill="${k % 4 ? 'var(--gold)' : 'var(--rub)'}" opacity="${k % 4 ? .7 : 1}"/>`; }
  rosa += `<circle r="5" fill="var(--bg)" stroke="var(--ink)"/><text y="-62" font-size="15" text-anchor="middle" fill="var(--ink)" font-weight="700">N</text></g>`;
  let rumos = '';
  const [cx0, cy0] = prj(37, 18);
  for (let k = 0; k < 32; k++) { const a = k * 11.25 * rad; rumos += `<line x1="${cx0.toFixed(0)}" y1="${cy0.toFixed(0)}" x2="${(cx0 + Math.cos(a) * 1400).toFixed(0)}" y2="${(cy0 + Math.sin(a) * 1400).toFixed(0)}" stroke="${k % 8 ? 'var(--mapa-rumo)' : 'var(--rub)'}" stroke-width="${k % 8 ? .5 : .7}" opacity="${k % 8 ? .7 : .35}"/>`; }
  const rotulo = (lat, lon, txt, s, rot = 0) => { const [x, y] = prj(lat, lon); return `<text x="${x.toFixed(0)}" y="${y.toFixed(0)}" font-size="${s}" text-anchor="middle" fill="var(--mapa-mar-txt)" font-style="italic" letter-spacing="2"${rot ? ` transform="rotate(${rot} ${x.toFixed(0)} ${y.toFixed(0)})"` : ''}>${txt}</text>`; };
  const pontos = LG.map(l => { const [x, y] = prj(l.lat, l.lon), [dx, dy, an] = ROT[l.id] || [8, 4, 'start']; return `<g class="lugar" data-l="${l.id}" data-ano="${l.ano}" tabindex="0" role="button" aria-label="${esc(l.n)}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="transparent"/><circle class="pt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5"/><text x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${an}">${esc(l.n)}</text></g>`; }).join('');
  const svg = `<svg viewBox="0 0 1000 722" class="mapa-svg" role="img" aria-label="Mapa do Mediterrâneo e da Europa com os lugares das tradições esotéricas"><defs>${hachura}<clipPath id="moldura"><rect width="1000" height="722"/></clipPath></defs>
    <g clip-path="url(#moldura)"><rect width="1000" height="722" fill="var(--mapa-terra)"/>
    ${Object.values(MARES).map(L => `<path d="${caminho(L)}" fill="var(--mapa-mar)"/><path d="${caminho(L)}" fill="url(#ondas)"/>`).join('')}
    ${Object.values(MARES).map(L => `<path d="${caminho(L)}" fill="none" stroke="var(--ink)" stroke-width=".9" opacity=".75"/>`).join('')}
    ${ILHAS.map(L => `<path d="${caminho(L)}" fill="var(--mapa-terra)" stroke="var(--ink)" stroke-width=".9" stroke-opacity=".75"/>`).join('')}
    ${RIOS.map(L => `<path d="${caminho(L, false)}" fill="none" stroke="var(--mapa-rio)" stroke-width="1.4"/>`).join('')}
    ${rumos}${rosa}
    ${rotulo(34.3, 18.5, 'MARE · NOSTRVM', 20)}${rotulo(44.6, -8.9, 'OCEANVS', 16, -70)}${rotulo(43.4, 34.3, 'PONTVS · EVXINVS', 13)}${rotulo(25.2, 36.3, 'SINVS · ARABICVS', 11, 58)}${rotulo(39.4, 24.9, 'AEGAEVM', 11)}
    <g class="cartela"><rect x="292" y="626" width="416" height="70" rx="4" fill="var(--bg)" stroke="var(--gold)" stroke-width="1.4"/><rect x="298" y="632" width="404" height="58" rx="2" fill="none" stroke="var(--gold)" stroke-width=".6"/><text x="500" y="660" font-size="22" text-anchor="middle" fill="var(--ink)" font-weight="700" font-family="Cormorant Garamond, serif">Carta das tradições ocultas</text><text x="500" y="681" font-size="12" text-anchor="middle" fill="var(--soft)">esboço cartográfico · lugares em sua posição real</text></g>
    <g class="lugares">${pontos}</g></g>
    <rect x="1" y="1" width="998" height="720" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="7" y="7" width="986" height="708" fill="none" stroke="var(--ink)" stroke-width=".6"/></svg>`;
  const m = pagina(`${cab('Mapa histórico', `${LG.length} lugares onde as tradições nasceram, foram escritas, impressas ou redescobertas. Toque num ponto para ver o que aconteceu ali.`, 'estrela-oito')}
    <div class="chips" id="mp-eras">${ERAS.map(([id, n], k) => `<button class="chip${k ? '' : ' on'}" type="button" data-era="${id}">${n}</button>`).join('')}</div>
    <div class="mapa-wrap"><div class="mapa-rolo">${svg}</div><aside class="mapa-info" id="mp-info" aria-live="polite"><p class="nota">Escolha um lugar no mapa ou na lista abaixo.</p></aside></div>
    <h2 style="font-size:30px;margin:34px 0 10px">Todos os lugares</h2>
    <ul class="mapa-lista">${LG.slice().sort((a, b) => a.ano - b.ano).map(l => `<li><button type="button" data-l="${l.id}"><b>${esc(l.n)}</b><small>${fmtAno2(l.ano)} · ${esc(l.art.map(id => byId[id] ? byId[id].t : id).slice(0, 2).join(', '))}</small></button></li>`).join('')}</ul>`);
  const info = m.querySelector('#mp-info');
  const mostra = id => {
    const l = LG.find(x => x.id === id); if (!l) return;
    m.querySelectorAll('.lugar').forEach(g => g.classList.toggle('on', g.dataset.l === id));
    const g = l.art.map(gravDe).flat()[0];
    info.innerHTML = `${g ? `<img src="imagens/${GRAV[g].arq}" alt="" loading="lazy">` : ''}<span class="k">${fmtAno2(l.ano)}</span><h3>${esc(l.n)}</h3><p>${fmt(l.nota)}</p><div class="see">${l.art.filter(a => byId[a]).map(a => X().cardA(byId[a])).join('')}</div>`;
    history.replaceState(null, '', '#mapa/' + id);
    if (matchMedia('(max-width: 900px)').matches) info.scrollIntoView({behavior: 'smooth', block: 'nearest'});
  };
  m.querySelectorAll('[data-l]').forEach(el => { el.addEventListener('click', () => mostra(el.dataset.l)); el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mostra(el.dataset.l); } }); });
  m.querySelectorAll('[data-era]').forEach(b => b.addEventListener('click', () => {
    const [, , a, z] = ERAS.find(e => e[0] === b.dataset.era);
    m.querySelectorAll('[data-era]').forEach(x => x.classList.toggle('on', x === b));
    m.querySelectorAll('.lugar').forEach(g => g.classList.toggle('apaga', !(+g.dataset.ano >= a && +g.dataset.ano <= z)));
  }));
  if (par) mostra(par);
  return 'Mapa histórico';
}};

/* ════════ MAPA DE CONEXÕES (grafo de citações) ════════ */
function layoutGrafo(A, OUT, W, H) {
  let s = 7; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const cats = [...new Set(A.map(a => a.c))], N = A.map(a => { const ci = cats.indexOf(a.c), ang = ci / cats.length * 2 * Math.PI; return {a, x: W / 2 + Math.cos(ang) * W * .25 + (rnd() - .5) * 120, y: H / 2 + Math.sin(ang) * H * .25 + (rnd() - .5) * 120, vx: 0, vy: 0}; });
  const ix = Object.fromEntries(N.map((n, k) => [n.a.id, k])), E = [], vis = new Set();
  A.forEach(a => OUT[a.id].forEach(b => { const k = [a.id, b].sort().join('|'); if (!vis.has(k)) { vis.add(k); E.push([ix[a.id], ix[b]]); } }));
  const k0 = Math.sqrt(W * H / N.length) * .72;
  for (let it = 0; it < 420; it++) {
    const t = 1 - it / 420;
    N.forEach(n => { n.fx = 0; n.fy = 0; });
    for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) { const dx = N[i].x - N[j].x, dy = N[i].y - N[j].y, d2 = Math.max(dx * dx + dy * dy, 25), f = k0 * k0 / d2; N[i].fx += dx * f; N[i].fy += dy * f; N[j].fx -= dx * f; N[j].fy -= dy * f; }
    E.forEach(([i, j]) => { const dx = N[i].x - N[j].x, dy = N[i].y - N[j].y, d = Math.hypot(dx, dy) || 1, f = d / k0 * .9; N[i].fx -= dx * f; N[i].fy -= dy * f; N[j].fx += dx * f; N[j].fy += dy * f; });
    N.forEach(n => { n.fx += (W / 2 - n.x) * .02; n.fy += (H / 2 - n.y) * .03; const f = Math.hypot(n.fx, n.fy) || 1, step = Math.min(f, 14 * t + .5); n.x = Math.min(W - 70, Math.max(70, n.x + n.fx / f * step)); n.y = Math.min(H - 40, Math.max(30, n.y + n.fy / f * step)); });
  }
  return {N, E};
}
let grafoCache = null;
R.conexoes = {nome: 'Mapa de conexões', render(par) {
  const {A, C, OUT, INN, byId, catOf, esc, sy, TEMA, fmt} = X();
  const W = 1000, H = 720;
  const {N, E} = grafoCache || (grafoCache = layoutGrafo(A, OUT, W, H));
  const grau = n => OUT[n.a.id].size + INN[n.a.id].size;
  const svg = `<svg viewBox="0 0 ${W} ${H}" class="grafo-svg" role="img" aria-label="Rede de citações entre os ${A.length} artigos"><g class="arestas">${E.map(([i, j]) => `<line data-a="${N[i].a.id}" data-b="${N[j].a.id}" x1="${N[i].x.toFixed(1)}" y1="${N[i].y.toFixed(1)}" x2="${N[j].x.toFixed(1)}" y2="${N[j].y.toFixed(1)}"/>`).join('')}</g>
    <g class="nos">${N.map(n => { const r = 6 + Math.sqrt(grau(n)) * 2.2; return `<g class="no" data-id="${n.a.id}" data-c="${n.a.c}" tabindex="0" role="button" aria-label="${esc(n.a.t)}: ${grau(n)} ligações"><circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${r.toFixed(1)}" fill="${CORCAT[n.a.c]}"/><text x="${n.x.toFixed(1)}" y="${(n.y + r + 13).toFixed(1)}" text-anchor="middle">${esc(n.a.t)}</text></g>`; }).join('')}</g></svg>`;
  const top = A.slice().sort((a, b) => (INN[b.id].size) - (INN[a.id].size)).slice(0, 6);
  const m = pagina(`${cab('Mapa de conexões', `Cada linha é uma citação entre dois artigos: um link no texto ou uma indicação de \"ver também\". ${E.length} ligações entre ${A.length} artigos. Toque num nó para ver seus vizinhos; toque de novo para ler.`, 'flor-da-vida')}
    <div class="chips" id="gf-leg">${C.map(c => `<button class="chip on" type="button" data-cat="${c.id}" aria-pressed="true"><span class="bola" style="background:${CORCAT[c.id]}"></span>${esc(c.nome)}</button>`).join('')}</div>
    <div class="mapa-wrap"><div class="mapa-rolo grafo">${svg}</div><aside class="mapa-info" id="gf-info" aria-live="polite"><span class="k">Os mais citados</span><ol class="lista-simples">${top.map(a => `<li><a href="#${a.id}">${esc(a.t)}<small>citado por ${INN[a.id].size}</small></a></li>`).join('')}</ol></aside></div>`);
  const info = m.querySelector('#gf-info'), svgEl = m.querySelector('.grafo-svg');
  let sel = null;
  const foca = id => {
    sel = id;
    const viz = new Set([id, ...OUT[id], ...INN[id]]);
    svgEl.classList.toggle('foco', !!id);
    svgEl.querySelectorAll('.no').forEach(g => { g.classList.toggle('viz', viz.has(g.dataset.id)); g.classList.toggle('sel', g.dataset.id === id); });
    svgEl.querySelectorAll('line').forEach(l => l.classList.toggle('viz', l.dataset.a === id || l.dataset.b === id));
    const a = byId[id];
    info.innerHTML = `<span class="k">${esc(catOf[a.c].nome)}</span><h3>${esc(a.t)}</h3><p>${fmt(a.lead.split('. ')[0])}.</p><p><a class="btn" href="#${a.id}">Ler o artigo</a></p><span class="k">Cita (${OUT[id].size})</span><p>${[...OUT[id]].map(x => `<a href="#${x}">${esc(byId[x].t)}</a>`).join(' · ') || '—'}</p><span class="k">Citado por (${INN[id].size})</span><p>${[...INN[id]].map(x => `<a href="#${x}">${esc(byId[x].t)}</a>`).join(' · ') || '—'}</p>`;
    history.replaceState(null, '', '#conexoes/' + id);
  };
  svgEl.querySelectorAll('.no').forEach(g => {
    const id = g.dataset.id;
    g.addEventListener('click', () => { if (sel === id) X().go(id); else foca(id); });
    g.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (sel === id) X().go(id); else foca(id); } });
    g.addEventListener('mouseenter', () => { if (!sel) { svgEl.classList.add('foco'); const viz = new Set([id, ...OUT[id], ...INN[id]]); svgEl.querySelectorAll('.no').forEach(n => n.classList.toggle('viz', viz.has(n.dataset.id))); svgEl.querySelectorAll('line').forEach(l => l.classList.toggle('viz', l.dataset.a === id || l.dataset.b === id)); } });
    g.addEventListener('mouseleave', () => { if (!sel) { svgEl.classList.remove('foco'); svgEl.querySelectorAll('.viz').forEach(n => n.classList.remove('viz')); } });
  });
  m.querySelectorAll('[data-cat]').forEach(b => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on)); b.classList.toggle('on', on);
    const off = new Set([...m.querySelectorAll('[data-cat][aria-pressed=false]')].map(x => x.dataset.cat));
    svgEl.querySelectorAll('.no').forEach(g => g.classList.toggle('oculto', off.has(g.dataset.c)));
    svgEl.querySelectorAll('line').forEach(l => l.classList.toggle('oculto', off.has(byId[l.dataset.a].c) || off.has(byId[l.dataset.b].c)));
  }));
  if (par && byId[par]) foca(par);
  return 'Mapa de conexões';
}};

/* ════════ GENEALOGIA DAS TRADIÇÕES ════════ */
const xAno = (ano, W) => { const P = [[-2400, 0], [-1500, .07], [-600, .19], [0, .34], [500, .47], [1100, .6], [1350, .7], [1600, 1]]; for (let i = 1; i < P.length; i++) if (ano <= P[i][0]) { const [a0, x0] = P[i - 1], [a1, x1] = P[i]; return 24 + (x0 + (ano - a0) / (a1 - a0) * (x1 - x0)) * (W - 150); } return W - 126; };
R.genealogia = {nome: 'Genealogia das tradições', render(par) {
  const {D, byId, esc, fmt} = X();
  const Gd = D.genealogia, W = 1320, RH = 34, larg = n => n.t.length * 7.2 + 22;
  /* cada nó começa na sua data; dentro de uma faixa, vai para a primeira fileira livre */
  const pos = {}, topo = [], altura = [];
  let yAc = 20;
  Gd.faixas.forEach((_, f) => {
    const fim = [];
    Gd.nos.filter(n => n.f === f).sort((a, b) => a.ano - b.ano).forEach(n => {
      const x = xAno(n.ano, W), w = larg(n);
      let r = fim.findIndex(e => e + 10 <= x); if (r < 0) { r = fim.length; fim.push(0); }
      fim[r] = x + w; pos[n.id] = [x, w, r, f];
    });
    topo[f] = yAc; altura[f] = 34 + Math.max(1, fim.length) * RH; yAc += altura[f];
  });
  Object.keys(pos).forEach(id => { const [x, w, r, f] = pos[id]; pos[id] = [x, topo[f] + 30 + r * RH + RH / 2, w]; });
  const H = yAc + 40;
  const arestas = Gd.arestas.filter(([a, b]) => pos[a] && pos[b]);
  let o = Gd.faixas.map((n, f) => `<rect x="0" y="${topo[f]}" width="${W}" height="${altura[f]}" fill="${f % 2 ? 'var(--tint)' : 'transparent'}"/><text x="12" y="${topo[f] + 20}" font-size="13" fill="var(--soft)" font-style="italic" letter-spacing=".04em">${n}</text>`).join('');
  [-2000, -1000, -500, 0, 500, 1000, 1200, 1400, 1500].forEach(t => { const x = xAno(t, W); o += `<line x1="${x}" y1="20" x2="${x}" y2="${H - 30}" stroke="var(--rule)" stroke-dasharray="2 6"/><text x="${x}" y="${H - 10}" font-size="12" text-anchor="middle" fill="var(--soft)">${t < 0 ? -t + ' a.C.' : t === 0 ? '1 d.C.' : t}</text>`; });
  o += `<defs><marker id="gseta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--gold)"/></marker></defs>`;
  const nomeNo = id => byId[id] ? byId[id].t : (Gd.nos.find(n => n.id === id) || {}).t;
  o += arestas.map(([a, b, mot]) => { const [xa, y1, wa] = pos[a], [x2, y2] = pos[b], x1 = Math.min(xa + wa, x2 - 20), mx = (x1 + x2) / 2; return `<path class="ga" data-a="${a}" data-b="${b}" d="M${x1.toFixed(0)} ${y1}C${mx.toFixed(0)} ${y1} ${mx.toFixed(0)} ${y2} ${(x2 - 2).toFixed(0)} ${y2}" marker-end="url(#gseta)"><title>${esc(nomeNo(a))} → ${esc(nomeNo(b))}: ${esc(mot.replace(/[*]/g, ''))}</title></path>`; }).join('');
  o += Gd.nos.map(n => { const [x, y, w] = pos[n.id]; return `<g class="gn${n.sem ? ' sem' : ''}" data-id="${n.id}" tabindex="0" role="button" aria-label="${esc(n.t)}"><rect x="${x.toFixed(0)}" y="${y - 13}" width="${w.toFixed(0)}" height="26" rx="13"/><text x="${(x + w / 2).toFixed(0)}" y="${y + 5}" text-anchor="middle">${esc(n.t)}</text></g>`; }).join('');
  const m = pagina(`${cab('Genealogia das tradições', 'As linhas mostram heranças descritas nos artigos: quem traduziu, leu ou continuou quem. Passe o cursor ou toque num nome para acender sua linhagem inteira, antes e depois.', 'arvore-da-vida')}
    <div class="mapa-wrap largo"><div class="mapa-rolo gen"><svg viewBox="0 0 ${W} ${H}" class="gen-svg" role="img" aria-label="Árvore genealógica das tradições esotéricas">${o}</svg></div><aside class="mapa-info" id="gn-info" aria-live="polite"><p class="nota">Nomes em tracejado não têm artigo próprio (ainda): aparecem porque os artigos falam deles.</p></aside></div>`);
  const svgEl = m.querySelector('.gen-svg'), info = m.querySelector('#gn-info');
  const ant = id => { const s = new Set([id]); let mud = true; while (mud) { mud = false; arestas.forEach(([a, b]) => { if (s.has(b) && !s.has(a)) { s.add(a); mud = true; } }); } return s; };
  const des = id => { const s = new Set([id]); let mud = true; while (mud) { mud = false; arestas.forEach(([a, b]) => { if (s.has(a) && !s.has(b)) { s.add(b); mud = true; } }); } return s; };
  const acende = id => {
    if (!id) { svgEl.classList.remove('foco'); return; }
    const L = new Set([...ant(id), ...des(id)]);
    svgEl.classList.add('foco');
    svgEl.querySelectorAll('.gn').forEach(g => { g.classList.toggle('viz', L.has(g.dataset.id)); g.classList.toggle('sel', g.dataset.id === id); });
    svgEl.querySelectorAll('.ga').forEach(p => p.classList.toggle('viz', L.has(p.dataset.a) && L.has(p.dataset.b)));
  };
  let fixo = null;
  const detalhe = id => {
    fixo = id; acende(id);
    const n = Gd.nos.find(x => x.id === id), nome = x => (byId[x] ? `<a href="#${x}">${esc(byId[x].t)}</a>` : esc((Gd.nos.find(y => y.id === x) || {}).t || x));
    const de = arestas.filter(e => e[1] === id), para = arestas.filter(e => e[0] === id);
    info.innerHTML = `<span class="k">${fmtAno2(n.ano)} · ${esc(Gd.faixas[n.f])}</span><h3>${esc(n.t)}</h3>${byId[id] ? `<p><a class="btn" href="#${id}">Ler o artigo</a></p>` : ''}${de.length ? `<span class="k">Recebeu de</span><ul>${de.map(([a, , mot]) => `<li>${nome(a)}: ${fmt(mot)}</li>`).join('')}</ul>` : ''}${para.length ? `<span class="k">Transmitiu a</span><ul>${para.map(([, b, mot]) => `<li>${nome(b)}: ${fmt(mot)}</li>`).join('')}</ul>` : ''}`;
    history.replaceState(null, '', '#genealogia/' + id);
  };
  svgEl.querySelectorAll('.gn').forEach(g => {
    g.addEventListener('mouseenter', () => { if (!fixo) acende(g.dataset.id); });
    g.addEventListener('mouseleave', () => { if (!fixo) acende(null); });
    g.addEventListener('click', () => detalhe(g.dataset.id));
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); detalhe(g.dataset.id); } });
  });
  if (par && pos[par]) detalhe(par);
  return 'Genealogia das tradições';
}};

/* ════════ CRONOLOGIA ILUSTRADA ════════ */
const ERAS_C = [[-2400, -800, 'Egito faraônico', 'ankh'], [-800, -323, 'Grécia clássica', 'tetraktys'], [-323, -30, 'Helenismo', 'zodiaco'], [-30, 476, 'Roma', 'caduceu'], [476, 1400, 'Idade Média', 'arvore-da-vida'], [1400, 1650, 'Renascimento', 'monada'], [1650, 2100, 'Redescobertas modernas', 'olho-providencia']];
R.cronologia = {nome: 'Cronologia', render() {
  const {A, C, D, byId, catOf, esc, fmt, sy, TEMA, gravDe, GRAV, fmtAno} = X();
  const ev = [], visto = new Set();
  A.filter(a => a.ano != null).forEach(a => { ev.push({ano: a.ano, txt: a.anoTxt || a.t, art: a.id}); visto.add(a.ano + '|' + a.id); });
  (D.eventos || []).forEach(([ano, txt, art]) => { if (!visto.has(ano + '|' + art) && byId[art]) { ev.push({ano, txt, art}); visto.add(ano + '|' + art); } });
  ev.sort((a, b) => a.ano - b.ano);
  const comImg = new Set();
  const eras = ERAS_C.map(([a, z, n, s], k) => ({a, z, n, s, k, L: ev.filter(e => e.ano >= a && e.ano < z)})).filter(e => e.L.length);
  const romano = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  const dens = ev.map(e => { const x = ((e.ano + 2400) / 4400 * 100).toFixed(2); return `<line x1="${x}%" y1="4" x2="${x}%" y2="26" stroke="${CORCAT[byId[e.art].c]}" stroke-width="2"/>`; }).join('');
  const html = eras.map(e => `<section class="cr-era" id="era-${e.k}"><div class="cr-ban rv">${sy(e.s)}<div><span class="k">Era ${romano[e.k]}</span><h2>${e.n}</h2><small>${fmtAno2(e.a)} – ${e.z > 2000 ? 'hoje' : fmtAno2(e.z)} · ${e.L.length} marcos</small></div></div>
    <ol class="cr-lista">${e.L.map(x => { const a = byId[x.art], g = !comImg.has(x.art) && gravDe(x.art)[0]; if (g) comImg.add(x.art); return `<li class="rv" data-c="${a.c}"><b class="cr-ano">${fmtAno(x.ano)}</b><div class="cr-card">${g ? `<img src="imagens/${GRAV[g].arq}" alt="" loading="lazy" decoding="async">` : ''}<div><p>${fmt(x.txt)}</p><a href="#${a.id}">${TEMA[a.id] ? sy(TEMA[a.id]) : ''}${esc(a.t)}</a></div></div></li>`; }).join('')}</ol></section>`).join('');
  pagina(`${cab('Cronologia ilustrada', `${ev.length} marcos, de ${fmtAno2(ev[0].ano)} a ${ev[ev.length - 1].ano}. Cada um vem de um artigo e leva a ele.`, 'ouroboros')}
    <figure class="cr-dens" aria-hidden="true"><svg width="100%" height="30">${dens}</svg><div><span>2400 a.C.</span><span>1 d.C.</span><span>2000</span></div></figure>
    <div class="chips" style="margin-top:16px">${eras.map(e => `<button class="chip" type="button" data-ir="era-${e.k}">${romano[e.k]}. ${e.n}</button>`).join('')}</div>
    <div class="chips" id="cr-cat"><button class="chip on" type="button" data-cat="">Todas as categorias</button>${C.map(c => `<button class="chip" type="button" data-cat="${c.id}"><span class="bola" style="background:${CORCAT[c.id]}"></span>${esc(c.nome)}</button>`).join('')}</div>
    <div class="cr">${html}</div>`);
  const m = X().main;
  m.querySelectorAll('#cr-cat [data-cat]').forEach(b => b.addEventListener('click', () => {
    m.querySelectorAll('#cr-cat .chip').forEach(x => x.classList.toggle('on', x === b));
    m.querySelectorAll('.cr-lista li').forEach(li => { li.hidden = !!b.dataset.cat && li.dataset.c !== b.dataset.cat; });
    m.querySelectorAll('.cr-era').forEach(s => { s.hidden = ![...s.querySelectorAll('li')].some(li => !li.hidden); });
  }));
  return 'Cronologia ilustrada';
}};

/* ════════ EXPLORADOR DE SÍMBOLOS ════════ */
R.simbolario = {nome: 'Explorador de símbolos', render(par) {
  const {D, byId, esc, fmt, sy, TEMA, norm} = X();
  const L = window.SIMBOLOS ? SIMBOLOS.lista : {};
  const grupos = (D.grupos || []).map(([id, n, ids]) => [id, n, ids.filter(s => L[s])]);
  const usados = new Set(grupos.flatMap(g => g[2]));
  const resto = Object.keys(L).filter(id => !usados.has(id));
  if (resto.length) grupos.push(['outros', 'Outros', resto]);
  const m = pagina(`${cab('Explorador de símbolos', `${Object.keys(L).length} símbolos desenhados em traço fino para este templo. Cada um pode ser baixado como SVG avulso.`, 'heptagrama')}
    <div class="sb-topo"><label class="campo" style="flex:1 1 240px">Filtrar<input type="search" id="sb-f" placeholder="nome do símbolo" autocomplete="off"></label><div class="chips" style="margin:0">${grupos.map(([id, n]) => `<button class="chip" type="button" data-ir="gr-${id}">${esc(n)}</button>`).join('')}</div></div>
    <div class="sb-det" id="sb-det" hidden></div>
    ${grupos.map(([id, n, ids]) => `<section class="sb-gr" id="gr-${id}"><h2>${esc(n)}</h2><div class="sb-grade">${ids.map(s => `<button type="button" class="sb-it${L[s][1] > 64 ? ' largo' : ''}" data-s="${s}" data-n="${esc(norm(L[s][0] + ' ' + s))}">${sy(s)}<span>${esc(L[s][0])}</span></button>`).join('')}</div></section>`).join('')}`);
  const det = m.querySelector('#sb-det');
  const abre = s => {
    if (!L[s]) return;
    const info = (D.simbolos || {})[s] || ['', []], onde = Object.keys(TEMA).filter(a => TEMA[a] === s && byId[a]);
    const arts = [...new Set([...info[1], ...onde])].filter(a => byId[a]);
    det.hidden = false;
    det.innerHTML = `<div class="sb-big${L[s][1] > 64 ? ' largo' : ''}">${sy(s)}</div><div><span class="k">${esc((grupos.find(g => g[2].includes(s)) || [, ''])[1])}</span><h2>${esc(L[s][0])}</h2>${info[0] ? `<p>${fmt(info[0])}</p>` : ''}${arts.length ? `<div class="see">${arts.map(a => X().cardA(byId[a])).join('')}</div>` : ''}<p style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap"><a class="btn sec" href="simbolos/svg/${s}.svg" download>Baixar SVG</a><button class="btn sec" type="button" id="sb-x">Fechar</button></p></div>`;
    det.querySelector('#sb-x').addEventListener('click', () => { det.hidden = true; m.querySelectorAll('.sb-it').forEach(b => b.classList.remove('on')); history.replaceState(null, '', '#simbolario'); });
    m.querySelectorAll('.sb-it').forEach(b => b.classList.toggle('on', b.dataset.s === s));
    history.replaceState(null, '', '#simbolario/' + s);
    det.scrollIntoView({behavior: 'smooth', block: 'center'});
  };
  m.querySelectorAll('.sb-it').forEach(b => b.addEventListener('click', () => abre(b.dataset.s)));
  m.querySelector('#sb-f').addEventListener('input', e => { const t = norm(e.target.value.trim()); m.querySelectorAll('.sb-it').forEach(b => { b.hidden = !!t && !b.dataset.n.includes(t); }); m.querySelectorAll('.sb-gr').forEach(g => { g.hidden = ![...g.querySelectorAll('.sb-it')].some(b => !b.hidden); }); });
  if (par) setTimeout(() => abre(par), 60);
  return 'Explorador de símbolos';
}};

/* ════════ GALERIA DE GRAVURAS ════════ */
R.gravuras = {nome: 'Galeria de gravuras', render() {
  const {GRAV, byId, esc, plate, C} = X();
  const ks = Object.keys(GRAV);
  const tipos = [...new Set(ks.map(k => GRAV[k].tipo))].sort((a, b) => a.localeCompare(b, 'pt'));
  const catDe = k => (GRAV[k].artigos[0] && byId[GRAV[k].artigos[0]]) ? byId[GRAV[k].artigos[0]].c : '';
  pagina(`${cab('Galeria de gravuras', `${ks.length} imagens de manuscritos, livros impressos, relevos, amuletos e pinturas, todas em domínio público ou CC0. Toque numa imagem para ampliá-la.`, 'olho-providencia')}
    <div class="chips" id="gv-t"><button class="chip on" type="button" data-t="">Todas</button>${tipos.map(t => `<button class="chip" type="button" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>
    <div class="chips" id="gv-c"><button class="chip on" type="button" data-c="">Todas as categorias</button>${C.map(c => `<button class="chip" type="button" data-c="${c.id}">${esc(c.nome)}</button>`).join('')}</div>
    <div class="galeria">${ks.map(k => plate(k).replace('<figure class="plate', `<figure data-t="${esc(GRAV[k].tipo)}" data-c="${catDe(k)}" class="plate`).replace('</figcaption>', `${GRAV[k].artigos.length ? `<span class="cred">Em: ${GRAV[k].artigos.filter(a => byId[a]).map(a => `<a href="#${a}">${esc(byId[a].t)}</a>`).join(', ')}</span>` : ''}</figcaption>`)).join('')}</div>`);
  const m = X().main;
  let ft = '', fc = '';
  const aplica = () => m.querySelectorAll('.galeria figure').forEach(f => { f.hidden = (ft && f.dataset.t !== ft) || (fc && f.dataset.c !== fc); });
  m.querySelectorAll('#gv-t .chip').forEach(b => b.addEventListener('click', () => { ft = b.dataset.t; m.querySelectorAll('#gv-t .chip').forEach(x => x.classList.toggle('on', x === b)); aplica(); }));
  m.querySelectorAll('#gv-c .chip').forEach(b => b.addEventListener('click', () => { fc = b.dataset.c; m.querySelectorAll('#gv-c .chip').forEach(x => x.classList.toggle('on', x === b)); aplica(); }));
  return 'Galeria de gravuras';
}};

/* ════════ COMPARADOR DE TRADIÇÕES ════════ */
R.comparador = {nome: 'Comparador de tradições', render(par) {
  const {D, byId, esc, fmt, sy, TEMA, OUT} = X();
  const CP = D.comparador, ids = Object.keys(CP.tradicoes).filter(id => byId[id]);
  let sel = (par || '').split(',').filter(id => CP.tradicoes[id]).slice(0, 3);
  if (sel.length < 2) sel = ['hermetismo', 'gnosticismo'];
  const opt = (v, vazio) => `${vazio ? '<option value="">—</option>' : ''}${ids.map(id => `<option value="${id}"${id === v ? ' selected' : ''}>${esc(byId[id].t)}</option>`).join('')}`;
  const m = pagina(`${cab('Comparador de tradições', 'Escolha duas ou três tradições. Os campos resumem o que dizem os artigos; para os detalhes e as fontes, abra cada um deles.', 'vesica-piscis')}
    <div class="obs-ctl">${[0, 1, 2].map(k => `<label class="campo">${k < 2 ? `Tradição ${k + 1}` : 'Tradição 3 (opcional)'}<select data-k="${k}">${opt(sel[k] || '', k === 2)}</select></label>`).join('')}</div>
    <div id="cp-out"></div>`);
  const out = m.querySelector('#cp-out');
  const desenha = () => {
    const s = [...m.querySelectorAll('select')].map(x => x.value).filter(Boolean);
    const u = [...new Set(s)];
    history.replaceState(null, '', '#comparador/' + u.join(','));
    const comuns = u.length > 1 ? [...OUT[u[0]]].filter(id => u.every(t => OUT[t].has(id)) && !u.includes(id)) : [];
    const diretos = [];
    u.forEach(a => u.forEach(b => { if (a !== b && OUT[a].has(b)) diretos.push([a, b]); }));
    out.innerHTML = `<div class="cp-rolo"><table class="cp"><thead><tr><th></th>${u.map(id => `<th>${TEMA[id] ? sy(TEMA[id]) : ''}<a href="#${id}">${esc(byId[id].t)}</a></th>`).join('')}</tr></thead><tbody>${CP.campos.map(([k, n]) => `<tr><th scope="row">${esc(n)}</th>${u.map(id => `<td>${fmt(CP.tradicoes[id][k] || '—')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <div class="quadro" style="margin-top:26px"><h3>${sy('vesica-piscis')}Pontos de contato</h3>
      ${diretos.length ? `<p>${diretos.map(([a, b]) => `O artigo <a href="#${a}">${esc(byId[a].t)}</a> cita <a href="#${b}">${esc(byId[b].t)}</a>.`).join(' ')}</p>` : '<p>Os artigos destas tradições não se citam diretamente.</p>'}
      ${comuns.length ? `<p>Temas citados por ${u.length === 2 ? 'ambos' : 'todos'}: ${comuns.map(id => `<a href="#${id}">${esc(byId[id].t)}</a>`).join(' · ')}.</p>` : ''}
      <p class="nota" style="margin:0">Calculado a partir dos links entre os artigos. Veja também a <a href="#genealogia/${u[0]}">genealogia</a>.</p></div>`;
  };
  m.querySelectorAll('select').forEach(x => x.addEventListener('change', desenha));
  desenha();
  return 'Comparador de tradições';
}};

/* ════════ QUESTIONÁRIOS ════════ */
R.quiz = {nome: 'Questionários', render(par) {
  const {D, byId, C, esc, fmt, store, sy, reveal} = X();
  const Q = (D.quiz || []).filter(q => byId[q.art]);
  const escopos = [['', 'Todos os temas'], ...C.map(c => ['cat-' + c.id, c.nome])];
  const filtra = esc0 => esc0.startsWith('cat-') ? Q.filter(q => byId[q.art].c === esc0.slice(4)) : byId[esc0] ? Q.filter(q => q.art === esc0) : Q;
  const inicio = () => {
    pagina(`${cab('Questionários', `${Q.length} perguntas tiradas do texto dos artigos. Cada resposta aponta o artigo onde ela está explicada.`, 'tetraktys')}
      ${par && byId[par] ? `<p>Questionário sobre <a href="#${par}">${esc(byId[par].t)}</a>.</p>` : ''}
      <div class="cards">${(par && byId[par] ? [[par, byId[par].t]] : escopos).map(([id, n]) => { const L = filtra(id), rec = store.get('quiz-' + (id || 'todos'), null); return L.length ? `<button class="card qz-esc" type="button" data-e="${id}">${sy(id ? 'tetraktys' : 'estrela-oito')}<h3>${esc(n)}</h3><p>${Math.min(10, L.length)} perguntas${L.length > 10 ? ` sorteadas entre ${L.length}` : ''}${rec != null ? ` · seu melhor: ${rec} de ${Math.min(10, L.length)}` : ''}</p></button>` : ''; }).join('')}</div>`);
    X().main.querySelectorAll('.qz-esc').forEach(b => b.addEventListener('click', () => roda(b.dataset.e)));
  };
  const roda = esc0 => {
    const perg = embaralha(filtra(esc0)).slice(0, 10).map(q => { const o = embaralha(q.o.map((t, k) => ({t, ok: k === q.a}))); return {...q, ops: o}; });
    let i = 0, pontos = 0;
    const resp = [];
    const tela = () => {
      const q = perg[i];
      pagina(`${cab('Questionários', `Pergunta ${i + 1} de ${perg.length}`, 'tetraktys')}
        <div class="qz"><div class="qz-prog">${perg.map((_, k) => `<span class="${k < i ? (resp[k] ? 'ok' : 'erro') : k === i ? 'atual' : ''}"></span>`).join('')}</div>
        <h2>${fmt(q.q)}</h2>
        <div class="qz-ops">${q.ops.map((o, k) => `<button type="button" class="qz-op" data-k="${k}"><span>${'ABCD'[k]}</span>${fmt(o.t)}</button>`).join('')}</div>
        <div class="qz-fb" aria-live="polite"></div></div>`);
      const m = X().main;
      m.querySelectorAll('.qz-op').forEach(b => b.addEventListener('click', () => {
        const ok = q.ops[+b.dataset.k].ok; resp[i] = ok; if (ok) pontos++;
        m.querySelectorAll('.qz-op').forEach((x, k) => { x.disabled = true; if (q.ops[k].ok) x.classList.add('certa'); else if (x === b) x.classList.add('errada'); });
        m.querySelector('.qz-fb').innerHTML = `<p class="${ok ? 'ok' : 'erro'}"><b>${ok ? 'Certo.' : 'Não é essa.'}</b> A resposta está em <a href="#${q.art}">${esc(byId[q.art].t)}</a>.</p><button class="btn" type="button" id="qz-seg">${i + 1 < perg.length ? 'Próxima pergunta →' : 'Ver o resultado'}</button>`;
        m.querySelector('#qz-seg').focus();
        m.querySelector('#qz-seg').addEventListener('click', () => { i++; if (i < perg.length) tela(); else fim(); });
      }));
    };
    const fim = () => {
      const k = 'quiz-' + (esc0 || 'todos'), ant = store.get(k, null);
      if (ant == null || pontos > ant) store.set(k, pontos);
      const errados = perg.filter((_, j) => !resp[j]);
      pagina(`${cab('Questionários', 'Resultado', 'tetraktys')}
        <div class="qz qz-fim"><div class="qz-nota"><b>${pontos}</b><span>de ${perg.length}</span></div>
        <p>${pontos === perg.length ? 'Todas certas. O templo não guarda mais segredos para você neste tema.' : pontos >= perg.length * .7 ? 'Um leitor atento.' : 'Bom começo: os artigos abaixo têm as respostas.'}${ant != null && pontos > ant ? ' Novo recorde pessoal.' : ''}</p>
        ${errados.length ? `<h3>Para revisar</h3><ul class="lista-simples">${errados.map(q => `<li><a href="#${q.art}">${fmt(q.q)}<small>${esc(byId[q.art].t)}</small></a></li>`).join('')}</ul>` : ''}
        <p style="display:flex;gap:8px;flex-wrap:wrap;margin-top:20px"><button class="btn" type="button" id="qz-de-novo">Outro questionário igual</button><a class="btn sec" href="#quiz">Escolher outro tema</a></p></div>`);
      X().main.querySelector('#qz-de-novo').addEventListener('click', () => roda(esc0));
      reveal();
    };
    tela();
  };
  inicio();
  return 'Questionários';
}};

/* ════════ ESTANTE: favoritos, histórico, progresso ════════ */
R.estante = {nome: 'Sua estante', render() {
  const {A, C, D, byId, catOf, esc, sy, fav, hist, store, cardA, TEMA} = X();
  const desenha = () => {
    const fv = fav.list(), h = hist.list(), lidos = hist.lidos();
    const quando = t => new Date(t).toLocaleDateString('pt-BR', {day: 'numeric', month: 'short', year: 'numeric'});
    const prog = C.map(c => { const L = A.filter(a => a.c === c.id), n = L.filter(a => lidos.has(a.id)).length; return `<div class="pg rv"><div class="pg-h">${sy(n === L.length ? 'pedra-filosofal' : 'estrela-oito')}<b>${esc(c.nome)}</b><span>${n} de ${L.length}</span></div><div class="pg-bar"><i style="width:${(n / L.length * 100).toFixed(0)}%"></i></div>${n === L.length ? '<small>Categoria completa.</small>' : `<small>Ainda não lidos: ${L.filter(a => !lidos.has(a.id)).slice(0, 4).map(a => `<a href="#${a.id}">${esc(a.t)}</a>`).join(', ')}${L.length - n > 4 ? '…' : ''}</small>`}</div>`; }).join('');
    pagina(`${cab('Sua estante', `Guardada apenas neste navegador. ${lidos.size} de ${A.length} artigos lidos.`, 'tabua-esmeralda')}
      <div class="sec-h"><h2>Progresso</h2></div><div class="pgs">${prog}</div>
      <div class="sec-h" style="margin-top:40px"><h2>Favoritos</h2><p>${fv.length ? `${fv.length} guardados` : 'Use o botão “Guardar” na ficha de um artigo.'}</p></div>
      ${fv.length ? `<div class="see">${fv.map(id => cardA(byId[id])).join('')}</div>` : ''}
      <div class="sec-h" style="margin-top:40px"><h2>Histórico de leitura</h2>${h.length ? '<button class="btn sec" type="button" id="es-limpa">Apagar histórico</button>' : '<p>Nenhuma leitura ainda.</p>'}</div>
      ${h.length ? `<ul class="lista-simples">${h.map(x => `<li><a href="#${x.id}">${esc(byId[x.id].t)}<small>${esc(catOf[byId[x.id].c].nome)} · ${quando(x.t)}</small></a></li>`).join('')}</ul>` : ''}`);
    const b = X().main.querySelector('#es-limpa');
    if (b) b.addEventListener('click', () => { if (confirm('Apagar todo o histórico de leitura deste navegador?')) { store.set('hist', []); desenha(); X().reveal(); } });
  };
  desenha();
  return 'Sua estante';
}};
})();
