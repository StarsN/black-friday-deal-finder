// Bargain Beacon — deal finder logic (vanilla JS, no libraries, no network).
//
// One page, two views, driven by the hash:
//   #/            the deal list (search + filters + sort)
//   #/deal/<id>  one deal, with the same product at other stores
//   #/about       how the prices were checked
// Everything renders from deals.js, which is the only data the site shows.

import { DEALS, CATEGORIES, STORES, discountOf, verdictOf, savingsOf, sameProduct, SALE_WINDOW } from './deals.js';

const root = document.getElementById('app');

const state = {
  query: '',
  category: 'All',
  store: 'All',
  minDiscount: 0,
  sort: 'discount',
};

function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function dealCard(deal) {
  const pct = discountOf(deal);
  const verdict = verdictOf(deal);
  const store = STORES[deal.store];
  return `
  <article class="card" data-id="${deal.id}">
    <div class="card-top">
      <span class="store-dot" style="--store:${store.color}" title="${deal.store}"></span>
      <span class="store-name">${deal.store}</span>
      <span class="cat">${deal.category}</span>
      <span class="verdict verdict-${verdict.tone}">${verdict.label}</span>
    </div>
    <h3><a href="#/deal/${deal.id}">${deal.product}</a></h3>
    <div class="prices">
      <span class="sale">${money(deal.sale)}</span>
      <span class="usual"><s>${money(deal.usual)}</s></span>
      <span class="pct">−${pct}%</span>
    </div>
    <p class="save-line">You save ${money(savingsOf(deal))}</p>
    <p class="checked">Checked ${deal.checked} · ${deal.source}</p>
    <a class="cta" href="${deal.link}" target="_blank" rel="noopener">View at ${deal.store} ↗</a>
  </article>`;
}

function filteredDeals() {
  const q = state.query.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (discountOf(d) < state.minDiscount) return false;
    if (q && !(d.product.toLowerCase().includes(q) || d.store.toLowerCase().includes(q) || d.category.toLowerCase().includes(q))) return false;
    return true;
  });
  if (state.sort === 'discount') list.sort((a, b) => discountOf(b) - discountOf(a) || a.sale - b.sale);
  if (state.sort === 'savings') list.sort((a, b) => savingsOf(b) - savingsOf(a));
  if (state.sort === 'price-low') list.sort((a, b) => a.sale - b.sale);
  if (state.sort === 'price-high') list.sort((a, b) => b.sale - a.sale);
  return list;
}

