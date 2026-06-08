import axios from 'axios';

const BASE_URL = 'https://api.frankfurter.dev/v1';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

/**
 * Retorna o mapa completo de moedas disponíveis.
 * Ex: { "USD": "US Dollar", "BRL": "Brazilian Real", ... }
 */
export const getCurrencies = async () => {
  const { data } = await api.get('/currencies');
  return data;
};

/**
 * Retorna a cotação atual entre duas moedas.
 * @param {string} base   - Moeda de origem (ex: "USD")
 * @param {string} symbol - Moeda de destino (ex: "BRL")
 */
export const getExchangeRate = async (base, symbol) => {
  const { data } = await api.get('/latest', {
    params: { base, symbols: symbol },
  });
  return data;
};

/**
 * Retorna o histórico de cotações dos últimos N dias.
 * @param {string} base   - Moeda de origem
 * @param {string} symbol - Moeda de destino
 * @param {number} days   - Quantidade de dias (7 ou 30)
 */
export const getHistoricalData = async (base, symbol, days = 30) => {
  const toDate   = new Date();
  const fromDate = new Date();
  fromDate.setDate(fromDate.getDate() - days);

  const fmt = (d) => d.toISOString().split('T')[0];

  const { data } = await api.get(`/${fmt(fromDate)}..${fmt(toDate)}`, {
    params: { base, symbols: symbol },
  });
  return data;
};
