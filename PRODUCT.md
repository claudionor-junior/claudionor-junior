# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Cerca de 10 vendedores da concessionária Parvi BYD. Usam principalmente no celular, ao lado do cliente, na mesa de negociação ou no fechamento da venda, com pressa e o cliente esperando. Também usam no PC da loja, com arquivos já escaneados ou recebidos por WhatsApp/e-mail. O trabalho deles: mandar para a gerente os dados e os 4 documentos de emplacamento de uma venda, sem erro e numa tentativa só.

A gerente recebe o resultado por e-mail; ela não usa a tela do app.

## Product Purpose
Emplacamento VD substitui o envio solto de fotos e PDFs por WhatsApp/e-mail: um formulário único que valida os dados (CPF, chassi), exige os 4 documentos, reduz as fotos e entrega à gerente um e-mail pronto, com tudo anexado. Sucesso é o vendedor terminar em poucos minutos no celular e a gerente receber um pacote completo e legível. Nada fica guardado depois do envio.

## Positioning
Ferramenta interna de uma tarefa só, sem cadastro, histórico ou painel. Abre por link, entra com uma senha da equipe e termina no "Enviado".

## Operating Context
- Fluxo: senha → 4 campos (nome do vendedor, nome do cliente, CPF, chassi) → 4 documentos (CNH, procuração de emplacamento, comprovante de pagamento, nota fiscal; até 2 arquivos cada) → Enviar → e-mail para a gerente.
- No celular o vendedor fotografa os documentos na hora; no PC escolhe arquivos do disco.
- O cliente pode estar vendo a tela do vendedor durante o preenchimento.

## Capabilities and Constraints
- HTML + CSS + JS puro em public/, funções serverless Node na Vercel, Supabase Storage temporário, e-mail por SMTP do Gmail.
- JPG, PNG, HEIC e PDF; fotos reduzidas no navegador; total de anexos até 22 MB.
- Interface em português do Brasil.
- Fora de escopo: histórico, painel, login individual, banco de cadastros, notificações, app nativo.
- LGPD: dados pessoais (CPF, documentos) não vão para logs nem analytics.

## Brand Commitments
- Nome e título do app: **Emplacamento VD**.
- Seguir a identidade visual da concessionária **Parvi BYD** (referência: parvibyd.com.br — grafite quase preto, branco, cinzas claros, Montserrat, marca "Parvi" em itálico forte). Logo oficial ainda não fornecido.
- O e-mail para a gerente é simples (tabela limpa com os dados), fora do padrão visual do app.

## Evidence on Hand
Sem logo oficial em arquivo no projeto. Não usar logos de terceiros (BYD) sem o arquivo oficial fornecido pela concessionária.

## Product Principles
1. Uma tentativa só: erros são apontados no campo, antes do envio, e nada digitado se perde quando algo falha.
2. Rápido com o cliente ao lado: o caminho do topo ao Enviar é óbvio e curto no celular.
3. Confiança na entrega: o vendedor sempre sabe o que falta, o que já está pronto e se foi enviado.
4. Nada guardado: o app não promete nem mostra histórico.

## Accessibility & Inclusion
Alvos de toque de 44px ou mais, contraste AA, uso com uma mão no celular, foco visível no PC.
