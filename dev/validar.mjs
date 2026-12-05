#!/usr/bin/env node
/* Validador do Templo Esotérico.  Uso:  node dev/validar.mjs [--lote nome]
   Verifica a regra de preservação (artigos.js e dados.js idênticos à base, recursos e instrumentos
   presentes), a sintaxe de todos os scripts e a integridade de cada lote de conteudo/.
   Sai com código 1 se houver ERRO. Não altera nenhum arquivo. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {execSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'fa7cb1e';                       // último commit antes da expansão
const LOTES = ['historia', 'filosofia', 'ordens', 'textos', 'simbolos'];
const argLote = (process.argv.indexOf('--lote') > 0) ? process.argv[process.argv.indexOf('--lote') + 1] : null;

const erros = [], avisos = [];
const ERRO = (onde, msg) => erros.push(`${onde}: ${msg}`);
const AVISO = (onde, msg) => avisos.push(`${onde}: ${msg}`);
const ler = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');
const existe = f => fs.existsSync(path.join(RAIZ, f));

/* 1. Arquivos protegidos */
for (const f of ['artigos.js', 'recursos/dados.js']) {
  let base;
  try { base = execSync(`git show ${BASE}:${f}`, {cwd: RAIZ, encoding: 'utf8', maxBuffer: 64e6}); } catch { AVISO('base', `não foi possível ler ${f} do commit ${BASE}`); continue; }
  if (base.replace(/\r\n/g, '\n') !== ler(f).replace(/\r\n/g, '\n')) ERRO(f, 'arquivo protegido foi alterado (use conteudo/*.js via TEMPLO_AMPLIAR)');
}

