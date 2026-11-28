// views.js — one job: turn deals into HTML. It reads the data and the filters,
// it never fetches anything and never touches the address bar.

import { CATEGORIES, STORES, categoryName, dealScore, discountPct, savedAmount, storeName } from './data.js';
import { sameProduct } from './filters.js';

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

const VERDICT_CLASS = { 'NEW LOW': 'verdict-low', 'REAL DEAL': 'verdict-real', SOLID: 'verdict-solid', ROUTINE: 'verdict-routine' };

export function verdictBadge(deal) {
  return '<span class="verdict ' + (VERDICT_CLASS[deal.verdict] || '') + '">' + deal.verdict + '</span>';
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  return '' +
    '<article class="card">' +
      '<div class="card-top"><span class="store">' + storeName(deal.store) + '</span>' + verdictBadge(deal) + '</div>' +
      '<h3 class="card-name"><a href="#/deal/' + deal.id + '">' + deal.product + '</a></h3>' +
      '<p class="card-cat">' + categoryName(deal.category) + ' &middot; Deal score ' + dealScore(deal) + '/100</p>' +
      '<p class="card-price"><span class="sale">' + money(deal.sale) + '</span> <s class="usual">' + money(deal.usual) + '</s> <span class="pct">-' + pct + '%</span></p>' +
      '<p class="card-save">You save ' + money(savedAmount(deal)) + '</p>' +
      '<p class="card-why">' + deal.verdictWhy + '</p>' +
      '<p class="card-checked">Checked ' + deal.checked + ' &middot; ' + deal.source + '</p>' +
      '<p class="card-links"><a class="btn" href="' + deal.url + '" target="_blank" rel="noopener">View at ' + storeName(deal.store) + ' &rarr;</a> <a class="details" href="#/deal/' + deal.id + '">Details</a></p>' +
    '</article>';
}

export function dealList(deals) {
  if (!deals.length) {
    return '<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>';
  }
  return '<div class="grid">' + deals.map(dealCard).join('') + '</div>';
}

export function dealDetail(deal, allDeals) {
  const pct = discountPct(deal);
  const others = sameProduct(allDeals, deal.group).filter((d) => d.id !== deal.id);
  let compare = '';
  if (others.length) {
    const rows = sameProduct(allDeals, deal.group).map((d) =>
      '<tr' + (d.id === deal.id ? ' class="here"' : '') + '><td>' + storeName(d.store) + '</td><td>' + money(d.sale) + '</td><td>-' + discountPct(d) + '%</td><td>' + (d.id === deal.id ? 'This deal' : '<a href="#/deal/' + d.id + '">View</a>') + '</td></tr>'
    ).join('');
    compare = '<section class="compare"><h2>Same product at other stores</h2>' +
      '<table><thead><tr><th>Store</th><th>Price</th><th>Off</th><th></th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="compare-note">The cheapest store for this product is highlighted. Prices were all checked ' + deal.checked + '.</p></section>';
  }
  return '' +
    '<p class="back"><a href="#/">&larr; All deals</a></p>' +
    '<article class="detail">' +
      '<div class="card-top"><span class="store">' + storeName(deal.store) + '</span>' + verdictBadge(deal) + '</div>' +
      '<h2>' + deal.product + '</h2>' +
      '<p class="card-cat">' + categoryName(deal.category) + ' &middot; Deal score ' + dealScore(deal) + '/100</p>' +
      '<p class="detail-price"><span class="sale">' + money(deal.sale) + '</span> <s class="usual">' + money(deal.usual) + '</s> <span class="pct">-' + pct + '%</span></p>' +
      '<p class="card-save">You save ' + money(savedAmount(deal)) + ' off the usual price of ' + money(deal.usual) + '.</p>' +
      '<h3>Is it really a deal?</h3><p>' + deal.verdictWhy + '</p>' +
      '<h3>What you need to act</h3><p>' + deal.note + '</p>' +
      '<p><a class="btn big" href="' + deal.url + '" target="_blank" rel="noopener">Buy at ' + storeName(deal.store) + ' &rarr;</a></p>' +
      '<p class="card-checked">Price checked ' + deal.checked + ' &middot; Source: ' + deal.source + '. Prices can change or sell out; the store page is the final word.</p>' +
    '</article>' + compare;
}

export function filterBar(filters) {
  const cats = CATEGORIES.map((c) =>
    '<button class="chip' + (filters.category === c.id ? ' on' : '') + '" data-cat="' + c.id + '">' + c.name + '</button>'
  ).join('');
  const stores = STORES.map((s) =>
    '<button class="chip' + (filters.store === s.id ? ' on' : '') + '" data-store="' + s.id + '">' + s.name + '</button>'
  ).join('');
  return '' +
    '<div class="filters">' +
      '<label class="search">Search <input id="q" type="search" placeholder="Try &ldquo;airpods&rdquo; or &ldquo;TV&rdquo;" value="' + filters.query.replace(/"/g, '&quot;') + '"></label>' +
      '<div class="group"><span>Category</span><button class="chip' + (filters.category === 'all' ? ' on' : '') + '" data-cat="all">All</button>' + cats + '</div>' +
      '<div class="group"><span>Store</span><button class="chip' + (filters.store === 'all' ? ' on' : '') + '" data-store="all">All</button>' + stores + '</div>' +
      '<div class="group"><span>At least</span>' +
        [0, 25, 40, 50].map((p) => '<button class="chip' + (filters.minPct === p ? ' on' : '') + '" data-min="' + p + '">' + (p === 0 ? 'Any discount' : p + '% off') + '</button>').join('') +
      '</div>' +
      '<label class="sort">Sort <select id="sort">' +
        '<option value="best">Best deal first</option><option value="pct">Biggest % off</option><option value="saved">Biggest $ saved</option><option value="price">Lowest price</option>' +
      '</select></label>' +
    '</div>';
}
