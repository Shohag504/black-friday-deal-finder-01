// filters.js — one job: take the deal list and a shopper's choices, return the deals
// to show, in the order they should appear. No DOM work lives here.

import { dealScore, discountPct } from './data.js';

export const SORTS = [
  { id: 'best', name: 'Best deal first' },
  { id: 'pct', name: 'Biggest % off' },
  { id: 'saved', name: 'Biggest $ saved' },
  { id: 'price', name: 'Lowest price' },
];

export function emptyFilters() {
  return { query: '', category: 'all', store: 'all', minPct: 0, sort: 'best' };
}

function matchesQuery(deal, query) {
  if (!query) return true;
  const hay = (deal.product + ' ' + deal.store + ' ' + deal.verdict).toLowerCase();
  return query.toLowerCase().split(/\s+/).every((word) => hay.includes(word));
}

export function applyFilters(deals, filters) {
  const kept = deals.filter((deal) => {
    if (filters.category !== 'all' && deal.category !== filters.category) return false;
    if (filters.store !== 'all' && deal.store !== filters.store) return false;
    if (discountPct(deal) < filters.minPct) return false;
    return matchesQuery(deal, filters.query);
  });
  const by = {
    best: (a, b) => dealScore(b) - dealScore(a),
    pct: (a, b) => discountPct(b) - discountPct(a),
    saved: (a, b) => (b.usual - b.sale) - (a.usual - a.sale),
    price: (a, b) => a.sale - b.sale,
  };
  return kept.slice().sort(by[filters.sort] || by.best);
}

// All the deals for one product across stores, cheapest first — the compare table.
export function sameProduct(deals, group) {
  return deals
    .filter((deal) => deal.group === group)
    .slice()
    .sort((a, b) => a.sale - b.sale);
}

export function totals(deals) {
  const saved = deals.reduce((sum, deal) => sum + (deal.usual - deal.sale), 0);
  const best = deals.reduce((top, deal) => Math.max(top, discountPct(deal)), 0);
  return { count: deals.length, saved: Math.round(saved), bestPct: best };
}
