/* 데이터노트랩 허브 — 카테고리 필터 · 검색 · 정렬 */
(function () {
  var grid = document.getElementById('post-grid');
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-filter]'));
  var search = document.getElementById('search');
  var sort = document.getElementById('sort');
  var count = document.getElementById('result-count');
  var empty = document.getElementById('empty');
  var state = { cat: 'all', q: '' };

  function apply() {
    var q = state.q.trim().toLowerCase();
    var terms = q ? q.split(/\s+/) : [];
    var shown = 0;
    cards.forEach(function (card) {
      var okCat = state.cat === 'all' || card.getAttribute('data-cat') === state.cat;
      var hay = card.getAttribute('data-keywords') || '';
      var okQ = terms.every(function (t) { return hay.indexOf(t) !== -1; });
      var visible = okCat && okQ;
      card.hidden = !visible;
      if (visible) shown++;
    });
    if (count) count.textContent = shown + '편 표시 중';
    if (empty) empty.hidden = shown !== 0;
  }

  function order(mode) {
    var sorted = cards.slice().sort(function (a, b) {
      var da = a.getAttribute('data-date') || '';
      var db = b.getAttribute('data-date') || '';
      return mode === 'old' ? (da < db ? -1 : da > db ? 1 : 0) : (da > db ? -1 : da < db ? 1 : 0);
    });
    sorted.forEach(function (card) { grid.appendChild(card); });
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      state.cat = chip.getAttribute('data-filter') || 'all';
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      apply();
    });
  });

  if (search) {
    search.addEventListener('input', function () {
      state.q = search.value || '';
      apply();
    });
  }

  if (sort) {
    sort.addEventListener('change', function () { order(sort.value); });
  }

  apply();
})();
