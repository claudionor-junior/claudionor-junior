const { json, temSessao } = require('./_lib');

module.exports = (req, res) => {
  if (req.method !== 'GET') return json(res, 405, { erro: 'Método não permitido' });
  if (!temSessao(req)) return json(res, 401, { ok: false });
  return json(res, 200, { ok: true });
};
