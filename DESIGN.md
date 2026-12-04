---
name: Emplacamento VD
description: Ficha de emplacamento da Parvi BYD que se fecha documento a documento até o envio.
colors:
  grafite: "#252728"
  grafite-2: "#3a3c3e"
  tinta: "#151617"
  tinta-2: "#5b5d66"
  tinta-3: "#6d6f75"
  chao: "#f2f2f2"
  folha: "#ffffff"
  filete: "#dcdde0"
  filete-forte: "#8e9098"
  ok: "#17803d"
  ok-fundo: "#eaf6ee"
  erro: "#c0262d"
  erro-fundo: "#fdf0f0"
typography:
  marca:
    fontFamily: "Montserrat, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "23px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Montserrat, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Montserrat, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    letterSpacing: "-0.01em"
  title-sm:
    fontFamily: "Montserrat, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "15px"
    fontWeight: 700
  body:
    fontFamily: "Montserrat, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  input:
    fontFamily: "Montserrat, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "16px"
    fontWeight: 500
  label:
    fontFamily: "Montserrat, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "14px"
    fontWeight: 600
  nota:
    fontFamily: "Montserrat, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "13px"
    fontWeight: 400
  micro:
    fontFamily: "Montserrat, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.15
rounded:
  ponto: "4px"
  marcador: "5px"
  r: "6px"
  pronto: "50%"
spacing:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  folha: "18px"
  xl: "24px"
  recuo-doc: "34px"
components:
  button-primary:
    backgroundColor: "{colors.grafite}"
    textColor: "{colors.folha}"
    typography: "{typography.body}"
    rounded: "{rounded.r}"
    padding: "12px 22px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.grafite-2}"
  button-primary-disabled:
    backgroundColor: "{colors.tinta-3}"
  button-enviado:
    backgroundColor: "{colors.ok}"
    textColor: "{colors.folha}"
  button-arquivo:
    backgroundColor: "{colors.folha}"
    textColor: "{colors.tinta}"
    typography: "{typography.label}"
    rounded: "{rounded.r}"
    padding: "10px 12px"
    height: "46px"
  input-text:
    backgroundColor: "{colors.folha}"
    textColor: "{colors.tinta}"
    typography: "{typography.input}"
    rounded: "{rounded.r}"
    padding: "13px 14px"
    height: "52px"
  input-text-invalid:
    backgroundColor: "{colors.erro-fundo}"
  folha:
    backgroundColor: "{colors.folha}"
    rounded: "{rounded.r}"
    padding: "16px 18px 20px"
  cabecalho:
    backgroundColor: "{colors.grafite}"
    textColor: "{colors.folha}"
    typography: "{typography.marca}"
    padding: "14px 20px"
  barra-despacho:
    backgroundColor: "{colors.folha}"
    textColor: "{colors.tinta}"
    padding: "10px 16px 12px"
  marcador-falta:
    size: "22px"
    rounded: "{rounded.marcador}"
  marcador-pronto:
    backgroundColor: "{colors.ok}"
    textColor: "{colors.folha}"
    size: "22px"
    rounded: "{rounded.pronto}"
---

# Design System: Emplacamento VD

## Overview

**Creative North Star: "A Ficha que se Fecha"**

Emplacamento VD é uma ficha de despacho da concessionária Parvi BYD, não um formulário genérico. A tela inteira é organizada em torno de um único fio: os quatro documentos (CNH, Procuração, Pagamento, Nota) que passam de "falta" para "pronto" até a ficha estar fechada e poder ser enviada. A identidade é a da Parvi: cabeçalho grafite quase preto, folhas brancas sobre chão cinza claro, Montserrat em todo lugar e a palavra "Parvi" composta em texto, 800 itálico.

A densidade é de ferramenta de trabalho: campos altos (52px) para o polegar, rótulos firmes em peso 600, números tabulares onde há contagem (CPF, chassi, "N de 4", MB). A cor quase não aparece; o sistema é monocromático em grafite e cinzas, e a cor só entra para dizer estado: verde quando algo está pronto ou foi enviado, vermelho quando há erro. O movimento é curto e funcional (160ms), com um único gesto expressivo: o traço do check que se desenha quando um documento fica pronto.

