// POST /api/signed-urls
// Recebe a lista de arquivos (documento, tipo, tamanho), valida e devolve
// uma URL de upload assinada para cada um, numa pasta com UUID novo.
// O navegador sobe os arquivos direto para o Supabase (evita o limite de
// ~4,5 MB do corpo de requisição da Vercel).
const crypto = require('crypto');
const {
  json, exigirSessao, BUCKET, DOCS, MAX_POR_DOC, TIPOS, MAX_IMG, MAX_PDF, MAX_TOTAL, supabaseAdmin
} = require('./_lib');

function validar(lista) {
  if (!Array.isArray(lista) || lista.length === 0) return 'Nenhum arquivo informado.';
  if (lista.length > DOCS.length * MAX_POR_DOC) return 'Arquivos demais.';
  const porDoc = Object.fromEntries(DOCS.map((d) => [d, 0]));
  let total = 0;
  for (const a of lista) {
    if (!a || typeof a !== 'object') return 'Arquivo inválido.';
    if (!DOCS.includes(a.doc)) return 'Documento desconhecido.';
    if (!TIPOS[a.tipo]) return 'Tipo de arquivo não aceito.';
    const tam = a.tamanho;
    if (!Number.isInteger(tam) || tam <= 0) return 'Tamanho de arquivo inválido.';
    if (a.tipo === 'application/pdf' && tam > MAX_PDF) return 'PDF maior que 8 MB.';
    if (a.tipo === 'image/jpeg' && tam > MAX_IMG) return 'Imagem grande demais.';
    porDoc[a.doc]++;
    total += tam;
  }
  for (const d of DOCS) {
    if (porDoc[d] === 0) return 'Falta anexar um dos documentos.';
    if (porDoc[d] > MAX_POR_DOC) return `Máximo de ${MAX_POR_DOC} arquivos por documento.`;
  }
  if (total > MAX_TOTAL) return 'Os anexos passam de 22 MB. Tire fotos com menos detalhes ou envie PDFs menores.';
  return '';
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return json(res, 405, { erro: 'Método não permitido' });
  if (!exigirSessao(req, res)) return;

  const sb = supabaseAdmin();
  if (!sb || !process.env.SUPABASE_PUBLISHABLE_KEY) {
    return json(res, 500, { erro: 'Armazenamento não configurado no servidor.' });
  }

  const lista = req.body && req.body.arquivos;
  const problema = validar(lista);
  if (problema) return json(res, 400, { erro: problema });

  // Caminhos gerados no servidor: nunca usam o nome original do arquivo.
  const pasta = crypto.randomUUID();
  const contagem = {};
  const caminhos = lista.map((a) => {
    contagem[a.doc] = (contagem[a.doc] || 0) + 1;
    return `${pasta}/${a.doc}-${contagem[a.doc]}.${TIPOS[a.tipo]}`;
  });

  try {
    const uploads = await Promise.all(caminhos.map(async (caminho) => {
      const { data, error } = await sb.storage.from(BUCKET).createSignedUploadUrl(caminho);
      if (error) throw error;
      return { caminho, token: data.token };
    }));
    return json(res, 200, {
      uuid: pasta,
      uploads,
      supabaseUrl: process.env.SUPABASE_URL,
      supabaseKey: process.env.SUPABASE_PUBLISHABLE_KEY // chave pública, pode ir ao navegador
    });
  } catch (e) {
    console.error('signed-urls: falha ao criar URLs', e && e.message); // sem dados pessoais
    return json(res, 502, { erro: 'Não foi possível preparar o envio. Tente de novo.' });
  }
};

module.exports.validar = validar;
