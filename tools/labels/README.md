# Etiquetas das perguntas dos jogos
Cada pergunta dos jogos tem UMA etiqueta fixa: o ponto de gramática que ela testa, com o mesmo nome do ponto na lição.

- `points.json`: pontos (`points`), título do ponto na lição → etiqueta(s) (`titles`), etiquetas sem gramática (`neutral`).
- `labels.tsv`: etiqueta, módulo de origem, pergunta.
- `node tools/labels/build.js`: grava as etiquetas em draft-k3x9q/index.html e arcade/index.html (bloco QL-DATA).
- `node tools/labels/check.js [draft-k3x9q|arcade] [-v]`: confere na página aberta. Tem que dar 0 em sem, titulo, futuro e curto.

Quando rodar: pergunta nova ou texto de pergunta alterado (a etiqueta é ligada ao texto da pergunta + resposta certa) → acrescentar ou trocar a linha em labels.tsv; ponto de gramática novo ou título alterado → points.json; depois build e check nos dois arquivos.
Lição que muda de lugar: nada a fazer nas perguntas. Ao abrir a página, `QL.rehome()` leva cada uma para a lição que ensina o ponto.
Bug zapper: os pares "frase errada|frase certa" ficam em `z` (LSN1/LSNX, LZ1). As perguntas de múltipla escolha só entram no Bug zapper depois de alguém conferir que a frase errada é mesmo errada sozinha, sem contexto: o código dela (PS.hash de "pergunta|resposta certa") vai em ZOK (usa a 1ª alternativa errada) ou ZALT (usa a 2ª).
Sentence race: LB1 = "frase|cores|tarefa|português|emojis".