A marca BYD não é reproduzida: não há arquivo oficial no projeto, e a assinatura visual é feita só com a palavra "Parvi" em texto.

**Key Characteristics:**
- Cabeçalho grafite compacto com "Parvi" em 800 itálico, divisor fino e o nome do app.
- Folhas brancas com filete de 1px, sem sombra, sobre chão cinza.
- Cor só para estado: verde = pronto/enviado, vermelho = erro.
- Barra fixa de despacho no rodapé com os 4 marcadores, a contagem, o total em MB e o botão Enviar.
- Montserrat única, hierarquia por peso, números tabulares.

## Colors

Monocromático grafite e cinza, com dois sinais de estado e nada de cor decorativa.

### Primary
- **Grafite Parvi** (grafite): cabeçalho, botão principal, anel de foco, cursor de texto, seleção de texto e a linha de progresso do envio. É a cor da marca e da ação.
- **Grafite Aceso** (grafite-2): somente o hover do botão principal.

### Neutral
- **Tinta** (tinta): texto principal, rótulos, nomes de arquivo, valores em destaque.
- **Tinta Média** (tinta-2): instruções, notas de folha, estado "falta", tamanhos de arquivo, rótulos da checklist ainda não prontos.
- **Tinta Clara** (tinta-3): placeholder e fundo do botão desabilitado/em andamento.
- **Chão** (chao): fundo da página e fundo das miniaturas.
- **Folha** (folha): folhas, barra de despacho, campos e botões de arquivo.
- **Filete** (filete): borda das folhas, divisores entre documentos, borda superior da barra.
- **Filete Forte** (filete-forte): borda de campos e botões de arquivo, tracejado dos marcadores vazios.

### Secondary (estado)
- **Verde Pronto** (ok) com **Fundo Pronto** (ok-fundo): marcador pronto, texto "Pronto", contagem "4 de 4", linha superior da barra completa, botão "Enviado", status de sucesso.
- **Vermelho Erro** (erro) com **Fundo Erro** (erro-fundo): mensagens de campo, campo inválido (borda vermelha e fundo rosado), marcador inválido, total acima de 22 MB, status de falha. Também o hover do botão de remover arquivo, que antecipa uma ação destrutiva.

### Named Rules
**The Sinal Só Rule.** Verde aparece apenas quando um documento está pronto, a ficha está completa ou o envio foi feito. Vermelho aparece apenas para erro e para o hover da remoção de arquivo. Nenhum dos dois é usado como acento, ícone decorativo ou fundo de seção.

**The Grafite Age Rule.** A única cor de ação é o grafite cheio. Não existe botão azul, link colorido ou segundo acento.

## Typography

**Display Font:** Montserrat (auto-hospedada, variável 400–700, mais um arquivo 800 itálico; fallback system-ui, -apple-system, Segoe UI, Roboto, sans-serif)
**Body Font:** Montserrat (mesma família)

**Character:** Uma família só, geométrica e firme, como no site da concessionária. A hierarquia vem do peso e de um leve aperto de entrelinha nos títulos, não de troca de família.

### Hierarchy
- **Marca** (800 itálico, 23px, linha 1, -0.02em): a palavra "Parvi" no cabeçalho, e só ali. O nome do app ao lado é 600, 14px, branco a 88%.
- **Headline** (700, 24px; 28px a partir de 720px; linha 1.2; -0.02em): título da tela ("Novo emplacamento", "Acesso da equipe"; 22px no login).
- **Title** (700, 17px, -0.01em): título de folha ("Dados da venda", "Documentos").
- **Title pequeno** (700, 15px): nome de cada documento na lista.
- **Body** (400, 16px, linha 1.5): texto corrido; instrução da tela em 15px tinta média, até 52ch.
- **Input** (500, 16px): valor digitado. 16px é o piso para o celular não aplicar zoom.
- **Label** (600, 14px): rótulos de campo, botões de arquivo, status da barra.
- **Nota** (400–600, 13px): notas de folha, dicas, estado do documento (600), total em MB.
- **Micro** (600, 12px, linha 1.15; 13px no desktop): rótulos da checklist na barra, tamanho de arquivo (400).

