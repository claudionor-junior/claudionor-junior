// /api/signed-urls - implementado em etapa posterior.
module.exports = (req, res) => {
  res.statusCode = 501;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify({ erro: 'Ainda não implementado' }));
};
