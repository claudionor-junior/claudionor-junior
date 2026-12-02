const { json, iguais, criarToken, cookieSessao, espera } = require('./_lib');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return json(res, 405, { erro: 'Método não permitido' });
  if (!process.env.APP_PASSWORD || !process.env.SESSION_SECRET) {
    return json(res, 500, { erro: 'Servidor não configurado' });
  }
  const senha = req.body && typeof req.body.senha === 'string' ? req.body.senha : '';
  if (!senha || senha.length > 200 || !iguais(senha, process.env.APP_PASSWORD)) {
    await espera(1000);
    return json(res, 401, { erro: 'Senha incorreta' });
  }
  res.setHeader('Set-Cookie', cookieSessao(criarToken()));
  return json(res, 200, { ok: true });
};
