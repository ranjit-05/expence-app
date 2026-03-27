// useCurrency.js — Currency formatting with optional conversion
import { useFinance } from '../context/FinanceContext';

const CURRENCY_SYMBOLS = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
};

export function useCurrency() {
  const { currency, exchangeRates } = useFinance();

  function formatAmount(amount, targetCurrency = currency) {
    let converted = amount;

    if (exchangeRates && targetCurrency !== 'INR') {
      // exchangeRates is based on INR as base
      const rate = exchangeRates[targetCurrency];
      if (rate) converted = amount / rate;
    }

    const symbol = CURRENCY_SYMBOLS[targetCurrency] || targetCurrency + ' ';

    return symbol + converted.toLocaleString('en-IN', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });
  }

  function formatCompact(amount) {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)}Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
    if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`;
    return `₹${amount.toLocaleString('en-IN')}`;
  }

  return {
    formatAmount,
    formatCompact,
    currency,
    symbol: CURRENCY_SYMBOLS[currency] || '₹',
    availableCurrencies: Object.keys(CURRENCY_SYMBOLS),
  };
}
