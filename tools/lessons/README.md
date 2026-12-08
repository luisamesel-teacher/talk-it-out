# Produção de lições novas (modelo: A1, 07/12)
Cada lição ou módulo novo é uma pasta em `units/`. O site recebe o conteúdo pelos blocos `/*@A1N:core|mod|bank|travel|late*/` dos dois arquivos (curso e Arcade): **edite a unidade, nunca o bloco**.

As unidades entram em ordem alfabética, e a ordem dos módulos extras no caminho do aluno é essa (`lv-1-home`, `lv-2-neigh`…).

1. `BRIEF.md`: regras e formato para quem escreve (o manual do projeto manda sobre ele). `BRIEF-questions.md` e `BRIEF-zap-race.md`: frases dos jogos. `samples/`: exemplos.
2. `python3 tools/lessons/bld.py NOME [unidades]`: prévia separada em `.nw/NOME` (confere a sintaxe).
3. `node tools/lessons/tst.js NOME "a1-2#4,wk-team#1" shots`: um ponto por lição, pedaços da conversa, português, etiquetas, 50/50/50 frases na Lição 1 e 14/10/10 nas outras, ponto futuro, altura das telas no celular e no notebook, capturas.
4. `REVIEW.md`: revisão por quem não escreveu.
5. `python3 tools/lessons/bld.py --repo`: grava todas as unidades nos dois arquivos e as etiquetas em `tools/labels`. Depois `node tools/labels/check.js draft-k3x9q` e `arcade`.

Outros: `slides.js` (altura de cada slide de gramática), `pool.js` (frases por lição), `stale.js` (português que não bate com a pergunta), `dump.js` (texto das lições para revisão). `mod.js` novo também precisa entrar em GOALTAG, BETA_OK e, se for de trabalho, MESBIZ. Extra do A1 entra também em QLX (script das etiquetas), com a posição no caminho: 0 = logo depois do a1-1.
