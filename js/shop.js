/* ============================================================
   BetterGrow — shop page: filter / search / sort / grid
   ============================================================ */

const shopGrid = document.getElementById('shopGrid');
const chipsEl = document.getElementById('chips');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const resultsNote = document.getElementById('resultsNote');
const emptyState = document.getElementById('emptyState');

const state = { cat: 'all', q: '', sort: 'featured' };

// honour ?cat=nuts|fruits deep links from the landing page
const urlCat = new URLSearchParams(location.search).get('cat');
if (urlCat === 'nuts' || urlCat === 'fruits') {
  state.cat = urlCat;
  chipsEl.querySelectorAll('.chip').forEach(c =>
    c.classList.toggle('active', c.dataset.cat === urlCat));
}

const badgeRank = { Bestseller: 0, Premium: 1, New: 2, Value: 3 };

function currentList() {
  let list = PRODUCTS.filter(p =>
    (state.cat === 'all' || p.category === state.cat) &&
    (!state.q || (p.name + ' ' + p.desc + ' ' + p.origin).toLowerCase().includes(state.q))
  );
  switch (state.sort) {
    case 'price-asc': list.sort((a, b) => a.price - b.price); break;
    case 'price-desc': list.sort((a, b) => b.price - a.price); break;
    case 'name': list.sort((a, b) => a.name.localeCompare(b.name)); break;
    case 'rating': list.sort((a, b) => b.rating - a.rating); break;
    default: list.sort((a, b) => (badgeRank[a.badge] ?? 9) - (badgeRank[b.badge] ?? 9));
  }
  return list;
}

function renderGrid() {
  const list = currentList();
  const catLabel = state.cat === 'all' ? 'all products' : state.cat === 'nuts' ? 'premium nuts' : 'dried fruits';
  resultsNote.textContent = `Showing ${list.length} of ${PRODUCTS.length} products · ${catLabel}${state.q ? ` · matching “${state.q}”` : ''}`;
  emptyState.hidden = list.length > 0;
  shopGrid.innerHTML = list.map((p, i) => productCardHTML(p, i)).join('');
}

chipsEl.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  chipsEl.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  state.cat = chip.dataset.cat;
  const url = new URL(location);
  if (state.cat === 'all') url.searchParams.delete('cat'); else url.searchParams.set('cat', state.cat);
  history.replaceState(null, '', url);
  renderGrid();
});

let searchDebounce;
searchInput.addEventListener('input', () => {
  clearTimeout(searchDebounce);
  searchDebounce = setTimeout(() => {
    state.q = searchInput.value.trim().toLowerCase();
    renderGrid();
  }, 180);
});

sortSelect.addEventListener('change', () => { state.sort = sortSelect.value; renderGrid(); });

renderGrid();
