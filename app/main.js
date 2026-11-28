// main.js — one job: wire the page together. It owns the address bar (hash routes),
// the filter state, and re-rendering when either changes. All deal math lives in
// data.js, all filtering in filters.js, all HTML in views.js.

import { CHECKED_ON, DEALS } from './data.js';
import { applyFilters, emptyFilters, totals } from './filters.js';
import { dealDetail, dealList, filterBar } from './views.js';

const root = document.getElementById('app');
const filters = emptyFilters();

function storeEnds() {
  return 'Best Buy doorbusters end Sat 28 Nov &middot; Walmart &amp; Target end Sun 29 Nov &middot; Amazon ends Mon 30 Nov';
}

function render() {
  const hash = location.hash || '#/';
  const dealMatch = hash.match(/^#\/deal\/([\w-]+)$/);
  const catMatch = hash.match(/^#\/cat\/([\w-]+)$/);
  if (dealMatch) {
    const deal = DEALS.find((d) => d.id === dealMatch[1]);
    root.innerHTML = deal ? dealDetail(deal, DEALS) : '<p class="empty">That deal is gone. <a href="#/">Back to all deals</a>.</p>';
    window.scrollTo(0, 0);
    return;
  }
  if (catMatch) filters.category = catMatch[1];
  const shown = applyFilters(DEALS, filters);
  const t = totals(DEALS);
  root.innerHTML =
    '<p class="intro">Every price below was checked on ' + CHECKED_ON + ' at the named store. ' +
    'The verdict on each deal says honestly whether it is a new low, a real cut, or a routine sale.</p>' +
    '<p class="stats"><strong>' + t.count + ' deals</strong> &middot; <strong>4 stores</strong> &middot; <strong>$' + t.saved.toLocaleString('en-US') + ' total savings</strong> &middot; best cut <strong>-' + t.bestPct + '%</strong></p>' +
    filterBar(filters) +
    '<p class="count">' + shown.length + ' of ' + DEALS.length + ' deals</p>' +
    dealList(shown) +
    '<section class="how"><h2>How we check a deal</h2>' +
    '<p>1. Read the price on the store&rsquo;s own page (or in a deals roundup that names the store and its check time). ' +
    '2. Compare it with the store&rsquo;s usual price — the discount is computed from those two numbers, never typed in. ' +
    '3. Give an honest verdict: NEW LOW means the lowest price yet, REAL DEAL a deep genuine cut, SOLID a fair saving, ROUTINE a small cut you should only take if you need the thing now.</p>' +
    '<p>' + storeEnds() + '. Prices can change or sell out; the store page is the final word.</p></section>';
  const q = document.getElementById('q');
  if (q) {
    q.value = filters.query;
    q.addEventListener('input', () => { filters.query = q.value; render(); keepFocus(); });
  }
  const sort = document.getElementById('sort');
  if (sort) {
    sort.value = filters.sort;
    sort.addEventListener('change', () => { filters.sort = sort.value; render(); });
  }
  root.querySelectorAll('[data-cat]').forEach((button) => {
    button.addEventListener('click', () => {
      filters.category = button.dataset.cat;
      location.hash = filters.category === 'all' ? '#/' : '#/cat/' + filters.category;
    });
  });
  root.querySelectorAll('[data-store]').forEach((button) => {
    button.addEventListener('click', () => { filters.store = button.dataset.store; render(); });
  });
  root.querySelectorAll('[data-min]').forEach((button) => {
    button.addEventListener('click', () => { filters.minPct = Number(button.dataset.min); render(); });
  });
}

// Typing in the search box re-renders the list; put the caret back where it was.
function keepFocus() {
  const q = document.getElementById('q');
  if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
}

window.addEventListener('hashchange', render);
render();
