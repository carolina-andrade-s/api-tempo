# 🌦️ API de Clima

API REST em Node.js que devolve o clima atual de qualquer cidade, consultando a OpenWeatherMap.

## Tecnologias
Node.js · Express · dotenv · OpenWeatherMap API

## O que tem de interessante
- **Arquitetura em camadas:** rotas, serviço e cache em arquivos separados (`routes/`, `services/`, `utils/`)
- **Cache em memória de 10 minutos:** a mesma cidade não é consultada duas vezes no provedor
- **Tratamento de erros com status corretos:** `400` (entrada inválida), `404` (cidade não existe), `502` (provedor fora do ar)
- **Chave de API protegida** em variável de ambiente (`.env` fora do Git)

## Como rodar
```bash
npm install
cp .env.example .env   # coloque sua chave da OpenWeatherMap
npm start
```
Teste: `http://localhost:3001/api/weather/taquara`

## Rotas
| Método | Rota | Descrição |
| ------ | ---- | --------- |
| GET | `/health` | Verifica se a API está no ar |
| GET | `/api/weather/:city` | Clima atual da cidade |

## Exemplo de resposta
```json
{
  "city": "Taquara",
  "country": "BR",
  "temperature": 24.3,
  "feelsLike": 24.8,
  "humidity": 68,
  "description": "nublado",
  "windSpeed": 3.1,
  "updatedAt": "2026-12-20T17:00:00.000Z",
  "fromCache": false
}
```
