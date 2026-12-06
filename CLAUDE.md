# Instruções para o Claude Code: Templo Esotérico

Antes de tudo, siga `dev/BRIEFING.md` (regra absoluta, arquivos protegidos e quem pode escrever o quê).

## Modo orquestrador (ligado por padrão)

- Para toda tarefa: planeje, divida em até 8 partes independentes e rode cada parte num subagente em paralelo. No fim, junte os resultados e confira o que cada um entregou.
- Mostre o plano antes de despachar: uma linha por subagente, dizendo o que ele faz e quais arquivos pode tocar.
- Partes que dependem umas das outras rodam em sequência, não em paralelo.
- Nunca ponha dois subagentes no mesmo arquivo. Siga a tabela "Quem pode escrever o quê" do BRIEFING; `artigos.js` e `recursos/dados.js` não são editados por ninguém.
- Cada subagente não vê esta conversa: passe para ele o objetivo, os arquivos, os ids e as regras de que precisa.
- Se houver agentes especializados instalados (por exemplo, os do ECC), prefira-os para revisão, segurança e correção de build.
- O modo fica ligado até o usuário escrever exatamente: `sair do modo orquestrador`. Para religar: `entrar no modo orquestrador`.

## O cérebro (vault do Obsidian): use ao máximo

O vault "Segundo Cérebro" (`C:/Users/Usuario/Desktop/Segundo Cérebro`) é acessado pelo MCP `mcp-obsidian`, que só funciona com o Obsidian aberto nesse vault. É compartilhado com o Rafael por um repositório privado e sincronizado sozinho pelo Obsidian Git; não faça commit nele.

Consultar antes de agir
- Comece pelo cérebro, não pela leitura do repositório inteiro: economiza contexto.
- `Templo Esotérico/Mapa para consulta.md`: índice completo (id, título, categoria, ano, lote, arquivo-fonte, quem cita quem).
- `Templo Esotérico/Mapas/<Categoria>.md`, `Referências/Rede de conexões.md`, `Projeto/Briefing da expansão.md`, `Projeto/IDs reservados.md`.
- Busque com `obsidian_simple_search`, `obsidian_complex_search` e `obsidian_search_by_tag` (tags `templo/<categoria>`, `templo/lote/<lote>`, `templo/referencia`, `templo/mapa`). Leia várias notas de uma vez com `obsidian_batch_get_file_contents`.
- No modo orquestrador, cada subagente consulta no cérebro só a parte dele.

Fonte da verdade
- O conteúdo do site (`artigos.js`, `conteudo/*.js`, `recursos/dados.js`) é a fonte; a pasta `Templo Esotérico/` do vault é uma cópia gerada. Se as duas divergirem, vale o site.
- Depois de mudar conteúdo do site, atualize o cérebro: `node dev/exportar-obsidian.mjs "C:/Users/Usuario/Desktop/Segundo Cérebro"`.
- Nunca edite nada dentro de `Templo Esotérico/` no vault: a pasta é apagada e refeita a cada exportação.

Registrar no cérebro
- Guarde o que vale para depois: decisões, pesquisas, fontes, pendências, ideias de artigos, resumos do que foi feito.
- Notas do Enricco em `Notas/Enricco/`; notas dos dois em `Notas/Comum/` (nelas, só acrescente).
- Ligue as notas ao conteúdo com `[[Título do artigo]]` e use frontmatter com tags.
- Para escrever, prefira `obsidian_append_content` e `obsidian_patch_content`. Use `obsidian_put_content` só para nota nova (ele apaga o conteúdo anterior).
