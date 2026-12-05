/* Diagramas explicativos dos artigos. Cada função devolve {html, leg}: o desenho (SVG ou HTML) e a legenda.
   Cores apenas por variáveis CSS (--ink, --rub, --gold, --soft, --bg, --tint, --rule) para funcionar no tema claro e no escuro.
   Os símbolos vêm do sprite de simbolos/simbolos.js (<use href="#s-id">). */
(function () {
const G = '︎';
const PL = ['♄','♃','♂','☉','♀','☿','☽']; // ordem caldeia
const PLN = ['Saturno','Júpiter','Marte','Sol','Vênus','Mercúrio','Lua'];
const ZOD = ['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
const ZODN = ['Áries','Touro','Gêmeos','Câncer','Leão','Virgem','Libra','Escorpião','Sagitário','Capricórnio','Aquário','Peixes'];
const pt = (cx, cy, r, deg) => { const a = (deg - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
const f = n => +n.toFixed(1);
const T = (x, y, s, o = {}) => `<text x="${f(x)}" y="${f(y)}" font-size="${o.s || 15}" text-anchor="${o.a || 'middle'}"${o.b ? ' dominant-baseline="central"' : ''} fill="${o.c || 'var(--ink)'}"${o.w ? ` font-weight="${o.w}"` : ''}${o.i ? ' font-style="italic"' : ''}${o.cls ? ` class="${o.cls}"` : ''}>${s}</text>`;
const U = (id, x, y, s, c = 'var(--gold)') => `<g class="symg" style="color:${c}"><use href="#s-${id}" x="${f(x - s / 2)}" y="${f(y - s / 2)}" width="${s}" height="${s}"/></g>`;
const svg = (w, h, label, body) => `<svg class="diag-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;
const glyph = 'class="gl"';
const arrowDef = `<defs><marker id="seta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--rub)"/></marker></defs>`;

/* Sequência em HTML (responsiva): [[título, texto, link?]] */
const passos = (lista, cls = '') => `<ol class="passos ${cls}">${lista.map(([t, s, l], k) => `<li><span class="pn-n">${k + 1}</span><b>${l ? `<a href="#${l}">${t}</a>` : t}</b>${s ? `<small>${s}</small>` : ''}</li>`).join('')}</ol>`;

const D = {};

D.elementos = () => {
  const X1 = 120, X2 = 360, Y1 = 60, Y2 = 300;
  const corner = (x, y, id, n, q) => `${U(id, x, y, 46, 'var(--rub)')}${T(x, y + (y < 150 ? -36 : 44), n, {s: 18, w: 700})}${T(x, y + (y < 150 ? -18 : 62), q, {s: 13, c: 'var(--soft)', i: 1})}`;
  const solid = (cx, cy, k) => {
    const s = 26;
    const P = [
      `M${cx} ${cy - s}L${cx + s} ${cy + s * .7}L${cx - s} ${cy + s * .7}Z M${cx} ${cy - s}L${cx + s * .15} ${cy + s * .2}L${cx + s} ${cy + s * .7} M${cx + s * .15} ${cy + s * .2}L${cx - s} ${cy + s * .7}`,
      `M${cx} ${cy - s}L${cx + s} ${cy}L${cx} ${cy + s}L${cx - s} ${cy}Z M${cx - s} ${cy}L${cx + s * .35} ${cy + s * .15}L${cx + s} ${cy} M${cx} ${cy - s}L${cx + s * .35} ${cy + s * .15}L${cx} ${cy + s}`,
      (() => { let d = ''; for (let i = 0; i < 6; i++) { const [x, y] = pt(cx, cy, s, i * 60); d += (i ? 'L' : 'M') + f(x) + ' ' + f(y); } d += 'Z'; const a = pt(cx, cy, s * .55, 0), b = pt(cx, cy, s * .55, 120), c = pt(cx, cy, s * .55, 240); d += `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}L${f(c[0])} ${f(c[1])}Z`; [0, 60, 120, 180, 240, 300].forEach((g, i) => { const o = pt(cx, cy, s, g), n = [a, b, b, c, c, a][i]; d += `M${f(o[0])} ${f(o[1])}L${f(n[0])} ${f(n[1])}`; }); return d; })(),
      `M${cx - s * .8} ${cy - s * .4}L${cx + s * .2} ${cy - s * .4}L${cx + s * .2} ${cy + s * .6}L${cx - s * .8} ${cy + s * .6}Z M${cx - s * .8} ${cy - s * .4}L${cx - s * .3} ${cy - s * .9}L${cx + s * .7} ${cy - s * .9}L${cx + s * .2} ${cy - s * .4} M${cx + s * .7} ${cy - s * .9}L${cx + s * .7} ${cy + s * .1}L${cx + s * .2} ${cy + s * .6}`
    ][k];
    return `<path d="${P}" fill="none" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round"/>`;
  };
  const sol = [['tetraedro', 'fogo'], ['octaedro', 'ar'], ['icosaedro', 'água'], ['cubo', 'terra']].map(([n, e], k) => { const cx = 75 + k * 110; return solid(cx, 430, k) + T(cx, 482, n, {s: 14}) + T(cx, 500, e, {s: 13, c: 'var(--soft)', i: 1}); }).join('');
  return {html: svg(480, 520, 'Quadrado dos elementos e qualidades, e os sólidos de Platão',
    `<rect x="${X1}" y="${Y1}" width="${X2 - X1}" height="${Y2 - Y1}" fill="var(--tint)" stroke="var(--ink)" stroke-width="1.5"/>
    <line x1="${X1}" y1="${Y1}" x2="${X2}" y2="${Y2}" stroke="var(--rule)" stroke-dasharray="5 5"/><line x1="${X2}" y1="${Y1}" x2="${X1}" y2="${Y2}" stroke="var(--rule)" stroke-dasharray="5 5"/>
    ${T(240, 168, 'contrários', {s: 13, c: 'var(--soft)', i: 1})}${T(240, 190, 'nas diagonais', {s: 13, c: 'var(--soft)', i: 1})}
    ${T(240, Y1 + 24, 'QUENTE', {s: 14, c: 'var(--gold)', w: 700})}${T(240, Y2 - 12, 'FRIO', {s: 14, c: 'var(--gold)', w: 700})}
    <text x="${X1 + 22}" y="180" font-size="14" fill="var(--gold)" font-weight="700" text-anchor="middle" transform="rotate(-90 ${X1 + 22} 180)">ÚMIDO</text>
    <text x="${X2 - 22}" y="180" font-size="14" fill="var(--gold)" font-weight="700" text-anchor="middle" transform="rotate(90 ${X2 - 22} 180)">SECO</text>
    ${corner(X1, Y1, 'ar', 'Ar', 'quente e úmido')}${corner(X2, Y1, 'fogo', 'Fogo', 'quente e seco')}${corner(X1, Y2, 'agua', 'Água', 'fria e úmida')}${corner(X2, Y2, 'terra', 'Terra', 'fria e seca')}
    <line x1="30" y1="385" x2="450" y2="385" stroke="var(--rule)"/>${sol}`),
    leg: 'Acima, o quadrado de Aristóteles: cada elemento une duas qualidades, e elementos vizinhos partilham uma delas, por isso podem transformar-se um no outro. Abaixo, os sólidos que o *Timeu* atribui a cada elemento.'};
};

D.obra = () => {
  const E = [['Nigredo', 'enegrecimento', 'putrefação da matéria', '#1d1715', '#ece5d9'], ['Albedo', 'embranquecimento', 'purificação', '#f6f2ea', '#1a1614'], ['Citrinitas', 'amarelecimento', 'raramente citada após o séc. XV', '#d9ae4c', '#1a1614'], ['Rubedo', 'avermelhamento', 'a perfeição: a pedra', '#b3261e', '#ffffff']];
  let o = arrowDef;
  E.forEach(([n, p, s, bg, fg], k) => {
    const cx = 70 + k * 113;
    o += `<circle cx="${cx}" cy="80" r="46" fill="${bg}" stroke="var(--ink)" stroke-width="1.5"/>${T(cx, 80, n, {s: 15, c: fg, w: 700, b: 1})}${T(cx, 150, p, {s: 13, i: 1})}${T(cx, 168, s.length > 22 ? s.slice(0, s.lastIndexOf(' ', 22)) : s, {s: 12, c: 'var(--soft)'})}${s.length > 22 ? T(cx, 184, s.slice(s.lastIndexOf(' ', 22) + 1), {s: 12, c: 'var(--soft)'}) : ''}`;
    if (k < 3) o += `<line x1="${cx + 50}" y1="80" x2="${cx + 61}" y2="80" stroke="var(--rub)" stroke-width="2" marker-end="url(#seta)"/>`;
  });
  o += `<line x1="40" y1="212" x2="440" y2="212" stroke="var(--rule)"/>${T(240, 238, 'pedra branca: transforma metais em prata', {s: 14})}${T(240, 260, 'pedra vermelha: transforma metais em ouro', {s: 14, c: 'var(--rub)'})}`;
  return {html: svg(480, 280, 'As quatro cores da Grande Obra', o), leg: 'A Grande Obra descrita pelas cores, como nos textos alquímicos latinos.'};
};

D.tria = () => {
  const V = [[240, 60, 'enxofre', 'Enxofre', 'alma', 'o que arde'], [90, 290, 'mercurio', 'Mercúrio', 'espírito', 'o que evapora'], [390, 290, 'sal', 'Sal', 'corpo', 'o que resta como cinza']];
  let o = `<path d="M240 60L90 290L390 290Z" fill="var(--tint)" stroke="var(--ink)" stroke-width="1.5"/>`;
  V.forEach(([x, y, id, n, a, b]) => { o += `<circle cx="${x}" cy="${y}" r="34" fill="var(--bg)" stroke="var(--rub)" stroke-width="1.5"/>${U(id, x, y, 40, 'var(--rub)')}${T(x, y + (y < 100 ? -46 : 56), n, {s: 17, w: 700})}${T(x, y + (y < 100 ? -28 : 74), `${a} · ${b}`, {s: 13, c: 'var(--soft)', i: 1})}`; });
  o += T(240, 210, 'Tria prima', {s: 18, c: 'var(--gold)', w: 700}) + T(240, 232, 'Paracelso', {s: 13, c: 'var(--soft)'});
  return {html: svg(480, 380, 'Os três princípios de Paracelso', o), leg: 'Paracelso somou o sal ao par enxofre-mercúrio dos alquimistas árabes. Num pedaço de madeira que queima, o que arde é enxofre, a fumaça é mercúrio, a cinza é sal.'};
};

const cascata = (niveis, titulo, desce, sobe) => {
  let o = arrowDef;
  const n = niveis.length, H = 100 + n * 86;
  niveis.forEach(([nome, sub], k) => {
    const y = 60 + k * 86, r = 150 - k * 22, op = 1 - k * (0.75 / n);
    o += `<ellipse cx="240" cy="${y}" rx="${r}" ry="30" fill="var(--gold)" fill-opacity="${(op * .35).toFixed(2)}" stroke="var(--gold)" stroke-width="1.2"/>${T(240, y - 4, nome, {s: 17, w: 700})}${T(240, y + 15, sub, {s: 13, c: 'var(--soft)', i: 1})}`;
  });
  const y1 = 70, y2 = 60 + (n - 1) * 86;
  o += `<path d="M48 ${y1}L48 ${y2}" stroke="var(--rub)" stroke-width="1.8" marker-end="url(#seta)"/>${T(30, (y1 + y2) / 2, desce, {s: 13, c: 'var(--rub)', cls: 'vert'})}`;
  o += `<path d="M432 ${y2}L432 ${y1}" stroke="var(--rub)" stroke-width="1.8" marker-end="url(#seta)"/>${T(452, (y1 + y2) / 2, sobe, {s: 13, c: 'var(--rub)', cls: 'vert2'})}`;
  return svg(480, H - 40, titulo, o.replace(/class="vert"/, `transform="rotate(-90 30 ${(y1 + y2) / 2})"`).replace(/class="vert2"/, `transform="rotate(90 452 ${(y1 + y2) / 2})"`));
};

D.emanacao = () => ({html: cascata([['O Uno', 'além do ser e de todo nome'], ['Intelecto (Nous)', 'onde residem as Formas'], ['Alma', 'anima e ordena o cosmos'], ['Matéria', 'quase não-ser']], 'As três hipóstases de Plotino e a matéria', 'procissão', 'retorno'),
  leg: 'Cada nível contempla o anterior e produz o seguinte, \"como a luz que se afasta do sol\". A vida filosófica é o caminho de volta.'});

D.caldeus = () => ({html: cascata([['O Pai', '\"arrebatou a si mesmo\"'], ['O Intelecto', 'o segundo fogo'], ['Hécate', 'Alma do mundo, mediadora'], ['O mundo', 'onde a alma desceu']], 'A hierarquia dos Oráculos Caldeus', 'descida', 'via do fogo'),
  leg: 'A alma desce recebendo invólucros e sobe \"pela via do fogo\", ajudada pelos ritos da teurgia.'});

D.pleroma = () => {
  let o = arrowDef + `<rect x="40" y="20" width="400" height="110" rx="14" fill="var(--gold)" fill-opacity=".18" stroke="var(--gold)" stroke-width="1.5"/>`;
  o += T(240, 50, 'Pleroma, a plenitude', {s: 18, w: 700}) + T(240, 72, 'o Pai incognoscível e os éons', {s: 13, c: 'var(--soft)', i: 1});
  for (let i = 0; i < 9; i++) o += `<circle cx="${110 + i * 32.5}" cy="103" r="7" fill="var(--gold)"/>`;
  o += `<circle cx="402" cy="103" r="9" fill="var(--rub)"/>${T(402, 148, 'Sofia', {s: 14, c: 'var(--rub)', w: 700})}`;
  o += `<line x1="40" y1="166" x2="440" y2="166" stroke="var(--ink)" stroke-dasharray="3 5"/>${T(52, 160, 'limite', {s: 12, c: 'var(--soft)', a: 'start', i: 1})}`;
  o += `<path d="M402 158 C 402 190, 300 190, 260 205" fill="none" stroke="var(--rub)" stroke-width="1.6" marker-end="url(#seta)"/>`;
  o += `<rect x="150" y="208" width="180" height="50" rx="8" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5"/>${T(240, 230, 'Yaldabaoth', {s: 16, w: 700})}${T(240, 248, 'o demiurgo ignorante', {s: 12, c: 'var(--soft)', i: 1})}`;
  for (let i = 0; i < 7; i++) o += `<circle cx="${96 + i * 48}" cy="296" r="13" fill="var(--tint)" stroke="var(--ink)"/>${T(96 + i * 48, 296, PL[i] + G, {s: 13, b: 1, cls: 'gl'})}`;
  o += T(240, 330, 'os arcontes que governam o mundo', {s: 13, c: 'var(--soft)', i: 1});
  o += `<rect x="40" y="348" width="400" height="70" rx="6" fill="var(--tint)" stroke="var(--rule)"/>${T(240, 374, 'o mundo material', {s: 15, w: 700})}${T(240, 396, 'o ser humano guarda uma centelha de luz', {s: 13, c: 'var(--soft)', i: 1})}`;
  o += `<circle cx="408" cy="384" r="6" fill="var(--rub)"/><path d="M60 40 C 18 140, 18 300, 60 380" fill="none" stroke="var(--gold)" stroke-width="1.6" stroke-dasharray="6 4" marker-end="url(#seta)"/>${T(22, 220, 'o salvador desce', {s: 12, c: 'var(--gold)', i: 1}).replace('<text ', '<text transform="rotate(-90 22 220)" ')}`;
  return {html: svg(480, 430, 'O mito gnóstico em camadas', o), leg: 'O mito setiano do *Apócrifo de João*, simplificado. Os planetas marcam os arcontes porque vários textos os ligam às sete esferas.'};
};

D.esferas = () => {
  const C = 230;
  const aneis = [['Terra', '', 22], ['Lua', '☽', 44], ['Mercúrio', '☿', 64], ['Vênus', '♀', 84], ['Sol', '☉', 104], ['Marte', '♂', 124], ['Júpiter', '♃', 144], ['Saturno', '♄', 164], ['Oitava', '', 186], ['Nona', '', 206]];
  let o = '';
  aneis.slice().reverse().forEach(([n, g, r], k) => { const outer = r > 170; o += `<circle cx="${C}" cy="${C}" r="${r}" fill="${outer ? 'var(--gold)' : n === 'Terra' ? 'var(--ink)' : 'var(--bg)'}" fill-opacity="${outer ? .12 + (r - 186) / 200 : 1}" stroke="${outer ? 'var(--gold)' : 'var(--ink)'}" stroke-width="${outer ? 1.4 : 1}"/>`; });
  aneis.forEach(([n, g, r], k) => {
    if (!k) return;
    if (g) { const [x, y] = pt(C, C, r - 10, 205 + k * 14); o += `<text x="${f(x)}" y="${f(y)}" font-size="14" text-anchor="middle" dominant-baseline="central" fill="var(--rub)" ${glyph}>${g}${G}</text>`; }
    const [lx, ly] = pt(C, C, r - 9, 40);
    o += T(470, 48 + k * 26, n, {s: 14, a: 'start', c: g ? 'var(--ink)' : 'var(--gold)', w: g ? 400 : 700});
    o += `<line x1="${f(lx)}" y1="${f(ly)}" x2="464" y2="${44 + k * 26}" stroke="var(--rule)"/>`;
  });
  o += `<path d="M${C} ${C - 30} C ${C - 60} ${C - 70}, ${C + 80} ${C - 110}, ${C - 20} ${C - 196}" fill="none" stroke="var(--rub)" stroke-width="2" stroke-dasharray="2 5" stroke-linecap="round"/>`;
  return {html: svg(600, 462, 'A subida da alma pelas sete esferas até a Oitava e a Nona', o),
    leg: 'A alma desce pelas esferas dos sete planetas, da de Saturno à da Lua, recebendo de cada uma um vício, e sobe de volta despojando-se deles. Além das sete ficam a Oitava e a Nona, aonde chega o discípulo do *Discurso sobre a Oitava e a Nona*.'};
};

D.graus = () => {
  const G7 = [['Corvo', '☿', 'Mercúrio'], ['Noivo', '♀', 'Vênus'], ['Soldado', '♂', 'Marte'], ['Leão', '♃', 'Júpiter'], ['Persa', '☽', 'Lua'], ['Corredor do Sol', '☉', 'Sol'], ['Pai', '♄', 'Saturno']];
  let o = `<line x1="150" y1="20" x2="150" y2="440" stroke="var(--ink)" stroke-width="2"/><line x1="330" y1="20" x2="330" y2="440" stroke="var(--ink)" stroke-width="2"/>`;
  G7.forEach(([n, g, p], k) => {
    const y = 420 - k * 60;
    o += `<line x1="150" y1="${y}" x2="330" y2="${y}" stroke="var(--gold)" stroke-width="5" stroke-linecap="round"/>`;
    o += T(240, y - 12, `${k + 1}. ${n}`, {s: 15, w: 700});
    o += `<circle cx="110" cy="${y}" r="18" fill="var(--bg)" stroke="var(--rub)"/>${T(110, y, g + G, {s: 18, c: 'var(--rub)', b: 1, cls: 'gl'})}${T(76, y + 5, p, {s: 13, a: 'end', c: 'var(--soft)'})}`;
  });
  return {html: svg(480, 450, 'Os sete graus de Mitra e seus planetas', o), leg: 'Os sete graus da iniciação mitraica, de baixo para cima, como no mosaico do mitreu de Felicíssimo, em Óstia.'};
};

D.monocordio = () => {
  const L = [[12, 'tônica', '1:1', 'corda inteira'], [9, 'quarta', '4:3', '¾ da corda'], [8, 'quinta', '3:2', '⅔ da corda'], [6, 'oitava', '2:1', 'metade da corda']];
  let o = '';
  L.forEach(([n, nome, r, d], k) => {
    const y = 50 + k * 72, w = n * 28;
    o += `<line x1="40" y1="${y}" x2="${40 + w}" y2="${y}" stroke="var(--ink)" stroke-width="${3 - k * .4}"/><rect x="34" y="${y - 12}" width="6" height="24" fill="var(--ink)"/><path d="M${40 + w} ${y - 12}l8 12l-8 12z" fill="var(--rub)"/>`;
    for (let i = 1; i < 12; i++) o += `<line x1="${40 + i * 28}" y1="${y + 16}" x2="${40 + i * 28}" y2="${y + 20}" stroke="var(--rule)"/>`;
    o += T(40, y - 18, `${nome}`, {s: 15, a: 'start', w: 700}) + T(150, y - 18, `${r}`, {s: 15, a: 'start', c: 'var(--rub)'}) + T(200, y - 18, d, {s: 13, a: 'start', c: 'var(--soft)', i: 1}) + T(40 + w + 18, y + 5, n, {s: 15, a: 'start', c: 'var(--gold)', w: 700});
  });
  return {html: svg(440, 320, 'O monocórdio: comprimentos de corda 12, 9, 8 e 6', o),
    leg: 'Encurtando a corda vibrante, os pitagóricos ouviam as consonâncias: 12, 9, 8 e 6 dão a quarta (12:9), a quinta (12:8) e a oitava (12:6). Os mesmos números aparecem na tábua de Pitágoras na *Escola de Atenas*.'};
};

D.aureo = () => {
  const C = [220, 190], R = 150, P = [0, 1, 2, 3, 4].map(i => pt(C[0], C[1], R, i * 72));
  const star = [0, 2, 4, 1, 3].map(i => P[i]);
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const phi = (1 + Math.sqrt(5)) / 2, A = P[0], B = P[2];
  const i1 = lerp(A, B, 1 / (phi * phi)), i2 = lerp(A, B, 1 / phi);
  let o = `<path d="M${P.map(p => p.map(f).join(' ')).join('L')}Z" fill="none" stroke="var(--rule)" stroke-width="1.2"/>`;
  o += `<path d="M${star.map(p => p.map(f).join(' ')).join('L')}Z" fill="var(--tint)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/>`;
  const inner = [0, 1, 2, 3, 4].map(i => pt(C[0], C[1], R * 0.382, i * 72 + 36));
  o += `<path d="M${inner.map(p => p.map(f).join(' ')).join('L')}Z" fill="var(--gold)" fill-opacity=".25" stroke="var(--gold)"/>`;
  o += `<line x1="${f(A[0])}" y1="${f(A[1])}" x2="${f(i1[0])}" y2="${f(i1[1])}" stroke="var(--rub)" stroke-width="4"/><line x1="${f(i1[0])}" y1="${f(i1[1])}" x2="${f(i2[0])}" y2="${f(i2[1])}" stroke="var(--gold)" stroke-width="4"/><line x1="${f(i2[0])}" y1="${f(i2[1])}" x2="${f(B[0])}" y2="${f(B[1])}" stroke="var(--rub)" stroke-width="4"/>`;
  [A, i1, i2, B].forEach(p => o += `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="4" fill="var(--ink)"/>`);
  o += T(330, 362, 'vermelho ÷ dourado = φ ≈ 1,618', {s: 14, c: 'var(--soft)'}) + T(330, 382, 'diagonal ÷ lado do pentágono = φ', {s: 14, c: 'var(--soft)'});
  return {html: svg(440, 395, 'A proporção áurea no pentagrama', o), leg: 'Cada linha do pentagrama é cortada pelas outras na razão áurea. No centro, um novo pentágono permite recomeçar a figura em escala menor, indefinidamente.'};
};

D.letras = () => {
  const grupos = [
    ['Três mães', 'ar, água, fogo', ['א', 'מ', 'ש'], 'var(--rub)'],
    ['Sete duplas', 'planetas, dias, orifícios do rosto', ['ב', 'ג', 'ד', 'כ', 'פ', 'ר', 'ת'], 'var(--gold)'],
    ['Doze simples', 'signos, meses, órgãos', ['ה', 'ו', 'ז', 'ח', 'ט', 'י', 'ל', 'נ', 'ס', 'ע', 'צ', 'ק'], 'var(--ink)']
  ];
  return {html: `<div class="letras">${grupos.map(([n, s, L, c]) => `<div class="lg"><div class="lg-h"><b>${n}</b><small>${s}</small></div><div class="lg-l" lang="he" dir="rtl" style="--c:${c}">${L.map(l => `<span>${l}</span>`).join('')}</div></div>`).join('')}</div>`,
    leg: 'As 22 letras hebraicas segundo o Sefer Yetzirah: 3 + 7 + 12. Com as dez sefirot, formam os 32 caminhos da sabedoria. Leitura da direita para a esquerda.'};
};

D.decanos = () => {
  const C = 240;
  let o = `<circle cx="${C}" cy="${C}" r="224" fill="var(--tint)" stroke="var(--ink)" stroke-width="1.4"/><circle cx="${C}" cy="${C}" r="178" fill="var(--bg)" stroke="var(--ink)"/><circle cx="${C}" cy="${C}" r="132" fill="var(--tint)" stroke="var(--ink)"/>`;
  for (let k = 0; k < 36; k++) {
    const a = k * 10, [x1, y1] = pt(C, C, k % 3 ? 178 : 224, a), [x2, y2] = pt(C, C, 132, a);
    o += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="var(--ink)" stroke-width="${k % 3 ? .6 : 1.2}"/>`;
    const [gx, gy] = pt(C, C, 155, a + 5), p = (2 + k) % 7;
    o += `<text x="${f(gx)}" y="${f(gy)}" font-size="15" text-anchor="middle" dominant-baseline="central" fill="${p === 2 ? 'var(--rub)' : 'var(--ink)'}" ${glyph}>${PL[p]}${G}</text>`;
  }
  ZOD.forEach((z, k) => { const [x, y] = pt(C, C, 201, k * 30 + 15); o += `<text x="${f(x)}" y="${f(y)}" font-size="22" text-anchor="middle" dominant-baseline="central" fill="var(--gold)" ${glyph}>${z}${G}</text>`; });
  o += T(C, C - 12, '36 decanos', {s: 20, w: 700}) + T(C, C + 12, '12 signos × 3', {s: 14, c: 'var(--soft)'}) + T(C, C + 32, 'de 10° cada', {s: 14, c: 'var(--soft)'});
  // marcação: Áries começa no topo, sentido horário
  return {html: svg(480, 480, 'Os 36 decanos e seus planetas regentes', o),
    leg: 'Cada signo dividido em três decanos de 10°. Mais tarde, a astrologia helenística deu a cada decano um planeta regente, as \"faces\", seguindo a ordem caldeia a partir de Marte (em vermelho) no primeiro decano de Áries, no topo. A sequência dá a volta ao zodíaco e termina de novo em Marte.'};
};

D.regentes = () => {
  const C = 240, DOM = ['♂', '♀', '☿', '☽', '☉', '☿', '♀', '♂', '♃', '♄', '♄', '♃'];
  const EL = [['fogo', 'var(--rub)'], ['terra', 'var(--ink)'], ['ar', 'var(--gold)'], ['água', 'var(--soft)']];
  let o = `<circle cx="${C}" cy="${C}" r="222" fill="var(--tint)" stroke="var(--ink)" stroke-width="1.4"/><circle cx="${C}" cy="${C}" r="120" fill="var(--bg)" stroke="var(--ink)"/>`;
  ZOD.forEach((z, k) => {
    const a = k * 30, [x1, y1] = pt(C, C, 222, a), [x2, y2] = pt(C, C, 120, a);
    o += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="var(--ink)"/>`;
    const [zx, zy] = pt(C, C, 196, a + 15), [nx, ny] = pt(C, C, 168, a + 15), [rx, ry] = pt(C, C, 140, a + 15);
    o += `<text x="${f(zx)}" y="${f(zy)}" font-size="22" text-anchor="middle" dominant-baseline="central" fill="${EL[k % 4][1]}" ${glyph}>${z}${G}</text>`;
    o += T(nx, ny, ZODN[k].slice(0, 4) + '.', {s: 11, c: 'var(--soft)', b: 1});
    o += `<text x="${f(rx)}" y="${f(ry)}" font-size="17" text-anchor="middle" dominant-baseline="central" fill="var(--ink)" ${glyph}>${DOM[k]}${G}</text>`;
  });
  o += T(C, C - 38, 'Domicílios', {s: 17, w: 700}) + EL.map(([n, c], k) => T(C, C - 10 + k * 22, n, {s: 14, c, w: 700})).join('');
  return {html: svg(480, 480, 'Os doze signos, seus elementos e planetas regentes', o),
    leg: 'O zodíaco começa em Áries, no topo, e segue em sentido horário. Anel externo: os signos, coloridos por triplicidade. Anel interno: o planeta que tem ali seu domicílio. O Sol e a Lua regem um signo cada; os outros cinco planetas, dois.'};
};

D.horas = () => {
  const ini = 3; // Sol na ordem caldeia
  let o = '';
  for (let h = 0; h < 25; h++) {
    const p = (ini + h) % 7, row = Math.floor(h / 8), col = h % 8, x = 30 + col * 54, y = 34 + row * 66;
    const last = h === 24;
    o += `<rect x="${x}" y="${y}" width="46" height="46" rx="6" fill="${h === 0 ? 'var(--gold)' : last ? 'var(--rub)' : 'var(--tint)'}" fill-opacity="${h === 0 || last ? .9 : 1}" stroke="var(--rule)"/>`;
    o += `<text x="${x + 23}" y="${y + 20}" font-size="20" text-anchor="middle" dominant-baseline="central" fill="${h === 0 || last ? '#fff' : 'var(--ink)'}" ${glyph}>${PL[p]}${G}</text>${T(x + 23, y + 39, last ? '1ª hora' : `${h + 1}ª`, {s: 10, c: h === 0 || last ? '#fff' : 'var(--soft)'})}`;
  }
  o += T(30, 252, 'Domingo: a 1ª hora é do Sol. Depois de 24 horas na ordem caldeia, a 1ª hora do dia seguinte cai na Lua: segunda-feira.', {s: 12, a: 'start', c: 'var(--soft)'});
  return {html: svg(470, 266, 'As horas planetárias: de domingo a segunda-feira', o),
    leg: 'Como a semana nasce das horas: cada hora é regida por um planeta, na ordem caldeia; o planeta da primeira hora dá nome ao dia. Avançar 24 horas equivale a saltar três planetas, o traço do heptagrama.'};
};

D.abraxas = () => {
  const L = [['Α', 1], ['Β', 2], ['Ρ', 100], ['Α', 1], ['Σ', 200], ['Α', 1], ['Ξ', 60]];
  let o = '';
  L.forEach(([l, v], k) => { const x = 40 + k * 60; o += `<rect x="${x - 24}" y="20" width="48" height="58" rx="6" fill="var(--tint)" stroke="var(--ink)"/>${T(x, 52, l, {s: 30, w: 700, b: 1})}${T(x, 104, v, {s: 17, c: 'var(--rub)', w: 700})}${k < 6 ? T(x + 30, 104, '+', {s: 15, c: 'var(--soft)'}) : ''}`; });
  o += `<line x1="16" y1="122" x2="424" y2="122" stroke="var(--ink)"/>${T(220, 158, '= 365', {s: 30, c: 'var(--gold)', w: 700})}${T(220, 186, 'os dias do ano; os céus de Basílides', {s: 14, c: 'var(--soft)', i: 1})}`;
  return {html: svg(440, 200, 'O valor numérico de Abrasax', o), leg: 'Na isopsefia grega, cada letra é também um número. A soma das letras de ΑΒΡΑΣΑΞ dá 365.'};
};

D.kamea = () => {
  const M = [[4, 9, 2], [3, 5, 7], [8, 1, 6]];
  let o = '';
  M.forEach((r, i) => r.forEach((v, j) => { o += `<rect x="${40 + j * 70}" y="${30 + i * 70}" width="70" height="70" fill="${(i + j) % 2 ? 'var(--tint)' : 'var(--bg)'}" stroke="var(--ink)"/>${T(75 + j * 70, 65 + i * 70, v, {s: 30, w: 700, b: 1})}`; }));
  o += `<path d="M75 65L145 135L215 205" fill="none" stroke="var(--rub)" stroke-width="1.5" stroke-dasharray="4 4"/>`;
  [0, 1, 2].forEach(i => { o += T(272, 70 + i * 70, '15', {s: 15, c: 'var(--rub)'}); o += T(75 + i * 70, 262, '15', {s: 15, c: 'var(--rub)'}); });
  const ord = [['♄', 3], ['♃', 4], ['♂', 5], ['☉', 6], ['♀', 7], ['☿', 8], ['☽', 9]];
  o += T(320, 40, 'ordem de cada quadrado', {s: 13, a: 'start', c: 'var(--soft)', i: 1});
  ord.forEach(([g, n], k) => { o += `<text x="330" y="${70 + k * 28}" font-size="18" fill="var(--gold)" dominant-baseline="central" ${glyph}>${g}${G}</text>${T(356, 70 + k * 28, `${n} × ${n}`, {s: 15, a: 'start', b: 1})}`; });
  return {html: svg(440, 280, 'O quadrado mágico de Saturno', o),
    leg: 'O quadrado de Saturno, de ordem 3: linhas, colunas e diagonais somam 15. Agrippa dá um quadrado a cada planeta, do de Saturno (3 × 3) ao da Lua (9 × 9), e de cada um tira um selo, como o de Saturno que aparece na ficha deste artigo.'};
};

D.mundos = () => {
  const M = [['Livro III', 'Mundo intelectual', 'nomes divinos, anjos, Cabala e religião', 'var(--gold)'], ['Livro II', 'Mundo celeste', 'números, figuras, quadrados mágicos, harmonia', 'var(--rub)'], ['Livro I', 'Mundo elemental', 'virtudes ocultas de pedras, plantas e animais', 'var(--ink)']];
  let o = '';
  M.forEach(([l, n, s, c], k) => { const y = 24 + k * 86; o += `<rect x="20" y="${y}" width="400" height="72" rx="10" fill="var(--tint)" stroke="${c}" stroke-width="1.6"/>${T(40, y + 30, l, {s: 13, a: 'start', c, w: 700})}${T(120, y + 30, n, {s: 17, a: 'start', w: 700})}${T(120, y + 52, s, {s: 13, a: 'start', c: 'var(--soft)', i: 1})}`; });
  o += arrowDef + `<path d="M430 250L430 40" stroke="var(--rub)" stroke-width="1.6" marker-end="url(#seta)"/>`;
  return {html: svg(450, 290, 'Os três mundos da Filosofia oculta', o), leg: 'A *De occulta philosophia* sobe do mundo das coisas ao mundo de Deus. Cada mundo recebe as virtudes do que está acima dele.'};
};

D.prisca = () => {
  const S = [['Zoroastro', ''], ['Hermes', 'hermes-trismegisto'], ['Orfeu', 'orfismo'], ['Aglaofemo', ''], ['Pitágoras', 'pitagoras'], ['Platão', '']];
  return {html: passos(S.map(([n, l]) => [n, '', l]), 'cadeia'), leg: 'A *prisca theologia* de Ficino: uma única sabedoria transmitida de mestre a mestre até Platão, e harmonizada com o cristianismo.'};
};

D.ritos = () => ({html: passos([
  ['Pequenos Mistérios', 'na primavera, em Agras'],
  ['Purificação no mar', 'no mês de Boedrômion'],
  ['Procissão', 'de Atenas a Elêusis pela Via Sagrada'],
  ['Jejum e *kykeon*', 'bebida de cevada e poejo'],
  ['Noite no Telestério', 'o hierofante mostra \"as coisas sagradas\"'],
  ['Epoptēs', 'no ano seguinte: \"aquele que viu\"']
]), leg: 'Os passos da iniciação eleusina, tal como as fontes os deixam entrever. O que se via no Telestério continua desconhecido.'});

D.hiponio = () => {
  let o = arrowDef + `<rect x="10" y="10" width="460" height="230" rx="12" fill="var(--tint)" stroke="var(--rule)"/>`;
  o += `<path d="M40 200 C 120 200, 140 120, 210 120 S 330 80, 420 70" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 5" marker-end="url(#seta)"/>`;
  o += `<ellipse cx="150" cy="70" rx="44" ry="18" fill="var(--soft)" fill-opacity=".35" stroke="var(--soft)"/><path d="M196 62l4 -28l4 28z" fill="var(--bg)" stroke="var(--ink)"/>${T(150, 40, 'a primeira fonte', {s: 13, w: 700})}${T(200, 24, 'cipreste branco', {s: 11, c: 'var(--soft)', i: 1})}${T(150, 104, 'não se aproximar', {s: 12, c: 'var(--rub)', i: 1})}`;
  o += `<ellipse cx="400" cy="160" rx="54" ry="24" fill="var(--gold)" fill-opacity=".35" stroke="var(--gold)"/>${T(400, 160, 'Mnemósine', {s: 14, w: 700, b: 1})}${T(400, 204, 'água fria da memória', {s: 12, c: 'var(--soft)', i: 1})}`;
  o += `<circle cx="352" cy="118" r="7" fill="var(--ink)"/><circle cx="448" cy="118" r="7" fill="var(--ink)"/>${T(400, 122, 'guardiões', {s: 11, c: 'var(--soft)'})}`;
  o += `<circle cx="40" cy="200" r="8" fill="var(--rub)"/>${T(56, 228, 'a alma chega à casa de Hades', {s: 12, a: 'start', c: 'var(--soft)', i: 1})}`;
  return {html: svg(480, 250, 'O caminho da alma na lâmina de Hipônio', o), leg: 'Esquema das instruções da lâmina: evitar a primeira fonte, seguir até a água do lago de Mnemósine e dizer aos guardiões: \"Sou filho da Terra e do Céu estrelado\".'};
};

D.axioma = () => {
  let o = arrowDef;
  const pos = [[60, 1], [170, 2], [290, 3], [410, 1]];
  pos.forEach(([x, n], k) => {
    for (let i = 0; i < n; i++) o += `<circle cx="${x + (i - (n - 1) / 2) * 26}" cy="70" r="10" fill="${k === 3 ? 'var(--rub)' : 'var(--gold)'}"/>`;
    o += T(x, 118, ['um', 'torna-se dois', 'dois torna-se três', 'o um como quarto'][k], {s: 14, i: 1});
    if (k < 3) o += `<line x1="${x + 40}" y1="70" x2="${pos[k + 1][0] - 44}" y2="70" stroke="var(--rub)" stroke-width="1.6" marker-end="url(#seta)"/>`;
  });
  return {html: svg(480, 140, 'O axioma de Maria', o), leg: '\"Um torna-se dois, dois torna-se três, e do terceiro vem o um como o quarto\", fórmula que fontes posteriores atribuem a Maria.'};
};

D.alambique = () => {
  let o = `<rect x="150" y="270" width="140" height="70" rx="6" fill="var(--tint)" stroke="var(--ink)"/>${T(220, 310, 'fornalha', {s: 13, c: 'var(--soft)', i: 1})}`;
  o += `<path d="M180 270 C 160 230, 170 190, 205 180 L235 180 C 270 190, 280 230, 260 270 Z" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5"/>${T(220, 238, 'vaso', {s: 13})}`;
  o += `<path d="M195 180 C 190 130, 250 130, 245 180" fill="var(--gold)" fill-opacity=".25" stroke="var(--ink)" stroke-width="1.5"/>${T(220, 120, 'cabeça (ambix)', {s: 13})}`;
  [[-1, 60], [0, 0], [1, 60]].forEach(([d], k) => {
    const sx = 220 + (k - 1) * 22, ex = 220 + (k - 1) * 150, ey = k === 1 ? 70 : 200;
    o += `<path d="M${sx} 150 L${ex} ${ey}" stroke="var(--ink)" stroke-width="2"/><path d="M${ex - 18} ${ey} q18 -30 36 0 v40 h-36z" fill="var(--bg)" stroke="var(--rub)" stroke-width="1.4"/>`;
  });
  o += T(220, 30, 'tribikos: três bicos', {s: 15, w: 700}) + T(70, 268, 'recipientes', {s: 12, c: 'var(--rub)', i: 1});
  return {html: svg(440, 350, 'O tribikos de Maria, esquema', o), leg: 'Esquema do *tribikos*: o vapor sobe do vaso aquecido, condensa na cabeça e escorre por três bicos para os recipientes.'};
};

D.corpus = () => {
  const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII'];
  const nota = {I: 'Poimandres: a visão da criação', XIII: 'o renascimento de Tat', XVI: 'ao rei Amon: o poder da língua egípcia'};
  return {html: `<div class="tratados">${roman.map(r => `<span class="${r === 'XV' ? 'falta' : nota[r] ? 'dest' : ''}" title="${r === 'XV' ? 'Não existe tratado XV' : nota[r] || ''}">${r}${nota[r] ? `<small>${nota[r]}</small>` : ''}</span>`).join('')}</div>`,
    leg: 'Os 17 tratados do Corpus Hermeticum. A numeração vai de I a XVIII, mas não há tratado XV: o número ficou vago depois que editores retiraram um texto que lhe tinham atribuído.'};
};

D.monas = () => {
  const P = [['lua', 'Lua'], ['sol', 'Sol'], ['quatro-elementos', 'cruz dos elementos'], ['aries', 'Áries']];
  let o = '';
  P.forEach(([id, n], k) => { const x = 50 + k * 92; o += `<circle cx="${x}" cy="70" r="34" fill="var(--tint)" stroke="var(--rule)"/>${U(id === 'quatro-elementos' ? 'terra' : id, x, 70, 40, 'var(--ink)')}${T(x, 128, n, {s: 13})}${k < 3 ? T(x + 46, 74, '+', {s: 20, c: 'var(--soft)'}) : ''}`; });
  o += T(410, 74, '=', {s: 22, c: 'var(--soft)'}) + `<circle cx="470" cy="70" r="46" fill="var(--bg)" stroke="var(--rub)" stroke-width="1.5"/>${U('monada', 470, 70, 64, 'var(--rub)')}${T(470, 138, 'Mônada', {s: 14, w: 700, c: 'var(--rub)'})}`;
  return {html: svg(530, 150, 'A composição da Mônada hieroglífica', o.replace(U('terra', 234, 70, 40, 'var(--ink)'), `<g stroke="var(--ink)" stroke-width="1.6"><line x1="234" y1="46" x2="234" y2="94"/><line x1="210" y1="70" x2="258" y2="70"/></g>`)),
    leg: 'Os elementos que Dee combina num só sinal: o crescente da Lua, o círculo do Sol, a cruz dos elementos e o sinal de Áries.'};
};

D.tabua = () => {
  const P = [['sol', 'Seu pai é o Sol', 0], ['lua', 'sua mãe é a Lua', 90], ['ar', 'o vento o carregou', 180], ['terra', 'a terra é sua ama', 270]];
  let o = `<circle cx="240" cy="170" r="110" fill="none" stroke="var(--rule)" stroke-dasharray="4 6"/><circle cx="240" cy="170" r="40" fill="var(--gold)" fill-opacity=".2" stroke="var(--gold)"/>${T(240, 164, 'uma só', {s: 14, w: 700})}${T(240, 182, 'coisa', {s: 14, w: 700})}`;
  P.forEach(([id, n, a]) => { const [x, y] = pt(240, 170, 110, a); o += `<circle cx="${f(x)}" cy="${f(y)}" r="28" fill="var(--bg)" stroke="var(--ink)"/>${U(id, x, y, 34, 'var(--rub)')}${T(x + (a === 90 ? 36 : a === 270 ? -36 : 0), y + (a === 0 ? -40 : a === 180 ? 48 : 5), n, {s: 13, a: a === 90 ? 'start' : a === 270 ? 'end' : 'middle', i: 1})}`; });
  return {html: svg(480, 340, 'A genealogia da coisa única na Tábua de Esmeralda', o), leg: 'A \"coisa única\" da Tábua e seus pais, nas palavras do próprio texto.'};
};

D.almas = () => {
  let o = `<line x1="20" y1="90" x2="460" y2="90" stroke="var(--gold)" stroke-dasharray="6 5"/>${T(470, 84, 'inteligível', {s: 12, a: 'end', c: 'var(--gold)', i: 1})}${T(470, 108, 'corpo', {s: 12, a: 'end', c: 'var(--soft)', i: 1})}`;
  o += `<rect x="40" y="110" width="160" height="110" rx="10" fill="var(--tint)" stroke="var(--rule)"/><rect x="280" y="110" width="160" height="110" rx="10" fill="var(--tint)" stroke="var(--rule)"/>`;
  o += `<ellipse cx="120" cy="90" rx="30" ry="46" fill="var(--gold)" fill-opacity=".25" stroke="var(--ink)"/><line x1="90" y1="90" x2="150" y2="90" stroke="var(--rub)" stroke-width="1.5"/>`;
  o += `<ellipse cx="360" cy="160" rx="30" ry="46" fill="var(--gold)" fill-opacity=".25" stroke="var(--ink)"/>`;
  o += T(120, 30, 'Plotino', {s: 17, w: 700}) + T(120, 248, 'uma parte da alma', {s: 13, c: 'var(--soft)', i: 1}) + T(120, 266, 'nunca deixa o inteligível', {s: 13, c: 'var(--soft)', i: 1});
  o += T(360, 30, 'Jâmblico', {s: 17, w: 700}) + T(360, 248, 'a alma desce inteira:', {s: 13, c: 'var(--soft)', i: 1}) + T(360, 266, 'precisa dos ritos para subir', {s: 13, c: 'var(--soft)', i: 1});
  return {html: svg(480, 280, 'A alma segundo Plotino e segundo Jâmblico', o), leg: 'A divergência que fundou a teurgia: se a alma inteira desceu ao corpo, a razão sozinha não basta para elevá-la.'};
};

D.alquimiaFases = () => ({html: passos([
  ['Alexandria', 'séc. I–IV: pseudo-Demócrito, Maria, Zósimo', 'zosimo'],
  ['Mundo islâmico', 'séc. IX–X: Jabir, al-Razi; enxofre e mercúrio'],
  ['Europa latina', '1144: tradução de Roberto de Chester; *Summa perfectionis*'],
  ['Paracelso', 'séc. XVI: o sal e a medicina', 'paracelso']
]), leg: 'As três grandes fases da alquimia e sua virada médica.'});

D.livroLinhagem = () => ({html: passos([
  ['Textos das Pirâmides', 'c. 2350 a.C., gravados nas pirâmides reais', 'heka'],
  ['Textos dos Sarcófagos', 'pintados nos caixões do Médio Império'],
  ['Livro dos Mortos', 'c. 1550 a.C. em diante, em rolos de papiro'],
  ['Numeração de Lepsius', '1842: as fórmulas recebem números']
]), leg: 'De uma literatura real a rolos encomendados por particulares.'});

D.talisma = () => ({html: passos([
  ['O astro', 'um planeta ou decano com sua força'],
  ['O momento', 'uma configuração celeste favorável'],
  ['A matéria', 'metal, pedra, cor e perfume correspondentes'],
  ['O talismã', '\"espírito sobre corpo\"']
]), leg: 'A lógica do talismã segundo o Picatrix: a influência do astro aprisionada numa matéria preparada.'});

D.anastasi = () => {
  const C = [240, 130], cid = [['Londres', -150, -70], ['Paris', 150, -70], ['Leiden', -150, 70], ['Berlim', 150, 70]];
  let o = arrowDef + `<circle cx="${C[0]}" cy="${C[1]}" r="44" fill="var(--gold)" fill-opacity=".25" stroke="var(--gold)"/>${T(C[0], C[1] - 6, 'Tebas', {s: 16, w: 700})}${T(C[0], C[1] + 14, 'c. 1820', {s: 12, c: 'var(--soft)'})}`;
  cid.forEach(([n, dx, dy]) => { o += `<line x1="${C[0] + dx * .32}" y1="${C[1] + dy * .62}" x2="${C[0] + dx * .78}" y2="${C[1] + dy * .78}" stroke="var(--rub)" stroke-width="1.5" marker-end="url(#seta)"/><rect x="${C[0] + dx - 50}" y="${C[1] + dy - 18}" width="100" height="36" rx="6" fill="var(--tint)" stroke="var(--ink)"/>${T(C[0] + dx, C[1] + dy, n, {s: 15, b: 1})}`; });
  return {html: svg(480, 260, 'A dispersão da coleção Anastasi', o), leg: 'Os papiros comprados por Giovanni Anastasi em Tebas foram repartidos entre museus europeus.'};
};

/* ───── Diagramas para os artigos da expansão. Um diagrama de artigo que ainda não existe simplesmente não aparece. ───── */

/* Árvore das sefirot em coordenadas de grade (coluna 0 = esquerda, 2 = direita), como em index.html */
const SEF = [['Keter', 1, 0], ['Chokhmah', 2, .6], ['Binah', 0, .6], ['Chesed', 2, 1.6], ['Gevurah', 0, 1.6], ['Tiferet', 1, 2.1], ['Netzach', 2, 3.1], ['Hod', 0, 3.1], ['Yesod', 1, 3.6], ['Malkhut', 1, 4.6]];
const CAM = [[0, 1], [0, 2], [0, 5], [1, 2], [1, 5], [1, 3], [2, 5], [2, 4], [3, 4], [3, 5], [3, 6], [4, 5], [4, 7], [5, 6], [5, 8], [5, 7], [6, 7], [6, 8], [6, 9], [7, 8], [7, 9], [8, 9]];
const arvore = (X0, Y0, dx, dy, cor, r = 17) => {
  const P = SEF.map(([, c, l]) => [X0 + c * dx, Y0 + l * dy]);
  return {P, svg: CAM.map(([a, b]) => `<line x1="${f(P[a][0])}" y1="${f(P[a][1])}" x2="${f(P[b][0])}" y2="${f(P[b][1])}" stroke="var(--rule)" stroke-width="3"/>`).join('') + P.map(([x, y], k) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${cor ? cor(k) : 'var(--bg)'}" stroke="var(--ink)" stroke-width="1.4"/>`).join('')};
};

D.hierarquiaCeleste = () => {
  const H = [['Primeira hierarquia', 'a mais próxima de Deus', [['Serafins', 'seraphim'], ['Querubins', 'cherubim'], ['Tronos', 'thronoi']]],
    ['Segunda hierarquia', '', [['Dominações', 'kyriotētes'], ['Virtudes', 'dynameis'], ['Potestades', 'exousiai']]],
    ['Terceira hierarquia', 'a mais próxima dos homens', [['Principados', 'archai'], ['Arcanjos', 'archangeloi'], ['Anjos', 'angeloi']]]];
  let o = arrowDef;
  H.forEach(([n, s, L], k) => {
    const y = 20 + k * 118, op = (.32 - k * .09).toFixed(2);
    o += `<rect x="40" y="${y}" width="420" height="104" rx="12" fill="var(--gold)" fill-opacity="${op}" stroke="var(--gold)"/>${T(56, y + 22, n, {s: 14, a: 'start', w: 700, c: 'var(--rub)'})}${s ? T(444, y + 22, s, {s: 12, a: 'end', c: 'var(--soft)', i: 1}) : ''}`;
    L.forEach(([pt_, gr], j) => { const x = 110 + j * 140; o += `<circle cx="${x}" cy="${y + 52}" r="7" fill="var(--bg)" stroke="var(--ink)"/>${T(x, y + 78, pt_, {s: 16, w: 700})}${T(x, y + 95, gr, {s: 12, c: 'var(--soft)', i: 1})}`; });
  });
  o += `<path d="M20 30L20 350" stroke="var(--rub)" stroke-width="1.6" marker-end="url(#seta)"/>${T(14, 190, 'a luz desce de ordem em ordem', {s: 12, c: 'var(--rub)', i: 1}).replace('<text ', '<text transform="rotate(-90 14 190)" ')}`;
  o += T(250, 384, 'cada ordem purifica, ilumina e aperfeiçoa a seguinte', {s: 13, c: 'var(--soft)', i: 1});
  return {html: svg(480, 396, 'As nove ordens angélicas do Pseudo-Dionísio em três hierarquias', o),
    leg: 'As nove ordens da *Hierarquia celeste* do Pseudo-Dionísio, em três tríades, com os nomes gregos. Cada ordem recebe a luz divina da que está acima e a transmite à que está abaixo, pelas três operações da hierarquia: purificação, iluminação e perfeição. Gregório Magno conhecia outra ordem; foi a de Dionísio que a teologia latina consagrou.'};
};

D.procloTriade = () => {
  const C0 = [240, 150], R0 = 92, V = [['permanência', 'monē', 0], ['procissão', 'proodos', 120], ['conversão', 'epistrophē', 240]];
  let o = arrowDef + `<circle cx="${C0[0]}" cy="${C0[1]}" r="${R0}" fill="none" stroke="var(--rule)" stroke-dasharray="4 6"/>`;
  V.forEach(([n, g, a], k) => {
    const [x, y] = pt(C0[0], C0[1], R0, a), [x1, y1] = pt(C0[0], C0[1], R0, a + 22), [x2, y2] = pt(C0[0], C0[1], R0, a + 98);
    o += `<path d="M${f(x1)} ${f(y1)}A${R0} ${R0} 0 0 1 ${f(x2)} ${f(y2)}" fill="none" stroke="var(--rub)" stroke-width="1.8" marker-end="url(#seta)"/>`;
    o += `<circle cx="${f(x)}" cy="${f(y)}" r="20" fill="var(--bg)" stroke="var(--gold)" stroke-width="1.6"/>${T(x, y, k + 1, {s: 15, w: 700, b: 1, c: 'var(--gold)'})}`;
    const dy = a === 0 ? -48 : 44, dx = a === 0 ? 0 : a === 120 ? 34 : -34;
    o += T(x + dx, y + dy, n, {s: 16, w: 700, a: a === 0 ? 'middle' : a === 120 ? 'start' : 'end'}) + T(x + dx, y + dy + 18, g, {s: 13, c: 'var(--soft)', i: 1, a: a === 0 ? 'middle' : a === 120 ? 'start' : 'end'});
  });
  o += T(C0[0], C0[1] - 6, 'todo efeito', {s: 13, c: 'var(--soft)', i: 1}) + T(C0[0], C0[1] + 12, 'e sua causa', {s: 13, c: 'var(--soft)', i: 1});
  return {html: svg(480, 330, 'A tríade de Proclo: permanência, procissão e conversão', o),
    leg: '\"Todo efeito permanece em sua causa, procede dela e se converte a ela\" (*Elementos de teologia*, proposição 35). O ciclo vale para cada nível da realidade: o que é produzido nunca se separa por inteiro de sua origem e deseja voltar a ela.'};
};

D.procloNiveis = () => ({html: cascata([['O Uno', 'além do ser'], ['Hênadas', 'os deuses: unidades acima do ser'], ['Intelecto', 'ser · vida · intelecto'], ['Alma', 'move-se no tempo'], ['Corpo', 'a natureza e o mundo visível']], 'A escala de Proclo, do Uno aos corpos', 'procissão', 'conversão'),
  leg: 'Os níveis do real nos *Elementos de teologia*: acima dos corpos, a alma; acima das almas, o intelecto; acima de tudo, o Uno (proposição 20). Proclo põe entre o Uno e o ser as hênadas, que identifica com os deuses, e desdobra o Intelecto na tríade ser, vida e intelecto.'});

D.tzimtzum = () => ({html: passos([
  ['Ein Sof', 'o infinito, que tudo preenche'],
  ['Tzimtzum', 'a contração: Deus se retira e abre um espaço vazio'],
  ['Kav', 'um raio de luz penetra o vazio, onde ficou um resíduo, o *reshimu*'],
  ['Adam Kadmon', 'o Homem Primordial, primeira configuração da luz'],
  ['Quebra dos vasos', '*shevirat ha-kelim*: os vasos não suportam a luz, e centelhas caem entre as cascas, as *qelipot*'],
  ['Tikkun', 'a reparação: a luz se reordena em *partzufim*, e os atos humanos elevam as centelhas']
]), leg: 'O drama cósmico de Isaac Luria (1534–1572), ensinado em Safed e registrado por seu discípulo Hayyim Vital no *Etz Hayyim* (Árvore da Vida).'});

D.partzufim = () => {
  const GR = [['Arikh Anpin', 'o Longo de Face', [0], 'var(--gold)'], ['Abba', 'o Pai', [1], 'var(--rub)'], ['Imma', 'a Mãe', [2], 'var(--lapis)'], ['Ze\'ir Anpin', 'o Curto de Face', [3, 4, 5, 6, 7, 8], 'var(--verde)'], ['Nukva', 'a Feminina, sua parceira', [9], 'var(--soft)']];
  const corDe = k => GR.find(g => g[2].includes(k))[3];
  const A = arvore(40, 34, 70, 80, corDe, 15);
  let o = A.svg + A.P.map(([x, y], k) => T(x, y + 30, SEF[k][0], {s: 11, c: 'var(--soft)'})).join('');
  GR.forEach(([n, s, ks, c], k) => { const y = 46 + k * 74; o += `<rect x="250" y="${y - 22}" width="214" height="58" rx="8" fill="var(--tint)" stroke="${c}" stroke-width="1.6"/><circle cx="268" cy="${y - 2}" r="7" fill="${c}"/>${T(282, y + 3, n, {s: 17, a: 'start', w: 700})}${T(262, y + 24, `${s} · ${ks.length > 1 ? 'Chesed a Yesod' : SEF[ks[0]][0]}`, {s: 12, a: 'start', c: 'var(--soft)', i: 1})}`; });
  return {html: svg(480, 420, 'Os cinco partzufim da Cabala luriana e as sefirot que reúnem', o),
    leg: 'Na reparação luriana, as sefirot se reorganizam em \"faces\" (*partzufim*): Arikh Anpin em Keter, Abba em Chokhmah, Imma em Binah, Ze\'ir Anpin nas seis sefirot de Chesed a Yesod, e Nukva em Malkhut. A união de Ze\'ir Anpin e Nukva é o tema central do *tikkun*.'};
};

D.quatroMundos = () => {
  const M = [['Atzilut', 'emanação', 'o mundo das próprias sefirot', 'var(--gold)'], ['Beriah', 'criação', 'o Trono e as inteligências mais altas', 'var(--rub)'], ['Yetzirah', 'formação', 'o mundo dos anjos', 'var(--lapis)'], ['Assiah', 'ação', 'o mundo do fazer, até a matéria', 'var(--ink)']];
  let o = '';
  M.forEach(([n, t, s, c], k) => { const y = 18 + k * 74; o += `<rect x="20" y="${y}" width="440" height="62" rx="10" fill="var(--tint)" stroke="${c}" stroke-width="1.6"/><rect x="20" y="${y}" width="8" height="62" rx="3" fill="${c}"/>${T(44, y + 27, n, {s: 19, a: 'start', w: 700})}${T(150, y + 27, t, {s: 15, a: 'start', c, w: 700})}${T(44, y + 48, s, {s: 13, a: 'start', c: 'var(--soft)', i: 1})}`; });
  o += T(240, 334, 'Isaías 43,7: \"eu o criei (*barati*), eu o formei (*yetzartiv*), eu o fiz (*asitiv*)\"'.replace(/\*([^*]+)\*/g, '<tspan font-style="italic">$1</tspan>'), {s: 12.5, c: 'var(--soft)'});
  return {html: svg(480, 346, 'Os quatro mundos da Cabala', o),
    leg: 'Os quatro mundos, do mais alto ao mais baixo. Os nomes dos três últimos vêm dos verbos de Isaías 43,7. A doutrina se formou na Cabala medieval e se tornou a moldura da cosmologia luriana: cada mundo repete, em grau menor, a estrutura das dez sefirot.'};
};

D.gdGraus = () => {
  const G = {9: ['1°=10°', 'Zelator', 'Terra'], 8: ['2°=9°', 'Theoricus', 'Ar'], 7: ['3°=8°', 'Practicus', 'Água'], 6: ['4°=7°', 'Philosophus', 'Fogo'], 5: ['5°=6°', 'Adeptus Minor'], 4: ['6°=5°', 'Adeptus Major'], 3: ['7°=4°', 'Adeptus Exemptus'], 2: ['8°=3°', 'Magister Templi'], 1: ['9°=2°', 'Magus'], 0: ['10°=1°', 'Ipsissimus']};
  const ordem = k => k >= 6 ? 'var(--ink)' : k >= 3 ? 'var(--rub)' : 'var(--gold)';
  const A = arvore(190, 34, 90, 76, k => ordem(k), 13), Tb = (...a) => T(...a).replace('<text ', '<text style="paint-order:stroke;stroke:var(--bg);stroke-width:5px;stroke-linejoin:round" ');
  let o = A.svg;
  A.P.forEach(([x, y], k) => { const [g, n, e] = G[k], dir = SEF[k][1] === 0 ? -1 : 1, ax = x + dir * 22; o += Tb(ax, y - 2, `${g} ${n}`, {s: 13, a: dir < 0 ? 'end' : 'start', w: 700}) + Tb(ax, y + 14, `${SEF[k][0]}${e ? ' · ' + e : ''}`, {s: 11, a: dir < 0 ? 'end' : 'start', c: 'var(--soft)', i: 1}); });
  const [mx, my] = A.P[9];
  o += `<rect x="${mx - 40}" y="${my + 30}" width="80" height="26" rx="13" fill="var(--bg)" stroke="var(--ink)" stroke-dasharray="3 3"/>${T(mx, my + 47, '0°=0° Neófito', {s: 11.5})}`;
  [['Terceira Ordem', 'var(--gold)', 26, 92], ['Segunda Ordem', 'var(--rub)', 146, 204], ['Primeira Ordem', 'var(--ink)', 258, 440]].forEach(([n, c, y1, y2]) => { o += `<line x1="548" y1="${y1}" x2="548" y2="${y2}" stroke="${c}" stroke-width="3"/>${T(562, (y1 + y2) / 2, n, {s: 12, c, w: 700}).replace('<text ', `<text transform="rotate(90 562 ${(y1 + y2) / 2})" `)}`; });
  return {html: svg(580, 470, 'Os graus da Ordem Hermética da Aurora Dourada na Árvore da Vida', o),
    leg: 'Os graus da Golden Dawn sobem a Árvore da Vida: no grau 1°=10° o iniciado \"está\" em Malkhut, a décima sefirá, e assim por diante. Os quatro primeiros graus correspondem aos elementos. A Segunda Ordem (*Rosae Rubeae et Aureae Crucis*) começava em Adeptus Minor; os graus da Terceira Ordem eram, em teoria, reservados aos \"Chefes Secretos\".'};
};

D.taro = () => {
  const MA = [['0', 'O Louco'], ['I', 'O Mago'], ['II', 'A Papisa'], ['III', 'A Imperatriz'], ['IV', 'O Imperador'], ['V', 'O Papa'], ['VI', 'O Enamorado'], ['VII', 'O Carro'], ['VIII', 'A Justiça'], ['IX', 'O Eremita'], ['X', 'A Roda da Fortuna'], ['XI', 'A Força'], ['XII', 'O Enforcado'], ['XIII', 'sem nome (a Morte)'], ['XIIII', 'A Temperança'], ['XV', 'O Diabo'], ['XVI', 'A Casa de Deus'], ['XVII', 'A Estrela'], ['XVIII', 'A Lua'], ['XIX', 'O Sol'], ['XX', 'O Julgamento'], ['XXI', 'O Mundo']];
  const sy = id => window.SIMBOLOS ? SIMBOLOS.svg(id) : '';
  return {html: `<div class="taro"><div><h4>22 trunfos (arcanos maiores)</h4><div class="taro-maiores">${MA.map(([n, t]) => `<span><b>${n}</b>${t}</span>`).join('')}</div></div>
    <div><h4>56 cartas de naipe (arcanos menores)</h4><div class="taro-naipes">${[['copas', 'Copas'], ['espadas', 'Espadas'], ['paus', 'Paus'], ['ouros', 'Ouros']].map(([id, n]) => `<div>${sy(id)}<span><b>${n}</b>ás a dez, valete, cavaleiro, rainha e rei</span></div>`).join('')}</div></div></div>`,
    leg: 'Os 78 arcanos no padrão do Tarô de Marselha: 22 trunfos e quatro naipes de 14 cartas. O Louco não tem número, e o XIII não tem nome. O baralho nasceu como jogo nas cortes do norte da Itália no século XV; a leitura esotérica começa com Court de Gébelin (1781), e Eliphas Lévi associou os 22 trunfos às 22 letras hebraicas.'};
};

D.trigramas = () => {
  const TG = [['Qian', 'céu', [1, 1, 1]], ['Dui', 'lago', [1, 1, 0]], ['Li', 'fogo', [1, 0, 1]], ['Zhen', 'trovão', [1, 0, 0]], ['Xun', 'vento', [0, 1, 1]], ['Kan', 'água', [0, 1, 0]], ['Gen', 'montanha', [0, 0, 1]], ['Kun', 'terra', [0, 0, 0]]];
  let o = '';
  TG.forEach(([n, s, L], k) => {
    const cx = 62 + (k % 4) * 118, y0 = 30 + Math.floor(k / 4) * 150;
    L.forEach((b, i) => { const y = y0 + 64 - i * 22; o += b ? `<rect x="${cx - 36}" y="${y}" width="72" height="11" fill="var(--ink)"/>` : `<rect x="${cx - 36}" y="${y}" width="31" height="11" fill="var(--ink)"/><rect x="${cx + 5}" y="${y}" width="31" height="11" fill="var(--ink)"/>`; });
    o += T(cx, y0 + 102, n, {s: 16, w: 700}) + T(cx, y0 + 120, s, {s: 13, c: 'var(--soft)', i: 1});
  });
  return {html: svg(480, 330, 'Os oito trigramas do Yijing', o),
    leg: 'Os oito trigramas na sequência atribuída a Fu Xi, que Leibniz comparou à sua aritmética binária em 1703. Cada um dos 64 hexagramas do *Yijing* sobrepõe dois trigramas (8 × 8 = 64). As linhas se leem de baixo para cima; a inteira é *yang*, a partida, *yin*.'};
};

D.gematria = () => {
  const L = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ', 'ק', 'ר', 'ש', 'ת'];
  const v = k => k < 9 ? k + 1 : k < 18 ? (k - 8) * 10 : (k - 17) * 100;
  return {html: `<div class="gem" dir="rtl" lang="he">${L.map((l, k) => `<span class="${k >= 9 && k < 18 ? 'd' : ''}"><i>${l}</i><b dir="ltr">${v(k)}</b></span>`).join('')}</div><p class="gem-ex"><span lang="he" dir="rtl">חי</span> = ח (8) + י (10) = <b>18</b> · <em>ḥai</em>, \"vivo\"</p>`,
    leg: 'O valor numérico das 22 letras hebraicas: unidades, dezenas e centenas. A gematria compara palavras cuja soma coincide; o exemplo mais popular é *ḥai*, \"vivo\", que vale 18. O grego fazia o mesmo com a isopsefia.'};
};

D.vesica = () => {
  const r = 110, c1 = [185, 150], c2 = [295, 150], h = r * Math.sqrt(3) / 2;
  let o = `<path d="M240 ${f(150 - h)}A${r} ${r} 0 0 1 240 ${f(150 + h)}A${r} ${r} 0 0 1 240 ${f(150 - h)}Z" fill="var(--gold)" fill-opacity=".25"/>`;
  o += `<circle cx="${c1[0]}" cy="150" r="${r}" fill="none" stroke="var(--ink)" stroke-width="1.5"/><circle cx="${c2[0]}" cy="150" r="${r}" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`;
  o += `<path d="M${c1[0]} 150L${c2[0]} 150L240 ${f(150 - h)}Z" fill="none" stroke="var(--rub)" stroke-width="1.6"/><path d="M${c1[0]} 150L${c2[0]} 150L240 ${f(150 + h)}Z" fill="none" stroke="var(--rub)" stroke-width="1" stroke-dasharray="4 4"/>`;
  o += `<line x1="240" y1="${f(150 - h)}" x2="240" y2="${f(150 + h)}" stroke="var(--gold)" stroke-width="2"/>`;
  [c1, c2].forEach(([x]) => { o += `<circle cx="${x}" cy="150" r="4" fill="var(--ink)"/>`; });
  o += T(240, 168, 'r', {s: 14, c: 'var(--rub)', i: 1}) + T(252, 70, 'r√3', {s: 14, c: 'var(--gold)', a: 'start', w: 700});
  return {html: svg(480, 300, 'A vesica piscis e o triângulo equilátero de Euclides', o),
    leg: 'Dois círculos de mesmo raio, cada um passando pelo centro do outro: é a construção com que Euclides abre os *Elementos* (livro I, proposição 1) para traçar um triângulo equilátero. A amêndoa central, a *vesica piscis*, tem altura igual à largura vezes √3.'};
};

D.templarios = () => ({html: passos([
  ['c. 1120', 'Hugo de Payens e companheiros se instalam em Jerusalém'],
  ['1129', 'o Concílio de Troyes aprova a Regra'],
  ['1307', '13 de outubro: prisões na França por ordem de Filipe IV'],
  ['1312', 'Clemente V suprime a Ordem pela bula *Vox in excelso*'],
  ['1314', 'Jacques de Molay morre na fogueira em Paris'],
  ['séc. XVIII', 'lendas maçônicas de uma herança templária']
]), leg: 'Da fundação à supressão. O último passo já não é história da Ordem, mas da sua lenda, nascida quatro séculos depois.'});

D.manifestos = () => ({html: passos([
  ['1614', '*Fama Fraternitatis*, impressa em Kassel'],
  ['1615', '*Confessio Fraternitatis*, também em Kassel'],
  ['1616', '*Núpcias químicas de Christian Rosenkreutz*, em Estrasburgo']
]), leg: 'Os três textos que lançaram a lenda rosa-cruz. Johann Valentin Andreae reconheceu, na autobiografia, a autoria das *Núpcias químicas*; a dos outros dois continua discutida.'});

D.lemegeton = () => ({html: passos([
  ['Ars Goetia', 'os 72 espíritos e seus selos'],
  ['Ars Theurgia-Goetia', 'espíritos dos pontos cardeais'],
  ['Ars Paulina', 'anjos das horas e dos signos'],
  ['Ars Almadel', 'a tábua de cera e os anjos das alturas'],
  ['Ars Notoria', 'orações para obter saber e memória']
]), leg: 'As cinco partes da *Lemegeton*, ou *Chave Menor de Salomão*, como aparecem em manuscritos ingleses do século XVII da coleção Sloane, na British Library.'});

D.grausMaconicos = () => ({html: passos([
  ['Aprendiz', 'primeiro grau'],
  ['Companheiro', 'segundo grau'],
  ['Mestre', 'terceiro grau: a lenda de Hiram']
], 'cadeia'), leg: 'Os três graus simbólicos da Maçonaria especulativa. A lenda de Hiram, encenada no terceiro grau, aparece impressa pela primeira vez em *Masonry Dissected*, de Samuel Prichard (1730).'});

D.atalanta = () => ({html: passos([
  ['Gravura', 'o emblema, gravado por Matthäus Merian'],
  ['Epigrama', 'versos latinos, com versão alemã'],
  ['Fuga', 'cânone a três vozes: Atalanta, Hipômenes e a maçã'],
  ['Discurso', 'comentário em prosa sobre o sentido alquímico']
]), leg: 'Cada um dos 50 emblemas da *Atalanta fugiens* (Oppenheim, 1617), de Michael Maier, reúne quatro partes: para ver, ler, ouvir e meditar.'});

window.DIAGRAMAS = D;
/* Quais diagramas cada artigo mostra, na ordem */
window.DIAGRAMAS_ARTIGO = {
  'quatro-elementos': ['elementos'], 'alquimia': ['alquimiaFases', 'obra'], 'pedra-filosofal': ['obra'], 'paracelso': ['tria'],
  'neoplatonismo': ['emanacao'], 'plotino': ['emanacao'], 'jamblico': ['almas'], 'oraculos-caldeus': ['caldeus'],
  'gnosticismo': ['pleroma'], 'hermetismo': ['esferas'], 'corpus-hermeticum': ['corpus', 'esferas'],
  'mitraismo': ['graus'], 'pitagorismo': ['monocordio'], 'pitagoras': ['monocordio'], 'pentagrama': ['aureo'],
  'sefer-yetzirah': ['letras'], 'decanos': ['decanos'], 'astrologia': ['regentes'], 'sete-planetas': ['horas'],
  'abraxas': ['abraxas'], 'agrippa': ['mundos', 'kamea'], 'marsilio-ficino': ['prisca'], 'hermes-trismegisto': ['prisca'],
  'misterios-eleusis': ['ritos'], 'orfismo': ['hiponio'], 'maria-judia': ['axioma', 'alambique'], 'zosimo': ['alambique'],
  'john-dee': ['monas'], 'tabua-esmeralda': ['tabua'], 'livro-dos-mortos': ['livroLinhagem'], 'picatrix': ['talisma'],
  'papiros-magicos': ['anastasi'], 'cabala': [], 'arvore-da-vida': ['quatroMundos'],
  /* artigos da expansão (dev/reservas.json): só aparecem quando o artigo existir */
  'pseudo-dionisio': ['hierarquiaCeleste'], 'proclo': ['procloTriade', 'procloNiveis'], 'teurgia': ['almas'],
  'cabala-luriana': ['tzimtzum', 'partzufim', 'quatroMundos'], 'golden-dawn': ['gdGraus'],
  'monada-hieroglifica': ['monas'], 'tria-prima': ['tria'], 'taro': ['taro'], 'i-ching': ['trigramas'],
  'gematria': ['gematria', 'abraxas'], 'vesica-piscis': ['vesica'], 'templarios': ['templarios'],
  'rosacrucianismo': ['manifestos'], 'fama-fraternitatis': ['manifestos'], 'lemegeton': ['lemegeton'],
  'maconaria': ['grausMaconicos'], 'atalanta-fugiens': ['atalanta']
};
})();
