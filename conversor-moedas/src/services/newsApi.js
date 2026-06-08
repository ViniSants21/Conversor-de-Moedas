import axios from 'axios';

const BASE_URL = 'https://gnews.io/api/v4';

/* Termos de busca para cada código de moeda */
const CURRENCY_TERMS = {
  USD: 'dólar americano',
  EUR: 'euro',
  BRL: 'real brasileiro',
  GBP: 'libra esterlina',
  JPY: 'iene japonês',
  CHF: 'franco suíço',
  CAD: 'dólar canadense',
  AUD: 'dólar australiano',
  CNY: 'yuan chinês',
  ARS: 'peso argentino',
  MXN: 'peso mexicano',
  CLP: 'peso chileno',
  COP: 'peso colombiano',
  SEK: 'coroa sueca',
  NOK: 'coroa norueguesa',
  DKK: 'coroa dinamarquesa',
  INR: 'rúpia indiana',
  KRW: 'won sul-coreano',
  SGD: 'dólar de Singapura',
  HKD: 'dólar de Hong Kong',
  NZD: 'dólar neozelandês',
  ZAR: 'rand sul-africano',
  TRY: 'lira turca',
  RUB: 'rublo russo',
  PLN: 'zloty polonês',
};

/**
 * Busca notícias relacionadas à moeda informada via GNews API.
 * @param {string} currency - Código ISO da moeda (ex: "USD")
 * @returns {Promise<Array>} Lista de artigos (máx 5)
 */
export const getCurrencyNews = async (currency) => {
  const apiKey = import.meta.env.VITE_GNEWS_API_KEY;

  if (!apiKey || apiKey === 'SUA_CHAVE_AQUI') {
    throw new Error('API_KEY_MISSING');
  }

  const term = CURRENCY_TERMS[currency] || currency;

  const { data } = await axios.get(`${BASE_URL}/search`, {
    params: {
      q:    term,
      lang: 'pt',
      max:  5,
      sortby: 'publishedAt',
      token: apiKey,
    },
    timeout: 10000,
  });

  return data.articles?.slice(0, 5) ?? [];
};