### Named Rules
**The Número Tabular Rule.** Tudo que conta ou é digitado como código (CPF, chassi com +0.03em, "N de 17", "N de 4", KB/MB) usa algarismos tabulares, para que nada pule enquanto muda.

**The Peso Manda Rule.** Botões em 700, rótulos em 600, valores digitados em 500, texto em 400. Não se usa caixa alta nem letra espaçada para criar hierarquia.

## Layout

Coluna única centrada com largura máxima de 680px (login: 420px, a 8vh do topo), margem lateral de 16px no celular. A página reserva no rodapé a altura medida da barra fixa mais 32px, para nada ficar escondido atrás dela.

Ritmo: 16px entre folhas e no topo de cada folha, 18px de recuo lateral nas folhas (24px a partir de 720px), 18px entre campos, 6px entre rótulo e campo. Dentro de cada documento, ajuda, botões e lista de arquivos ficam recuados 34px, alinhados ao texto depois do marcador (22px + 12px).

Responsivo: no celular a checklist da barra empilha marcador sobre rótulo em 4 colunas iguais; a partir de 720px marcador e rótulo ficam lado a lado. Abaixo de 400px o estado do documento quebra para a linha de baixo. Com ponteiro de toque aparecem dois botões de arquivo (câmera e arquivo); com mouse, um só, de até 240px.

## Elevation & Depth

Plano por padrão. Profundidade vem de tons (folha branca sobre chão cinza) e filetes de 1px. Existe uma única sombra, e ela é estrutural: separa a barra fixa do conteúdo que rola por baixo.

### Shadow Vocabulary
- **Sombra da barra** (`box-shadow: 0 -6px 18px rgba(21,22,23,.07)`): somente na barra de despacho fixa.
- **Anel de foco de campo** (`box-shadow: 0 0 0 3px rgba(37,39,40,.18)`; vermelho `rgba(192,38,45,.18)` quando inválido): foco de campos de texto, não é elevação.

### Named Rules
**The Folha Chapada Rule.** Folhas, campos e botões não têm sombra. Se algo precisa parecer acima do resto, é porque está fixo sobre conteúdo rolando; caso contrário, filete.

## Shapes

Cantos discretos e iguais em tudo que é superfície ou controle (6px). Elementos menores descem proporcionalmente: marcador de documento 5px, ponto da checklist e miniatura 4px. A única forma que muda é o marcador: quadrado tracejado quando o documento falta (para não parecer uma caixa de seleção clicável) e círculo verde cheio quando fica pronto, com a transição do raio animada. Linhas entre arquivos de um mesmo documento são tracejadas, em eco do marcador vazio.

## Components

### Buttons
Cheios, firmes e sem enfeite.
- **Shape:** cantos discretos (6px), altura mínima 52px.
- **Primary:** grafite cheio, texto branco 700 16px, padding 12px 22px. Largura total no login; 128–150px na barra.
- **Hover / Active / Focus:** hover clareia para grafite-2; active desce 1px; foco visível com contorno grafite de 2px afastado 2px.
- **Desabilitado / enviando:** fundo tinta clara, cursor de progresso.
- **Enviado:** fundo verde, sem cursor de ação.
- **Botão de arquivo:** branco com filete forte, texto 600 14px, 46px de altura, ícone de traço de 20px; hover escurece a borda para tinta e o fundo para #fafafa. Esmaecido a 40% quando o documento já tem 2 arquivos.
- **Remover arquivo:** só ícone de lixeira, alvo de 44px, tinta média; hover em vermelho com fundo erro.
- **Link "outro envio":** texto 700 14px sublinhado, sem fundo.

### Cards / Containers (Folhas)
- **Corner Style:** 6px.
- **Background:** folha branca.
- **Shadow Strategy:** nenhuma (ver Elevation & Depth).
- **Border:** 1px filete.
- **Internal Padding:** cabeçalho 16px 18px 0 com título à esquerda e nota à direita na mesma linha de base; corpo 16px 18px 20px. A folha de documentos é uma lista de linhas divididas por filete.

