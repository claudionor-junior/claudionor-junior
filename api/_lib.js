// Helpers compartilhados das funções serverless.
const crypto = require('crypto');

const COOKIE = 'sessao';
const DURACAO_S = 12 * 60 * 60; // 12 h

function json(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(obj));
}

// Compara strings em tempo constante (via hash, para igualar o tamanho).
function iguais(a, b) {
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function assinar(dados) {
  return crypto.createHmac('sha256', process.env.SESSION_SECRET).update(dados).digest('base64url');
}

function criarToken() {
  const exp = Math.floor(Date.now() / 1000) + DURACAO_S;
  const dados = String(exp);
  return dados + '.' + assinar(dados);
}

function tokenValido(token) {
  if (!token || !process.env.SESSION_SECRET) return false;
  const i = token.indexOf('.');
  if (i < 1) return false;
  const dados = token.slice(0, i);
  const sig = token.slice(i + 1);
  if (!iguais(sig, assinar(dados))) return false;
  const exp = Number(dados);
  return Number.isFinite(exp) && exp > Math.floor(Date.now() / 1000);
}

function lerCookie(req, nome) {
  for (const parte of String(req.headers.cookie || '').split(';')) {
    const [k, ...v] = parte.trim().split('=');
    if (k === nome) return v.join('=');
  }
  return null;
}

function temSessao(req) {
  return tokenValido(lerCookie(req, COOKIE));
}

function cookieSessao(token) {
  return `${COOKIE}=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${DURACAO_S}`;
}

// Retorna true se a requisição está autenticada; senão já responde 401.
function exigirSessao(req, res) {
  if (temSessao(req)) return true;
  json(res, 401, { erro: 'Sessão expirada. Entre novamente.' });
  return false;
}

const espera = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- Regras dos anexos (usadas em signed-urls e enviar) ---------- */
const BUCKET = 'docs';
const DOCS = ['cnh', 'procuracao', 'pagamento', 'nf'];
const MAX_POR_DOC = 2;
const TIPOS = { 'image/jpeg': 'jpg', 'application/pdf': 'pdf' }; // imagens chegam já convertidas em JPEG
const MAX_IMG = 5 * 1024 * 1024; // imagem já comprimida
const MAX_PDF = 8 * 1024 * 1024;
const MAX_TOTAL = 22 * 1024 * 1024; // limite do Gmail é 25 MB
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

// Cliente do Supabase com service role (só no servidor). Null se faltar configuração.
function supabaseAdmin() {
  const url = process.env.SUPABASE_URL, chave = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !chave) return null;
  const { createClient } = require('@supabase/supabase-js');
  return createClient(url, chave, { auth: { persistSession: false, autoRefreshToken: false } });
}

module.exports = {
  json, iguais, criarToken, temSessao, cookieSessao, exigirSessao, espera,
  BUCKET, DOCS, MAX_POR_DOC, TIPOS, MAX_IMG, MAX_PDF, MAX_TOTAL, UUID_RE, supabaseAdmin
};
