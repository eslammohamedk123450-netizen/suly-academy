// ============================================================
//  تمرين الدرس — بيتنادى من صفحة الدرس
//  بيقرا الأسئلة من <script id="lesson-data"> وبيشتغل واحد ورا التاني.
// ============================================================
(function () {
  var root = document.querySelector('.practice[data-lesson]');
  if (!root) return;
  var dataEl = document.getElementById('lesson-data');
  if (!dataEl) return;

  var data;
  try {
    data = JSON.parse(dataEl.textContent);
  } catch (e) {
    return;
  }
  var qs = data.exercises || [];
  if (!qs.length) return;

  var quiz = document.getElementById('quiz');
  var end = document.getElementById('quizEnd');
  var hudDone = root.querySelector('[data-hud-done]');
  var hudScore = root.querySelector('[data-hud-score]');
  var bar = null;

  var idx = 0;
  var score = 0;
  var answered = 0;
  var saved = false;
  var wrong = [];
  var startedAt = Date.now();

  function ar(n) {
    return String(n == null ? 0 : n).replace(/\d/g, function (d) {
      return '٠١٢٣٤٥٦٧٨٩'[Number(d)];
    });
  }

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/[.!?،؟]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function renderBar() {
    var wrap = el('div', 'quiz-progress');
    var fill = el('span', 'qp-fill');
    wrap.appendChild(fill);
    bar = fill;
    return wrap;
  }

  function updateHud() {
    if (hudDone) hudDone.textContent = ar(answered);
    if (hudScore) hudScore.textContent = ar(score);
    var qn = Math.min(idx + 1, qs.length);
    if (bar) bar.style.width = Math.round((qn / qs.length) * 100) + '%';
    // شريط الدرس فوق بيقرا رقم السؤال من هنا
    window.__midadQuiz = { i: qn, total: qs.length };
    document.dispatchEvent(new CustomEvent('quizprogress'));
  }

  function feedback(ok, why, correctText) {
    var box = el('div', 'q-feedback ' + (ok ? 'ok' : 'no'));
    var head = ok ? 'صح ✓' : 'مش صح';
    var body = '<b>' + head + '</b>';
    if (!ok && correctText) body += ' <span class="qf-ans">الإجابة الصح: <b dir="ltr">' + correctText + '</b></span>';
    if (why) body += '<span class="qf-why">' + why + '</span>';
    box.innerHTML = body;
    return box;
  }

  function plain(s) {
    var d = document.createElement('div');
    d.innerHTML = String(s || '');
    return d.textContent || '';
  }

  function correctText(q) {
    if (!q) return '';
    if (q.a === 'mcq') return (q.options && q.options[q.answer]) || '';
    if (q.a === 'gap') return Array.isArray(q.answer) ? q.answer[0] : q.answer || '';
    if (q.a === 'order') return q.answer || '';
    return '';
  }

  function finishQuestion(ok) {
    answered++;
    if (ok) score++;
    else wrong.push({ q: plain(qs[idx] && qs[idx].q), correct: plain(correctText(qs[idx])) });
    updateHud();
    var next = el('button', 'btn primary q-next', idx + 1 < qs.length ? 'السؤال اللي بعده' : 'شوف نتيجتك');
    next.type = 'button';
    next.addEventListener('click', function () {
      idx++;
      if (idx < qs.length) renderQuestion();
      else showEnd();
    });
    root.querySelector('.q-card').appendChild(next);
    next.focus();
  }

  function lockCard() {
    var card = root.querySelector('.q-card');
    card.querySelectorAll('button, input').forEach(function (b) {
      if (b.classList.contains('q-next')) return;
      b.disabled = true;
    });
  }

  // ---------- اختيار من متعدد ----------
  function renderMcq(q, card) {
    var list = el('div', 'q-options');
    q.options.forEach(function (opt, i) {
      var b = el('button', 'q-opt');
      b.type = 'button';
      b.setAttribute('dir', 'ltr');
      b.textContent = opt;
      b.addEventListener('click', function () {
        var ok = i === q.answer;
        b.classList.add(ok ? 'right' : 'wrong');
        if (!ok) list.querySelectorAll('.q-opt')[q.answer].classList.add('right');
        card.appendChild(feedback(ok, q.why, q.options[q.answer]));
        lockCard();
        finishQuestion(ok);
      });
      list.appendChild(b);
    });
    card.appendChild(list);
  }

  // ---------- فراغ ----------
  function renderGap(q, card) {
    var form = el('form', 'q-gap');
    var input = el('input', 'q-input');
    input.type = 'text';
    input.dir = 'ltr';
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.placeholder = 'اكتب الكلمة';
    var btn = el('button', 'btn primary', 'تحقّق');
    btn.type = 'submit';
    form.appendChild(input);
    form.appendChild(btn);
    if (q.hint) form.appendChild(el('span', 'q-hint', q.hint));
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = norm(input.value);
      if (!v) return;
      var answers = Array.isArray(q.answer) ? q.answer : [q.answer];
      var ok = answers.some(function (a) {
        return norm(a) === v;
      });
      input.classList.add(ok ? 'right' : 'wrong');
      card.appendChild(feedback(ok, q.why, answers[0]));
      lockCard();
      finishQuestion(ok);
    });
    card.appendChild(form);
    input.focus();
  }

  // ---------- ترتيب الكلمات ----------
  function renderOrder(q, card) {
    var pool = el('div', 'q-pool');
    var line = el('div', 'q-line');
    var chosen = [];
    var words = q.words.slice();
    // ترتيب عشوائي ثابت لكل محاولة
    var shuffled = words
      .map(function (w) {
        return { w: w, k: Math.random() };
      })
      .sort(function (a, b) {
        return a.k - b.k;
      })
      .map(function (o) {
        return o.w;
      });

    function redraw() {
      pool.innerHTML = '';
      shuffled.forEach(function (w, i) {
        if (chosen.indexOf(i) > -1) return;
        var b = el('button', 'q-chip');
        b.type = 'button';
        b.setAttribute('dir', 'ltr');
        b.textContent = w;
        b.addEventListener('click', function () {
          chosen.push(i);
          redraw();
        });
        pool.appendChild(b);
      });
      line.innerHTML = '';
      chosen.forEach(function (i, pos) {
        var b = el('button', 'q-chip picked');
        b.type = 'button';
        b.setAttribute('dir', 'ltr');
        b.textContent = shuffled[i];
        b.addEventListener('click', function () {
          chosen.splice(pos, 1);
          redraw();
        });
        line.appendChild(b);
      });
      if (!chosen.length) line.appendChild(el('span', 'q-line-hint', 'دوس على الكلمات بالترتيب'));
    }

    var check = el('button', 'btn primary', 'تحقّق');
    check.type = 'button';
    check.addEventListener('click', function () {
      var built = chosen.map(function (i) {
        return shuffled[i];
      });
      var ok = norm(built.join(' ')) === norm(q.answer);
      line.classList.add(ok ? 'right' : 'wrong');
      card.appendChild(feedback(ok, q.why, q.answer));
      lockCard();
      finishQuestion(ok);
    });

    redraw();
    card.appendChild(line);
    card.appendChild(pool);
    card.appendChild(check);
  }

  // ---------- توصيل ----------
  function renderMatch(q, card) {
    var left = q.pairs.map(function (p) {
      return p[0];
    });
    var right = q.pairs
      .map(function (p) {
        return p[1];
      })
      .map(function (w) {
        return { w: w, k: Math.random() };
      })
      .sort(function (a, b) {
        return a.k - b.k;
      })
      .map(function (o) {
        return o.w;
      });

    var wrap = el('div', 'q-match');
    var colA = el('div', 'qm-col');
    var colB = el('div', 'qm-col');
    var pickedA = null;
    var done = 0;
    var mistakes = 0;

    function pairOf(en) {
      for (var i = 0; i < q.pairs.length; i++) if (q.pairs[i][0] === en) return q.pairs[i][1];
      return null;
    }

    left.forEach(function (en) {
      var b = el('button', 'qm-item en');
      b.type = 'button';
      b.setAttribute('dir', 'ltr');
      b.textContent = en;
      b.addEventListener('click', function () {
        if (b.disabled) return;
        colA.querySelectorAll('.qm-item').forEach(function (x) {
          x.classList.remove('picked');
        });
        b.classList.add('picked');
        pickedA = en;
      });
      colA.appendChild(b);
    });

    right.forEach(function (ar) {
      var b = el('button', 'qm-item ar');
      b.type = 'button';
      b.textContent = ar;
      b.addEventListener('click', function () {
        if (b.disabled || !pickedA) return;
        if (pairOf(pickedA) === ar) {
          b.classList.add('right');
          var aBtn = Array.prototype.slice.call(colA.querySelectorAll('.qm-item')).filter(function (x) {
            return x.textContent === pickedA;
          })[0];
          if (aBtn) {
            aBtn.classList.add('right');
            aBtn.disabled = true;
          }
          b.disabled = true;
          done++;
          pickedA = null;
          if (done === q.pairs.length) {
            var ok = mistakes === 0;
            card.appendChild(feedback(ok, q.why, ''));
            lockCard();
            finishQuestion(ok);
          }
        } else {
          mistakes++;
          b.classList.add('wrong');
          setTimeout(function () {
            b.classList.remove('wrong');
          }, 600);
        }
      });
      colB.appendChild(b);
    });

    wrap.appendChild(colA);
    wrap.appendChild(colB);
    card.appendChild(wrap);
  }

  function renderQuestion() {
    var q = qs[idx];
    quiz.innerHTML = '';
    var card = el('div', 'q-card');
    card.appendChild(el('div', 'q-head', '<span class="q-num">' + ar(q.i) + ' من ' + ar(qs.length) + '</span><span class="q-type">' + typeLabel(q.a) + '</span>'));
    var hasAr = /[\u0600-\u06FF]/.test(q.q || '');
    var qt = el('h3', 'q-text', q.q);
    if (!hasAr) qt.setAttribute('dir', 'ltr');
    card.appendChild(qt);
    quiz.appendChild(card);
    if (idx === 0 && !quiz.previousElementSibling) quiz.parentNode.insertBefore(renderBar(), quiz);
    if (q.a === 'mcq') renderMcq(q, card);
    else if (q.a === 'gap') renderGap(q, card);
    else if (q.a === 'order') renderOrder(q, card);
    else if (q.a === 'match') renderMatch(q, card);
    updateHud();
  }

  function typeLabel(a) {
    return a === 'mcq' ? 'اختار الإجابة' : a === 'gap' ? 'كمّل الفراغ' : a === 'order' ? 'رتّب الجملة' : 'وصّل';
  }

  function showEnd() {
    quiz.innerHTML = '';
    end.hidden = false;
    var pct = Math.round((score / qs.length) * 100);
    var msg =
      pct === 100
        ? 'كلهم صح. الدرس ده تمام — جرّب اللي بعده.'
        : pct >= 70
        ? 'كويس جدًا. راجع الأسئلة اللي غلطت فيها وأعد التمرين تاني.'
        : 'محتاج مراجعة سريعة للشرح فوق، وبعدها عيد التمرين — عادي، التكرار هو اللي بيثبّت.';
    root.querySelector('[data-end-score]').textContent = ar(score);
    root.querySelector('[data-end-msg]').textContent = msg;
    if (bar) bar.style.width = '100%';
    window.__midadQuiz = { i: qs.length, total: qs.length };
    document.dispatchEvent(new CustomEvent('quizprogress'));
    save();
  }

  function save() {
    if (saved) return;
    saved = true;
    var payload = {
      slug: data.slug,
      score: score,
      total: qs.length,
      seconds: Math.round((Date.now() - startedAt) / 1000),
      wrong: wrong,
    };
    function legacy() {
      fetch('/api/progress', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ slug: data.slug, score: score, total: qs.length }),
      })
        .then(function (r) {
          return r.json().catch(function () {
            return {};
          });
        })
        .then(function (r) {
          var note = root.querySelector('[data-end-note]');
          if (note) note.hidden = !(r && r.ok);
        })
        .catch(function () {});
    }
    fetch('/api/learn/attempt', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(function (r) {
        return r.json().catch(function () {
          return {};
        });
      })
      .then(function (r) {
        if (!r || !r.ok) {
          legacy();
          return;
        }
        var note = root.querySelector('[data-end-note]');
        if (note) note.hidden = false;
        if (window.LEARN && LEARN.lessonDone) {
          LEARN.lessonDone({
            score: score,
            total: qs.length,
            stars: r.stars,
            xp: r.xp,
            first: r.first,
            streak: r.streak,
            homeworkId: r.homeworkId,
            reviewDue: r.reviewDue,
            next: r.next,
            wrong: wrong,
          });
        }
      })
      .catch(legacy);
  }

  function reset() {
    idx = 0;
    score = 0;
    answered = 0;
    saved = false;
    wrong = [];
    startedAt = Date.now();
    end.hidden = true;
    renderQuestion();
  }

  // صوت الكلمات — ملف واحد في المرة، ومن غير أي ملف لو مش موجود
  var sayAudio = null;
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-say]');
    if (!b) return;
    var src = b.getAttribute('data-say');
    if (!src) return;
    if (sayAudio) {
      sayAudio.pause();
      document.querySelectorAll('.vc-play.playing').forEach(function (x) {
        x.classList.remove('playing');
      });
      if (sayAudio.getAttribute('src') === src) {
        sayAudio = null;
        return;
      }
    }
    sayAudio = new Audio(src);
    b.classList.add('playing');
    sayAudio.addEventListener('ended', function () {
      b.classList.remove('playing');
    });
    sayAudio.addEventListener('error', function () {
      b.classList.remove('playing');
    });
    sayAudio.play().catch(function () {
      b.classList.remove('playing');
    });
  });

  var retry = root.querySelector('[data-retry]');
  if (retry) retry.addEventListener('click', reset);

  renderQuestion();
})();
