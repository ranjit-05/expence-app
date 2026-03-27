// utils/currencyFormatter.js — Standalone formatting utilities

export const CATEGORIES_EXPENSE = [
  'Food',
  'Travel',
  'Rent',
  'Shopping',
  'Entertainment',
  'Health',
  'Utilities',
  'Subscriptions',
];

export const CATEGORIES_INCOME = ['Income'];

export const ALL_CATEGORIES = ['Income', ...CATEGORIES_EXPENSE];

export const CATEGORY_COLORS = {
  Income:        '#00c87a',
  Food:          '#f59e0b',
  Travel:        '#3b82f6',
  Rent:          '#8b5cf6',
  Shopping:      '#ec4899',
  Entertainment: '#14b8a6',
  Health:        '#ef4444',
  Utilities:     '#6366f1',
  Subscriptions: '#f97316',
};

export const CATEGORY_ICONS = {
  Income:        '💰',
  Food:          '🍔',
  Travel:        '✈️',
  Rent:          '🏠',
  Shopping:      '🛍️',
  Entertainment: '🎬',
  Health:        '💊',
  Utilities:     '⚡',
  Subscriptions: '📱',
};

/**
 * Format INR currency
 */
export function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

/**
 * Format compact INR (e.g. ₹1.2L)
 */
export function formatCompact(amount) {
  const n = Number(amount);
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)}Cr`;
  if (n >= 100000)   return `₹${(n / 100000).toFixed(1)}L`;
  if (n >= 1000)     return `₹${(n / 1000).toFixed(1)}K`;
  return `₹${n.toLocaleString('en-IN')}`;
}
