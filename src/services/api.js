// services/api.js — External API integrations
import axios from 'axios';

const EXCHANGE_BASE_URL = 'https://api.exchangerate-api.com/v4/latest';

/**
 * Fetches live exchange rates from exchangerate-api.com
 * @param {string} base - Base currency (e.g. 'INR')
 * @returns {Promise<Object>} - Exchange rates object { USD: 0.012, EUR: 0.011, ... }
 */
export async function fetchExchangeRates(base = 'INR') {
  const response = await axios.get(`${EXCHANGE_BASE_URL}/${base}`, {
    timeout: 5000,
  });
  return response.data.rates;
}

/**
 * Fetches financial news headlines (optional feature)
 * Requires a newsapi.org API key
 * @param {string} apiKey
 * @returns {Promise<Array>} - Array of news articles
 */
export async function fetchFinancialNews(apiKey) {
  if (!apiKey) return [];
  const response = await axios.get('https://newsapi.org/v2/top-headlines', {
    params: {
      category: 'business',
      language: 'en',
      pageSize: 5,
      apiKey,
    },
    timeout: 5000,
  });
  return response.data.articles || [];
}
