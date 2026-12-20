// Rotas: validam a entrada, chamam o serviço e devolvem a resposta
const express = require('express');
const { getWeatherByCity, CityNotFoundError } = require('../services/weatherService');

const router = express.Router();

router.get('/weather/:city', async (req, res) => {
  const cidade = req.params.city.trim();

  // 400: erro de quem fez a requisição
  if (cidade.length < 2) {
    return res.status(400).json({ error: 'Informe o nome de uma cidade válida.' });
  }

  try {
    const clima = await getWeatherByCity(cidade);
    res.json(clima);
  } catch (erro) {
    // 404: cidade não existe | 502: falha no provedor externo
    if (erro instanceof CityNotFoundError) {
      return res.status(404).json({ error: erro.message });
    }
    res.status(502).json({ error: erro.message });
  }
});

module.exports = router;
