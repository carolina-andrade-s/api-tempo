// Ponto de entrada: carrega as variáveis do .env e sobe o servidor
require('dotenv').config();
const express = require('express');
const weatherRoutes = require('./routes/weatherRoutes');

const app = express();
const PORTA = process.env.PORT || 3001;

// Página inicial: lista as rotas disponíveis
app.get('/', (req, res) => {
  res.json({
    mensagem: 'API de Clima no ar',
    rotas: ['/health', '/api/weather/:city'],
  });
});

// Health check: mostra se o servidor está no ar
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Todas as rotas de clima ficam em /api
app.use('/api', weatherRoutes);

app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});