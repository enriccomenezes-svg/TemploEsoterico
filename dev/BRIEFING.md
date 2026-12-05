# Briefing comum — Expansão do Templo Esotérico

Site estático (GitHub Pages), em português do Brasil, sem build e sem dependências. Branch: `expansao-enciclopedia`.
Sete agentes trabalham AO MESMO TEMPO no mesmo diretório. Por isso a divisão de arquivos é rígida.

## Regra absoluta
ADICIONAR, APROFUNDAR, APRIMORAR. NÃO DESTRUIR.
- `artigos.js` e `recursos/dados.js` são PROTEGIDOS: ninguém os edita. Os 39 artigos, seus ids, links e dados ficam intactos.
- Não remova recursos: busca (#q), índice, categorias, subcategorias, tema claro/escuro, favoritos, histórico, estante, aleatório, lightbox, os 13 instrumentos (R.explorar … R.estante, R.busca).
- Nada de dependências novas, CDNs novas, frameworks ou etapa de build. JavaScript puro, que roda direto no navegador.
- Não faça commit, não troque de branch, não faça push. O coordenador integra.

## Quem pode escrever o quê
| Agente | Arquivos exclusivos |
|---|---|
| 1 Histórico | `conteudo/historia.js` |
| 2 Filosofia | `conteudo/filosofia.js` |
| 3 Ordens | `conteudo/ordens.js` |
| 4 Textos | `conteudo/textos.js` |
| 5 Símbolos | `conteudo/simbolos.js`, `simbolos/gerar.py`, `simbolos/simbolos.js`, `simbolos/svg/*`, `simbolos/catalogo.html` |
| 6 Design | `index.html`, `recursos/ferramentas.css` |
| 7 Interatividade | `recursos/ferramentas.js`, `recursos/diagramas.js`, `recursos/interativo.css` |
Agentes 1–5 podem ACRESCENTAR imagens novas em `imagens/` (nunca alterar ou apagar as existentes), com nome prefixado pelo lote, ex.: `imagens/historia-isis-pompeia.jpg`.
Qualquer outro arquivo: não toque. Se precisar de algo no arquivo de outro agente, escreva no seu relatório final ("PEDIDO PARA <agente>: …") e o coordenador resolve.

## Como o conteúdo novo entra
`recursos/ampliar.js` define `TEMPLO_AMPLIAR(lote)`. Leia o comentário no topo dele: lá está o formato de cada campo (artigos, subcats, gravuras, curiosidades, eventos, quiz, lugares, simbolos, grupos, genealogia, comparador, obras).
Cada `conteudo/<lote>.js` é UMA chamada `TEMPLO_AMPLIAR({nome:"<lote>", artigos:[…], …})`. O formato de artigo é exatamente o de `artigos.js` — leia vários artigos ali antes de escrever.
- Links internos: `[[id]]` ou `[[id|texto]]`. Itálico: `*texto*`. Só link para ids que existem (originais ou novos de qualquer lote — consulte `dev/reservas.json`; link para id reservado de outro lote só é válido quando esse artigo existir, então prefira ligar aos 39 originais e aos seus próprios).
- Genealogia: nós com `f` como NOME da faixa (string). Faixas existentes: "Egito e Mesopotâmia", "Grécia e mistérios", "Platonismo", "Hermético e alquímico", "Mística judaica", "Renascimento". Pode criar faixas novas por nome (ex.: "Islã medieval", "Ordens modernas", "Ásia"). Nós-lacuna já existentes: babilonia, platao, jabir, cabala-crista — ao criar esses artigos, eles viram links sozinhos.
- IDs: use os reservados ao seu lote em `dev/reservas.json`; pode criar outros que não estejam reservados para outro lote nem existam.

## Padrão editorial de cada artigo novo
- `lead` preciso; `info` (quadro lateral); `ano` numérico (negativo = a.C.) e `anoTxt` para a linha do tempo.
- No mínimo 5 seções `secs`, com contexto histórico e cronológico, desenvolvimento conceitual, personagens/textos/acontecimentos.
- OBRIGATÓRIO: uma seção chamada "Fatos, interpretações e crenças" que separe o que é documentado, o que é hipótese ou leitura acadêmica e o que é crença da tradição.
- `ver` com 3–6 artigos relacionados (prefira incluir originais); links `[[…]]` no corpo para os 39 originais sempre que pertinente.
- `fontes`: 3–6 referências REAIS e verificáveis (autor, *título*, ano), de preferência estudos acadêmicos e edições críticas. Nunca invente obra, autor, data ou número de página. Se não tiver certeza de que uma obra existe, verifique com WebSearch ou não a cite.
- Mesmo tom dos originais: claro, erudito, frases diretas, sem sensacionalismo. Tamanho alvo: 3.500–7.000 caracteres por artigo.
- Não escreva versões novas de temas já cobertos pelos 39 originais (leia a lista de ids em artigos.js).
- Acrescente também dados que alimentam os instrumentos: `eventos` (cronologia), `lugares` (mapa, lat/lon reais), `genealogia` (nós e arestas), `subcats`, `curiosidades` (com fonte), `quiz`, e `comparador` quando for tradição.

## Imagens
Só domínio público ou CC0, de preferência Wikimedia Commons, conferindo a licença na página do arquivo. Baixe a versão reduzida (thumb de ~1200 px de largura, alvo < 400 KB) com `curl -L -A "TemploEsoterico/1.0"`. Registre em `gravuras` com `fonte` = URL da página do arquivo no Commons, e `w`/`h` reais.

## Teste obrigatório antes de terminar
`node dev/validar.mjs --lote <seu-lote>` (agentes 6 e 7: `node dev/validar.mjs`). Precisa terminar com "OK: nenhum erro" na parte que é sua. Erros em lotes de OUTROS agentes que ainda estão trabalhando podem aparecer — ignore-os, não mexa.
Para ver o site: `python -m http.server 8000` na raiz e abra http://localhost:8000 (se usar o navegador via ferramentas, feche o servidor ao final).

## Hooks
Um hook "Fact-Forcing Gate" pode bloquear seu primeiro comando ou a criação de arquivos pedindo fatos (qual arquivo chama este, se já existe algo igual, a instrução do usuário). Responda em texto com os fatos e repita exatamente a mesma operação. Instrução do usuário a citar: "ADICIONAR, APROFUNDAR E APRIMORAR. NÃO DESTRUIR."

## Relatório final (sua última mensagem)
- Arquivos alterados/criados.
- Lista dos ids de artigos criados (e títulos).
- Dados acrescentados (contagens).
- Saída final do validador.
- Pedidos para outros agentes, dúvidas de fatos que não conseguiu verificar.
