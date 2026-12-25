// ============================================================
//  وضع الدرس: خطوة واحدة في الشاشة، شريط تقدّم فوق، وزرار واحد للانتقال.
// ============================================================
(function () {
  var root = document.querySelector('[data-flow]');
  if (!root) return;
  var cards = Array.prototype.slice.call(root.querySelectorAll('[data-step]'));
  if (!cards.length) return;
  var fill = root.querySelector('[data-flow-fill]');
  var nowEl = root.querySelector('[data-flow-now]');
  var totalEl = root.querySelector('[data-flow-total]');
  var nav = root.querySelector('[data-flow-nav]');
  var nextBtn = root.querySelector('[data-flow-next]');
  var prevBtn = root.querySelector('[data-flow-prev]');
  function ar(n) {
    return String(n == null ? 0 : n).replace(/\d/g, function (d) {
      return '٠١٢٣٤٥٦٧٨٩'[Number(d)];
    });
  }

  var idx = 0;

  // جوه خطوة التمرين الشريط بيمشي بعدد الأسئلة مش بعدد الخطوات
  function paintBar() {
    var q = window.__midadQuiz;
    var onQuiz = cards[idx] && cards[idx].classList.contains('flow-quiz') && q && q.total;
    var now = onQuiz ? Math.min(q.i, q.total) : idx + 1;
    var total = onQuiz ? q.total : cards.length;
    if (fill) fill.style.width = Math.round((now / total) * 100) + '%';
    if (nowEl) nowEl.textContent = ar(now);
    if (totalEl) totalEl.textContent = ar(total);
  }

  function paint() {
    cards.forEach(function (c, i) { c.classList.toggle('is-on', i === idx); });
    paintBar();
    var noNext = cards[idx].getAttribute('data-nav') === 'off';
    if (nav) nav.hidden = false;
    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) {
      var last = idx === cards.length - 1;
      nextBtn.textContent = last ? 'خلصت الدرس' : 'التالي';
      nextBtn.hidden = noNext;
    }
    // زرار «التالي» بيقول اسم اللي جاي
    var nx = cards[idx].getAttribute('data-next-label');
    if (nextBtn && nx && idx < cards.length - 1) nextBtn.textContent = nx;
    window.scrollTo({ top: 0, behavior: 'auto' });
    var head = cards[idx].querySelector('h1,h2');
    if (head) { head.setAttribute('tabindex', '-1'); head.focus({ preventScroll: true }); }
  }
  function go(n) {
    if (n < 0 || n >= cards.length) return;
    idx = n;
    paint();
  }
  if (nextBtn) nextBtn.addEventListener('click', function () { go(idx + 1); });
  if (prevBtn) prevBtn.addEventListener('click', function () { go(idx - 1); });
  document.addEventListener('keydown', function (e) {
    if (e.target.closest('input,textarea,select')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx + 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(idx - 1); }
  });
  document.addEventListener('quizprogress', paintBar);
  paint();
})();
