// Única parte do código que conhece a OpenWeatherMap.
// Se trocar de provedor, só este arquivo muda.
const cache = require('../utils/cache');

class CityNotFoundError extends Error {}
class WeatherProviderError extends Error {}

async function getWeatherByCity(cidade) {
  const chave = cidade.toLowerCase();

  // Se consultou a mesma cidade há menos de 10 min, usa o cache
  const salvo = cache.buscar(chave);
  if (salvo) return { ...salvo, fromCache: true };

  const url =
    'https://api.openweathermap.org/data/2.5/weather' +
    `?q=${encodeURIComponent(cidade)}` +
    `&appid=${process.env.OPENWEATHER_API_KEY}` +
    '&units=metric&lang=pt_br';

  let resposta;
  try {
    resposta = await fetch(url);
  } catch {
    throw new WeatherProviderError('Não foi possível contatar o serviço de clima.');
  }

  if (resposta.status === 404) {
    throw new CityNotFoundError(`Cidade "${cidade}" não encontrada.`);
  }
  if (!resposta.ok) {
    throw new WeatherProviderError('Erro no provedor de clima. Verifique a chave de API.');
  }

  const dados = await resposta.json();

  // Converte a resposta do provedor para o formato da nossa API
  const clima = {
    city: dados.name,
    country: dados.sys.country,
    temperature: dados.main.temp,
    feelsLike: dados.main.feels_like,
    humidity: dados.main.humidity,
    description: dados.weather[0].description,
    windSpeed: dados.wind.speed,
    updatedAt: new Date().toISOString(),
  };

  cache.salvar(chave, clima);
  return { ...clima, fromCache: false };
}

module.exports = { getWeatherByCity, CityNotFoundError, WeatherProviderError };
