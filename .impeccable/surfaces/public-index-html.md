---
version: 1
slug: "public-index-html"
primary_target: "public/index.html"
related_targets: []
---

## Scope
public/index.html: tela única do vendedor (login, formulário, documentos, envio). Mode: Operate. Code-led (sem geração de imagem).

## Audience and task
Vendedor Parvi BYD no celular, ao lado do cliente, ou no PC da loja. Preencher 4 campos, anexar 4 documentos, enviar numa tentativa só. Estados: vazio, preparando imagem, inválido, pronto, enviando, erro com tentar de novo, enviado, sessão expirada.

## Constraints
Campos, fluxo, validações e JS mantidos. Identidade Parvi BYD pinada pelo usuário (grafite, branco, cinzas, Montserrat, "Parvi" itálico 800). Sem logo BYD. Barra fixa aprovada.

## Direction contract
THESIS: uma ficha de emplacamento que se fecha. Recusa o formulário genérico de cartões azuis com ícones; o progresso dos 4 documentos é o fio da tela.
OWN-WORLD: cabeçalho grafite #252728 com "Parvi" em Montserrat 800 itálico e divisor fino; chão cinza #f2f2f2; folhas brancas sem sombra decorativa, filetes #dcdde0; texto #151617, secundário #5b5d66; ação grafite cheia, cantos de 6px; verde só para "pronto", vermelho só para erro. Rótulos em peso 600, números tabulares.
STORY: o vendedor vê o que falta, anexa, vê cada documento virar "pronto" e envia com confiança.
FIRST VIEWPORT: cabeçalho grafite compacto; título "Novo emplacamento" com uma linha de instrução; seção Dados com campos de 52px; no rodapé fixo, quatro marcadores de documento (CNH, Procuração, Pagamento, Nota) que acendem quando prontos, total em MB e botão Enviar à direita.
FORM: ficha/checklist de despacho, posição 1 da lista; signature move: barra fixa de despacho com os 4 marcadores. seed:37aea8bac8828829. A rolagem foi feita depois do build; a identidade Parvi BYD e a barra fixa foram pinadas pelo usuário, então o pin vence a forma sorteada (só tipo, paleta e densidade da marca se aplicam).
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
