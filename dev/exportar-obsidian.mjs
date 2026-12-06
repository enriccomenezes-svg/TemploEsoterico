/* Exporta todo o conteúdo do Templo Esotérico para um cofre do Obsidian (artigos, dados, diagramas, figuras, instrumentos e mapas de consulta).
   Uso: node dev/exportar-obsidian.mjs "C:/caminho/do/cofre"
   Gera a pasta "Templo Esotérico" dentro do cofre: uma nota por artigo, mapas de categoria,
   linha do tempo, lugares, genealogia, comparador, biblioteca, símbolos, gravuras e quiz.
   Lê os mesmos arquivos que o site carrega (artigos.js, recursos/dados.js, conteudo/*.js).
   Notas geradas são sobrescritas a cada execução: anotações pessoais devem ficar fora da pasta gerada. */
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const COFRE = process.argv[2];
if (!COFRE || !fs.existsSync(COFRE)) { console.error('Informe o caminho de um cofre existente.'); process.exit(1); }
const BASE = path.join(COFRE, 'Templo Esotérico');

/* ── Carrega os dados como o navegador carregaria ── */
const docFalso = { body: null, addEventListener() {}, createElement() { return {}; }, querySelector() { return null; } };
const win = { console: { warn() {}, log() {} }, document: docFalso }; win.window = win;
const ctx = vm.createContext(win);
const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1])
  .filter(s => s === 'artigos.js' || s === 'recursos/dados.js' || s === 'recursos/ampliar.js' || s === 'simbolos/simbolos.js' || s === 'recursos/diagramas.js' || s.startsWith('conteudo/'));
for (const s of scripts) vm.runInContext(fs.readFileSync(path.join(RAIZ, s), 'utf8'), ctx, { filename: s });
const A = win.ARTIGOS, D = win.TEMPLO_DADOS, CATS = win.CATEGORIAS;
const POR_ID = new Map(A.map(a => [a.id, a]));
const CAT = Object.fromEntries(CATS.map(c => [c.id, c]));

/* Lote de origem de cada artigo: os de artigos.js são os originais */
const LOTE = {};
for (const l of win.TEMPLO_LOTES || []) for (const id of l.artigos || []) LOTE[id] = l.nome;
const loteDe = id => LOTE[id] || 'original';
const arqDe = id => LOTE[id] ? `conteudo/${LOTE[id]}.js` : 'artigos.js';

/* Instrumentos (recursos/ferramentas.js): só a lista declarativa, sem o código de interface */
const ferrSrc = fs.readFileSync(path.join(RAIZ, 'recursos/ferramentas.js'), 'utf8').replace(/\r\n/g, '\n');
const FERR = (() => {
  const lista = (ferrSrc.match(/window\.TEMPLO_FERRAMENTAS = (\[[\s\S]*?\n\]);/) || [])[1];
  const grupos = (ferrSrc.match(/const GRUPOS_F = (\[.*\]);/) || [])[1];
  try { return { lista: vm.runInNewContext(lista || '[]'), grupos: vm.runInNewContext(grupos || '[]') }; }
  catch { return { lista: [], grupos: [] }; }
})();

/* Figuras fixas de artigo (campo fig), definidas no index.html */
const FIG = (() => {
  const pega = re => (html.match(re) || [])[0] || '';
  const src = [/^const G = .*$/m, /^const PL = \[[\s\S]*?\n\];/m, /^const ZOD = .*$/m, /^const pt = .*$/m,
    /^function rotaSVG[\s\S]*?\n}\n/m, /^function arvoreSVG[\s\S]*?\n}\n/m, /^function tetraSVG[\s\S]*?\n}\n/m, /^const FIG = .*$/m].map(pega).join('\n');
  try { const c = {}; vm.runInNewContext(src + '\nthis.__FIG = FIG;', c); return c.__FIG || {}; }
  catch (e) { console.warn('Figuras do index.html não carregaram:', e.message); return {}; }
})();

/* ── Utilidades ── */
const escrito = [];
const grava = (rel, txt) => {
  const f = path.join(BASE, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, txt.replace(/\n{3,}/g, '\n\n').trimEnd() + '\n', 'utf8');
  escrito.push(rel);
};
const quebrados = new Set();
const titulo = id => POR_ID.get(id)?.t;
/* [[id]] / [[id|texto]] → [[Título]] / [[Título|texto]]; emTabela escapa a barra */
const md = (s, emTabela = false) => String(s ?? '').replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, id, txt) => {
  const t = titulo(id);
  if (!t) { quebrados.add(id); return txt || id; }
  const sep = emTabela ? '\\|' : '|';
  return txt && txt !== t ? `[[${t}${sep}${txt}]]` : `[[${t}]]`;
});
const cel = s => md(s, true).replace(/\n/g, ' ').replace(/\|(?![^[]*\]\])/g, '/');
const link = id => titulo(id) ? `[[${titulo(id)}]]` : id;
const ano = n => n == null ? '' : n < 0 ? `${-n} a.C.` : n < 1000 ? `${n} d.C.` : `${n}`;
const yaml = v => JSON.stringify(v);
const front = o => '---\n' + Object.entries(o).filter(([, v]) => v != null && !(Array.isArray(v) && !v.length))
  .map(([k, v]) => Array.isArray(v) ? `${k}:\n${v.map(x => `  - ${yaml(x)}`).join('\n')}` : `${k}: ${yaml(v)}`).join('\n') + '\n---\n';
const pastaCat = c => `Artigos/${CAT[c]?.nome || c}`;

/* A pasta gerada é refeita do zero, para não sobrar nota de artigo renomeado ou removido */
fs.rmSync(BASE, { recursive: true, force: true });

/* ── Anexos: imagens e símbolos ── */
const ANX_IMG = 'Anexos/Gravuras', ANX_SVG = 'Anexos/Símbolos', ANX_DIAG = 'Anexos/Diagramas';
fs.mkdirSync(path.join(BASE, ANX_IMG), { recursive: true });
fs.mkdirSync(path.join(BASE, ANX_SVG), { recursive: true });
const gravuras = D.gravuras || {};
for (const g of Object.values(gravuras)) {
  const o = path.join(RAIZ, 'imagens', g.arq);
  if (fs.existsSync(o)) fs.copyFileSync(o, path.join(BASE, ANX_IMG, g.arq));
}
const svgDir = path.join(RAIZ, 'simbolos/svg');
const NOME_SIMB = {};
for (const f of fs.readdirSync(svgDir).filter(f => f.endsWith('.svg'))) {
  const id = f.slice(0, -4), txt = fs.readFileSync(path.join(svgDir, f), 'utf8');
  NOME_SIMB[id] = (txt.match(/<!--\s*(.*?)\s*·/) || [])[1] || id;
  fs.copyFileSync(path.join(svgDir, f), path.join(BASE, ANX_SVG, f));
}

