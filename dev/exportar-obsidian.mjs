/* Exporta todo o conteúdo do Templo Esotérico para um cofre do Obsidian.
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
const win = { console: { warn() {}, log() {} } }; win.window = win;
const ctx = vm.createContext(win);
const html = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1])
  .filter(s => s === 'artigos.js' || s === 'recursos/dados.js' || s === 'recursos/ampliar.js' || s.startsWith('conteudo/'));
for (const s of scripts) vm.runInContext(fs.readFileSync(path.join(RAIZ, s), 'utf8'), ctx, { filename: s });
const A = win.ARTIGOS, D = win.TEMPLO_DADOS, CATS = win.CATEGORIAS;
const POR_ID = new Map(A.map(a => [a.id, a]));
const CAT = Object.fromEntries(CATS.map(c => [c.id, c]));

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

/* ── Anexos: imagens e símbolos ── */
const ANX_IMG = 'Anexos/Gravuras', ANX_SVG = 'Anexos/Símbolos';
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
    tags: ['templo', `templo/${a.c}`], origem: 'Templo Esotérico (site)'
  });
  t += `\n# ${a.t}\n`;
  if (a.alt) t += `\n*${md(a.alt)}* · ${cat}${a.ano != null ? ` · ${ano(a.ano)}` : ''}\n`;
  const gs = gravDe(a.id);
  if (gs.length) t += `\n${gravBloco(gs[0])}\n`;
  t += `\n${md(a.lead)}\n`;
  if ((a.info || []).length) t += `\n> [!info] Quadro\n${a.info.map(([k, v]) => `> - **${k}:** ${md(v)}`).join('\n')}\n`;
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

/* ── Nota inicial ── */
{
  const n = (D.curiosidades && Object.values(D.curiosidades).flat().length) || 0;
  let t = front({ tags: ['templo', 'templo/mapa'], tipo: 'inicio' });
  t += `\n# Templo Esotérico\n\nEnciclopédia de esoterismo ocidental e tradições afins, exportada do site para o Obsidian.\n\n`;
  t += `> [!note] Como esta pasta é gerada\n> Tudo aqui vem de \`dev/exportar-obsidian.mjs\` no repositório do site e é sobrescrito a cada nova exportação. Para anotações pessoais, crie notas **fora** da pasta "Templo Esotérico" e ligue-as com \`[[...]]\`.\n`;
  t += `\n## Categorias\n\n${CATS.map(c => `- [[${c.nome}]] — ${c.desc} (${A.filter(a => a.c === c.id).length})`).join('\n')}\n`;
  t += `\n## Referências\n\n- [[Linha do tempo]] — ${(D.eventos || []).length} eventos e as datas dos artigos\n- [[Genealogia]] — como as tradições se transmitiram\n- [[Comparador de tradições]]\n- [[Lugares]] — ${(D.lugares || []).length} lugares\n- [[Biblioteca]] — ${(D.obras || []).length} obras\n- [[Símbolos]] — ${Object.keys(NOME_SIMB).length} símbolos\n- [[Gravuras]] — ${Object.keys(gravuras).length} imagens\n- [[Quiz]] — ${(D.quiz || []).length} perguntas\n`;
  t += `\n## Números\n\n- ${A.length} artigos\n- ${n} curiosidades com fonte\n- ${G.nos.length} nós e ${G.arestas.length} ligações na genealogia\n`;
  grava('Templo Esotérico.md', t);
}

console.log(`OK: ${escrito.length} notas, ${Object.keys(gravuras).length} gravuras e ${Object.keys(NOME_SIMB).length} símbolos em ${BASE}`);
if (quebrados.size) console.log(`Links para ids inexistentes (viraram texto): ${[...quebrados].join(', ')}`);
