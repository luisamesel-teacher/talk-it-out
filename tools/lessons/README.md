# Produção de lições novas (modelo: A1, 07/12)
Cada lição ou módulo novo é uma pasta em `units/`. O site recebe o conteúdo pelos blocos `/*@A1N:core|mod|bank|travel|late*/` dos dois arquivos (curso e Arcade): **edite a unidade, nunca o bloco**.

As unidades entram em ordem alfabética. A posição dos módulos extras no caminho do aluno NÃO depende dela: fica na tabela `XPOS` (abaixo).

1. `BRIEF.md`: regras e formato para quem escreve (o manual do projeto manda sobre ele). `BRIEF-questions.md` e `BRIEF-zap-race.md`: frases dos jogos. `samples/`: exemplos.
2. `python3 tools/lessons/bld.py NOME [unidades]`: prévia separada em `.nw/NOME` (confere a sintaxe).
3. `node tools/lessons/tst.js NOME "a1-2#4,wk-team#1" shots`: um ponto por lição, pedaços da conversa, português, etiquetas, 50/50/50 frases na Lição 1 e 14/10/10 nas outras, ponto futuro, altura das telas no celular e no notebook, capturas.
4. `REVIEW.md`: revisão por quem não escreveu.
5. `python3 tools/lessons/bld.py --repo`: grava todas as unidades nos dois arquivos e as etiquetas em `tools/labels`. Depois `node tools/labels/check.js draft-k3x9q` e `arcade`.

Outros: `slides.js` (altura de cada slide de gramática), `pool.js` (frases por lição), `stale.js` (português que não bate com a pergunta), `dump.js` (texto das lições para revisão).

## Módulo extra novo
1. `mod.js`: `addTopic({…})`, `WV[…]`, `INPUT2[…]` (modelo: `units/wk-1-team`) e, no fim, uma linha: `XREG("wk-busy");`
2. Só isso. Objetivos, posição, beta, ilha Business e desenho do cartão saem da tabela `XPOS` (nos dois `index.html`, procure `var XPOS`), que já tem todos os módulos do plano: a palavra n de `XPOS.A2.work` vem depois do n-ésimo módulo principal do A2. Id que ainda não existe é pulado.
   Opções: `XREG("id",{pic:"🗓️📞",biz:0,goals:"talk",at:"B1 work 5"})` = emojis do módulo, fora da ilha Business, mais um objetivo fora do caminho, posição nova.
3. As etiquetas (QL) usam a mesma tabela: pergunta de um ponto que o caminho principal só ensina depois da posição do extra vai sozinha para a lição principal. Módulo em dois objetivos usa a posição mais cedo.

## Módulo principal novo
`addCore("b2-4",{…})` no `mod.js` (função em `units/0-help/mod.js`), com o mesmo formato do `addTopic` e mais `goals:"exam talk"` e, se quiser, `tubes:["phrasal"]`. Sem `trk` e sem `XREG`. Entra depois do b2-3 em tudo: caminho, mapa, teste e certificado do nível, revisão, Arcade. Quem já estava no nível seguinte não volta.

## Emojis da lição
`sit:{…,pic:"🚆⏰"}` em qualquer lição troca os emojis do módulo na tela da situação e na conversa. Sem `pic`, valem os do módulo.

## C1: prova ou Advanced Lab
`S.ob.c1` = "exam" ou "lab" (`obLab()`). Prova: c1-1 a c1-6. Lab: c1-1 a c1-5 com `lab-self`, `lab-ideas`, `lab-word`, `lab-tone` e `persuade`; c1-6 fica opcional.

## Conferir o caminho
`node tools/lessons/path.js [NOME] [shots]` (uns 2 a 4 minutos): ordem de cada objetivo e nível, aluno que termina lição por lição do A1 ao C1, progresso antigo, curso e Arcade, celular e notebook. Tem que dar 0 problems.

## Versões por objetivo (08/12, Luisa)
Mesmo ponto e mesma ordem para todos; o contexto da lição principal muda com o interesse. `V("travel","a2-1",2,{…})` numa unidade `zv-<objetivo>-…` (regras em `BRIEF-VER.md`); `VMAP` em `zzz-end` aproveita uma aula por interesse com o mesmo ponto. Conferir: `node tools/lessons/ver.js NOME travel "a2-1,a2-2"` (lista também as lições sem versão). Viagem: A1 a B2 completas. Trabalho: primeiras lições de cada nível.