### Inputs / Fields
- **Style:** fundo branco, borda 1px filete forte, cantos 6px, 52px de altura, padding 13px 14px, valor em 500.
- **Hover:** borda vai para tinta.
- **Focus:** borda grafite e anel grafite de 3px a 18%.
- **Error:** borda vermelha, fundo erro, anel vermelho no foco; mensagem vermelha 500 14px logo abaixo.
- **Dica:** 13px tinta média com o número em negrito tinta ("0 de 17 · sem as letras I, O e Q").

### Navigation (Cabeçalho)
- Faixa grafite, padding 14px 20px respeitando a área segura do topo. "Parvi" em texto 800 itálico, divisor vertical de 1px × 22px em branco a 35%, "Emplacamento VD" em 600 14px. Sem menu e sem links.

### Linha de documento
- Marcador de 22px, nome do documento (700 15px) e estado à direita (600 13px: tinta média quando falta, verde "Pronto", vermelho quando inválido). Abaixo, ajuda, botões e arquivos recuados 34px. Cada arquivo mostra miniatura de 44px (ou sigla do tipo), nome com reticências, tamanho tabular e o botão remover. Quando o documento fica completo, os botões de anexar somem.

### Barra de despacho (signature)
O fio da tela. Fixa no rodapé, fundo branco, filete superior e a única sombra do sistema; respeita a área segura inferior.
- **Checklist:** os 4 marcadores (CNH, Procuração, Pagamento, Nota fiscal) em 18px, mesma gramática da linha de documento: tracejado quando falta, borda tinta enquanto a imagem está sendo preparada, vermelho em erro, círculo verde com check desenhado (traço animado em 380ms) quando pronto.
- **Bloco de envio:** "N de 4 prontos · X de 22 MB" em 13px tabular à esquerda, botão Enviar grafite à direita. Acima de 22 MB o total fica vermelho.
- **Completa (4 de 4):** borda superior e uma linha interna de 2px ficam verdes, e a contagem fica verde.
- **Enviando:** uma linha grafite de 3px no topo da barra cresce com o progresso do upload (300ms por passo); uma linha de status com ícone aparece acima da checklist (tinta em andamento, verde em sucesso, vermelho em erro com tentar de novo).

### Motion
- Transições de estado em 160ms `cubic-bezier(.2,.7,.2,1)`; active do botão em 90ms.
- Check desenhado: `stroke-dashoffset` 24 → 0 em 380ms, atraso de 80ms.
- `prefers-reduced-motion` desliga todas as transições e animações.

## Do's and Don'ts

### Do:
- **Do** compor a marca como texto: "Parvi" em Montserrat 800 itálico, 23px, sobre grafite.
- **Do** manter folhas brancas com filete de 1px sobre o chão cinza, cantos de 6px.
- **Do** usar verde só para pronto/enviado e vermelho só para erro (e o hover de remover arquivo).
- **Do** manter alvos de toque de 44px ou mais e campos de 52px, com valor digitado em 16px.
- **Do** usar algarismos tabulares em todo número que muda ou é código.
- **Do** repetir a gramática do marcador (tracejado quando falta, círculo verde com check desenhado quando pronto) sempre que um item precisar mostrar "falta/pronto".
- **Do** mostrar foco visível: contorno grafite de 2px em botões, anel de 3px em campos.

### Don't:
- **Don't** reproduzir o logo BYD nem desenhar um logo Parvi; até existir arquivo oficial, a marca é só texto.
- **Don't** introduzir um segundo acento (azul, laranja) ou cor decorativa; a ação é grafite.
- **Don't** pôr sombra em folhas, campos ou botões; a única sombra é a da barra fixa.
- **Don't** usar o marcador vazio como caixa de seleção sólida; o tracejado existe para não parecer clicável.
- **Don't** usar verde para "dica" ou "informação", nem vermelho para destacar algo que não seja erro.
- **Don't** trocar a Montserrat por fonte do sistema em títulos ou na marca.
