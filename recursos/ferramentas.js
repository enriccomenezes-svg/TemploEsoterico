/* Instrumentos do Templo Esotérico: páginas novas que se plugam no roteador de index.html.
   Cada rota: TEMPLO_ROTAS[nome] = {nome, render(parametro, ctx)} e devolve o título da aba.
   ctx (window.TEMPLO) traz os artigos, os helpers de texto e a memória do leitor. */
(function () {
/* g: grupo em que o instrumento aparece em Explorar (tempo, rede, ceu, jogo, leitor) */
const F = window.TEMPLO_FERRAMENTAS = [
  {id: 'cronologia', g: 'tempo', nome: 'Cronologia ilustrada', sym: 'ouroboros', desc: 'Quatro mil anos de saber oculto, era por era, com os marcos de cada artigo.', chaves: 'linha do tempo datas historia eras'},
  {id: 'mapa', g: 'tempo', nome: 'Mapa histórico', sym: 'estrela-oito', desc: 'Onde nasceram as tradições, de Tebas a Mortlake, numa carta do Mediterrâneo.', chaves: 'geografia lugares cidades carta seculos'},
  {id: 'genealogia', g: 'tempo', nome: 'Genealogia das tradições', sym: 'arvore-da-vida', desc: 'Quem herdou o quê: as linhagens das tradições, do Egito à era moderna.', chaves: 'arvore genealogica influencias linhagens'},
  {id: 'conexoes', g: 'rede', nome: 'Mapa de conexões', sym: 'flor-da-vida', desc: 'A rede de citações entre os artigos, para ver como os temas se tocam.', chaves: 'grafo rede conhecimento relacoes links'},
  {id: 'rede', g: 'rede', nome: 'Rede de conceitos', sym: 'semente-da-vida', desc: 'Escolha um artigo e veja o que o cerca a um e a dois passos; ou encontre o caminho entre dois temas.', chaves: 'grafo rede conceitos vizinhanca relacoes caminho navegar panorama'},
  {id: 'biblioteca', g: 'rede', nome: 'Biblioteca', sym: 'letras-maes', desc: 'As obras-fonte e os estudos citados: autor, data, língua, edições modernas e os artigos que tratam delas.', chaves: 'livros obras textos fontes bibliografia edicoes catalogo leituras tratados manuscritos'},
  {id: 'observatorio', g: 'ceu', nome: 'Observatório', sym: 'zodiaco', desc: 'O céu de agora: os sete planetas, a fase da Lua, o decano e a hora planetária.', chaves: 'astronomia planetas ceu lua hoje horas'},
  {id: 'simbolario', g: 'rede', nome: 'Explorador de símbolos', sym: 'heptagrama', desc: 'Os símbolos do templo, agrupados e explicados.', chaves: 'simbolos glifos sinais'},
  {id: 'gravuras', g: 'rede', nome: 'Galeria de gravuras', sym: 'olho-providencia', desc: 'Manuscritos, gravuras e relíquias em domínio público.', chaves: 'imagens ilustracoes manuscritos'},
  {id: 'comparador', g: 'rede', nome: 'Comparador de tradições', sym: 'vesica-piscis', desc: 'Duas ou três tradições lado a lado, campo por campo.', chaves: 'comparar diferencas semelhancas'},
  {id: 'quiz', g: 'jogo', nome: 'Questionários', sym: 'tetraktys', desc: 'Perguntas tiradas dos artigos, com a resposta e o caminho para ler mais.', chaves: 'quiz teste perguntas exame'},
  {id: 'descoberta', g: 'jogo', nome: 'Descoberta', sym: 'copas', desc: 'Três cartas viradas e uma trilha de leitura ao acaso.', chaves: 'aleatorio acaso sorte trilha'},
  {id: 'estante', g: 'leitor', nome: 'Sua estante', sym: 'tabua-esmeralda', desc: 'Favoritos, histórico de leitura e progresso pelas categorias.', chaves: 'favoritos historico lidos progresso'}
];
const GRUPOS_F = [['tempo', 'No tempo e no espaço', 'ouroboros'], ['rede', 'Entre os textos e as ideias', 'flor-da-vida'], ['ceu', 'O céu', 'zodiaco'], ['jogo', 'Ao acaso e à prova', 'copas'], ['leitor', 'Sua leitura', 'tabua-esmeralda']];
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
/* Cor de uma categoria: as quatro originais têm cor própria; outras recebem uma da paleta, sempre a mesma */
const PALETA = ['var(--rub)', 'var(--gold)', 'var(--verde)', 'var(--lapis)', 'var(--soft)', 'var(--ink)'];
const corCat = c => CORCAT[c] || PALETA[Math.abs([...String(c)].reduce((h, ch) => h * 31 + ch.charCodeAt(0) | 0, 7)) % PALETA.length];
const romano = n => { let s = '', v = Math.max(1, Math.round(n)); [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].forEach(([k, r]) => { while (v >= k) { s += r; v -= k; } }); return s; };
/* Século de um ano: número (negativo = a.C.) e rótulo */
const seculo = ano => { if (typeof ano !== 'number' || isNaN(ano)) return null; const k = ano < 0 ? -Math.ceil(-ano / 100) : Math.max(1, Math.ceil(ano / 100)); return {k, txt: `séc. ${romano(Math.abs(k))}${k < 0 ? ' a.C.' : ''}`}; };
const encurta = (s, n) => s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s;
const reduzMov = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Lista de sugestões (datalist) com os títulos dos artigos, e o caminho de volta do título ao id */
const sugestoes = (id, L) => `<datalist id="${id}">${L.map(a => `<option value="${X().esc(a.t)}"></option>`).join('')}</datalist>`;
const porTitulo = (txt, L) => { const {norm} = X(), t = norm(String(txt).trim()); if (!t) return null; return L.find(a => norm(a.t) === t) || L.find(a => norm(a.t).startsWith(t)) || L.find(a => norm(a.t).includes(t)) || null; };

/* ════════ EXPLORAR ════════ */
R.explorar = {nome: 'Explorar', render() {
  const {A, C, D, byId, esc, sy, orn, wm} = X();
  const subs = D.subcats || {};
  /* artigos sem subcategoria também entram no sumário, para que nenhum artigo novo fique fora */
  const arvore = C.map(c => {
    const ss = (subs[c.id] || []).map(s => [s.nome, s.artigos.filter(id => byId[id])]).filter(s => s[1].length);
    const usados = new Set(ss.flatMap(s => s[1]));
    const resto = A.filter(a => a.c === c.id && !usados.has(a.id)).sort(X().sortPt).map(a => a.id);
    if (resto.length) ss.push([ss.length ? 'Outros' : '', resto]);
    return `<section class="ex-cat rv"><h2><a href="#cat-${c.id}">${esc(c.nome)}</a></h2>${ss.map(([n, ids]) => `${n ? `<h3>${esc(n)}</h3>` : ''}<ul>${ids.map(id => `<li><a href="#${id}">${esc(byId[id].t)}</a></li>`).join('')}</ul>`).join('')}</section>`;
  }).join('');
  const nSimb = window.SIMBOLOS ? Object.keys(SIMBOLOS.lista).length : 0;
  const stats = [[A.length, 'artigos', 'indice'], [(D.obras || []).length, 'obras na biblioteca', 'biblioteca'], [(D.eventos || []).length + A.filter(a => a.ano != null).length, 'marcos na cronologia', 'cronologia'], [(D.lugares || []).length, 'lugares no mapa', 'mapa'], [((D.genealogia || {}).nos || []).length, 'nomes na genealogia', 'genealogia'], [nSimb, 'símbolos', 'simbolario'], [Object.keys(X().GRAV || {}).length, 'gravuras', 'gravuras']].filter(s => s[0]);
  const card = t => `<a class="card rv" href="#${t.id}">${sy(t.sym)}<h3>${esc(t.nome)}</h3><p>${esc(t.desc)}</p>${sy(t.sym, 'big')}</a>`;
  const grupos = GRUPOS_F.map(([g, n, s]) => [n, s, F.filter(t => (t.g || 'rede') === g)]).filter(x => x[2].length);
  const m = pagina(`${cab('Explorar o templo', `${A.length} artigos, ${F.length} instrumentos e uma única biblioteca. Escolha um caminho.`, 'estrela-oito')}
    <ul class="ex-stats" aria-label="O templo em números">${stats.map(([n, t, h]) => `<li><a href="#${h}"><b>${n}</b><span>${t}</span></a></li>`).join('')}</ul>
    ${orn()}
    ${grupos.map(([n, s, L]) => `<section class="ex-grupo"><h2 class="ex-gh">${sy(s)}<span>${esc(n)}</span></h2><div class="cards">${L.map(card).join('')}</div></section>`).join('')}
    <div class="sec-h" style="margin-top:54px"><h2>Categorias e subcategorias</h2><p>O sumário completo da enciclopédia.</p></div>
    <div class="ex-tree">${arvore}</div>`, 'wmh');
  m.querySelector('section').insertAdjacentHTML('afterbegin', wm('flor-da-vida', 'right:-260px;top:-200px'));
  return 'Explorar';
}};

/* ════════ DESCOBERTA ════════ */
R.descoberta = {nome: 'Descoberta', render() {
  const {A, C, D, OUT, INN, byId, hist, esc, sy, fmt, TEMA, catOf, gravDe, GRAV} = X();
  let cat = '';
  const dar = () => {
    const lidos = hist.lidos(), base = cat ? A.filter(a => a.c === cat) : A, pool = base.filter(a => !lidos.has(a.id));
    const tres = embaralha(pool.length >= 3 ? pool : base).slice(0, 3);
    const box = document.getElementById('cartas');
    box.innerHTML = tres.map((a, k) => {
      const g = gravDe(a.id)[0];
      return `<div class="carta" style="--k:${k}"><button class="carta-in" type="button" aria-label="Virar a carta ${k + 1}"><span class="verso">${sy(['copas', 'espadas', 'paus', 'ouros'][k % 4])}<b>${['I', 'II', 'III'][k]}</b></span><span class="frente">${g ? `<img src="imagens/${GRAV[g].arq}" alt="" loading="lazy">` : `<span class="frente-sym">${sy(TEMA[a.id] || 'estrela-oito')}</span>`}<small>${esc(catOf[a.c].nome)}</small><strong>${esc(a.t)}</strong></span></button><div class="carta-txt" hidden><p>${fmt(a.lead)}</p><a class="btn" href="#${a.id}">Ler o artigo</a></div></div>`;
    }).join('');
    box.querySelectorAll('.carta-in').forEach(b => b.addEventListener('click', () => { const c = b.parentElement; c.classList.add('virada'); b.setAttribute('aria-label', 'Carta virada'); c.querySelector('.carta-txt').hidden = false; }));
  };
  /* Trilha: parte de um artigo não lido e segue os links, preferindo o que ainda não foi lido e variando de categoria */
  const trilha = () => {
    const lidos = hist.lidos(), base = cat ? A.filter(a => a.c === cat) : A;
    const ini = embaralha(base.filter(a => !lidos.has(a.id) && OUT[a.id].size + INN[a.id].size > 1))[0] || embaralha(base)[0];
    if (!ini) return '';
    const L = [{a: ini}], vis = new Set([ini.id]);
    while (L.length < 5) {
      const ult = L[L.length - 1].a;
      const cand = [...new Set([...OUT[ult.id], ...INN[ult.id]])].filter(id => !vis.has(id) && byId[id]).map(id => byId[id]);
      if (!cand.length) break;
      const nota = x => (lidos.has(x.id) ? 0 : 3) + (x.c !== ult.c ? 1.5 : 0) + (OUT[ult.id].has(x.id) && INN[ult.id].has(x.id) ? 1 : 0) + Math.random() * 2.5;
      const prox = cand.sort((p, q) => nota(q) - nota(p))[0];
      vis.add(prox.id);
      L.push({a: prox, por: OUT[ult.id].has(prox.id) ? `citado em ${ult.t}` : `cita ${ult.t}`});
    }
    return `<ol class="trilha">${L.map(({a, por}, k) => `<li class="rv"><span class="tr-n">${romano(k + 1)}</span><a href="#${a.id}"><b>${esc(a.t)}</b><small>${esc(catOf[a.c] ? catOf[a.c].nome : a.c)}${por ? ' · ' + esc(por) : ''}${lidos.has(a.id) ? ' · já lido' : ''}</small></a></li>`).join('')}</ol>`;
  };
  const obraAcaso = () => {
    const O = (D.obras || []).filter(o => o && o.id && o.t);
    if (!O.length) return '';
    const o = O[Math.floor(Math.random() * O.length)];
    return `<div class="quadro rv"><h3>${sy('letras-maes')}Uma obra ao acaso</h3><p><a href="#biblioteca/${esc(o.id)}"><b>${fmt(o.t)}</b></a>${o.autor ? `, ${fmt(o.autor)}` : ''}${o.data ? ` (${esc(o.data)})` : ''}.</p>${o.nota ? `<p class="nota" style="margin:0">${fmt(o.nota)}</p>` : ''}</div>`;
  };
  const m = pagina(`${cab('Descoberta', 'Três cartas viradas para baixo, tiradas entre os artigos que você ainda não leu. Vire uma e deixe o acaso escolher a leitura.', 'copas')}
    <div class="chips unico" id="ds-cat" role="group" aria-label="Tirar as cartas de"><button class="chip on" type="button" data-cat="" aria-pressed="true">Todo o templo</button>${C.map(c => `<button class="chip" type="button" data-cat="${c.id}" aria-pressed="false"><span class="bola" style="background:${corCat(c.id)}"></span>${esc(c.nome)}</button>`).join('')}</div>
    <div class="cartas" id="cartas"></div>
    <p style="text-align:center;margin-top:28px"><button class="btn sec" type="button" id="redar">Embaralhar de novo</button></p>
    <div class="sec-h" style="margin-top:50px"><h2>Uma trilha de leitura</h2><button class="btn sec" type="button" id="retri">Outra trilha</button></div>
    <p class="nota" style="margin-top:-8px">Cinco artigos encadeados pelos próprios links: cada um cita o anterior ou é citado por ele.</p>
    <div id="trilha"></div>
    <div id="ds-obra"></div>`);
  const tri = () => { m.querySelector('#trilha').innerHTML = trilha(); m.querySelector('#ds-obra').innerHTML = obraAcaso(); X().reveal(); };
  dar(); tri();
  m.querySelector('#redar').addEventListener('click', dar);
  m.querySelector('#retri').addEventListener('click', tri);
  m.querySelectorAll('#ds-cat .chip').forEach(b => b.addEventListener('click', () => {
    cat = b.dataset.cat;
    m.querySelectorAll('#ds-cat .chip').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
    dar(); tri();
  }));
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
const ERAS = [['todas', 'Todas', -9999, 9999], ['egito', 'Egito faraônico', -9999, -333], ['grecia', 'Grécia e helenismo', -800, -31], ['roma', 'Roma e Antiguidade tardia', -30, 600], ['medieval', 'Idade Média', 601, 1399], ['renasc', 'Renascimento', 1400, 1649], ['moderno', 'Era moderna', 1650, 9999]];
/* Lugares fora dos limites da carta (Ásia, Américas…) ficam presos à moldura, com uma seta na direção real */
const MW = 1000, MH = 722, RUMOS8 = ['leste', 'sudeste', 'sul', 'sudoeste', 'oeste', 'noroeste', 'norte', 'nordeste'];
const naCarta = (x, y) => x >= 4 && x <= MW - 4 && y >= 4 && y <= MH - 4;
const naBorda = (x, y) => { const cx = MW / 2, cy = MH / 2, dx = x - cx, dy = y - cy, t = Math.min((MW / 2 - 24) / Math.abs(dx || 1e-9), (MH / 2 - 24) / Math.abs(dy || 1e-9)), ang = Math.atan2(dy, dx); return {x: cx + dx * t, y: cy + dy * t, ang, rumo: RUMOS8[((Math.round(ang / (Math.PI / 4)) % 8) + 8) % 8]}; };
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
  const fora = {}, postos = [];
  const pontos = LG.map(l => {
    const [x, y] = prj(l.lat, l.lon);
    if (naCarta(x, y)) { const [dx, dy, an] = ROT[l.id] || [8, 4, 'start']; return `<g class="lugar" data-l="${esc(l.id)}" data-ano="${l.ano}" tabindex="0" role="button" aria-label="${esc(l.n)}, ${fmtAno2(l.ano)}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="transparent"/><circle class="pt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5"/><text x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${an}">${esc(l.n)}</text></g>`; }
    /* fora da carta: seta na moldura; marcas vizinhas se afastam ao longo da borda */
    const b = naBorda(x, y), vertical = Math.abs(b.x - MW / 2) > MW / 2 - 30;
    while (postos.some(([px, py]) => Math.hypot(px - b.x, py - b.y) < 20)) { if (vertical) b.y = Math.min(MH - 30, b.y + 20); else b.x = Math.min(MW - 30, b.x + 20); }
    postos.push([b.x, b.y]); fora[l.id] = b.rumo;
    const deg = (b.ang * 180 / Math.PI).toFixed(0), ladoX = b.x > MW - 60 ? -14 : b.x < 60 ? 14 : 0, ladoY = b.y > MH - 60 ? -12 : b.y < 60 ? 20 : 4;
    return `<g class="lugar fora" data-l="${esc(l.id)}" data-ano="${l.ano}" tabindex="0" role="button" aria-label="${esc(l.n)}, ${fmtAno2(l.ano)}: fora da carta, na direção ${b.rumo}"><circle cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="13" fill="transparent"/><path class="pt seta" transform="translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${deg})" d="M9 0L-6 -7L-2 0L-6 7Z"/><text x="${(b.x + ladoX).toFixed(1)}" y="${(b.y + ladoY).toFixed(1)}" text-anchor="${ladoX < 0 ? 'end' : ladoX > 0 ? 'start' : 'middle'}">${esc(l.n)} <tspan class="rumo">(${b.rumo})</tspan></text></g>`;
  }).join('');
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
  /* filtros: era, linhagem ou artigo, e "até o ano" (a carta vai se povoando século a século) */
  const Gd = D.genealogia || {faixas: [], nos: []};
  const faixaDe = {}; (Gd.nos || []).forEach(n => { faixaDe[n.id] = Gd.faixas[n.f]; });
  const tradDe = l => new Set((l.art || []).map(a => faixaDe[a]).filter(Boolean));
  const linhagens = Gd.faixas.filter(f => LG.some(l => tradDe(l).has(f)));
  const artsLug = [...new Set(LG.flatMap(l => l.art || []))].filter(id => byId[id]).map(id => byId[id]).sort(X().sortPt);
  const anos = LG.map(l => l.ano).filter(a => typeof a === 'number');
  const aMin = anos.length ? Math.floor(Math.min(...anos) / 100) * 100 : -2500, aMax = anos.length ? Math.ceil((Math.max(...anos) + 1) / 100) * 100 : 2000;
  const {C, catOf} = X();
  const m = pagina(`${cab('Mapa histórico', `${LG.length} lugares onde as tradições nasceram, foram escritas, impressas ou redescobertas. Toque num ponto para ver o que aconteceu ali.`, 'estrela-oito')}
    <div class="chips unico" id="mp-eras" role="group" aria-label="Época">${ERAS.map(([id, n], k) => `<button class="chip${k ? '' : ' on'}" type="button" data-era="${id}" aria-pressed="${k ? 'false' : 'true'}">${n}</button>`).join('')}</div>
    <div class="mp-ctl">
      <label class="campo">Tradição ou artigo<select id="mp-trad"><option value="">Todas</option>${linhagens.length ? `<optgroup label="Linhagens da genealogia">${linhagens.map(f => `<option value="f:${esc(f)}">${esc(f)}</option>`).join('')}</optgroup>` : ''}${C.map(c => { const L = artsLug.filter(a => a.c === c.id); return L.length ? `<optgroup label="${esc(c.nome)}">${L.map(a => `<option value="a:${a.id}">${esc(a.t)}</option>`).join('')}</optgroup>` : ''; }).join('')}</select></label>
      <label class="campo mp-ate">Até o ano <output id="mp-ate-v">${fmtAno2(aMax)}</output><input type="range" id="mp-ate" min="${aMin}" max="${aMax}" step="25" value="${aMax}"></label>
      <button class="btn sec" type="button" id="mp-play" aria-pressed="false">Percorrer os séculos</button>
    </div>
    <p class="nota mp-cont" id="mp-cont" aria-live="polite"></p>
    <div class="mapa-wrap"><div class="mapa-rolo">${svg}</div><aside class="mapa-info" id="mp-info" aria-live="polite"><p class="nota">Escolha um lugar no mapa ou na lista abaixo.${Object.keys(fora).length ? ` Lugares fora dos limites da carta aparecem na moldura, com uma seta na direção em que ficam.` : ''}</p></aside></div>
    <h2 style="font-size:30px;margin:34px 0 10px">Todos os lugares</h2>
    <ul class="mapa-lista">${LG.slice().sort((a, b) => a.ano - b.ano).map(l => `<li data-li="${esc(l.id)}"><button type="button" data-l="${esc(l.id)}"><b>${esc(l.n)}</b><small>${fmtAno2(l.ano)} · ${esc((l.art || []).map(id => byId[id] ? byId[id].t : id).slice(0, 2).join(', '))}${fora[l.id] ? ' · fora da carta' : ''}</small></button></li>`).join('')}</ul>
    <p class="nota mp-vazio" id="mp-vazio" hidden>Nenhum lugar com esses filtros. <button class="btn sec" type="button" id="mp-limpa">Limpar filtros</button></p>`);
  const info = m.querySelector('#mp-info'), selT = m.querySelector('#mp-trad'), ate = m.querySelector('#mp-ate'), ateV = m.querySelector('#mp-ate-v'), play = m.querySelector('#mp-play');
  let era = ERAS[0];
  const filtra = () => {
    const [, , a, z] = era, t = selT.value, lim = +ate.value;
    let n = 0;
    LG.forEach(l => {
      const ok = l.ano >= a && l.ano <= z && l.ano <= lim && (!t || (t.startsWith('f:') ? tradDe(l).has(t.slice(2)) : (l.art || []).includes(t.slice(2))));
      if (ok) n++;
      m.querySelectorAll(`.lugar[data-l="${CSS.escape(l.id)}"]`).forEach(g => g.classList.toggle('apaga', !ok));
      const li = m.querySelector(`[data-li="${CSS.escape(l.id)}"]`); if (li) li.hidden = !ok;
    });
    ateV.textContent = lim >= aMax ? 'hoje' : fmtAno2(lim);
    m.querySelector('#mp-cont').textContent = n === LG.length ? `Todos os ${LG.length} lugares.` : `${n} de ${LG.length} lugares.`;
    m.querySelector('#mp-vazio').hidden = n > 0;
  };
  const mostra = id => {
    const l = LG.find(x => x.id === id); if (!l) return;
    m.querySelectorAll('.lugar').forEach(g => g.classList.toggle('on', g.dataset.l === id));
    const arts = (l.art || []).filter(a => byId[a]);
    const g = arts.map(gravDe).flat()[0];
    const trs = [...tradDe(l)];
    info.innerHTML = `${g ? `<img src="imagens/${GRAV[g].arq}" alt="" loading="lazy">` : ''}<span class="k">${fmtAno2(l.ano)}${seculo(l.ano) ? ' · ' + seculo(l.ano).txt : ''}</span><h3>${esc(l.n)}</h3>${fora[l.id] ? `<p class="nota">Fora dos limites desta carta, na direção ${fora[l.id]} (${l.lat.toFixed(1)}°, ${l.lon.toFixed(1)}°).</p>` : ''}<p>${fmt(l.nota || '')}</p>${trs.length ? `<p class="nota">Linhagem: ${trs.map(esc).join(', ')}</p>` : ''}<div class="see">${arts.map(a => X().cardA(byId[a])).join('')}</div>`;
    history.replaceState(null, '', '#mapa/' + id);
    if (matchMedia('(max-width: 1000px)').matches) info.scrollIntoView({behavior: reduzMov() ? 'auto' : 'smooth', block: 'nearest'});
  };
  m.querySelectorAll('[data-l]').forEach(el => { el.addEventListener('click', () => mostra(el.dataset.l)); el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mostra(el.dataset.l); } }); });
  m.querySelectorAll('[data-era]').forEach(b => b.addEventListener('click', () => {
    era = ERAS.find(e => e[0] === b.dataset.era);
    m.querySelectorAll('[data-era]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
    filtra();
  }));
  selT.addEventListener('change', filtra);
  ate.addEventListener('input', filtra);
  const para = () => { if (relogio) { clearInterval(relogio); relogio = 0; } play.setAttribute('aria-pressed', 'false'); play.textContent = 'Percorrer os séculos'; };
  play.addEventListener('click', () => {
    if (relogio) { para(); return; }
    if (+ate.value >= aMax) ate.value = aMin;
    play.setAttribute('aria-pressed', 'true'); play.textContent = 'Pausar';
    const passo = Math.max(25, Math.round((aMax - aMin) / 80 / 25) * 25);
    relogio = setInterval(() => {
      if (!document.body.contains(ate)) { para(); return; }
      ate.value = Math.min(aMax, +ate.value + passo); filtra();
      if (+ate.value >= aMax) para();
    }, reduzMov() ? 400 : 120);
  });
  m.querySelector('#mp-limpa').addEventListener('click', () => { para(); selT.value = ''; ate.value = aMax; m.querySelector('[data-era="todas"]').click(); });
  filtra();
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
  /* a área cresce com o número de artigos, para que a rede continue legível com 150 nós */
  const W = 1000, H = Math.min(1180, 720 + Math.max(0, A.length - 50) * 4);
  if (!grafoCache || grafoCache.n !== A.length) grafoCache = Object.assign(layoutGrafo(A, OUT, W, H), {n: A.length});
  const {N, E} = grafoCache;
  const grau = n => OUT[n.a.id].size + INN[n.a.id].size;
  /* com muitos artigos, só os nomes dos mais ligados ficam sempre visíveis; os outros aparecem ao passar o cursor ou focar */
  const muitos = A.length > 55, corte = muitos ? N.map(grau).sort((a, b) => b - a)[Math.round(N.length * .3)] || 0 : 0;
  const svg = `<svg viewBox="0 0 ${W} ${H}" class="grafo-svg${muitos ? ' rotulos-min' : ''}" role="img" aria-label="Rede de citações entre os ${A.length} artigos"><g class="arestas">${E.map(([i, j]) => `<line data-a="${N[i].a.id}" data-b="${N[j].a.id}" x1="${N[i].x.toFixed(1)}" y1="${N[i].y.toFixed(1)}" x2="${N[j].x.toFixed(1)}" y2="${N[j].y.toFixed(1)}"/>`).join('')}</g>
    <g class="nos">${N.map(n => { const r = 6 + Math.sqrt(grau(n)) * 2.2; return `<g class="no${grau(n) > corte ? ' forte' : ''}" data-id="${n.a.id}" data-c="${n.a.c}" tabindex="0" role="button" aria-label="${esc(n.a.t)}: ${grau(n)} ligações"><circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${r.toFixed(1)}" fill="${corCat(n.a.c)}"/><text x="${n.x.toFixed(1)}" y="${(n.y + r + 13).toFixed(1)}" text-anchor="middle">${esc(n.a.t)}</text></g>`; }).join('')}</g></svg>`;
  const top = A.slice().sort((a, b) => (INN[b.id].size) - (INN[a.id].size)).slice(0, 6);
  const m = pagina(`${cab('Mapa de conexões', `Cada linha é uma citação entre dois artigos: um link no texto ou uma indicação de \"ver também\". ${E.length} ligações entre ${A.length} artigos. Toque num nó para ver seus vizinhos; toque de novo para ler.`, 'flor-da-vida')}
    <div class="gf-ctl"><label class="campo">Procurar um artigo<input type="search" id="gf-q" list="gf-dl" placeholder="título do artigo" autocomplete="off"></label>${sugestoes('gf-dl', A.slice().sort(X().sortPt))}${muitos ? `<button class="chip" type="button" id="gf-nomes" aria-pressed="false">Mostrar todos os nomes</button>` : ''}<a class="chip" href="#rede">${sy('semente-da-vida')}Rede de conceitos</a></div>
    <div class="chips" id="gf-leg">${C.map(c => `<button class="chip on" type="button" data-cat="${c.id}" aria-pressed="true"><span class="bola" style="background:${corCat(c.id)}"></span>${esc(c.nome)}</button>`).join('')}</div>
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
    info.innerHTML = `<span class="k">${esc(catOf[a.c] ? catOf[a.c].nome : a.c)}</span><h3>${esc(a.t)}</h3><p>${fmt(a.lead.split('. ')[0].replace(/\.$/, ''))}.</p><p class="gf-acoes"><a class="btn" href="#${a.id}">Ler o artigo</a><a class="btn sec" href="#rede/${a.id}">Vizinhança na rede</a></p><span class="k">Cita (${OUT[id].size})</span><p>${[...OUT[id]].map(x => `<a href="#${x}">${esc(byId[x].t)}</a>`).join(' · ') || '—'}</p><span class="k">Citado por (${INN[id].size})</span><p>${[...INN[id]].map(x => `<a href="#${x}">${esc(byId[x].t)}</a>`).join(' · ') || '—'}</p>`;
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
  const nomes = m.querySelector('#gf-nomes');
  if (nomes) nomes.addEventListener('click', () => { const on = nomes.getAttribute('aria-pressed') !== 'true'; nomes.setAttribute('aria-pressed', String(on)); nomes.classList.toggle('on', on); svgEl.classList.toggle('rotulos-min', !on); });
  const q = m.querySelector('#gf-q');
  const procura = () => { const a = porTitulo(q.value, A); if (!a) return; foca(a.id); const g = svgEl.querySelector(`.no[data-id="${a.id}"]`); if (g) { g.focus({preventScroll: true}); const rolo = m.querySelector('.mapa-rolo'), n = N.find(x => x.a.id === a.id); if (n && rolo.scrollWidth > rolo.clientWidth) rolo.scrollLeft = n.x / W * rolo.scrollWidth - rolo.clientWidth / 2; } };
  q.addEventListener('change', procura);
  q.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); procura(); } });
  if (par && byId[par]) foca(par);
  return 'Mapa de conexões';
}};

