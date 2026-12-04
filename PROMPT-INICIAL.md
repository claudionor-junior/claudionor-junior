# Prompt para iniciar/continuar o projeto "Emplacamento VD" em outro chat

(Copie tudo abaixo e cole no novo chat.)

---

Vou continuar um projeto já iniciado. Leia o contexto e a especificação abaixo e use-os como referência durante todo o trabalho.

## Estado atual (já feito e testado)
- Repositório GitHub: claudionor-junior/claudionor-junior, branch `claude/zen-cori-qeucpm`. O CLAUDE.md na raiz já tem a especificação completa. Se o repositório estiver disponível, clone/leia a branch e continue dali; se não, recrie a partir da especificação abaixo.
- Etapa 1 (esqueleto): pronta. public/index.html, api/*.js, vercel.json (cron), package.json, .env.example, .gitignore. `scripts/dev.js` é um servidor local que imita a Vercel (`npm run dev`), porque `vercel dev` exige login.
- Etapa 2 (login e sessão): pronta. POST /api/login e GET /api/me, cookie HMAC HttpOnly/Secure/SameSite=Strict de 12 h, espera de 1 s no erro. Helpers em api/_lib.js.
- Etapa 3 (formulário): pronta. 4 campos com validação (CPF com dígitos, chassi 17 sem I/O/Q), 4 slots de anexo (até 2 arquivos, JPG/PNG/HEIC/PDF, "Tirar foto" no celular), validação no cliente.
- Etapa 4 (compressão e upload): pronta no código e testada com um bucket simulado. As imagens são reduzidas ao anexar (canvas, 1800 px, JPEG 0,72; PNG vira JPEG; HEIC abre direto no Safari ou é convertido com heic2any por CDN). POST /api/signed-urls valida documento/tipo/tamanho/total (regras em api/_lib.js) e gera caminhos `<uuid>/<doc>-<n>.jpg|pdf` no servidor; o navegador sobe com uploadToSignedUrl (supabase-js 2.120.0 por CDN), com 2 tentativas por arquivo e botão "Tentar de novo". Visual revisado (ícones SVG, selo por documento, total dos anexos, barra de progresso). Falta o teste com o Supabase real (bucket "docs" e variáveis SUPABASE_* configuradas pelo dono).
- Redesign visual (skill impeccable): identidade da concessionária Parvi BYD (grafite, branco, Montserrat em public/fonts, "Parvi" em texto, sem logo BYD), barra fixa com os 4 documentos, estado "Enviado". O sistema visual está em DESIGN.md e o contexto do produto em PRODUCT.md; seguir os dois nas próximas telas.
- A fazer: **etapa 5** (POST /api/enviar: recebe uuid, campos e caminhos; o ponto de ligação está marcado no index.html com "Etapa 5"), depois 6, 7 e 8.
- Observação: o README.md do repositório é o cartão do perfil do GitHub; não sobrescrever. O guia do app vai em LEIA-ME-APP.md.
- Ainda não definido: MAIL_TO da gerente (usar e-mail de teste do dono). Segredos nunca no chat: o dono preenche as variáveis no .env local e na Vercel.

## Especificação completa

Título e logo do app: **Emplacamento VD** (usar em `<title>`, no cabeçalho e no e-mail).

Você vai construir, do zero e em etapas, uma aplicação web para uma concessionária. Use este texto como referência durante todo o trabalho.

## Objetivo
Web app simples para ~10 vendedores. O vendedor abre um link (Android, iPhone ou PC), preenche 4 campos, anexa 4 documentos e clica em Enviar. A aplicação manda um e-mail pronto para a gerente, com os dados no corpo e os documentos em anexo. Depois do envio, os arquivos são apagados. Não há histórico nem consulta: a tarefa termina no envio.

## Decisões fechadas
- Web app responsivo, mobile-first. Sem app nativo.
- Acesso por senha única compartilhada, validada no servidor.
- Sem banco de dados de cadastros, sem painel, sem login individual.
- Nada fica guardado: apagar os arquivos logo após o e-mail ser enviado.
- E-mail via SMTP de um Gmail dedicado (senha de app), com destino ao e-mail corporativo da gerente.
- Interface em português do Brasil.

## Campos (todos obrigatórios)
Nome do vendedor (campo livre), Nome do cliente, CPF (validar formato e dígitos), Chassi (17 caracteres, sem I, O, Q).

## Documentos (todos obrigatórios)
1. CNH  2. Procuração de emplacamento  3. Comprovante de pagamento  4. Nota fiscal
Aceitar JPG, PNG, HEIC (converter) e PDF. Cada documento aceita até 2 arquivos (ex.: frente e verso). No celular o campo deve oferecer câmera ou arquivo; no PC, escolher do disco.

## Stack
- Frontend: HTML + CSS + JS puro, em public/.
- Backend: funções serverless Node.js na Vercel, em api/.
- Supabase Storage, bucket PRIVADO "docs", só como armazenamento temporário.
- nodemailer com SMTP do Gmail (smtp.gmail.com, porta 465).
- Compressão de imagem no navegador (canvas): lado máximo ~1800 px, JPEG ~0,72. PDFs sem alteração (máx. 8 MB cada).

## Fluxo
1. POST /api/login com a senha. Se correta, cookie de sessão assinado (HMAC), HttpOnly, Secure, SameSite=Strict, 12 h. Esperar 1 s em caso de erro. GET /api/me confirma a sessão ao abrir a página.
2. O usuário preenche e anexa. O navegador comprime as imagens.
3. POST /api/signed-urls valida nome/tipo/tamanho dos arquivos e devolve URLs de upload assinadas (createSignedUploadUrl) numa pasta com UUID novo.
4. O navegador envia cada arquivo com uploadToSignedUrl (supabase-js por CDN). Isso evita o limite de ~4,5 MB do corpo de requisição da Vercel.
5. POST /api/enviar recebe UUID, campos e caminhos, baixa os arquivos, monta o e-mail (campos em tabela HTML, escapados), anexa e envia. Se enviou, apaga os arquivos do bucket.
6. A tela mostra "Enviado" ou um erro claro com opção de tentar de novo, sem perder o que foi digitado. Impedir envio duplicado (desabilitar o botão durante o envio).
7. GET /api/limpar (Vercel Cron, 1x ao dia, protegido por CRON_SECRET) apaga pastas com mais de 24 h, por causa de envios que falharam no meio.

## Segurança e LGPD (obrigatório)
- Bucket privado, sem políticas públicas. Só o servidor (service role) lê e apaga.
- service_role e senha do Gmail só em variáveis de ambiente da Vercel, nunca no código nem no navegador.
- Validar no servidor: sessão, tipos, tamanho, quantidade, UUID, e que os caminhos pertencem àquela pasta (sem "..").
- Escapar todo texto digitado antes de colocar no HTML do e-mail.
- Não registrar CPF, nomes ou conteúdo de arquivos em logs. Sem analytics.
- Bloquear envio se o total de anexos passar de ~22 MB (limite do Gmail é 25 MB), com mensagem clara.

## Variáveis de ambiente
APP_PASSWORD, SESSION_SECRET, SUPABASE_URL, SUPABASE_SERVICE_KEY, SUPABASE_PUBLISHABLE_KEY, SMTP_HOST=smtp.gmail.com, SMTP_PORT=465, SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO, CRON_SECRET.
Criar um .env.example com esses nomes (sem valores) e um .gitignore que ignore .env.

## Estrutura
public/index.html, api/_lib.js, api/login.js, api/me.js, api/signed-urls.js, api/enviar.js, api/limpar.js, vercel.json (cron diário), package.json (@supabase/supabase-js, nodemailer), README.md curto (como trocar a senha e o destinatário).

## Como trabalhar
Fazer uma etapa por vez e rodar/testar antes de seguir:
1. Esqueleto do projeto. Pronto quando "vercel dev" sobe.
2. Login e sessão. Pronto quando senha errada é recusada e a certa libera o formulário.
3. Formulário, validações e 4 slots de anexo, funcionando bem no celular e no PC.
4. Compressão e upload via URLs assinadas. Pronto quando os arquivos aparecem no bucket já reduzidos.
5. Envio do e-mail com anexos e exclusão depois. Pronto quando o e-mail chega e o bucket fica vazio.
6. Limpeza diária com cron.
7. Testes: foto de câmera, PDF, HEIC, internet ruim, SMTP com erro (erro tratado), duplo clique em Enviar.
8. Deploy na Vercel e README.

## Regras
- Não pedir nem escrever segredos no chat. Quando precisar de valores (chaves, senhas), dizer quais variáveis criar e onde; o dono preenche.
- Etapas manuais são do dono: criar o bucket no Supabase (`insert into storage.buckets (id,name,public) values ('docs','docs',false);`), criar a senha de app do Gmail e configurar variáveis na Vercel. Dar os comandos/passos exatos quando chegar nelas.
- MAIL_TO ainda não foi definido: usar um e-mail de teste do dono até ele informar o da gerente.
- Fora de escopo: histórico, painel, login individual, banco de cadastros, notificações, app nativo.
- Se algo na especificação for ambíguo ou arriscado, perguntar antes de decidir.

Continue pela etapa 5 (antes, confirme com o dono se o bucket e as variáveis SUPABASE_* já estão configurados para testar a etapa 4 de verdade).