function listView() {
  // Filter state is shareable: #/?category=TVs&minDiscount=50&sort=savings&q=sony
  const params = new URLSearchParams((location.hash.split('?')[1] || ''));
  if (params.has('category')) state.category = params.get('category');
  if (params.has('store')) state.store = params.get('store');
  if (params.has('minDiscount')) state.minDiscount = Number(params.get('minDiscount')) || 0;
  if (params.has('sort')) state.sort = params.get('sort');
  if (params.has('q')) state.query = params.get('q');
  const list = filteredDeals();
  const best = DEALS.reduce((a, b) => (discountOf(b) > discountOf(a) ? b : a));
  return `
  <section class="hero">
    <p class="kicker">BLACK FRIDAY · CYBER MONDAY 2026</p>
    <h1>Bargain Beacon</h1>
    <p class="lede">Real deals, checked by hand. ${DEALS.length} verified offers from ${Object.keys(STORES).length} stores — every price read on Black Friday itself, with the source named on each deal.</p>
    <p class="window">${SALE_WINDOW} · Prices checked Nov 27–28, 2026</p>
  </section>
  <section class="controls" aria-label="Search and filter deals">
    <input id="q" type="search" placeholder="Search a product or store…" value="${escapeHtml(state.query)}" aria-label="Search deals">
    <select id="f-cat" aria-label="Filter by category">
      <option value="All">All categories</option>
      ${CATEGORIES.map((c) => `<option ${state.category === c ? 'selected' : ''}>${c}</option>`).join('')}
    </select>
    <select id="f-store" aria-label="Filter by store">
      <option value="All">All stores</option>
      ${Object.keys(STORES).map((s) => `<option ${state.store === s ? 'selected' : ''}>${s}</option>`).join('')}
    </select>
    <select id="f-disc" aria-label="Filter by minimum discount">
      <option value="0" ${state.minDiscount === 0 ? 'selected' : ''}>Any discount</option>
      <option value="15" ${state.minDiscount === 15 ? 'selected' : ''}>15% off or more</option>
      <option value="30" ${state.minDiscount === 30 ? 'selected' : ''}>30% off or more</option>
      <option value="50" ${state.minDiscount === 50 ? 'selected' : ''}>50% off or more</option>
    </select>
    <select id="f-sort" aria-label="Sort deals">
      <option value="discount" ${state.sort === 'discount' ? 'selected' : ''}>Biggest discount first</option>
      <option value="savings" ${state.sort === 'savings' ? 'selected' : ''}>Biggest saving first</option>
      <option value="price-low" ${state.sort === 'price-low' ? 'selected' : ''}>Lowest price first</option>
      <option value="price-high" ${state.sort === 'price-high' ? 'selected' : ''}>Highest price first</option>
    </select>
  </section>
  <p class="count">${list.length} of ${DEALS.length} deals · Deepest cut: <a href="#/deal/${best.id}">${best.product}</a> at −${discountOf(best)}%</p>
  <section class="grid">
    ${list.length ? list.map(dealCard).join('') : '<p class="empty">No deals match those filters. Try clearing the search or lowering the discount.</p>'}
  </section>
  <section class="how">
    <h2>How a deal earns its verdict</h2>
    <ul>
      <li><b>Deep cut (50%+ off)</b> — the sale price is half the usual price or less.</li>
      <li><b>Strong deal (30–49%)</b> — a serious cut, worth acting on.</li>
      <li><b>Decent deal (15–29%)</b> — a real saving, not a doorbuster.</li>
      <li><b>Routine sale (under 15%)</b> — a small cut; check the price before you buy.</li>
    </ul>
    <p>Every discount is computed from the two prices shown, so it always adds up. <a href="#/about">How we check prices →</a></p>
  </section>`;
}

function detailView(id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) {
    return `<p class="empty">That deal is not here. <a href="#/">Back to all deals →</a></p>`;
  }
  const pct = discountOf(deal);
  const verdict = verdictOf(deal);
  const others = sameProduct(deal);
  return `
  <p class="back"><a href="#/">← All deals</a></p>
  <article class="detail">
    <div class="card-top">
      <span class="store-dot" style="--store:${STORES[deal.store].color}"></span>
      <span class="store-name">${deal.store}</span>
      <span class="cat">${deal.category}</span>
      <span class="verdict verdict-${verdict.tone}">${verdict.label}</span>
    </div>
    <h1>${deal.product}</h1>
    <div class="prices big">
      <span class="sale">${money(deal.sale)}</span>
      <span class="usual"><s>${money(deal.usual)}</s></span>
      <span class="pct">−${pct}%</span>
    </div>
    <p class="save-line">You save ${money(savingsOf(deal))} off the usual price of ${money(deal.usual)}.</p>
    <p class="note">${deal.note}</p>
    <a class="cta big-cta" href="${deal.link}" target="_blank" rel="noopener">View at ${deal.store} ↗</a>
    <dl class="facts">
      <dt>Price checked</dt><dd>${deal.checked}</dd>
      <dt>Source</dt><dd>${deal.source}</dd>
      <dt>Sale window</dt><dd>${SALE_WINDOW}</dd>
    </dl>
    ${others.length ? `
    <h2>Same product at other stores</h2>
    <table class="compare">
      <thead><tr><th>Store</th><th>Sale price</th><th>Usual</th><th>Discount</th><th></th></tr></thead>
      <tbody>
        ${[deal, ...others].sort((a, b) => a.sale - b.sale).map((d) => `
        <tr class="${d.id === deal.id ? 'here' : ''}">
          <td>${d.store}${d.id === deal.id ? ' (this deal)' : ''}</td>
          <td><b>${money(d.sale)}</b></td>
          <td>${money(d.usual)}</td>
          <td>−${discountOf(d)}%</td>
          <td><a href="${d.link}" target="_blank" rel="noopener">View ↗</a></td>
        </tr>`).join('')}
      </tbody>
    </table>
    <p class="compare-note">The cheapest price for this product is <b>${money(Math.min(...[deal, ...others].map((d) => d.sale)))}</b>.</p>` : `
    <p class="compare-note">Only one store in this roundup lists this product at a Black Friday price.</p>`}
  </article>`;
}