/* ════════ GENEALOGIA DAS TRADIÇÕES ════════ */
/* Escala do tempo por trechos: cada trecho ganha largura conforme sua duração e, sobretudo, quantos nomes contém.
   Com os dados originais (até 1564) a escala termina em 1600, como antes; nomes modernos a estendem até 2050. */
const MARCOS_T = [-2400, -1500, -600, 0, 500, 1100, 1350, 1600, 1750, 1900, 2050];
function escalaTempo(anos, x0, x1) {
  const max = anos.length ? Math.max(...anos) : 1600, min = anos.length ? Math.min(...anos) : -2400;
  let fim = MARCOS_T.findIndex(b => b >= max + 30); if (fim < 0) fim = MARCOS_T.length - 1;
  const B = MARCOS_T.slice(0, fim + 1); if (min < B[0]) B[0] = Math.floor(min / 100) * 100;
  const dur = B[B.length - 1] - B[0], n = Math.max(1, anos.length);
  const w = B.slice(1).map((b, i) => Math.max(.025, .3 * (b - B[i]) / dur + .7 * anos.filter(a => a >= B[i] && (a < b || (i === B.length - 2 && a <= b))).length / n));
  const tot = w.reduce((s, v) => s + v, 0), acc = [0]; w.forEach((v, i) => acc.push(acc[i] + v / tot));
  const x = ano => { const a = Math.max(B[0], Math.min(B[B.length - 1], ano)); let i = B.findIndex((b, k) => k > 0 && a <= b) - 1; if (i < 0) i = 0; return x0 + (acc[i] + (a - B[i]) / (B[i + 1] - B[i]) * (acc[i + 1] - acc[i])) * (x1 - x0); };
  return {x, ini: B[0], fim: B[B.length - 1]};
}
const xAno = (ano, W) => escalaTempo([-2400, 1599], 24, W - 126).x(ano); // compatibilidade: a escala fixa antiga
R.genealogia = {nome: 'Genealogia das tradições', render(par) {
  const {D, byId, esc, fmt, norm} = X();
  const Gd = D.genealogia || {faixas: [], nos: [], arestas: []};
  const nos = (Gd.nos || []).filter(n => n.f >= 0 && n.f < Gd.faixas.length && typeof n.ano === 'number');
  const noDe = Object.fromEntries(nos.map(n => [n.id, n]));
  /* faixas em ordem cronológica (pela mediana dos anos), para que as novas entrem no lugar certo */
  const mediana = f => { const L = nos.filter(n => n.f === f).map(n => n.ano).sort((a, b) => a - b); return L.length ? (L[(L.length - 1) >> 1] + L[L.length >> 1]) / 2 : 9999; };
  const ordem = Gd.faixas.map((_, f) => f).filter(f => nos.some(n => n.f === f)).sort((a, b) => mediana(a) - mediana(b) || a - b);
  const off = new Set();
  const RH = 34, larg = n => n.t.length * 7.2 + 22;
  const nomeNo = id => byId[id] ? byId[id].t : (noDe[id] || {}).t || id;
  const m = pagina(`${cab('Genealogia das tradições', 'As linhas mostram heranças descritas nos artigos: quem traduziu, leu ou continuou quem. Passe o cursor ou toque num nome para acender sua linhagem inteira, antes e depois.', 'arvore-da-vida')}
    <div class="gn-ctl"><label class="campo">Procurar um nome<input type="search" id="gn-q" list="gn-dl" placeholder="tradição, autor ou obra" autocomplete="off"></label><datalist id="gn-dl">${nos.slice().sort((a, b) => a.t.localeCompare(b.t, 'pt')).map(n => `<option value="${esc(n.t)}"></option>`).join('')}</datalist></div>
    <div class="chips" id="gn-fx" role="group" aria-label="Faixas visíveis">${ordem.map(f => `<button class="chip on" type="button" data-fx="${f}" aria-pressed="true">${esc(Gd.faixas[f])} <small>${nos.filter(n => n.f === f).length}</small></button>`).join('')}</div>
    <div class="mapa-wrap largo"><div class="mapa-rolo gen" id="gn-rolo"></div><aside class="mapa-info" id="gn-info" aria-live="polite"><p class="nota">Nomes em tracejado não têm artigo próprio (ainda): aparecem porque os artigos falam deles.</p></aside></div>
    <details class="gn-lista"><summary>Ver a genealogia como lista</summary><div id="gn-lista"></div></details>`);
  const rolo = m.querySelector('#gn-rolo'), info = m.querySelector('#gn-info');
  let pos = {}, arestas = [], svgEl = null, fixo = null, W = 1320;
  const desenha = () => {
    const vis = ordem.filter(f => !off.has(f)), N = nos.filter(n => vis.includes(n.f));
    W = Math.max(1320, Math.min(2600, 1320 + (N.length - 30) * 10));
    const esc_t = escalaTempo(N.map(n => n.ano), 24, W - 126);
    /* cada nó começa na sua data; dentro de uma faixa, vai para a primeira fileira livre */
    pos = {}; const topo = {}, altura = {};
    let yAc = 20;
    vis.forEach(f => {
      const fim = [];
      N.filter(n => n.f === f).sort((a, b) => a.ano - b.ano).forEach(n => {
        const x = esc_t.x(n.ano), w = larg(n);
        let r = fim.findIndex(e => e + 10 <= x); if (r < 0) { r = fim.length; fim.push(0); }
        fim[r] = x + w; pos[n.id] = [x, w, r, f];
      });
      topo[f] = yAc; altura[f] = 34 + Math.max(1, fim.length) * RH; yAc += altura[f];
    });
    Object.keys(pos).forEach(id => { const [x, w, r, f] = pos[id]; pos[id] = [x, topo[f] + 30 + r * RH + RH / 2, w]; });
    const H = yAc + 40;
    arestas = (Gd.arestas || []).filter(([a, b]) => pos[a] && pos[b]);
    let o = vis.map((f, k) => `<rect x="0" y="${topo[f]}" width="${W}" height="${altura[f]}" fill="${k % 2 ? 'var(--tint)' : 'transparent'}"/><text x="12" y="${topo[f] + 20}" font-size="13" fill="var(--soft)" font-style="italic" letter-spacing=".04em">${esc(Gd.faixas[f])}</text>`).join('');
    let ultX = -99;
    [-2000, -1500, -1000, -500, 0, 500, 1000, 1200, 1400, 1500, 1600, 1700, 1800, 1900, 2000].filter(t => t > esc_t.ini && t < esc_t.fim).forEach(t => { const x = esc_t.x(t); if (x - ultX < 56) return; ultX = x; o += `<line x1="${x.toFixed(0)}" y1="20" x2="${x.toFixed(0)}" y2="${H - 30}" stroke="var(--rule)" stroke-dasharray="2 6"/><text x="${x.toFixed(0)}" y="${H - 10}" font-size="12" text-anchor="middle" fill="var(--soft)">${t < 0 ? -t + ' a.C.' : t === 0 ? '1 d.C.' : t}</text>`; });
    o += `<defs><marker id="gseta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--gold)"/></marker></defs>`;
    o += arestas.map(([a, b, mot]) => { const [xa, y1, wa] = pos[a], [x2, y2] = pos[b], x1 = Math.min(xa + wa, x2 - 20), mx = (x1 + x2) / 2; return `<path class="ga" data-a="${a}" data-b="${b}" d="M${x1.toFixed(0)} ${y1}C${mx.toFixed(0)} ${y1} ${mx.toFixed(0)} ${y2} ${(x2 - 2).toFixed(0)} ${y2}" marker-end="url(#gseta)"><title>${esc(nomeNo(a))} → ${esc(nomeNo(b))}: ${esc(String(mot || '').replace(/[*]/g, ''))}</title></path>`; }).join('');
    o += N.map(n => { const [x, y, w] = pos[n.id]; return `<g class="gn${n.sem && !byId[n.id] ? ' sem' : ''}" data-id="${n.id}" tabindex="0" role="button" aria-label="${esc(n.t)}, ${fmtAno2(n.ano)}, ${esc(Gd.faixas[n.f])}"><rect x="${x.toFixed(0)}" y="${y - 13}" width="${w.toFixed(0)}" height="26" rx="13"/><text x="${(x + w / 2).toFixed(0)}" y="${y + 5}" text-anchor="middle">${esc(n.t)}</text></g>`; }).join('');
    rolo.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="gen-svg" role="img" aria-label="Árvore genealógica das tradições esotéricas" style="min-width:${Math.round(W * .74)}px">${o}</svg>`;
    svgEl = rolo.querySelector('svg');
    svgEl.querySelectorAll('.gn').forEach(g => {
      g.addEventListener('mouseenter', () => { if (!fixo) acende(g.dataset.id); });
      g.addEventListener('mouseleave', () => { if (!fixo) acende(null); });
      g.addEventListener('click', () => detalhe(g.dataset.id));
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); detalhe(g.dataset.id); } else if (e.key === 'Escape') { fixo = null; acende(null); } });
    });
    /* alternativa em lista, faixa por faixa */
    m.querySelector('#gn-lista').innerHTML = vis.map(f => `<section><h3>${esc(Gd.faixas[f])}</h3><ol>${N.filter(n => n.f === f).sort((a, b) => a.ano - b.ano).map(n => { const de = arestas.filter(e => e[1] === n.id).map(e => nomeNo(e[0])), para = arestas.filter(e => e[0] === n.id).map(e => nomeNo(e[1])); return `<li><b>${fmtAno2(n.ano)}</b> ${byId[n.id] ? `<a href="#${n.id}">${esc(n.t)}</a>` : esc(n.t)}${de.length ? `<small>recebeu de ${de.map(esc).join(', ')}</small>` : ''}${para.length ? `<small>transmitiu a ${para.map(esc).join(', ')}</small>` : ''}</li>`; }).join('')}</ol></section>`).join('');
    if (fixo && pos[fixo]) acende(fixo); else fixo = null;
  };
  const ant = id => { const s = new Set([id]); let mud = true; while (mud) { mud = false; arestas.forEach(([a, b]) => { if (s.has(b) && !s.has(a)) { s.add(a); mud = true; } }); } return s; };
  const des = id => { const s = new Set([id]); let mud = true; while (mud) { mud = false; arestas.forEach(([a, b]) => { if (s.has(a) && !s.has(b)) { s.add(b); mud = true; } }); } return s; };
  const acende = id => {
    if (!id) { svgEl.classList.remove('foco'); svgEl.querySelectorAll('.sel').forEach(g => g.classList.remove('sel')); return; }
    const L = new Set([...ant(id), ...des(id)]);
    svgEl.classList.add('foco');
    svgEl.querySelectorAll('.gn').forEach(g => { g.classList.toggle('viz', L.has(g.dataset.id)); g.classList.toggle('sel', g.dataset.id === id); });
    svgEl.querySelectorAll('.ga').forEach(p => p.classList.toggle('viz', L.has(p.dataset.a) && L.has(p.dataset.b)));
  };
  const detalhe = id => {
    const n = noDe[id]; if (!n) return;
    if (off.has(n.f)) { off.delete(n.f); const b = m.querySelector(`[data-fx="${n.f}"]`); b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); desenha(); }
    fixo = id; acende(id);
    const nome = x => (byId[x] ? `<a href="#${x}">${esc(byId[x].t)}</a>` : `<button type="button" class="lk" data-gn="${esc(x)}">${esc(nomeNo(x))}</button>`);
    const de = arestas.filter(e => e[1] === id), para = arestas.filter(e => e[0] === id);
    info.innerHTML = `<span class="k">${fmtAno2(n.ano)} · ${esc(Gd.faixas[n.f])}</span><h3>${esc(n.t)}</h3>${byId[id] ? `<p><a class="btn" href="#${id}">Ler o artigo</a></p>` : ''}${de.length ? `<span class="k">Recebeu de</span><ul>${de.map(([a, , mot]) => `<li>${nome(a)}: ${fmt(mot || '')}</li>`).join('')}</ul>` : ''}${para.length ? `<span class="k">Transmitiu a</span><ul>${para.map(([, b, mot]) => `<li>${nome(b)}: ${fmt(mot || '')}</li>`).join('')}</ul>` : ''}${byId[id] ? `<p class="nota"><a href="#rede/${id}">Ver a vizinhança na rede de conceitos →</a></p>` : ''}`;
    info.querySelectorAll('[data-gn]').forEach(b => b.addEventListener('click', () => leva(b.dataset.gn)));
    history.replaceState(null, '', '#genealogia/' + id);
  };
  /* leva o nó para a vista (rolagem horizontal no celular) */
  const leva = id => { detalhe(id); const p = pos[id]; if (p && rolo.scrollWidth > rolo.clientWidth) { const x = p[0] / W * rolo.scrollWidth, w = p[2] / W * rolo.scrollWidth; if (x < rolo.scrollLeft || x + w > rolo.scrollLeft + rolo.clientWidth) rolo.scrollLeft = x - rolo.clientWidth / 3; } const g = svgEl.querySelector(`.gn[data-id="${CSS.escape(id)}"]`); if (g) g.focus({preventScroll: true}); };
  m.querySelectorAll('[data-fx]').forEach(b => b.addEventListener('click', () => {
    const f = +b.dataset.fx, on = off.has(f);
    if (!on && off.size === ordem.length - 1) return; // ao menos uma faixa visível
    if (on) off.delete(f); else off.add(f);
    b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on));
    desenha();
  }));
  const q = m.querySelector('#gn-q');
  const procura = () => { const t = norm(q.value.trim()); if (!t) return; const n = nos.find(x => norm(x.t) === t) || nos.find(x => norm(x.t).includes(t)); if (n) leva(n.id); };
  q.addEventListener('change', procura);
  q.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); procura(); } });
  desenha();
  if (par && pos[par]) setTimeout(() => leva(par), 30);
  return 'Genealogia das tradições';
}};

/* ════════ CRONOLOGIA ILUSTRADA ════════ */
/* Eras: a primeira e a última se estendem para acolher qualquer data nova */
const ERAS_C = [[-99999, -800, 'Egito faraônico', 'ankh'], [-800, -323, 'Grécia clássica', 'tetraktys'], [-323, -30, 'Helenismo', 'zodiaco'], [-30, 476, 'Roma', 'caduceu'], [476, 1400, 'Idade Média', 'arvore-da-vida'], [1400, 1650, 'Renascimento', 'monada'], [1650, 1789, 'Século das Luzes', 'compasso-esquadro'], [1789, 99999, 'Ocultismo e redescobertas', 'olho-providencia']];
R.cronologia = {nome: 'Cronologia', render(par) {
  const {A, C, D, byId, catOf, esc, fmt, sy, TEMA, gravDe, GRAV, fmtAno, norm} = X();
  const ev = [], visto = new Set();
  A.filter(a => typeof a.ano === 'number').forEach(a => { ev.push({ano: a.ano, txt: a.anoTxt || a.t, art: a.id}); visto.add(a.ano + '|' + a.id); });
  (D.eventos || []).forEach(([ano, txt, art]) => { if (typeof ano === 'number' && !visto.has(ano + '|' + art) && byId[art]) { ev.push({ano, txt, art}); visto.add(ano + '|' + art); } });
  /* as obras datadas da biblioteca também viram marcos, ligados ao primeiro artigo que trata delas */
  (D.obras || []).forEach(o => { if (!o || typeof o.ano !== 'number' || !o.t) return; const art = (o.art || []).find(id => byId[id]); if (!art || visto.has('o|' + o.id)) return; visto.add('o|' + o.id); ev.push({ano: o.ano, txt: `*${String(o.t).replace(/\*/g, '')}*${o.autor ? ', ' + String(o.autor).replace(/\*/g, '') : ''}`, art, obra: o.id}); });
  ev.sort((a, b) => a.ano - b.ano || (a.obra ? 1 : 0) - (b.obra ? 1 : 0));
  if (!ev.length) { pagina(`${cab('Cronologia ilustrada', 'Nenhum marco datado ainda.', 'ouroboros')}`); return 'Cronologia ilustrada'; }
  const nObras = ev.filter(e => e.obra).length;
  const comImg = new Set();
  const eras = ERAS_C.map(([a, z, n, s], k) => ({a, z, n, s, k, L: ev.filter(e => e.ano >= a && e.ano < z)})).filter(e => e.L.length);
  const ini = ev[0].ano, fim = ev[ev.length - 1].ano;
  /* faixas de eras: largura conforme a duração e a quantidade de marcos; cada traço é um marco */
  const tot = eras.reduce((s, e) => s + e.L.length, 0), durDe = e => Math.max(1, Math.min(e.z, fim + 1) - Math.max(e.a, ini)), durT = eras.reduce((s, e) => s + durDe(e), 0);
  const faixas = eras.map(e => {
    const a = Math.max(e.a, ini), z = Math.min(e.z, fim + 1), w = Math.max(.05, .3 * durDe(e) / durT + .7 * e.L.length / tot);
    const tr = e.L.map(x => `<line x1="${((x.ano - a) / Math.max(1, z - a) * 100).toFixed(2)}" y1="0" x2="${((x.ano - a) / Math.max(1, z - a) * 100).toFixed(2)}" y2="10" stroke="${corCat(byId[x.art].c)}" stroke-width="1.2" vector-effect="non-scaling-stroke"/>`).join('');
    return `<button type="button" class="cr-fx" data-ir="era-${e.k}" style="flex:${w.toFixed(3)} 1 0" title="${esc(e.n)}: ${e.L.length} marcos"><svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">${tr}</svg><b>${romano(e.k + 1)}</b><span>${esc(e.n)}</span><small>${e.L.length}</small></button>`;
  }).join('');
  const html = eras.map((e, i) => { const ant = eras[i - 1], seg = eras[i + 1]; return `<section class="cr-era" id="era-${e.k}" data-era="${e.k}"><div class="cr-ban rv">${sy(e.s)}<div><span class="k">Era ${romano(e.k + 1)}</span><h2>${e.n}</h2><small>${fmtAno2(Math.max(e.a, ini))} – ${e.z > 2000 ? 'hoje' : fmtAno2(e.z)} · <span class="cr-n">${e.L.length}</span> marcos</small></div><span class="cr-nav">${ant ? `<button type="button" data-ir="era-${ant.k}" aria-label="Era anterior: ${esc(ant.n)}">←</button>` : ''}${seg ? `<button type="button" data-ir="era-${seg.k}" aria-label="Próxima era: ${esc(seg.n)}">→</button>` : ''}</span></div>
    <ol class="cr-lista">${e.L.map(x => { const a = byId[x.art], g = !x.obra && !comImg.has(x.art) && gravDe(x.art)[0]; if (g) comImg.add(x.art); return `<li class="rv${x.obra ? ' cr-obra' : ''}" data-c="${a.c}" data-art="${a.id}"${x.obra ? ' data-o="1"' : ''} data-n="${esc(norm(x.txt + ' ' + a.t))}"><b class="cr-ano">${fmtAno(x.ano)}</b><div class="cr-card">${g ? `<img src="imagens/${GRAV[g].arq}" alt="" loading="lazy" decoding="async">` : ''}<div>${x.obra ? '<span class="k">Obra</span>' : ''}<p>${fmt(x.txt)}</p><a href="#${a.id}">${TEMA[a.id] ? sy(TEMA[a.id]) : ''}${esc(a.t)}</a>${x.obra ? ` · <a href="#biblioteca/${esc(x.obra)}">na biblioteca</a>` : ''}</div></div></li>`; }).join('')}</ol></section>`; }).join('');
  const m = pagina(`${cab('Cronologia ilustrada', `${ev.length} marcos, de ${fmtAno2(ini)} a ${fmtAno2(fim)}. Cada um vem de um artigo e leva a ele.`, 'ouroboros')}
    <nav class="cr-faixas" aria-label="Ir para uma era">${faixas}</nav>
    <div class="cr-ctl"><label class="campo">Procurar na cronologia<input type="search" id="cr-q" placeholder="nome, obra, lugar…" autocomplete="off"></label>${nObras ? `<button class="chip on" type="button" id="cr-obras" aria-pressed="true">${sy('letras-maes')}Obras da biblioteca (${nObras})</button>` : ''}</div>
    <div class="chips unico" id="cr-eras" role="group" aria-label="Era"><button class="chip on" type="button" data-era="" aria-pressed="true">Todas as eras</button>${eras.map(e => `<button class="chip" type="button" data-era="${e.k}" aria-pressed="false">${romano(e.k + 1)}. ${esc(e.n)}</button>`).join('')}</div>
    <div class="chips unico" id="cr-cat" role="group" aria-label="Categoria"><button class="chip on" type="button" data-cat="" aria-pressed="true">Todas as categorias</button>${C.map(c => `<button class="chip" type="button" data-cat="${c.id}" aria-pressed="false"><span class="bola" style="background:${corCat(c.id)}"></span>${esc(c.nome)}</button>`).join('')}</div>
    <p class="nota" id="cr-cont" aria-live="polite"></p>
    <div class="cr">${html}</div>
    <p class="nota cr-vazio" id="cr-vazio" hidden>Nenhum marco com esses filtros.</p>`);
  let fCat = '', fEra = '', fTxt = '', fObras = true;
  const aplica = () => {
    let n = 0;
    m.querySelectorAll('.cr-era').forEach(s => {
      let k = 0;
      const eraOk = !fEra || s.dataset.era === fEra;
      s.querySelectorAll('.cr-lista li').forEach(li => { const ok = eraOk && (!fCat || li.dataset.c === fCat) && (!fTxt || li.dataset.n.includes(fTxt)) && (fObras || !li.dataset.o); li.hidden = !ok; if (ok) k++; });
      s.hidden = !k; s.querySelector('.cr-n').textContent = k; n += k;
    });
    m.querySelector('#cr-cont').textContent = n === ev.length ? '' : `${n} de ${ev.length} marcos.`;
    m.querySelector('#cr-vazio').hidden = n > 0;
  };
  const unico = (sel, attr, set) => m.querySelectorAll(sel).forEach(b => b.addEventListener('click', () => { m.querySelectorAll(sel).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); }); set(b.dataset[attr]); aplica(); }));
  unico('#cr-cat [data-cat]', 'cat', v => { fCat = v; });
  unico('#cr-eras [data-era]', 'era', v => { fEra = v; });
  m.querySelector('#cr-q').addEventListener('input', e => { fTxt = norm(e.target.value.trim()); aplica(); });
  const bo = m.querySelector('#cr-obras');
  if (bo) bo.addEventListener('click', () => { fObras = !fObras; bo.classList.toggle('on', fObras); bo.setAttribute('aria-pressed', String(fObras)); aplica(); });
  /* #cronologia/<artigo>: realça os marcos desse artigo */
  if (par && byId[par]) {
    const alvos = m.querySelectorAll(`.cr-lista li[data-art="${CSS.escape(par)}"]`);
    alvos.forEach(li => li.classList.add('alvo', 'vis'));
    if (alvos[0]) setTimeout(() => alvos[0].scrollIntoView({behavior: reduzMov() ? 'auto' : 'smooth', block: 'center'}), 80);
  }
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
/* ════════ BIBLIOTECA: obras-fonte (TEMPLO_DADOS.obras) e estudos citados nos artigos ════════ */
R.biblioteca = {nome: 'Biblioteca', render(par) {
  const {A, D, byId, esc, fmt, plain, norm, sy, cardA, store} = X();
  const O = (D.obras || []).filter(o => o && o.id && o.t);
  const obraDe = Object.fromEntries(O.map(o => [o.id, o]));
  const sec = o => seculo(o.ano);
  const nomeAutor = o => plain(o.autor || 'Autor desconhecido');
  /* autor com artigo próprio vira link (comparação sem acentos com os títulos) */
  const artAutor = o => { const n = norm(o.autor || ''); return n ? A.find(a => norm(a.t) === n) : null; };
  const idx = O.map(o => ({o, n: norm([o.t, o.autor, o.data, o.lingua, o.tipo, o.nota, ...(o.edicoes || []), ...(o.art || []).map(id => byId[id] ? byId[id].t : '')].filter(Boolean).join(' '))}));
  /* tipos e línguas agrupados sem distinguir maiúsculas e acentos (os lotes não escrevem igual): [chave, rótulo, total] */
  const cap = v => String(v).charAt(0).toUpperCase() + String(v).slice(1);
  const conta = k => { const c = {}; O.forEach(o => { const v = o[k]; if (!v) return; const n = norm(v); c[n] = c[n] || [n, cap(v), 0]; c[n][2]++; }); return Object.values(c).sort((a, b) => b[2] - a[2] || a[1].localeCompare(b[1], 'pt')); };
  const tipos = conta('tipo'), linguas = conta('lingua');
  const secs = [...new Map(O.map(sec).filter(Boolean).map(s => [s.k, s])).values()].sort((a, b) => a.k - b.k);
  /* Estudos: as referências das seções "Leituras" de todos os artigos, sem repetição */
  const refs = new Map();
  A.forEach(a => (a.fontes || []).forEach(f => { const k = norm(f).replace(/[^a-z0-9]+/g, ' ').trim(); if (!k) return; if (!refs.has(k)) refs.set(k, {f, arts: []}); const r = refs.get(k); if (!r.arts.includes(a.id)) r.arts.push(a.id); }));
  const REFS = [...refs.values()].sort((a, b) => plain(a.f).localeCompare(plain(b.f), 'pt'));
  const ordemSalva = store.get('bib-ordem', 'ano');
  const m = pagina(`${cab('Biblioteca', O.length ? `${O.length} obras-fonte do esoterismo, de papiros e tratados a manifestos impressos, com as edições modernas para ler cada uma. E, abaixo, os ${REFS.length} estudos citados nos artigos.` : `O catálogo das obras-fonte está sendo composto. Enquanto isso, aqui estão os ${REFS.length} estudos e edições citados nos artigos.`, 'letras-maes')}
    ${O.length ? `<div class="bb-ctl">
      <label class="campo bb-q">Procurar<input type="search" id="bb-q" placeholder="título, autor, assunto, edição…" autocomplete="off"></label>
      ${tipos.length > 8 ? `<label class="campo">Tipo<select id="bb-tipo"><option value="">Todos</option>${tipos.map(([k, t, n]) => `<option value="${esc(k)}">${esc(t)} (${n})</option>`).join('')}</select></label>` : ''}
      <label class="campo">Língua<select id="bb-lingua"><option value="">Todas</option>${linguas.map(([k, l, n]) => `<option value="${esc(k)}">${esc(l)} (${n})</option>`).join('')}</select></label>
      <label class="campo">Século<select id="bb-sec"><option value="">Todos</option>${secs.map(s => `<option value="${s.k}">${s.txt}</option>`).join('')}</select></label>
      <label class="campo">Ordem<select id="bb-ordem">${[['ano', 'Cronológica'], ['titulo', 'Título (A–Z)'], ['autor', 'Autor (A–Z)']].map(([v, n]) => `<option value="${v}"${v === ordemSalva ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
    </div>
    ${tipos.length > 1 && tipos.length <= 8 ? `<div class="chips unico" id="bb-tipos" role="group" aria-label="Tipo de obra"><button class="chip on" type="button" data-tipo="" aria-pressed="true">Todos os tipos</button>${tipos.map(([k, t, n]) => `<button class="chip" type="button" data-tipo="${esc(k)}" aria-pressed="false">${esc(t)} <small>${n}</small></button>`).join('')}</div>` : ''}
    ${secs.length > 1 ? `<figure class="bb-hist"><figcaption class="nota">Obras por século. Toque numa coluna para filtrar.</figcaption><div class="bb-cols">${secs.map(s => { const n = O.filter(o => sec(o) && sec(o).k === s.k).length, mx = Math.max(...secs.map(t => O.filter(o => sec(o) && sec(o).k === t.k).length)); return `<button type="button" class="bb-col" data-sec="${s.k}" aria-pressed="false" title="${s.txt}: ${n} obra${n > 1 ? 's' : ''}"><i style="height:${Math.max(6, n / mx * 100).toFixed(0)}%"></i><span>${romano(Math.abs(s.k))}${s.k < 0 ? '<small>a.C.</small>' : ''}</span></button>`; }).join('')}</div></figure>` : ''}
    <p class="nota" id="bb-cont" aria-live="polite"></p>
    <div class="bb-wrap"><div class="bb-lista" id="bb-lista" role="list"></div><aside class="mapa-info bb-ficha" id="bb-ficha" aria-live="polite"><p class="nota">Escolha uma obra para ver a ficha: data, língua, edições modernas e os artigos que falam dela.</p></aside></div>`
    : `<div class="bb-vazio">${sy('letras-maes')}<div><h2>As estantes estão sendo preenchidas</h2><p>Cada obra terá aqui sua ficha: autor, data, língua, tipo, edições modernas recomendadas e os artigos que tratam dela. Por enquanto, consulte os estudos citados nos artigos, logo abaixo, ou percorra a <a href="#cronologia">cronologia</a>.</p></div></div>`}
    <section class="bb-estudos"><div class="sec-h" style="margin-top:46px"><h2>Estudos e edições citados nos artigos</h2><p>${REFS.length} referências</p></div>
      <label class="campo bb-q">Filtrar os estudos<input type="search" id="bb-rq" placeholder="autor, título, ano…" autocomplete="off"></label>
      <ul class="bb-refs" id="bb-refs">${REFS.map(r => `<li data-n="${esc(norm(r.f + ' ' + r.arts.map(id => byId[id].t).join(' ')))}"><span>${fmt(r.f)}</span><small>em ${r.arts.map(id => `<a href="#${id}">${esc(byId[id].t)}</a>`).join(', ')}</small></li>`).join('')}</ul>
      <p class="nota" id="bb-rvazio" hidden>Nenhum estudo com esse termo.</p></section>`);
  /* filtro dos estudos */
  const rq = m.querySelector('#bb-rq');
  rq.addEventListener('input', () => { const t = norm(rq.value.trim()); let n = 0; m.querySelectorAll('#bb-refs li').forEach(li => { li.hidden = !!t && !li.dataset.n.includes(t); if (!li.hidden) n++; }); m.querySelector('#bb-rvazio').hidden = n > 0; });
  if (!O.length) return 'Biblioteca';
  const lista = m.querySelector('#bb-lista'), ficha = m.querySelector('#bb-ficha');
  const F0 = {q: '', tipo: '', lingua: '', sec: '', ordem: ordemSalva};
  let atual = null;
  const ordena = {ano: (a, b) => (a.ano ?? 1e9) - (b.ano ?? 1e9) || plain(a.t).localeCompare(plain(b.t), 'pt'), titulo: (a, b) => plain(a.t).localeCompare(plain(b.t), 'pt'), autor: (a, b) => nomeAutor(a).localeCompare(nomeAutor(b), 'pt') || (a.ano ?? 1e9) - (b.ano ?? 1e9)};
  const desenha = () => {
    const L = idx.filter(({o, n}) => (!F0.q || F0.q.split(/\s+/).every(t => n.includes(t))) && (!F0.tipo || norm(o.tipo || '') === F0.tipo) && (!F0.lingua || norm(o.lingua || '') === F0.lingua) && (!F0.sec || (sec(o) && String(sec(o).k) === F0.sec))).map(x => x.o).sort(ordena[F0.ordem] || ordena.ano);
    lista.innerHTML = L.length ? L.map(o => `<div role="listitem"><button type="button" class="bb-it${o.id === atual ? ' on' : ''}" data-o="${esc(o.id)}"><span class="bb-data">${esc(o.data || (typeof o.ano === 'number' ? fmtAno2(o.ano) : 's. d.'))}</span><b>${fmt(o.t)}</b><span class="bb-autor">${fmt(o.autor || 'Autor desconhecido')}</span><small>${[o.tipo, o.lingua].filter(Boolean).map(esc).join(' · ')}</small></button></div>`).join('') : `<p class="bb-nada">Nenhuma obra com esses filtros. <button class="btn sec" type="button" id="bb-limpa">Limpar filtros</button></p>`;
    m.querySelector('#bb-cont').textContent = L.length === O.length ? `${O.length} obras.` : `${L.length} de ${O.length} obras.`;
    lista.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => abre(b.dataset.o, true)));
    const lb = lista.querySelector('#bb-limpa'); if (lb) lb.addEventListener('click', limpa);
  };
  const abre = (id, rola) => {
    const o = obraDe[id]; if (!o) return;
    atual = id;
    lista.querySelectorAll('.bb-it').forEach(b => b.classList.toggle('on', b.dataset.o === id));
    const arts = (o.art || []).filter(a => byId[a]), aa = artAutor(o), s = sec(o);
    const mesmoAutor = o.autor ? O.filter(x => x !== o && norm(x.autor || '') === norm(o.autor)) : [];
    const vizinhas = typeof o.ano === 'number' ? O.filter(x => x !== o && typeof x.ano === 'number' && Math.abs(x.ano - o.ano) <= 60 && !mesmoAutor.includes(x)).sort((a, b) => Math.abs(a.ano - o.ano) - Math.abs(b.ano - o.ano)).slice(0, 5) : [];
    const lk = x => `<li><button type="button" class="lk" data-o="${esc(x.id)}">${fmt(x.t)}</button> <small>${esc(x.data || fmtAno2(x.ano))}</small></li>`;
    ficha.innerHTML = `<span class="k">${[o.tipo, o.lingua].filter(Boolean).map(esc).join(' · ') || 'Obra'}</span><h3>${fmt(o.t)}</h3>
      <p class="bb-por">${aa ? `<a href="#${aa.id}">${fmt(o.autor)}</a>` : fmt(o.autor || 'Autor desconhecido')}</p>
      <dl class="bb-dl">${o.data || typeof o.ano === 'number' ? `<dt>Data</dt><dd>${esc(o.data || fmtAno2(o.ano))}${s && !/s[ée]c/i.test(o.data || '') ? ` <small>(${s.txt})</small>` : ''}</dd>` : ''}${o.lingua ? `<dt>Língua</dt><dd>${esc(o.lingua)}</dd>` : ''}${o.tipo ? `<dt>Tipo</dt><dd>${esc(o.tipo)}</dd>` : ''}</dl>
      ${o.nota ? `<p>${fmt(o.nota)}</p>` : ''}
      ${(o.edicoes || []).length ? `<span class="k">Edições e traduções modernas</span><ul class="bb-ed">${o.edicoes.map(e => `<li>${fmt(e)}</li>`).join('')}</ul>` : ''}
      ${arts.length ? `<span class="k">Nos artigos</span><div class="see">${arts.map(a => cardA(byId[a])).join('')}</div>` : ''}
      ${mesmoAutor.length ? `<span class="k" style="margin-top:14px">Do mesmo autor</span><ul class="bb-viz">${mesmoAutor.map(lk).join('')}</ul>` : ''}
      ${vizinhas.length ? `<span class="k" style="margin-top:14px">Da mesma época</span><ul class="bb-viz">${vizinhas.map(lk).join('')}</ul>` : ''}
      <p class="bb-acoes">${typeof o.ano === 'number' && arts[0] ? `<a class="chip" href="#cronologia/${arts[0]}">${sy('ouroboros')}Na cronologia</a>` : ''}<button class="chip" type="button" id="bb-volta">Voltar à lista</button></p>`;
    ficha.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => abre(b.dataset.o, true)));
    ficha.querySelector('#bb-volta').addEventListener('click', () => { const b = lista.querySelector(`[data-o="${CSS.escape(id)}"]`); if (b) { b.scrollIntoView({block: 'center'}); b.focus({preventScroll: true}); } else lista.scrollIntoView(); });
    history.replaceState(null, '', '#biblioteca/' + id);
    if (rola && matchMedia('(max-width: 1000px)').matches) ficha.scrollIntoView({behavior: reduzMov() ? 'auto' : 'smooth', block: 'start'});
  };
  const fixa = (sel, k) => { const el = m.querySelector(sel); if (el) el.addEventListener(el.tagName === 'INPUT' ? 'input' : 'change', () => { F0[k] = k === 'q' ? norm(el.value.trim()) : el.value; if (k === 'ordem') store.set('bib-ordem', el.value); if (k === 'sec') marcaCol(); desenha(); }); };
  fixa('#bb-q', 'q'); fixa('#bb-tipo', 'tipo'); fixa('#bb-lingua', 'lingua'); fixa('#bb-sec', 'sec'); fixa('#bb-ordem', 'ordem');
  const marcaCol = () => m.querySelectorAll('.bb-col').forEach(c => { const on = c.dataset.sec === F0.sec; c.classList.toggle('on', on); c.setAttribute('aria-pressed', String(on)); });
  m.querySelectorAll('.bb-col').forEach(c => c.addEventListener('click', () => { F0.sec = F0.sec === c.dataset.sec ? '' : c.dataset.sec; m.querySelector('#bb-sec').value = F0.sec; marcaCol(); desenha(); }));
  const tipoBtns = m.querySelectorAll('#bb-tipos [data-tipo]');
  const marcaTipo = () => tipoBtns.forEach(x => { const on = x.dataset.tipo === F0.tipo; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
  tipoBtns.forEach(b => b.addEventListener('click', () => { F0.tipo = b.dataset.tipo; marcaTipo(); desenha(); }));
  const limpa = () => { Object.assign(F0, {q: '', tipo: '', lingua: '', sec: ''}); ['#bb-q', '#bb-tipo', '#bb-lingua', '#bb-sec'].forEach(s => { const el = m.querySelector(s); if (el) el.value = ''; }); marcaTipo(); marcaCol(); desenha(); };
  desenha();
  /* #biblioteca/<obra> abre a ficha; #biblioteca/sobre/<artigo> mostra as obras ligadas a um artigo */
  const [p0, p1] = String(par || '').split('/');
  if (p0 === 'sobre' && byId[p1]) { const q = m.querySelector('#bb-q'); q.value = byId[p1].t; F0.q = norm(byId[p1].t); desenha(); const prim = O.find(o => (o.art || []).includes(p1)); if (prim) abre(prim.id); }
  else if (obraDe[p0]) { abre(p0); setTimeout(() => { const b = lista.querySelector(`[data-o="${CSS.escape(p0)}"]`); if (b) b.scrollIntoView({block: 'nearest'}); }, 40); }
  return O.length && obraDe[p0] ? `${plain(obraDe[p0].t)} · Biblioteca` : 'Biblioteca';
}};

/* ════════ REDE DE CONCEITOS: o artigo no centro, vizinhos a um e a dois passos; panorama circular de todos ════════ */
let redeTrilha = [];
R.rede = {nome: 'Rede de conceitos', render(par) {
  const {A, C, OUT, INN, byId, catOf, esc, fmt, sy, store, D} = X();
  const V = 1000, CX = 500, CY = 500;
  const off = new Set(store.get('rede-off', []).filter(c => C.some(x => x.id === c)));
  let prof = store.get('rede-prof', 2) === 1 ? 1 : 2;
  let foco = byId[par] ? par : null, pos0 = {};
  const vizS = id => new Set([...OUT[id], ...INN[id]].filter(x => byId[x]));
  const rel = (a, b) => OUT[a].has(b) && INN[a].has(b) ? 'mutuo' : OUT[a].has(b) ? 'cita' : 'citado';
  const REL = {mutuo: 'citam-se mutuamente', cita: 'citado neste artigo', citado: 'cita este artigo'};
  const catNome = c => catOf[c] ? catOf[c].nome : c;
  const ordCat = Object.fromEntries(C.map((c, k) => [c.id, k]));
  const ordem = (a, b) => (ordCat[a.c] ?? 99) - (ordCat[b.c] ?? 99) || a.t.localeCompare(b.t, 'pt');
  const P = (r, ang) => [CX + r * Math.cos(ang), CY + r * Math.sin(ang)];
  const f1 = n => n.toFixed(1);
  /* rótulo radial: sai do centro; na metade esquerda é girado 180° para ler da esquerda para a direita */
  const rotulo = (ang, d, txt, cls) => { const deg = ang * 180 / Math.PI, esq = Math.cos(ang) < 0; return `<text class="${cls || ''}" transform="rotate(${(esq ? deg + 180 : deg).toFixed(1)})" x="${esq ? -d : d}" y="0" dy=".34em" text-anchor="${esq ? 'end' : 'start'}">${esc(txt)}</text>`; };
  const caminho = (a, b) => { if (a === b) return [a]; const ant = {[a]: null}, fila = [a]; while (fila.length) { const x = fila.shift(); for (const y of vizS(x)) { if (y in ant) continue; ant[y] = x; if (y === b) { const L = [b]; let z = b; while (ant[z]) { z = ant[z]; L.unshift(z); } return L; } fila.push(y); } } return null; };
  const m = pagina(`${cab('Rede de conceitos', 'Cada artigo está ligado aos que cita e aos que o citam. No panorama, todos os artigos em roda, agrupados por categoria; escolha um para colocá-lo no centro e ver o que o cerca a um e a dois passos.', 'semente-da-vida')}
    <div class="rd-ctl">
      <label class="campo">Pôr no centro<input type="search" id="rd-q" list="rd-dl" placeholder="título do artigo" autocomplete="off"></label>${sugestoes('rd-dl', A.slice().sort(X().sortPt))}
      <div class="chips unico" id="rd-prof" role="group" aria-label="Distância"><button class="chip" type="button" data-prof="1">1 passo</button><button class="chip" type="button" data-prof="2">2 passos</button></div>
      <button class="chip" type="button" id="rd-pan">${sy('flor-da-vida')}Panorama</button>
    </div>
    <div class="chips" id="rd-cat" role="group" aria-label="Categorias visíveis">${C.map(c => `<button class="chip" type="button" data-cat="${c.id}"><span class="bola" style="background:${corCat(c.id)}"></span>${esc(c.nome)}</button>`).join('')}</div>
    <nav class="rd-trilha" id="rd-trilha" aria-label="Seu percurso nesta rede"></nav>
    <div class="mapa-wrap"><div class="mapa-rolo rede" id="rd-rolo"></div><aside class="mapa-info" id="rd-info" aria-live="polite"></aside></div>
    <p class="nota rd-ajuda">Teclado: Tab chega aos nós; setas percorrem o anel; Enter põe no centro (ou abre o artigo central); Esc volta ao panorama.</p>
    <details class="rd-lista" id="rd-det"><summary>Ver a rede como lista</summary><div id="rd-lista"></div></details>`);
  const rolo = m.querySelector('#rd-rolo'), info = m.querySelector('#rd-info'), lista = m.querySelector('#rd-lista');
  const marcaCtl = () => {
    m.querySelectorAll('[data-prof]').forEach(b => { const on = +b.dataset.prof === prof; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); b.disabled = !foco; });
    m.querySelectorAll('#rd-cat [data-cat]').forEach(b => { const on = !off.has(b.dataset.cat); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    m.querySelector('#rd-pan').hidden = !foco;
  };
  const no = (a, x, y, r, anel, lab) => `<g class="rn a${anel}" data-id="${a.id}" data-anel="${anel}" tabindex="0" role="button" aria-label="${esc(a.t)}, ${esc(catNome(a.c))}${lab ? ', ' + esc(lab) : ''}" style="transform:translate(${f1(pos0[a.id] ? pos0[a.id][0] : x)}px,${f1(pos0[a.id] ? pos0[a.id][1] : y)}px)" data-x="${f1(x)}" data-y="${f1(y)}"><title>${esc(a.t)}</title><circle r="${r.toFixed(1)}" fill="${corCat(a.c)}"/>`;
  const desenha = () => {
    marcaCtl();
    let svg = '', nos = [], arestas = [];
    const visivel = a => !off.has(a.c);
    const novaPos = {};
    if (!foco) {
      /* PANORAMA: todos os artigos visíveis numa roda, por categoria e data */
      const L = A.filter(visivel).sort((a, b) => (ordCat[a.c] ?? 99) - (ordCat[b.c] ?? 99) || (a.ano ?? 1e5) - (b.ano ?? 1e5) || a.t.localeCompare(b.t, 'pt'));
      const cats = [...new Set(L.map(a => a.c))], gap = cats.length > 1 ? 2 : 0, total = Math.max(1, L.length + gap * cats.length), R0 = 300;
      const fs = Math.max(9.5, Math.min(13, 2 * Math.PI * R0 / total * .9));
      let slot = 0, ult = null; const ang = {};
      L.forEach(a => { if (ult !== null && a.c !== ult) slot += gap; ult = a.c; ang[a.id] = slot / total * 2 * Math.PI - Math.PI / 2; slot++; });
      const ids = new Set(L.map(a => a.id)), vis = new Set();
      L.forEach(a => OUT[a.id].forEach(b => { if (!ids.has(b)) return; const k = [a.id, b].sort().join('|'); if (vis.has(k)) return; vis.add(k); const [x1, y1] = P(R0, ang[a.id]), [x2, y2] = P(R0, ang[b]), cx = CX + ((x1 + x2) / 2 - CX) * .18, cy = CY + ((y1 + y2) / 2 - CY) * .18; arestas.push(`<path class="re${a.c === byId[b].c ? '' : ' cruza'}" data-a="${a.id}" data-b="${b}" d="M${f1(x1)} ${f1(y1)}Q${f1(cx)} ${f1(cy)} ${f1(x2)} ${f1(y2)}" style="stroke:${a.c === byId[b].c ? corCat(a.c) : 'var(--soft)'}"/>`); }));
      cats.forEach(c => { const Lc = L.filter(a => a.c === c), a0 = ang[Lc[0].id], a1 = ang[Lc[Lc.length - 1].id], [x0, y0] = P(R0 - 16, a0), [x1, y1] = P(R0 - 16, a1), [tx, ty] = P(R0 - 62, (a0 + a1) / 2); svg += `<path class="rd-arco" d="M${f1(x0)} ${f1(y0)}A${R0 - 16} ${R0 - 16} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${f1(x1)} ${f1(y1)}" style="stroke:${corCat(c)}"/><text class="rd-cat" x="${f1(tx)}" y="${f1(ty)}" text-anchor="middle" style="fill:${corCat(c)}">${esc(catNome(c))}</text>`; });
      nos = L.map(a => { const [x, y] = P(R0, ang[a.id]), g = vizS(a.id).size; novaPos[a.id] = [x, y]; const r = 3.2 + Math.sqrt(g) * 1.05; return `${no(a, x, y, r, 'p', `${g} ligações`)}${rotulo(ang[a.id], r + 5, encurta(a.t, 26), '').replace('<text class=""', `<text style="font-size:${fs.toFixed(1)}px"`)}</g>`; });
      info.innerHTML = `<span class="k">Panorama</span><h3>${L.length} artigos</h3><p>${vis.size} ligações. As cores são as categorias; as curvas da mesma cor ligam artigos da mesma categoria, as cinzentas atravessam de uma a outra.</p><span class="k">Os mais ligados</span><ol class="lista-simples">${L.slice().sort((a, b) => vizS(b.id).size - vizS(a.id).size).slice(0, 8).map(a => `<li><button type="button" class="lk" data-foco="${a.id}">${esc(a.t)}</button> <small>${vizS(a.id).size}</small></li>`).join('')}</ol>`;
      lista.innerHTML = C.filter(c => !off.has(c.id)).map(c => `<section><h3>${esc(c.nome)}</h3><ul>${L.filter(a => a.c === c.id).sort(ordem).map(a => `<li><button type="button" class="lk" data-foco="${a.id}">${esc(a.t)}</button> <small>${vizS(a.id).size} ligações</small></li>`).join('')}</ul></section>`).join('');
    } else {
      /* FOCO: o artigo no centro; anel 1 = vizinhos diretos; anel 2 = vizinhos dos vizinhos, perto de quem os liga */
      const a0 = byId[foco];
      const n1 = [...vizS(foco)].map(id => byId[id]).filter(visivel).sort(ordem);
      const s1 = new Set(n1.map(a => a.id)), pai = {};
      let n2 = [];
      if (prof === 2) { n1.forEach(a => vizS(a.id).forEach(b => { if (b !== foco && !s1.has(b) && !(b in pai) && visivel(byId[b])) pai[b] = a.id; })); n2 = Object.keys(pai).map(id => byId[id]).sort((a, b) => n1.findIndex(x => x.id === pai[a.id]) - n1.findIndex(x => x.id === pai[b.id]) || ordem(a, b)); }
      const r1 = n2.length ? 165 : 250, r2 = 345, ang1 = {}, ang2 = {};
      n1.forEach((a, k) => { ang1[a.id] = k / Math.max(1, n1.length) * 2 * Math.PI - Math.PI / 2; });
      if (n2.length) {
        let sx = 0, sy2 = 0; n2.forEach((a, k) => { const d = ang1[pai[a.id]] - k / n2.length * 2 * Math.PI; sx += Math.cos(d); sy2 += Math.sin(d); });
        const desl = Math.atan2(sy2, sx); n2.forEach((a, k) => { ang2[a.id] = k / n2.length * 2 * Math.PI + desl; });
      }
      const fs2 = Math.max(9.5, Math.min(12.5, 2 * Math.PI * r2 / Math.max(1, n2.length) * .9)), fs1 = Math.max(11, Math.min(15, 2 * Math.PI * r1 / Math.max(1, n1.length) * .9));
      novaPos[foco] = [CX, CY];
      n1.forEach(a => { const [x, y] = P(r1, ang1[a.id]), t = rel(foco, a.id); novaPos[a.id] = [x, y]; arestas.push(`<line class="re r-${t}" data-a="${foco}" data-b="${a.id}" x1="${CX}" y1="${CY}" x2="${f1(x)}" y2="${f1(y)}"/>`); });
      n1.forEach((a, i) => n1.slice(i + 1).forEach(b => { if (!OUT[a.id].has(b.id) && !OUT[b.id].has(a.id)) return; const [x1, y1] = novaPos[a.id], [x2, y2] = novaPos[b.id], cx = CX + ((x1 + x2) / 2 - CX) * .45, cy = CY + ((y1 + y2) / 2 - CY) * .45; arestas.push(`<path class="re e11" data-a="${a.id}" data-b="${b.id}" d="M${f1(x1)} ${f1(y1)}Q${f1(cx)} ${f1(cy)} ${f1(x2)} ${f1(y2)}"/>`); }));
      n2.forEach(a => { const [x, y] = P(r2, ang2[a.id]); novaPos[a.id] = [x, y]; const [px, py] = novaPos[pai[a.id]]; arestas.push(`<line class="re e2" data-a="${pai[a.id]}" data-b="${a.id}" x1="${f1(px)}" y1="${f1(py)}" x2="${f1(x)}" y2="${f1(y)}"/>`); });
      const meio = a0.t.length > 20 ? a0.t.lastIndexOf(' ', Math.ceil(a0.t.length / 2) + 4) : -1;
      const linhas = meio > 0 ? [a0.t.slice(0, meio), a0.t.slice(meio + 1)] : [a0.t];
      nos.push(`${no(a0, CX, CY, 30, 0, 'no centro; Enter abre o artigo')}<circle class="rd-halo" r="38"/>${linhas.map((l, k) => `<text class="rd-centro" y="${52 + k * 20}" text-anchor="middle">${esc(l)}</text>`).join('')}</g>`);
      n1.forEach(a => { const g = vizS(a.id).size, r = 6 + Math.sqrt(g) * 1.25; nos.push(`${no(a, ...novaPos[a.id], r, 1, REL[rel(foco, a.id)])}${rotulo(ang1[a.id], r + 6, encurta(a.t, n2.length ? 19 : 30), '').replace('<text class=""', `<text style="font-size:${fs1.toFixed(1)}px"`)}</g>`); });
      n2.forEach(a => { const g = vizS(a.id).size, r = 3.5 + Math.sqrt(g) * .85; nos.push(`${no(a, ...novaPos[a.id], r, 2, `a dois passos, por ${byId[pai[a.id]].t}`)}${rotulo(ang2[a.id], r + 5, encurta(a.t, 24), '').replace('<text class=""', `<text style="font-size:${fs2.toFixed(1)}px"`)}</g>`); });
      if (n2.length) svg += `<circle class="rd-anel" cx="${CX}" cy="${CY}" r="${r2}"/>`;
      if (n1.length) svg += `<circle class="rd-anel" cx="${CX}" cy="${CY}" r="${r1}"/>`;
      /* painel e lista */
      const grupo = t => n1.filter(a => rel(foco, a.id) === t);
      const li = (a, extra) => `<li><button type="button" class="lk" data-foco="${a.id}">${esc(a.t)}</button>${extra ? ` <small>${extra}</small>` : ''} <a class="rd-ler" href="#${a.id}" aria-label="Ler ${esc(a.t)}">ler</a></li>`;
      const blocos = [['mutuo', 'Citam-se mutuamente'], ['cita', 'Citados neste artigo'], ['citado', 'Citam este artigo']].map(([t, n]) => [n, grupo(t)]).filter(x => x[1].length);
      const noGen = ((D.genealogia || {}).nos || []).some(n => n.id === foco);
      info.innerHTML = `<span class="k">${esc(catNome(a0.c))}</span><h3>${esc(a0.t)}</h3><p>${fmt(String(a0.lead).split('. ')[0].replace(/\.$/, ''))}.</p><p class="gf-acoes"><a class="btn" href="#${foco}">Ler o artigo</a></p>
        <p class="rd-num"><b>${n1.length}</b> vizinho${n1.length === 1 ? '' : 's'} direto${n1.length === 1 ? '' : 's'}${prof === 2 ? ` · <b>${n2.length}</b> a dois passos` : ''}</p>
        <div class="chips" style="margin:0 0 12px"><a class="chip" href="#conexoes/${foco}">No mapa de conexões</a>${noGen ? `<a class="chip" href="#genealogia/${foco}">Na genealogia</a>` : ''}${typeof a0.ano === 'number' ? `<a class="chip" href="#cronologia/${foco}">Na cronologia</a>` : ''}${(D.obras || []).some(o => (o.art || []).includes(foco)) ? `<a class="chip" href="#biblioteca/sobre/${foco}">Na biblioteca</a>` : ''}</div>
        <span class="k">Caminho até outro artigo</span><form class="rd-cam" id="rd-cam"><input type="search" list="rd-dl" id="rd-ate" placeholder="destino" aria-label="Artigo de destino" autocomplete="off"><button class="btn sec" type="submit">Traçar</button></form><div id="rd-cam-out" aria-live="polite"></div>
        ${n1.length ? '' : '<p class="nota">Este artigo ainda não cita nem é citado por outro artigo visível. Experimente ligar todas as categorias.</p>'}`;
      lista.innerHTML = blocos.map(([n, L]) => `<section><h3>${n} (${L.length})</h3><ul>${L.map(a => li(a, esc(catNome(a.c)))).join('')}</ul></section>`).join('') + (n2.length ? `<section><h3>A dois passos (${n2.length})</h3><ul>${n2.map(a => li(a, 'por ' + esc(byId[pai[a.id]].t))).join('')}</ul></section>` : '');
      info.querySelector('#rd-cam').addEventListener('submit', e => {
        e.preventDefault();
        const alvo = porTitulo(info.querySelector('#rd-ate').value, A), out = info.querySelector('#rd-cam-out');
        if (!alvo) { out.innerHTML = '<p class="nota">Escolha um artigo da lista.</p>'; return; }
        const L = caminho(foco, alvo.id);
        out.innerHTML = !L ? `<p class="nota">Não há caminho de links entre os dois artigos.</p>` : `<ol class="rd-passos">${L.map((id, k) => `<li>${k ? `<small>${OUT[L[k - 1]].has(id) ? 'que cita' : 'que é citado por'}</small>` : ''}<button type="button" class="lk" data-foco="${id}">${esc(byId[id].t)}</button></li>`).join('')}</ol><p class="nota">${L.length - 1} passo${L.length === 2 ? '' : 's'}.</p>`;
        svgEl().classList.add('hl'); svgEl().querySelectorAll('.rn').forEach(g => g.classList.toggle('on', L.includes(g.dataset.id)));
      });
    }
    rolo.innerHTML = `<svg viewBox="0 0 ${V} ${V}" class="rd-svg${foco ? ' rd-foco' : ' rd-pan'}" role="group" aria-label="${foco ? `Rede em torno de ${esc(byId[foco].t)}` : 'Panorama da rede de artigos'}">${svg}<g class="rd-arestas">${arestas.join('')}</g><g class="rd-nos">${nos.join('')}</g></svg>`;
    /* transição: os nós saem da posição anterior e deslizam até a nova */
    const s = svgEl();
    requestAnimationFrame(() => requestAnimationFrame(() => { s.classList.add('anda'); s.querySelectorAll('.rn').forEach(g => { g.style.transform = `translate(${g.dataset.x}px,${g.dataset.y}px)`; }); }));
    pos0 = novaPos;
    s.querySelectorAll('.rn').forEach(g => {
      const id = g.dataset.id;
      const acende = on => { s.classList.toggle('hl', on); if (!on) { s.querySelectorAll('.on').forEach(x => x.classList.remove('on')); return; } const viz = new Set([id]); s.querySelectorAll('.re').forEach(e => { const ok = e.dataset.a === id || e.dataset.b === id; e.classList.toggle('on', ok); if (ok) { viz.add(e.dataset.a); viz.add(e.dataset.b); } }); s.querySelectorAll('.rn').forEach(n => n.classList.toggle('on', viz.has(n.dataset.id))); };
      g.addEventListener('mouseenter', () => acende(true)); g.addEventListener('mouseleave', () => acende(false));
      g.addEventListener('focus', () => acende(true)); g.addEventListener('blur', () => acende(false));
      g.addEventListener('click', () => ativa(id));
      g.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ativa(id, true); }
        else if (e.key === 'Escape' && foco) { e.preventDefault(); vai(null, true); }
        else if (/^Arrow/.test(e.key)) {
          e.preventDefault();
          const mesmo = [...s.querySelectorAll(`.rn[data-anel="${g.dataset.anel === '0' ? '1' : g.dataset.anel}"]`)], i = mesmo.indexOf(g), d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
          const alvo = g.dataset.anel === '0' ? mesmo[0] : mesmo[(i + d + mesmo.length) % mesmo.length]; if (alvo) alvo.focus();
        }
      });
    });
    /* percurso */
    m.querySelector('#rd-trilha').innerHTML = redeTrilha.length > 1 ? `<span class="k">Percurso</span>${redeTrilha.map(id => `<button type="button" class="chip${id === foco ? ' on' : ''}" data-foco="${id}"${id === foco ? ' aria-current="true"' : ''}>${esc(byId[id].t)}</button>`).join('<span class="rd-sep" aria-hidden="true">›</span>')}` : '';
    X().reveal();
  };
  const svgEl = () => rolo.querySelector('svg');
  const vai = (id, teclado) => {
    foco = id && byId[id] ? id : null;
    if (foco) { redeTrilha = redeTrilha.filter(x => x !== foco && byId[x]); redeTrilha.push(foco); redeTrilha = redeTrilha.slice(-8); }
    history.pushState(null, '', foco ? '#rede/' + foco : '#rede');
    document.title = (foco ? byId[foco].t + ' · ' : '') + 'Rede de conceitos · Templo Esotérico';
    desenha();
    if (teclado) { const c = svgEl().querySelector(foco ? '.rn[data-anel="0"]' : '.rn'); if (c) c.focus({preventScroll: true}); }
  };
  const ativa = (id, teclado) => { if (foco === id) X().go(id); else vai(id, teclado); };
  m.querySelector('section').addEventListener('click', e => { const b = e.target.closest('[data-foco]'); if (b) { e.preventDefault(); vai(b.dataset.foco); if (matchMedia('(max-width: 1000px)').matches) rolo.scrollIntoView({behavior: reduzMov() ? 'auto' : 'smooth', block: 'start'}); } });
  m.querySelectorAll('[data-prof]').forEach(b => b.addEventListener('click', () => { prof = +b.dataset.prof; store.set('rede-prof', prof); desenha(); }));
  m.querySelectorAll('#rd-cat [data-cat]').forEach(b => b.addEventListener('click', () => {
    const c = b.dataset.cat;
    if (off.has(c)) off.delete(c); else if (off.size < C.length - 1) off.add(c);
    store.set('rede-off', [...off]); desenha();
  }));
  m.querySelector('#rd-pan').addEventListener('click', () => vai(null));
  const q = m.querySelector('#rd-q');
  const procura = () => { const a = porTitulo(q.value, A); if (a) { q.value = ''; vai(a.id); } };
  q.addEventListener('change', procura);
  q.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); procura(); } });
  if (foco && redeTrilha[redeTrilha.length - 1] !== foco) { redeTrilha = redeTrilha.filter(x => x !== foco && byId[x]); redeTrilha.push(foco); redeTrilha = redeTrilha.slice(-8); }
  desenha();
  return foco ? `${byId[foco].t} · Rede de conceitos` : 'Rede de conceitos';
}};
})();