/* ── Diagramas (recursos/diagramas.js) e figuras (index.html) viram SVG autônomos ──
   No site as cores vêm de variáveis CSS e os símbolos de um sprite; aqui as cores do tema claro
   entram fixas e cada <use> recebe o desenho do símbolo, para o SVG abrir sozinho no Obsidian. */
const COR = { '--ink': '#1a1614', '--soft': '#5b524c', '--rule': '#e4ddd4', '--tint': '#faf6f1', '--bg': '#ffffff', '--rub': '#b3261e',
  '--gold': '#8a6309', '--verde': '#2f6b5e', '--lapis': '#3f4a8f', '--papel': '#fffdf9', '--vel': '#f3ede3', '--band': '#151110', '--bandink': '#efe8dc' };
const LSIMB = win.SIMBOLOS?.lista || {};
const attr = (s, k) => (s.match(new RegExp(`\\b${k}="([^"]*)"`)) || [])[1];
const svgAutonomo = svg => {
  let s = svg.replace(/var\((--[a-z-]+)(?:,[^)]*)?\)/g, (m, v) => COR[v] || COR['--ink']);
  s = s.replace(/<use href="#s-([^"]+)"([^>]*?)\/?>(?:<\/use>)?/g, (m, id, at) => {
    const L = LSIMB[id]; if (!L) return '';
    return `<svg x="${attr(at, 'x') || 0}" y="${attr(at, 'y') || 0}" width="${attr(at, 'width') || L[1]}" height="${attr(at, 'height') || L[2]}" viewBox="0 0 ${L[1]} ${L[2]}">${L[3]}</svg>`;
  });
  const vb = (attr(s, 'viewBox') || '0 0 600 600').split(/[\s,]+/).map(Number);
  const estilo = `<style>text{font-family:Georgia,"Times New Roman",serif}.gl{font-family:"Segoe UI Symbol","Noto Sans Symbols","DejaVu Sans",sans-serif}.symg{fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}.pl circle{fill:#fffdf9;stroke:#b3261e;stroke-width:1.5}.pl text{fill:#1a1614}</style><rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="#fffdf9"/>`;
  return `<?xml version="1.0" encoding="UTF-8"?>\n` + s.replace(/^<svg([^>]*)>/, (m, a) => `<svg xmlns="http://www.w3.org/2000/svg"${a.includes('width=') ? '' : ` width="${vb[2]}" height="${vb[3]}"`}${a}>${estilo}`);
};
/* O que não é SVG (listas em passos, tabelas em HTML) vira Markdown */
const htmlParaMd = h => h
  .replace(/<a href="#([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (m, id, t) => { const tt = t.replace(/<[^>]+>/g, ''); return titulo(id) ? (tt === titulo(id) ? `[[${tt}]]` : `[[${titulo(id)}|${tt}]]`) : tt; })
  .replace(/<span class="pn-n">\d+<\/span>/g, '')
  .replace(/<h\d[^>]*>/g, '\n\n**').replace(/<\/h\d>/g, '**\n')
  .replace(/<span><b>/g, '\n- <b>').replace(/<span[^>]*>/g, ' ')
  .replace(/<li[^>]*>/g, '\n- ').replace(/<tr[^>]*>/g, '\n- ').replace(/<\/t[dh]>\s*<t[dh][^>]*>/g, ' · ')
  .replace(/<\/(li|ol|ul|p|div|tr|table|section)>/g, '\n').replace(/<br\s*\/?>/g, '\n')
  .replace(/<(b|strong)>/g, '**').replace(/<\/(b|strong)>/g, '** ').replace(/<\/?(i|em)>/g, '*').replace(/<small[^>]*>/g, ' — ')
  .replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/⟦sym:([^⟧]+)⟧\s*\n- /g, '- ![[$1.svg|28]] ').replace(/⟦sym:([^⟧]+)⟧/g, '![[$1.svg|28]]')
  .replace(/\*\* +—/g, '** —').replace(/[ \t]+\n/g, '\n').replace(/\n[ \t]+/g, '\n').replace(/ {2,}/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
const DIAG = {}; /* id → {arqs:[svg], md, leg} */
const salvaFigura = (nome, htmlFig) => {
  /* ícones de símbolo no meio do HTML apontam para os SVGs já copiados em Anexos/Símbolos */
  htmlFig = htmlFig.replace(/<svg class="sym[^"]*"[^>]*><use href="#s-([^"]+)"\s*\/?>(?:<\/use>)?<\/svg>/g, '⟦sym:$1⟧');
  const svgs = htmlFig.match(/<svg[\s\S]*?<\/svg>/g) || [];
  const arqs = svgs.map((s, i) => {
    const arq = `${nome}${svgs.length > 1 ? '-' + (i + 1) : ''}.svg`;
    fs.writeFileSync(path.join(BASE, ANX_DIAG, arq), svgAutonomo(s), 'utf8');
    return arq;
  });
  return { arqs, md: htmlParaMd(htmlFig.replace(/<svg[\s\S]*?<\/svg>/g, '')) };
};
fs.mkdirSync(path.join(BASE, ANX_DIAG), { recursive: true });
for (const [k, fn] of Object.entries(win.DIAGRAMAS || {})) {
  try { const r = fn(); DIAG[k] = { ...salvaFigura(`diagrama-${k}`, r.html || ''), leg: r.leg || '' }; }
  catch (e) { console.warn(`Diagrama ${k} falhou: ${e.message}`); }
}
const FIGS = {};
for (const [k, fn] of Object.entries(FIG)) {
  try { const r = salvaFigura(`figura-${k}`, fn()); FIGS[k] = { arqs: r.arqs, leg: r.md, md: '' }; }
  catch (e) { console.warn(`Figura ${k} falhou: ${e.message}`); }
}
const DIAG_ART = win.DIAGRAMAS_ARTIGO || {};
const artDoDiag = k => Object.entries(DIAG_ART).filter(([id, ks]) => ks.includes(k) && POR_ID.has(id)).map(([id]) => id);
const diagBloco = (d, n) => `${d.arqs.map(a => `![[${a}]]`).join('\n')}${d.md ? `\n\n${d.md}` : ''}${d.leg ? `\n\n${n ? `*Fig. ${n}.* ` : ''}${md(d.leg)}` : ''}`;

/* ── Rede de citações entre artigos (como OUT/INN no index.html) ── */
const SAI = {}, ENTRA = {};
for (const a of A) { SAI[a.id] = new Set(); ENTRA[a.id] = ENTRA[a.id] || new Set(); }
for (const a of A) {
  const txt = JSON.stringify([a.lead, a.info, a.secs, a.alt]);
  for (const m of txt.matchAll(/\[\[([^\]|]+)/g)) if (POR_ID.has(m[1]) && m[1] !== a.id) SAI[a.id].add(m[1]);
  for (const id of a.ver || []) if (POR_ID.has(id) && id !== a.id) SAI[a.id].add(id);
}
for (const [de, s] of Object.entries(SAI)) for (const para of s) ENTRA[para].add(de);

/* ── Índices auxiliares por artigo ── */
const subcatDe = {};
for (const subs of Object.values(D.subcats || {})) for (const s of subs) for (const id of s.artigos) (subcatDe[id] = subcatDe[id] || []).push(s.nome);
const gravDe = id => Object.entries(gravuras).filter(([, g]) => (g.artigos || []).includes(id));
const simbDe = id => Object.entries(D.simbolos || {}).filter(([, v]) => (v[1] || []).includes(id));
const lugDe = id => (D.lugares || []).filter(p => (p.art || []).includes(id));
const evDe = id => (D.eventos || []).filter(e => e[2] === id);
const quizDe = id => (D.quiz || []).filter(q => q.art === id);
const obrasDe = id => (D.obras || []).filter(o => (o.art || []).includes(id));
const G = D.genealogia || { faixas: [], nos: [], arestas: [] };
const comp = D.comparador || {}, CAMPOS = comp.campos || [];
const osm = p => `https://www.openstreetmap.org/?mlat=${p.lat}&mlon=${p.lon}#map=8/${p.lat}/${p.lon}`;

const gravBloco = ([, g]) => `![[${g.arq}|480]]\n*${md(g.leg)}* (${g.tipo || 'imagem'}${g.data ? ', ' + g.data : ''}) [fonte](${g.fonte})`;
const quizBloco = q => `> [!question] ${md(q.q)}\n${q.o.map((o, i) => `> ${'ABCD'[i]}) ${md(o)}`).join('\n')}\n>\n> > [!success]- Resposta\n> > ${'ABCD'[q.a]}) ${md(q.o[q.a])}`;
const obraLinha = o => `- **${md(o.t)}**${o.autor ? ` — ${md(o.autor)}` : ''} (${o.data || ano(o.ano)}${o.lingua ? ', ' + o.lingua : ''}${o.tipo ? ', ' + o.tipo : ''})${o.nota ? `. ${md(o.nota)}` : ''}${(o.edicoes || []).length ? `\n  - Edições: ${o.edicoes.map(e => md(e)).join('; ')}` : ''}`;

/* ── Notas de artigo ── */
for (const a of A) {
  const cat = CAT[a.c]?.nome || a.c;
  let t = front({
    id: a.id, titulo: a.t, aliases: [a.id], tambem: a.alt, categoria: cat,
    subcategoria: subcatDe[a.id], ano: a.ano, marco: a.anoTxt,
    lote: loteDe(a.id), arquivo_fonte: arqDe(a.id), url_site: `index.html#${a.id}`,
    cita: [...SAI[a.id]].length, citado_por: [...ENTRA[a.id]].length,
    tags: ['templo', `templo/${a.c}`, `templo/lote/${loteDe(a.id)}`], origem: 'Templo Esotérico (site)'
  });
  t += `\n# ${a.t}\n`;
  if (a.alt) t += `\n*${md(a.alt)}* · ${cat}${a.ano != null ? ` · ${ano(a.ano)}` : ''}\n`;
  const gs = gravDe(a.id);
  if (gs.length) t += `\n${gravBloco(gs[0])}\n`;
  t += `\n${md(a.lead)}\n`;
  if ((a.info || []).length) t += `\n> [!info] Quadro\n${a.info.map(([k, v]) => `> - **${k}:** ${md(v)}`).join('\n')}\n`;
  let nFig = 0;
  if (a.fig && FIGS[a.fig]) t += `\n${diagBloco(FIGS[a.fig], ++nFig)}\n`;
  for (const k of DIAG_ART[a.id] || []) if (DIAG[k]) t += `\n${diagBloco(DIAG[k], ++nFig)}\n`;
  for (const [h, txt] of a.secs || []) t += `\n## ${h}\n\n${md(txt)}\n`;

  const ct = comp.tradicoes?.[a.id];
  if (ct) t += `\n## Comparador\n\n| Campo | ${a.t} |\n|---|---|\n${CAMPOS.filter(([k]) => ct[k]).map(([k, n]) => `| ${n} | ${cel(ct[k])} |`).join('\n')}\n`;
  const cs = D.curiosidades?.[a.id] || [];
  if (cs.length) t += `\n## Curiosidades\n\n${cs.map(([x, f]) => `- ${md(x)}${f ? ` *(Fonte: ${md(f).replace(/\*/g, '')})*` : ''}`).join('\n')}\n`;
  if (gs.length > 1) t += `\n## Gravuras\n\n${gs.slice(1).map(gravBloco).join('\n\n')}\n`;
  const ss = simbDe(a.id);
  if (ss.length) t += `\n## Símbolos\n\n${ss.map(([k, v]) => `- ![[${k}.svg|40]] **${NOME_SIMB[k] || k}**: ${md(v[0])}`).join('\n')}\n`;
  const ev = evDe(a.id);
  if (ev.length) t += `\n## Cronologia\n\n${ev.sort((x, y) => x[0] - y[0]).map(e => `- **${ano(e[0])}** — ${md(e[1])}`).join('\n')}\n`;
  const ls = lugDe(a.id);
  if (ls.length) t += `\n## Lugares\n\n${ls.map(p => `- **${p.n}** (${ano(p.ano)}) — [mapa](${osm(p)})${p.nota ? `. ${md(p.nota)}` : ''}`).join('\n')}\n`;
  const de = G.arestas.filter(e => e[1] === a.id), para = G.arestas.filter(e => e[0] === a.id);
  if (de.length || para.length) {
    t += `\n## Genealogia\n`;
    if (de.length) t += `\n**Recebe de:**\n${de.map(e => `- ${link(e[0])} — ${md(e[2])}`).join('\n')}\n`;
    if (para.length) t += `\n**Transmite a:**\n${para.map(e => `- ${link(e[1])} — ${md(e[2])}`).join('\n')}\n`;
  }
  const os = obrasDe(a.id);
  if (os.length) t += `\n## Obras na biblioteca\n\n${os.map(obraLinha).join('\n')}\n`;
  const qs = quizDe(a.id);
  if (qs.length) t += `\n## Teste seu conhecimento\n\n${qs.map(quizBloco).join('\n\n')}\n`;
  if ((a.ver || []).length) t += `\n## Ver também\n\n${a.ver.map(id => `- ${link(id)}`).join('\n')}\n`;
  const ent = [...ENTRA[a.id]].sort((x, y) => titulo(x).localeCompare(titulo(y), 'pt'));
  if (ent.length) t += `\n## Citado por\n\n${ent.map(id => `- ${link(id)}`).join('\n')}\n`;
  if ((a.fontes || []).length) t += `\n## Fontes\n\n${a.fontes.map(f => `- ${md(f)}`).join('\n')}\n`;
  t += `\n---\n← [[${cat}]] · [[Templo Esotérico]]\n`;
  grava(`${pastaCat(a.c)}/${a.t}.md`, t);
}

/* ── Mapas de categoria ── */
for (const c of CATS) {
  const lista = A.filter(a => a.c === c.id);
  const subs = D.subcats?.[c.id] || [];
  const usados = new Set(subs.flatMap(s => s.artigos));
  let t = front({ tags: ['templo', 'templo/mapa'], tipo: 'mapa' }) + `\n# ${c.nome}\n\n${c.desc}. ${lista.length} artigos.\n`;
  for (const s of subs) t += `\n## ${s.nome}\n\n*${s.desc}*\n\n${s.artigos.filter(id => POR_ID.has(id)).map(id => `- ${link(id)}${POR_ID.get(id).anoTxt ? ' — ' + md(POR_ID.get(id).anoTxt) : ''}`).join('\n')}\n`;
  const resto = lista.filter(a => !usados.has(a.id));
  if (resto.length) t += `\n## Outros\n\n${resto.map(a => `- ${link(a.id)}`).join('\n')}\n`;
  t += `\n---\n← [[Templo Esotérico]]\n`;
  grava(`Mapas/${c.nome}.md`, t);
}

/* ── Linha do tempo ── */
{
  const itens = [
    ...(D.eventos || []).map(e => ({ ano: e[0], txt: md(e[1]), id: e[2] })),
    ...A.filter(a => a.ano != null).map(a => ({ ano: a.ano, txt: md(a.anoTxt || a.t), id: a.id }))
  ].sort((x, y) => x.ano - y.ano);
  const epoca = n => n < -1000 ? 'Antes de 1000 a.C.' : n < 0 ? 'Primeiro milênio a.C.' : n < 500 ? 'Séculos I–V' : n < 1500 ? 'Idade Média (500–1500)' : n < 1800 ? 'Renascimento e Idade Moderna (1500–1800)' : n < 1900 ? 'Século XIX' : 'Séculos XX e XXI';
  let t = front({ tags: ['templo', 'templo/referencia'] }) + `\n# Linha do tempo\n\n${itens.length} marcos, dos eventos do site e das datas dos artigos.\n`;
  let atual = '';
  for (const i of itens) {
    const e = epoca(i.ano);
    if (e !== atual) { t += `\n## ${e}\n\n`; atual = e; }
    t += `- **${ano(i.ano)}** — ${i.txt}${i.id && titulo(i.id) ? ` → ${link(i.id)}` : ''}\n`;
  }
  grava('Referências/Linha do tempo.md', t + `\n---\n← [[Templo Esotérico]]\n`);
}

/* ── Lugares ── */
{
  const L = (D.lugares || []).slice().sort((x, y) => (x.ano ?? 0) - (y.ano ?? 0));
  let t = front({ tags: ['templo', 'templo/referencia'] }) + `\n# Lugares\n\n${L.length} lugares do mapa do site, em ordem cronológica.\n\n| Lugar | Época | Coordenadas | Artigos | Nota |\n|---|---|---|---|---|\n`;
  t += L.map(p => `| **${p.n}** | ${ano(p.ano)} | [${p.lat}, ${p.lon}](${osm(p)}) | ${(p.art || []).map(link).join(', ')} | ${cel(p.nota || '')} |`).join('\n');
  grava('Referências/Lugares.md', t + `\n\n---\n← [[Templo Esotérico]]\n`);
}

/* ── Genealogia ── */
{
  const nid = id => 'n_' + id.replace(/[^a-zA-Z0-9]/g, '_');
  const lbl = s => String(s).replace(/"/g, '#quot;');
  let m = 'flowchart LR\n';
  G.faixas.forEach((f, i) => {
    const nos = G.nos.filter(n => n.f === i);
    if (!nos.length) return;
    m += `  subgraph F${i}["${lbl(f)}"]\n${nos.map(n => `    ${nid(n.id)}["${lbl(n.t)}"]`).join('\n')}\n  end\n`;
  });
  m += G.arestas.map(e => `  ${nid(e[0])} --> ${nid(e[1])}`).join('\n') + '\n';
  m += G.nos.filter(n => titulo(n.id)).map(n => `  class ${nid(n.id)} internal-link`).join('\n') + '\n';
  let t = front({ tags: ['templo', 'templo/referencia'] }) + `\n# Genealogia das tradições\n\n${G.nos.length} nós e ${G.arestas.length} linhas de transmissão.\n\n\`\`\`mermaid\n${m}\`\`\`\n`;
  G.faixas.forEach((f, i) => {
    const nos = G.nos.filter(n => n.f === i).sort((x, y) => x.ano - y.ano);
    if (!nos.length) return;
    t += `\n## ${f}\n`;
    for (const n of nos) {
      const sai = G.arestas.filter(e => e[0] === n.id);
      t += `\n- **${titulo(n.id) ? link(n.id) : n.t}** (${ano(n.ano)})${sai.map(e => `\n  - → ${titulo(e[1]) ? link(e[1]) : e[1]}: ${md(e[2])}`).join('')}`;
    }
    t += '\n';
  });
  grava('Referências/Genealogia.md', t + `\n---\n← [[Templo Esotérico]]\n`);
}

/* ── Comparador ── */
{
  const tr = Object.entries(comp.tradicoes || {});
  let t = front({ tags: ['templo', 'templo/referencia'] }) + `\n# Comparador de tradições\n\n${tr.length} tradições lado a lado.\n`;
  for (const [id, v] of tr) t += `\n## ${link(id)}\n\n| Campo | Valor |\n|---|---|\n${CAMPOS.filter(([k]) => v[k]).map(([k, n]) => `| ${n} | ${cel(v[k])} |`).join('\n')}\n`;
  grava('Referências/Comparador de tradições.md', t + `\n---\n← [[Templo Esotérico]]\n`);
}

/* ── Biblioteca ── */
{
  const O = (D.obras || []).slice().sort((x, y) => (x.ano ?? 0) - (y.ano ?? 0));
  const tipos = [...new Set(O.map(o => o.tipo || 'outros'))].sort();
  let t = front({ tags: ['templo', 'templo/referencia'] }) + `\n# Biblioteca\n\n${O.length} obras, agrupadas por tipo e em ordem cronológica.\n`;
  for (const tp of tipos) t += `\n## ${tp[0].toUpperCase() + tp.slice(1)}\n\n${O.filter(o => (o.tipo || 'outros') === tp).map(o => obraLinha(o) + ((o.art || []).length ? `\n  - Artigos: ${o.art.map(link).join(', ')}` : '')).join('\n')}\n`;
  grava('Referências/Biblioteca.md', t + `\n---\n← [[Templo Esotérico]]\n`);
}

/* ── Símbolos ── */
{
  const S = D.simbolos || {};
  const emGrupo = new Set((D.grupos || []).flatMap(g => g[2]));
  const item = k => `### ![[${k}.svg|48]] ${NOME_SIMB[k] || k}\n\n${S[k] ? md(S[k][0]) : ''}${S[k] && (S[k][1] || []).length ? `\n\nArtigos: ${S[k][1].map(link).join(', ')}` : ''}\n`;
  let t = front({ tags: ['templo', 'templo/referencia'] }) + `\n# Símbolos\n\n${Object.keys(NOME_SIMB).length} símbolos desenhados para o site, por grupo.\n`;
  for (const [, nome, sims] of D.grupos || []) t += `\n## ${nome}\n\n${sims.map(item).join('\n')}`;
  const soltos = Object.keys(NOME_SIMB).filter(k => !emGrupo.has(k));
  if (soltos.length) t += `\n## Outros\n\n${soltos.map(item).join('\n')}`;
  grava('Referências/Símbolos.md', t + `\n---\n← [[Templo Esotérico]]\n`);
}

/* ── Gravuras ── */
{
  const gs = Object.entries(gravuras);
  let t = front({ tags: ['templo', 'templo/referencia'] }) + `\n# Gravuras\n\n${gs.length} imagens em domínio público usadas no site.\n`;
  for (const g of gs) t += `\n## ${md(g[1].tipo || 'Imagem')}${g[1].data ? ', ' + g[1].data : ''}\n\n${gravBloco(g)}\n\nArtigos: ${(g[1].artigos || []).map(link).join(', ')}\n`;
  grava('Referências/Gravuras.md', t + `\n---\n← [[Templo Esotérico]]\n`);
}

/* ── Quiz ── */
{
  const Q = D.quiz || [];
  const por = {};
  for (const q of Q) (por[q.art] = por[q.art] || []).push(q);
  let t = front({ tags: ['templo', 'templo/quiz'] }) + `\n# Quiz\n\n${Q.length} perguntas. Clique em "Resposta" para revelar.\n`;
  for (const [id, qs] of Object.entries(por)) t += `\n## ${link(id)}\n\n${qs.map(quizBloco).join('\n\n')}\n`;
  grava('Referências/Quiz.md', t + `\n---\n← [[Templo Esotérico]]\n`);
}

/* ── Diagramas ── */
{
  let t = front({ tags: ['templo', 'templo/referencia'] }) + `\n# Diagramas\n\n${Object.keys(DIAG).length} diagramas explicativos e ${Object.keys(FIGS).length} figuras fixas, como aparecem nos artigos.\n`;
  for (const [k, f] of Object.entries(FIGS)) {
    const arts = A.filter(a => a.fig === k).map(a => a.id);
    t += `\n## Figura: ${k}\n\n${diagBloco(f)}\n\nArtigos: ${arts.map(link).join(', ') || '—'}\n`;
  }
  for (const [k, d] of Object.entries(DIAG)) t += `\n## Diagrama: ${k}\n\n${diagBloco(d)}\n\nArtigos: ${artDoDiag(k).map(link).join(', ') || '— (ainda sem artigo)'}\n`;
  grava('Referências/Diagramas.md', t + `\n---\n← [[Templo Esotérico]]\n`);
}

/* ── Instrumentos do site ── */
{
  const FONTE = { cronologia: 'eventos + ano dos artigos', mapa: 'lugares', genealogia: 'genealogia', conexoes: 'links `[[id]]` e ver dos artigos',
    rede: 'links `[[id]]` e ver dos artigos', biblioteca: 'obras', observatorio: 'cálculo astronômico no navegador (ferramentas.js)',
    simbolario: 'simbolos + grupos', gravuras: 'gravuras', comparador: 'comparador', quiz: 'quiz', descoberta: 'artigos + obras (acaso)', estante: 'localStorage do leitor' };
  const NOTA = { cronologia: 'Linha do tempo', mapa: 'Lugares', genealogia: 'Genealogia', conexoes: 'Rede de conexões', rede: 'Rede de conexões',
    biblioteca: 'Biblioteca', simbolario: 'Símbolos', gravuras: 'Gravuras', comparador: 'Comparador de tradições', quiz: 'Quiz' };
  let t = front({ tags: ['templo', 'templo/referencia'] }) + `\n# Instrumentos do site\n\n${FERR.lista.length} instrumentos interativos (rota \`#id\` no site). Os dados de cada um estão exportados na nota indicada.\n`;
  for (const [g, nome] of FERR.grupos) {
    const L = FERR.lista.filter(f => (f.g || 'rede') === g);
    if (!L.length) continue;
    t += `\n## ${nome}\n\n| Instrumento | Rota | O que faz | Dados | Nota no cofre |\n|---|---|---|---|---|\n${L.map(f => `| **${f.nome}** | \`#${f.id}\` | ${cel(f.desc)} | ${FONTE[f.id] || ''} | ${NOTA[f.id] ? `[[${NOTA[f.id]}]]` : '—'} |`).join('\n')}\n`;
  }
  t += `\nAlém deles: busca (\`#busca/termo\`), índice (\`#indice\`), páginas de categoria (\`#cat-<id>\`), tema claro/escuro, favoritos, histórico e lightbox das gravuras.\n`;
  grava('Referências/Instrumentos.md', t + `\n---\n← [[Templo Esotérico]]\n`);
}

/* ── Curiosidades ── */
{
  const C = Object.entries(D.curiosidades || {}).filter(([id]) => POR_ID.has(id));
  let t = front({ tags: ['templo', 'templo/referencia'] }) + `\n# Curiosidades\n\n${C.reduce((n, [, l]) => n + l.length, 0)} curiosidades com fonte, por artigo.\n`;
  for (const [id, L] of C.sort((x, y) => titulo(x[0]).localeCompare(titulo(y[0]), 'pt'))) t += `\n## ${link(id)}\n\n${L.map(([x, f]) => `- ${md(x)}${f ? ` *(Fonte: ${md(f).replace(/\*/g, '')})*` : ''}`).join('\n')}\n`;
  grava('Referências/Curiosidades.md', t + `\n---\n← [[Templo Esotérico]]\n`);
}

/* ── Rede de conexões ── */
{
  const L = A.map(a => ({ a, s: SAI[a.id].size, e: ENTRA[a.id].size })).sort((x, y) => (y.s + y.e) - (x.s + x.e) || x.a.t.localeCompare(y.a.t, 'pt'));
  const isolados = L.filter(x => !x.e);
  let t = front({ tags: ['templo', 'templo/referencia'] }) + `\n# Rede de conexões\n\nCitações entre artigos: links no texto e listas "Ver também". ${L.reduce((n, x) => n + x.s, 0)} ligações entre ${A.length} artigos. No Obsidian, a visão de grafo mostra a mesma rede.\n`;
  t += `\n## Todos os artigos, do mais ligado ao menos ligado\n\n| Artigo | Categoria | Cita | Citado por | Total |\n|---|---|---|---|---|\n${L.map(x => `| ${link(x.a.id)} | ${CAT[x.a.c]?.nome || x.a.c} | ${x.s} | ${x.e} | ${x.s + x.e} |`).join('\n')}\n`;
  if (isolados.length) t += `\n## Artigos que nenhum outro cita\n\n${isolados.map(x => `- ${link(x.a.id)}`).join('\n')}\n`;
  grava('Referências/Rede de conexões.md', t + `\n---\n← [[Templo Esotérico]]\n`);
}

/* ── Índice A–Z ── */
{
  const L = A.slice().sort((x, y) => x.t.localeCompare(y.t, 'pt'));
  const letra = a => a.t.normalize('NFD').replace(/[\u0300-\u036f]/g, '')[0].toUpperCase();
  let t = front({ tags: ['templo', 'templo/mapa'], tipo: 'mapa' }) + `\n# Índice A–Z\n\nTodos os ${A.length} artigos em ordem alfabética.\n`;
  let atual = '';
  for (const a of L) {
    if (letra(a) !== atual) { atual = letra(a); t += `\n## ${atual}\n\n`; }
    t += `- ${link(a.id)} — ${CAT[a.c]?.nome || a.c}${a.ano != null ? `, ${ano(a.ano)}` : ''}\n`;
  }
  grava('Mapas/Índice A-Z.md', t + `\n---\n← [[Templo Esotérico]]\n`);
}

/* ── Lotes (edições do conteúdo) ── */
{
  const nomes = ['original', ...new Set((win.TEMPLO_LOTES || []).map(l => l.nome))];
  let t = front({ tags: ['templo', 'templo/mapa'], tipo: 'mapa' }) + `\n# Lotes de conteúdo\n\nDe onde vem cada artigo no repositório. "original" = \`artigos.js\` (protegido); os demais vêm de \`conteudo/<lote>.js\` pela função \`TEMPLO_AMPLIAR\`.\n`;
  for (const n of nomes) {
    const L = A.filter(a => loteDe(a.id) === n);
    t += `\n## ${n} (${L.length})\n\nArquivo: \`${n === 'original' ? 'artigos.js' : `conteudo/${n}.js`}\`\n\n${L.map(a => `- ${link(a.id)} — \`${a.id}\``).join('\n')}\n`;
  }
  const av = (win.TEMPLO_LOTES || {}).avisos || [];
  if (av.length) t += `\n## Avisos do carregamento\n\n${av.map(x => `- ${x}`).join('\n')}\n`;
  grava('Mapas/Lotes.md', t + `\n---\n← [[Templo Esotérico]]\n`);
}

/* ── Projeto: arquitetura, regras e IDs reservados ── */
{
  const tam = f => { try { return `${Math.round(fs.statSync(path.join(RAIZ, f)).size / 1024)} KB`; } catch { return '—'; } };
  const ARQ = [
    ['index.html', 'Página única: CSS principal, roteador por hash, páginas de início, artigo, categoria, índice, busca; figuras fixas (fig).'],
    ['artigos.js', 'CATEGORIAS e os artigos originais (ARTIGOS). Protegido: não editar.'],
    ['recursos/dados.js', 'TEMPLO_DADOS: subcats, gravuras, curiosidades, eventos, comparador, quiz, lugares, grupos, simbolos, genealogia, obras. Protegido.'],
    ['recursos/ampliar.js', 'TEMPLO_AMPLIAR(lote): funde cada lote de conteudo/ nos dados, sem sobrescrever, e registra TEMPLO_LOTES.'],
    ...['historia', 'filosofia', 'ordens', 'textos', 'simbolos'].map(l => [`conteudo/${l}.js`, `Lote "${l}": artigos novos e dados que alimentam os instrumentos.`]),
    ['recursos/diagramas.js', 'DIAGRAMAS (desenhos SVG/HTML com legenda) e DIAGRAMAS_ARTIGO (quais aparecem em cada artigo).'],
    ['recursos/ferramentas.js', 'Os instrumentos (TEMPLO_FERRAMENTAS e TEMPLO_ROTAS): cronologia, mapa, genealogia, rede, observatório etc.'],
    ['recursos/ferramentas.css', 'Estilos dos instrumentos e cores --verde/--lapis.'],
    ['recursos/interativo.css', 'Estilos das interações.'],
    ['simbolos/simbolos.js', 'Sprite SVG dos símbolos (SIMBOLOS.lista, SIMBOLOS.svg). Gerado por simbolos/gerar.py.'],
    ['simbolos/gerar.py', 'Gera simbolos.js, simbolos/svg/*.svg e o catálogo.'],
    ['simbolos/catalogo.html', 'Catálogo visual dos símbolos.'],
    ['imagens/', 'Gravuras em domínio público (registradas em gravuras).'],
    ['dev/validar.mjs', 'Validador: `node dev/validar.mjs [--lote nome]` deve terminar com "OK: nenhum erro".'],
    ['dev/exportar-obsidian.mjs', 'Este exportador para o Obsidian.'],
    ['dev/BRIEFING.md', 'Regras da expansão (ver [[Briefing da expansão]]).'],
    ['dev/reservas.json', 'IDs reservados por lote (ver [[IDs reservados]]).']
  ];
  let t = front({ tags: ['templo', 'templo/projeto'] }) + `\n# Arquitetura do site\n\nSite estático (GitHub Pages), em português, sem build e sem dependências. Repositório local: \`C:\\Users\\Usuario\\Documents\\GitHub\\TemploEsoterico\`.\n`;
  t += `\n## Arquivos\n\n| Arquivo | Tamanho | Papel |\n|---|---|---|\n${ARQ.map(([f, d]) => `| \`${f}\` | ${tam(f)} | ${d} |`).join('\n')}\n`;
  t += `\n## Ordem de carregamento\n\n${scripts.concat().map((s, i) => `${i + 1}. \`${s}\``).join('\n')}\n\n(O index.html carrega também \`recursos/ferramentas.js\` por último.)\n`;
  t += `\n## Formato de um artigo\n\n| Campo | Conteúdo |\n|---|---|\n| id | identificador e rota (\`#id\`) |\n| t | título |\n| c | categoria (${CATS.map(c => c.id).join(', ')}) |\n| alt | outros nomes |\n| info | quadro lateral: pares [rótulo, valor] |\n| ano / anoTxt | ano numérico (negativo = a.C.) e marco para a cronologia |\n| lead | abertura |\n| secs | seções: pares [título, texto] |\n| ver | artigos relacionados |\n| fontes | referências |\n| fig | figura fixa do index.html (opcional) |\n\nLinks internos no texto: \`[[id]]\` ou \`[[id|texto]]\`; itálico: \`*texto*\`. Na exportação, \`[[id]]\` vira \`[[Título]]\`.\n`;
  t += `\n## Rotas\n\n- \`#inicio\`, \`#indice\`, \`#indice/novos\`, \`#explorar\`, \`#busca/termo\`\n- \`#cat-<categoria>\` — ${CATS.map(c => `\`#cat-${c.id}\``).join(', ')}\n- \`#<id-do-artigo>\`\n- Instrumentos: ${FERR.lista.map(f => `\`#${f.id}\``).join(', ')}\n`;
  grava('Projeto/Arquitetura do site.md', t + `\n---\n← [[Templo Esotérico]]\n`);

  const brief = fs.existsSync(path.join(RAIZ, 'dev/BRIEFING.md')) ? fs.readFileSync(path.join(RAIZ, 'dev/BRIEFING.md'), 'utf8') : '';
  if (brief) grava('Projeto/Briefing da expansão.md', front({ tags: ['templo', 'templo/projeto'], fonte: 'dev/BRIEFING.md' }) + '\n' + brief.replace(/^# .*\n/, '# Briefing da expansão\n') + `\n\n---\n← [[Arquitetura do site]]\n`);

  let res = {};
  try { res = JSON.parse(fs.readFileSync(path.join(RAIZ, 'dev/reservas.json'), 'utf8')); } catch {}
  let r = front({ tags: ['templo', 'templo/projeto'], fonte: 'dev/reservas.json' }) + `\n# IDs reservados\n\n${res._leia || ''}\n`;
  for (const [lote, ids] of Object.entries(res).filter(([k]) => !k.startsWith('_'))) {
    r += `\n## ${lote}\n\n${ids.map(id => `- \`${id}\` — ${POR_ID.has(id) ? `✓ ${link(id)}` : 'ainda não escrito'}`).join('\n')}\n`;
  }
  grava('Projeto/IDs reservados.md', r + `\n---\n← [[Arquitetura do site]]\n`);
}

/* ── Mapa para consulta (índice de máquina) ── */
{
  const notaDe = a => `Templo Esotérico/${pastaCat(a.c)}/${a.t}.md`;
  const dados = [
    ['Artigos', A.length, 'artigos.js + conteudo/*.js', 'Artigos/<Categoria>/<Título>.md'],
    ['Eventos (cronologia)', (D.eventos || []).length, 'dados.eventos', '[[Linha do tempo]] e seção Cronologia de cada artigo'],
    ['Lugares', (D.lugares || []).length, 'dados.lugares', '[[Lugares]] e seção Lugares'],
    ['Obras', (D.obras || []).length, 'dados.obras', '[[Biblioteca]] e seção Obras na biblioteca'],
    ['Genealogia (nós / arestas)', `${G.nos.length} / ${G.arestas.length}`, 'dados.genealogia', '[[Genealogia]] e seção Genealogia'],
    ['Comparador', Object.keys(comp.tradicoes || {}).length, 'dados.comparador', '[[Comparador de tradições]] e seção Comparador'],
    ['Curiosidades', Object.values(D.curiosidades || {}).flat().length, 'dados.curiosidades', '[[Curiosidades]] e seção Curiosidades'],
    ['Quiz', (D.quiz || []).length, 'dados.quiz', '[[Quiz]] e seção Teste seu conhecimento'],
    ['Gravuras', Object.keys(gravuras).length, 'dados.gravuras + imagens/', '[[Gravuras]], Anexos/Gravuras'],
    ['Símbolos', Object.keys(NOME_SIMB).length, 'dados.simbolos + simbolos/', '[[Símbolos]], Anexos/Símbolos'],
    ['Diagramas e figuras', Object.keys(DIAG).length + Object.keys(FIGS).length, 'recursos/diagramas.js + index.html', '[[Diagramas]], Anexos/Diagramas'],
    ['Instrumentos', FERR.lista.length, 'recursos/ferramentas.js', '[[Instrumentos do site]]'],
    ['Subcategorias', Object.values(D.subcats || {}).flat().length, 'dados.subcats', 'Mapas/<Categoria>.md']
  ];
  let t = front({ tags: ['templo', 'templo/mapa'], tipo: 'indice-de-consulta' });
  t += `\n# Mapa para consulta\n\nÍndice completo do conteúdo exportado, feito para consulta direta (por pessoas e pelo Claude via MCP). Cada linha diz onde está a informação no cofre e de onde ela vem no repositório.\n`;
  t += `\n> [!tip] Como consultar\n> - Por id: todo artigo tem o id no frontmatter (\`id\`) e como alias; procure \`id: "hermetismo"\`.\n> - Caminho da nota: \`Templo Esotérico/Artigos/<Categoria>/<Título>.md\` (tabela abaixo).\n> - Tags: \`templo/<categoria>\`, \`templo/lote/<lote>\`, \`templo/referencia\`, \`templo/mapa\`, \`templo/projeto\`.\n> - Frontmatter de artigo: id, titulo, aliases, tambem, categoria, subcategoria, ano, marco, lote, arquivo_fonte, url_site, cita, citado_por, tags.\n> - Seções fixas de artigo, quando há dados: Quadro, figuras, seções do texto, Comparador, Curiosidades, Gravuras, Símbolos, Cronologia, Lugares, Genealogia, Obras na biblioteca, Teste seu conhecimento, Ver também, Citado por, Fontes.\n`;
  t += `\n## Inventário dos dados\n\n| Conjunto | Quantidade | Origem no repositório | Onde está no cofre |\n|---|---|---|---|\n${dados.map(r => `| ${r[0]} | ${r[1]} | \`${r[2]}\` | ${r[3]} |`).join('\n')}\n`;
  t += `\n## Notas de referência e mapas\n\n- [[Templo Esotérico]] (início) · [[Índice A-Z]] · [[Lotes]] · ${CATS.map(c => `[[${c.nome}]]`).join(' · ')}\n- [[Linha do tempo]] · [[Lugares]] · [[Genealogia]] · [[Comparador de tradições]] · [[Biblioteca]] · [[Símbolos]] · [[Gravuras]] · [[Diagramas]] · [[Curiosidades]] · [[Quiz]] · [[Rede de conexões]] · [[Instrumentos do site]]\n- Projeto: [[Arquitetura do site]] · [[Briefing da expansão]] · [[IDs reservados]]\n`;
  t += `\n## Todos os artigos\n\n| id | Título | Categoria | Ano | Lote | Arquivo-fonte | Cita / citado | Nota |\n|---|---|---|---|---|---|---|---|\n`;
  t += A.slice().sort((x, y) => x.id.localeCompare(y.id)).map(a => `| \`${a.id}\` | ${link(a.id)} | ${CAT[a.c]?.nome || a.c} | ${ano(a.ano)} | ${loteDe(a.id)} | \`${arqDe(a.id)}\` | ${SAI[a.id].size} / ${ENTRA[a.id].size} | \`${notaDe(a)}\` |`).join('\n') + '\n';
  t += `\n## Atualização\n\nGerado por \`node dev/exportar-obsidian.mjs "C:/Users/Usuario/Desktop/Segundo Cérebro"\` em ${new Date().toISOString().slice(0, 10)}. A pasta "Templo Esotérico" é apagada e refeita a cada execução: anotações pessoais ficam fora dela.\n`;
  grava('Mapa para consulta.md', t);
}

