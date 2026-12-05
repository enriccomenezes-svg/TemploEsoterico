/* Ampliações do Templo Esotérico.
   Cada arquivo de conteudo/ chama TEMPLO_AMPLIAR({...}) para ACRESCENTAR artigos e dados,
   sem tocar em artigos.js nem em recursos/dados.js. Regra: nada aqui substitui o que já existe.
   Um artigo com id já usado é ignorado (com aviso no console), nunca sobrescrito.

   Formato de um lote (todos os campos são opcionais, menos nome):
   {
     nome: "historia",
     artigos:      [ {id, t, c, alt, info, ano, anoTxt, lead, secs, ver, fontes}, ... ],   // mesmo formato de artigos.js
     subcats:      { tradicoes: [{id, nome, desc, artigos:[ids]}] },  // id de subcategoria existente: acrescenta artigos
     gravuras:     { "id-gravura": {arq, w, h, tipo, data, artigos, leg, fonte} },       // arq em imagens/
     gravurasArtigos: { "id-gravura-existente": [ids de artigos novos] },  // liga gravura já cadastrada a artigos novos
     curiosidades: { "id-artigo": [["texto", "fonte"]] },
     eventos:      [ [ano, "texto", "id-artigo"] ],
     quiz:         [ {q, o:[...4], a, art} ],
     lugares:      [ {id, n, lat, lon, ano, art:[ids], nota} ],   // id de lugar existente: acrescenta art
     simbolos:     { "id-svg": ["descrição", [ids de artigos]] },
     simbolosArtigos: { "id-svg-já-descrito": [ids de artigos novos] },  // liga símbolo existente a artigos novos
     grupos:       [ ["id-grupo", "Nome", [ids-svg]] ],           // grupo existente: acrescenta símbolos
     genealogia:   { nos: [{id, f:"Nome da faixa", ano, t}], arestas: [[de, para, "motivo"]] },
     comparador:   { tradicoes: { "id-artigo": {origem, periodo, ...} } },
     obras:        [ {id, t, autor, data, ano, lingua, tipo, art:[ids], edicoes:["ref"], nota} ]  // catálogo da biblioteca
   } */
(function () {
  const A = window.ARTIGOS = window.ARTIGOS || [];
  const D = window.TEMPLO_DADOS = window.TEMPLO_DADOS || {};
  const lotes = window.TEMPLO_LOTES = window.TEMPLO_LOTES || [];
  const ids = new Set(A.map(a => a.id));
  const avisa = (lote, msg) => { (lotes.avisos = lotes.avisos || []).push(`[${lote}] ${msg}`); if (window.console) console.warn(`Templo/${lote}: ${msg}`); };

  const arr = k => (D[k] = D[k] || []);
  const obj = k => (D[k] = D[k] || {});

  window.TEMPLO_AMPLIAR = function (L) {
    const nome = L && L.nome || 'sem-nome';
    const reg = {nome, artigos: []};
    lotes.push(reg);

    (L.artigos || []).forEach(a => {
      if (!a || !a.id) return avisa(nome, 'artigo sem id ignorado');
      if (ids.has(a.id)) return avisa(nome, `id "${a.id}" já existe; artigo ignorado`);
      ids.add(a.id); A.push(a); reg.artigos.push(a.id);
    });

    Object.entries(L.subcats || {}).forEach(([cat, subs]) => {
      const lista = (obj('subcats')[cat] = obj('subcats')[cat] || []);
      subs.forEach(s => {
        const ex = lista.find(x => x.id === s.id);
        if (ex) s.artigos.forEach(id => { if (!ex.artigos.includes(id)) ex.artigos.push(id); });
        else lista.push({id: s.id, nome: s.nome, desc: s.desc, artigos: s.artigos.slice()});
      });
    });

    Object.entries(L.gravuras || {}).forEach(([k, g]) => { if (obj('gravuras')[k]) avisa(nome, `gravura "${k}" já existe`); else D.gravuras[k] = g; });
    Object.entries(L.gravurasArtigos || {}).forEach(([k, ids2]) => {
      const g = obj('gravuras')[k];
      if (!g) return avisa(nome, `gravura "${k}" não existe`);
      g.artigos = g.artigos || [];
      ids2.forEach(id => { if (!g.artigos.includes(id)) g.artigos.push(id); });
    });
    Object.entries(L.curiosidades || {}).forEach(([k, v]) => { obj('curiosidades')[k] = (D.curiosidades[k] || []).concat(v); });
    Object.entries(L.simbolos || {}).forEach(([k, v]) => { if (obj('simbolos')[k]) avisa(nome, `símbolo "${k}" já descrito`); else D.simbolos[k] = v; });
    Object.entries(L.simbolosArtigos || {}).forEach(([k, ids2]) => {
      const v = obj('simbolos')[k];
      if (!v) return avisa(nome, `símbolo "${k}" não está descrito`);
      v[1] = v[1] || [];
      ids2.forEach(id => { if (!v[1].includes(id)) v[1].push(id); });
    });
    ['eventos', 'quiz', 'obras'].forEach(k => (L[k] || []).forEach(x => arr(k).push(x)));

    (L.lugares || []).forEach(p => {
      const ex = arr('lugares').find(x => x.id === p.id);
      if (ex) (p.art || []).forEach(id => { if (!ex.art.includes(id)) ex.art.push(id); });
      else D.lugares.push(p);
    });

    (L.grupos || []).forEach(([gid, gnome, sims]) => {
      const ex = arr('grupos').find(x => x[0] === gid);
      if (ex) sims.forEach(s => { if (!ex[2].includes(s)) ex[2].push(s); });
      else D.grupos.push([gid, gnome, sims.slice()]);
    });

    const G = D.genealogia = D.genealogia || {faixas: [], nos: [], arestas: []};
    if (L.genealogia) {
      (L.genealogia.nos || []).forEach(n => {
        let f = n.f;
        if (typeof f === 'string') { f = G.faixas.indexOf(n.f); if (f < 0) { G.faixas.push(n.f); f = G.faixas.length - 1; } }
        if (!G.nos.find(x => x.id === n.id)) G.nos.push(Object.assign({}, n, {f}));
      });
      (L.genealogia.arestas || []).forEach(e => G.arestas.push(e));
    }
    /* Nós-lacuna (sem:true) que agora têm artigo passam a ser links */
    G.nos.forEach(n => { if (n.sem && ids.has(n.id)) delete n.sem; });

    if (L.comparador && L.comparador.tradicoes) {
      const C = obj('comparador'); C.tradicoes = C.tradicoes || {};
      Object.entries(L.comparador.tradicoes).forEach(([k, v]) => { if (C.tradicoes[k]) avisa(nome, `comparador "${k}" já existe`); else C.tradicoes[k] = v; });
    }
  };
})();