/* 2. Sintaxe de todos os scripts */
const html = ler('index.html');
const compila = (codigo, nome) => { try { new vm.Script(codigo, {filename: nome}); } catch (e) { ERRO(nome, `erro de sintaxe: ${e.message}`); } };
const srcs = [...html.matchAll(/<script\s+src="([^"]+)"/g)].map(m => m[1]).filter(s => !/^https?:/.test(s));
srcs.forEach(s => existe(s) ? compila(ler(s), s) : ERRO('index.html', `script inexistente: ${s}`));
[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach((m, i) => compila(m[1], `index.html <script> #${i + 1}`));
[...html.matchAll(/<link[^>]+href="([^"]+\.css)"/g)].map(m => m[1]).filter(s => !/^https?:/.test(s)).forEach(s => { if (!existe(s)) ERRO('index.html', `css inexistente: ${s}`); });
for (const s of ['recursos/ampliar.js', ...LOTES.map(n => `conteudo/${n}.js`)]) if (!srcs.includes(s)) ERRO('index.html', `falta <script src="${s}">`);

/* 3. Recursos existentes que não podem sumir */
for (const id of ['main', 'q', 'res', 'tema', 'rand', 'menu', 'navtop', 'topo', 'lb', 'prog'])
  if (!new RegExp(`id="${id}"`).test(html)) ERRO('index.html', `elemento #${id} desapareceu`);
if (!/R\.busca\s*=/.test(html)) ERRO('index.html', 'instrumento R.busca desapareceu');
const ferr = existe('recursos/ferramentas.js') ? ler('recursos/ferramentas.js') : '';
for (const r of ['explorar', 'descoberta', 'observatorio', 'mapa', 'conexoes', 'genealogia', 'cronologia', 'simbolario', 'gravuras', 'comparador', 'quiz', 'estante'])
  if (!new RegExp(`R\\.${r}\\s*=`).test(ferr)) ERRO('recursos/ferramentas.js', `instrumento R.${r} desapareceu`);
for (const k of ['fav', 'hist', 'store', 'TEMA', 'buscar']) if (!new RegExp(`\\b${k}\\b`).test(html)) ERRO('index.html', `recurso "${k}" (favoritos/histórico/tema/busca) desapareceu`);

/* 4. Carrega os dados como o navegador faria */
const ctx = {console: {warn() {}, log() {}, error() {}}};
ctx.window = ctx; vm.createContext(ctx);
const ordem = ['artigos.js', 'recursos/dados.js', 'recursos/ampliar.js', ...LOTES.map(n => `conteudo/${n}.js`)];
for (const f of ordem) { if (!existe(f)) { ERRO(f, 'não existe'); continue; } try { vm.runInContext(ler(f), ctx, {filename: f}); } catch (e) { ERRO(f, `falhou ao executar: ${e.message}`); } }
const A = ctx.ARTIGOS || [], C = ctx.CATEGORIAS || [], D = ctx.TEMPLO_DADOS || {}, LT = ctx.TEMPLO_LOTES || [];
(LT.avisos || []).forEach(a => ERRO('TEMPLO_AMPLIAR', a));

let baseIds = [];
try {
  const b = {}; b.window = b; vm.createContext(b);
  vm.runInContext(execSync(`git show ${BASE}:artigos.js`, {cwd: RAIZ, encoding: 'utf8', maxBuffer: 64e6}), b);
  baseIds = b.ARTIGOS.map(a => a.id);
} catch { baseIds = A.slice(0, 39).map(a => a.id); }
const byId = Object.fromEntries(A.map(a => [a.id, a]));
for (const id of baseIds) if (!byId[id]) ERRO('preservação', `artigo original "${id}" não está mais carregado`);

/* 5. Unicidade */
const vistos = new Map(), titulos = new Map();
const normT = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
A.forEach(a => {
  if (!/^[a-z0-9-]+$/.test(a.id)) ERRO(a.id, 'id deve ter só a-z, 0-9 e hífen');
  if (vistos.has(a.id)) ERRO(a.id, 'id duplicado'); vistos.set(a.id, 1);
  const t = normT(a.t); if (titulos.has(t)) ERRO(a.id, `título duplicado de "${titulos.get(t)}"`); titulos.set(t, a.id);
});

/* 6. Artigos novos */
const reservas = JSON.parse(ler('dev/reservas.json'));
const donoReserva = {}; LOTES.forEach(n => (reservas[n] || []).forEach(id => { donoReserva[id] = n; }));
const catIds = new Set(C.map(c => c.id));
const linksDe = s => [...String(s).matchAll(/\[\[([a-z0-9-]+)(?:\|[^\]]+)?\]\]/g)].map(m => m[1]);
const DIST = /fatos|interpreta|crenç|historiografia|debate/i;
const novos = {};
LT.forEach(l => {
  novos[l.nome] = l.artigos;
  l.artigos.forEach(id => {
    const a = byId[id], onde = `${l.nome}/${id}`;
    if (donoReserva[id] && donoReserva[id] !== l.nome) ERRO(onde, `id reservado para o lote "${donoReserva[id]}"`);
    if (!a.t || !a.lead) ERRO(onde, 'falta t ou lead');
    if (!catIds.has(a.c)) ERRO(onde, `categoria "${a.c}" não existe (${[...catIds].join(', ')})`);
    const secs = Array.isArray(a.secs) ? a.secs : [];
    if (secs.length < 4) ERRO(onde, `só ${secs.length} seções (mínimo 4)`);
    secs.forEach((s, i) => { if (!Array.isArray(s) || s.length !== 2) ERRO(onde, `seção ${i + 1} deve ser ["título","texto"]`); else if (String(s[1]).length < 250) AVISO(onde, `seção "${s[0]}" curta (${String(s[1]).length} caracteres)`); });
    if (!secs.some(s => DIST.test(s[0]))) ERRO(onde, 'falta a seção que distingue fatos, interpretações e crenças (título com "Fatos", "Interpretações", "Crenças", "Historiografia" ou "Debates")');
    const total = [a.lead, ...secs.map(s => s[1])].join(' ').length;
    if (total < 2500) AVISO(onde, `texto total curto (${total} caracteres; alvo ≥ 3000)`);
    if (!Array.isArray(a.fontes) || a.fontes.length < 3) ERRO(onde, 'mínimo 3 fontes bibliográficas');
    if (!Array.isArray(a.ver) || a.ver.length < 2) ERRO(onde, 'mínimo 2 artigos em "ver"');
    (a.ver || []).forEach(v => { if (!byId[v]) ERRO(onde, `ver: "${v}" não existe`); });
    if (typeof a.ano !== 'number') AVISO(onde, 'sem "ano" numérico (fica fora da linha do tempo)');
    if (!Array.isArray(a.info) || !a.info.length) AVISO(onde, 'sem quadro "info"');
    const textos = [a.lead, a.alt || '', ...secs.flat(), ...(a.info || []).flat(), ...(a.fontes || [])];
    textos.forEach(s => linksDe(s).forEach(id2 => { if (!byId[id2]) ERRO(onde, `link [[${id2}]] não existe`); }));
    const liga = new Set([...(a.ver || []), ...textos.flatMap(linksDe)]);
    if (![...liga].some(x => baseIds.includes(x))) AVISO(onde, 'não liga a nenhum dos 39 artigos originais');
  });
});