/* ── Nota inicial ── */
{
  const n = (D.curiosidades && Object.values(D.curiosidades).flat().length) || 0;
  let t = front({ tags: ['templo', 'templo/mapa'], tipo: 'inicio' });
  t += `\n# Templo Esotérico\n\nEnciclopédia de esoterismo ocidental e tradições afins, exportada do site para o Obsidian.\n\n`;
  t += `> [!note] Como esta pasta é gerada\n> Tudo aqui vem de \`dev/exportar-obsidian.mjs\` no repositório do site e é sobrescrito a cada nova exportação. Para anotações pessoais, crie notas **fora** da pasta "Templo Esotérico" e ligue-as com \`[[...]]\`.\n`;
  t += `\n## Categorias\n\n${CATS.map(c => `- [[${c.nome}]] — ${c.desc} (${A.filter(a => a.c === c.id).length})`).join('\n')}\n`;
  t += `\n## Referências\n\n- [[Linha do tempo]] — ${(D.eventos || []).length} eventos e as datas dos artigos\n- [[Genealogia]] — como as tradições se transmitiram\n- [[Comparador de tradições]]\n- [[Lugares]] — ${(D.lugares || []).length} lugares\n- [[Biblioteca]] — ${(D.obras || []).length} obras\n- [[Símbolos]] — ${Object.keys(NOME_SIMB).length} símbolos\n- [[Gravuras]] — ${Object.keys(gravuras).length} imagens\n- [[Quiz]] — ${(D.quiz || []).length} perguntas\n- [[Diagramas]] — ${Object.keys(DIAG).length + Object.keys(FIGS).length} diagramas e figuras\n- [[Curiosidades]] — todas as curiosidades com fonte\n- [[Rede de conexões]] — quem cita quem\n- [[Instrumentos do site]] — os ${FERR.lista.length} instrumentos interativos\n`;
  t += `\n## Mapas\n\n- [[Mapa para consulta]] — índice completo: id, nota, lote e arquivo-fonte de cada artigo\n- [[Índice A-Z]] · [[Lotes]]\n`;
  t += `\n## Projeto\n\n- [[Arquitetura do site]] · [[Briefing da expansão]] · [[IDs reservados]]\n`;
  t += `\n## Números\n\n- ${A.length} artigos\n- ${n} curiosidades com fonte\n- ${G.nos.length} nós e ${G.arestas.length} ligações na genealogia\n`;
  grava('Templo Esotérico.md', t);
}

console.log(`OK: ${escrito.length} notas, ${Object.keys(gravuras).length} gravuras e ${Object.keys(NOME_SIMB).length} símbolos em ${BASE}`);
if (quebrados.size) console.log(`Links para ids inexistentes (viraram texto): ${[...quebrados].join(', ')}`);