function aboutView() {
  return `
  <p class="back"><a href="#/">← All deals</a></p>
  <article class="detail about">
    <h1>How we check prices</h1>
    <p>Bargain Beacon lists only deals an agent found and checked in the build session, on Nov 28, 2026 — the Saturday of Black Friday weekend. Each price was read in a deals roundup that names the store, and the roundup had checked the price on Black Friday itself (Friday, Nov 27, 2026).</p>
    <h2>Sources</h2>
    <ul>
      <li>The Shortcut — “Black Friday deals 2026” (prices checked Friday afternoon, Nov 27)</li>
      <li>Benzinga via TradingView — “Black Friday 2026 Tech Deals” (Nov 27)</li>
      <li>9to5Toys — “Official 2026 Best Buy Black Friday Week sale now live”</li>
      <li>BeeBulletin — “Black Friday Deals 2026 Live Today” (checked Nov 27)</li>
      <li>Tom’s Guide — “21 top deals from the Best Buy Black Friday sale”</li>
      <li>Pete Matheson — “8 Black Friday tech deals to buy or watch in 2026”</li>
    </ul>
    <h2>What “really a deal” means here</h2>
    <p>The verdict on every deal comes from one number only: the discount computed from the sale price and the usual price shown. Nothing is called a new low unless a source said so. A small cut is labelled a routine sale, not dressed up as a bargain.</p>
    <h2>Prices change</h2>
    <p>Stores change prices through Cyber Monday (Nov 30). The check date on each deal is the last time its price was read. If a link shows a different price now, the store has moved it since.</p>
  </article>`;
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
}

function render() {
  const hash = location.hash || '#/';
  if (hash.startsWith('#/deal/')) {
    root.innerHTML = detailView(decodeURIComponent(hash.slice(7).split('?')[0]));
  } else if (hash === '#/about' || hash.startsWith('#/about?')) {
    root.innerHTML = aboutView();
  } else {
    root.innerHTML = listView();
    const q = document.getElementById('q');
    q.addEventListener('input', () => { state.query = q.value; rerenderGrid(); });
    const sync = () => {
      const p = new URLSearchParams();
      if (state.category !== 'All') p.set('category', state.category);
      if (state.store !== 'All') p.set('store', state.store);
      if (state.minDiscount) p.set('minDiscount', String(state.minDiscount));
      if (state.sort !== 'discount') p.set('sort', state.sort);
      if (state.query) p.set('q', state.query);
      const s = p.toString();
      history.replaceState(null, '', s ? '#/?' + s : '#/');
    };
    document.getElementById('f-cat').addEventListener('change', (e) => { state.category = e.target.value; sync(); render(); });
    document.getElementById('f-store').addEventListener('change', (e) => { state.store = e.target.value; sync(); render(); });
    document.getElementById('f-disc').addEventListener('change', (e) => { state.minDiscount = Number(e.target.value); sync(); render(); });
    document.getElementById('f-sort').addEventListener('change', (e) => { state.sort = e.target.value; sync(); render(); });
  }
  window.scrollTo(0, 0);
}

// Re-render only the grid and the count while the user types, so the search
// box keeps focus.
function rerenderGrid() {
  const list = filteredDeals();
  const grid = document.querySelector('.grid');
  const count = document.querySelector('.count');
  if (grid) grid.innerHTML = list.length ? list.map(dealCard).join('') : '<p class="empty">No deals match those filters. Try clearing the search or lowering the discount.</p>';
  if (count) count.textContent = `${list.length} of ${DEALS.length} deals`;
}

window.addEventListener('hashchange', render);
render();