/* 7. Dados complementares */
const temArt = (id, onde) => { if (!byId[id]) ERRO(onde, `artigo "${id}" não existe`); };
Object.entries(D.subcats || {}).forEach(([c, subs]) => subs.forEach(s => s.artigos.forEach(id => temArt(id, `subcats/${c}/${s.id}`))));
Object.entries(D.gravuras || {}).forEach(([k, g]) => { if (!existe(`imagens/${g.arq}`)) ERRO(`gravuras/${k}`, `imagem imagens/${g.arq} não existe`); (g.artigos || []).forEach(id => temArt(id, `gravuras/${k}`)); if (!g.fonte) ERRO(`gravuras/${k}`, 'falta fonte (página de licença)'); });
Object.keys(D.curiosidades || {}).forEach(k => temArt(k, 'curiosidades'));
(D.eventos || []).forEach((e, i) => { if (typeof e[0] !== 'number') ERRO(`eventos[${i}]`, 'ano não numérico'); temArt(e[2], `eventos[${i}]`); });
(D.quiz || []).forEach((q, i) => { if (!(q.o && q.a >= 0 && q.a < q.o.length)) ERRO(`quiz[${i}]`, 'resposta fora das opções'); temArt(q.art, `quiz[${i}]`); });
(D.lugares || []).forEach(p => { if (typeof p.lat !== 'number' || typeof p.lon !== 'number') ERRO(`lugares/${p.id}`, 'lat/lon inválidos'); (p.art || []).forEach(id => temArt(id, `lugares/${p.id}`)); });
const svg = id => existe(`simbolos/svg/${id}.svg`);
Object.entries(D.simbolos || {}).forEach(([k, v]) => { if (!svg(k)) ERRO(`simbolos/${k}`, 'SVG inexistente em simbolos/svg/'); (v[1] || []).forEach(id => temArt(id, `simbolos/${k}`)); });
(D.grupos || []).forEach(g => g[2].forEach(s => { if (!svg(s)) ERRO(`grupos/${g[0]}`, `SVG "${s}" inexistente`); }));
const G = D.genealogia || {nos: [], arestas: []}, nos = new Set(G.nos.map(n => n.id));
G.nos.forEach(n => { if (!(n.f >= 0 && n.f < G.faixas.length)) ERRO(`genealogia/${n.id}`, 'faixa inválida'); });
G.arestas.forEach(e => { if (!nos.has(e[0]) || !nos.has(e[1])) ERRO('genealogia', `aresta ${e[0]} → ${e[1]} usa nó inexistente`); });
const obrasIds = new Set();
(D.obras || []).forEach(o => { if (!o.id || obrasIds.has(o.id)) ERRO(`obras/${o.id}`, 'id ausente ou duplicado'); obrasIds.add(o.id); (o.art || []).forEach(id => temArt(id, `obras/${o.id}`)); if (!o.t || !o.autor) ERRO(`obras/${o.id}`, 'falta t ou autor'); });
Object.keys((D.comparador || {}).tradicoes || {}).forEach(k => temArt(k, 'comparador'));
if (ctx.DIAGRAMAS_ARTIGO) Object.keys(ctx.DIAGRAMAS_ARTIGO).forEach(k => temArt(k, 'DIAGRAMAS_ARTIGO'));

/* Relatório */
const filtra = l => !argLote || l.includes(argLote);
console.log(`Templo Esotérico — ${A.length} artigos (${baseIds.length} originais + ${A.length - baseIds.length} novos)`);
Object.entries(novos).forEach(([n, ids]) => console.log(`  ${n.padEnd(10)} ${String(ids.length).padStart(3)} artigos`));
console.log(`  dados: ${(D.eventos || []).length} eventos · ${(D.lugares || []).length} lugares · ${Object.keys(D.gravuras || {}).length} gravuras · ${(D.quiz || []).length} perguntas · ${(D.obras || []).length} obras · ${G.nos.length} nós de genealogia`);
const E = erros.filter(filtra), W = avisos.filter(filtra);
if (W.length) { console.log(`\nAVISOS (${W.length})`); W.forEach(x => console.log('  · ' + x)); }
if (E.length) { console.log(`\nERROS (${E.length})`); E.forEach(x => console.log('  ✗ ' + x)); }
console.log(E.length ? `\nFALHOU: ${E.length} erro(s).` : '\nOK: nenhum erro.');
process.exit(erros.length ? 1 : 0);
