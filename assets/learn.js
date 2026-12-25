/* ============================================================
   مِداد أكاديمي — نظام التعلّم (واجهة)
   بتحرّك: خريطة المسار /learn، المراجعة /review، الواجبات /homework،
   ونهاية تمرين الدرس.
   ============================================================ */
(function () {
  'use strict';
  var LEARN = (window.LEARN = window.LEARN || {});

  /* ---------- أدوات ---------- */
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(s) {
    return String(s == null ? '' : s)
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/[.!?،؟,:;"“”]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }
  function api(path, body) {
    return fetch(path, {
      method: body ? 'POST' : 'GET',
      headers: body ? { 'content-type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      credentials: 'same-origin',
    }).then(function (r) {
      return r
        .json()
        .catch(function () {
          return {};
        })
        .then(function (j) {
          j = j || {};
          j.status = r.status;
          return j;
        });
    });
  }
  LEARN.api = api;

  var STAR = 'M12 2.6l2.9 5.9 6.5.95-4.7 4.6 1.1 6.45L12 17.45 6.2 20.5l1.1-6.45-4.7-4.6 6.5-.95z';
  var ICO = {
    flame:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M13.4 2.2c.3 2.6-.7 4.2-2.2 5.7C9.4 9.7 7 11.4 7 14.6A5.9 5.9 0 0 0 13 20.5a5.6 5.6 0 0 0 5.6-5.6c0-2.2-1-3.6-2.3-5-.6-.6-1-1.2-1.2-2 1.5.4 2.5 1.3 3.2 2.3.2-2.7-1.9-6.5-4.9-8Z"/></svg>',
    bolt:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/></svg>',
    target:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>',
    note:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M9.5 12h5M9.5 16h5"/></svg>',
    lock:
      '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  };
  function ar(n) {
    return String(n == null ? 0 : n).replace(/\d/g, function (d) {
      return '٠١٢٣٤٥٦٧٨٩'[Number(d)];
    });
  }

  function countTo(node, to, from) {
    if (!node) return;
    var start = typeof from === 'number' ? from : 0;
    var target = Math.max(0, Math.round(to || 0));
    if (reduced() || target === start) {
      node.textContent = ar(target);
      return;
    }
    var t0 = performance.now();
    var dur = 900;
    function tick(t) {
      var k = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - k, 3);
      node.textContent = ar(Math.round(start + (target - start) * e));
      if (k < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function starRow(n, size) {
    var w = el('span', 'stars' + (size ? ' ' + size : ''));
    for (var i = 1; i <= 3; i++) {
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('class', 'star' + (i <= n ? ' on' : ''));
      var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', STAR);
      svg.appendChild(p);
      w.appendChild(svg);
    }
    return w;
  }
  LEARN.stars = starRow;

  function reduced() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  LEARN.confetti = function (count) {
    if (reduced()) return;
    var wrap = el('div', 'celebrate');
    var colors = ['#4D6BFE', '#3B56D9', '#6E86FF', '#1B2334', '#9AB0FF'];
    for (var i = 0; i < (count || 44); i++) {
      var c = el('i', 'confetti');
      c.style.left = Math.random() * 100 + 'vw';
      c.style.background = colors[i % colors.length];
      c.style.setProperty('--x', Math.round((Math.random() - 0.5) * 220) + 'px');
      c.style.setProperty('--r', Math.round(Math.random() * 900 - 450) + 'deg');
      c.style.setProperty('--d', (1.9 + Math.random() * 1.5).toFixed(2) + 's');
      c.style.animationDelay = (Math.random() * 0.35).toFixed(2) + 's';
      wrap.appendChild(c);
    }
    document.body.appendChild(wrap);
    setTimeout(function () {
      wrap.remove();
    }, 4300);
  };
  LEARN.xpFloat = function (amount, anchor) {
    if (reduced() || !amount) return;
    var r = anchor ? anchor.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0 };
    var n = el('div', 'xp-float', '+' + ar(amount) + ' نقطة');
    n.style.left = Math.max(8, r.left + r.width / 2 - 40) + 'px';
    n.style.top = Math.max(8, r.top - 8) + 'px';
    document.body.appendChild(n);
    setTimeout(function () {
      n.remove();
    }, 1250);
  };

  /* ---------- كارت تسجيل الدخول ---------- */
  function loginCard(msg) {
    return (
      '<div class="lock-card" style="text-align:center;padding:34px 22px;max-width:520px;margin:20px auto">' +
      '<div class="lock-ic" aria-hidden="true">' + ICO.lock + '</div>' +
      '<h2>سجّل دخولك الأول</h2>' +
      '<p>' +
      (msg || 'التقدّم والنتايج والستريك بيتحفظوا على حسابك.') +
      '</p>' +
      '<div class="lock-actions">' +
      '<a class="btn primary" href="/login?next=' + encodeURIComponent(location.pathname + location.search) + '">تسجيل الدخول</a>' +
      '<a class="btn ghost" href="/signup">إنشاء حساب</a>' +
      '</div></div>'
    );
  }

  function setupCard() {
    return (
      '<div class="lock-card" style="text-align:center;padding:30px 22px;max-width:520px;margin:20px auto">' +
      '<h2>النظام بيتجهّز</h2><p>حاول تاني بعد شوية.</p></div>'
    );
  }

  /* ============================================================
     صفحة المسار
     ============================================================ */
  function renderPath(root, st) {
    var stats = st.stats || {};
    root.innerHTML = '';

    var hud = el('div', 'lhud');
    var streak = el(
      'div',
      'lhud-item streak' + (stats.streak > 0 ? ' hot' : ''),
      '<span class="lhud-ic">' + ICO.flame + '</span><span class="lhud-tx"><b class="lhud-num" data-count="' +
        (stats.streak || 0) +
        '">' + ar(0) + '</b><span class="lhud-lbl">' +
        (stats.streak > 0 ? 'يوم ورا يوم' : 'ابدأ ستريكك') +
        '</span></span>'
    );
    var xp = el(
      'div',
      'lhud-item',
      '<span class="lhud-ic">' + ICO.bolt + '</span><span class="lhud-tx"><b class="lhud-num" data-count="' +
        (stats.xp || 0) +
        '">' + ar(0) + '</b><span class="lhud-lbl">إجمالي النقاط</span></span>'
    );
    var pct = Math.min(100, Math.round(((stats.todayXp || 0) / (stats.dailyGoal || 50)) * 100));
    var goal = el(
      'div',
      'lhud-item goal',
      '<span class="goal-ring" style="--p:' +
        pct +
        '"><b>' +
        ar(pct) +
        '٪</b></span><span class="lhud-tx"><b class="lhud-num">' +
        ar(stats.todayXp || 0) +
        ' من ' +
        ar(stats.dailyGoal || 50) +
        '</b><span class="lhud-lbl">' + (pct >= 100 ? 'هدف اليوم ✓' : 'هدف اليوم') + '</span></span>'
    );
    hud.appendChild(streak);
    hud.appendChild(xp);
    hud.appendChild(goal);
    root.appendChild(hud);

    // كمّل من هنا — أوضح حاجة في الصفحة
    if (st.current && st.current.slug && st.doneCount < st.totalCount) {
      var cont = el('a', 'cont-card');
      cont.href = '/lesson/' + encodeURIComponent(st.current.slug);
      cont.innerHTML =
        '<span class="cont-tx"><b>كمّل من هنا</b><span>' + esc(st.current.title) +
        ' · ' + ar(st.current.minutes || 20) + ' دقيقة · +' + ar(st.current.xp || 10) + ' نقطة</span></span>' +
        '<span class="cont-go">يلا نبدأ ←</span>';
      root.appendChild(cont);
    }

    var cards = el('div', 'doCards');
    cards.appendChild(
      el(
        'a',
        'doCard' + (st.homeworkDue ? '' : ' zero'),
        '<span class="dc-ic">' + ICO.note + '</span><span class="dc-b"><span class="dc-t">الواجبات</span><span class="dc-s">' +
          (st.homeworkDue ? 'مستني منك ' + ar(st.homeworkDue) + ' واجب' : 'مفيش واجب مستني') +
          '</span></span><span class="dc-n">' + ar(st.homeworkDue || 0) + '</span>'
      )
    );
    cards.lastChild.href = '/homework';
    cards.appendChild(
      el(
        'a',
        'doCard' + (st.reviewDue ? '' : ' zero'),
        '<span class="dc-ic">' + ICO.target + '</span><span class="dc-b"><span class="dc-t">المراجعة</span><span class="dc-s">' +
          (st.reviewDue ? ar(st.reviewDue) + ' كلمة مستحقة النهاردة' : 'مفيش كلمات مستحقة') +
          '</span></span><span class="dc-n">' + ar(st.reviewDue || 0) + '</span>'
      )
    );
    cards.lastChild.href = '/review';
    root.appendChild(cards);

    var wrap = el('div', 'path-wrap');
    var currentSlug = st.current && st.current.slug;

    (st.path || []).forEach(function (u) {
      var unit = el('div', 'unit');
      unit.appendChild(
        el(
          'div',
          'unit-head',
          '<span class="uh-t"><span class="uh-code">' +
            esc(u.code) +
            ' · ' +
            esc(u.trackShort || '') +
            '</span><h2>' +
            esc(u.name) +
            '</h2><span class="uh-sub">' +
            (u.total ? ar(u.done) + ' من ' + ar(u.total) + ' دروس خلصت' : 'بتتجهّز') +
            '</span></span><span class="unit-pct">' + ar(u.pct || 0) + '٪</span>'
        )
      );

      var path = el('ol', 'path');
      if (!u.lessons.length) {
        path.appendChild(el('li', 'pnode-row', '<div class="pnode"><span class="pnode-m">حصص الجزء ده بتتجهّز.</span></div>'));
      }
      u.lessons.forEach(function (l, i) {
        var isLocked = l.status === 'locked';
        var isCurrent = l.slug === currentSlug && l.status !== 'done';
        var cls = l.status === 'done' ? 'done' : isLocked ? 'locked' : isCurrent ? 'current' : 'open';
        var row = el('li', 'pnode-row');
        var node = el(isLocked ? 'div' : 'a', 'pnode ' + cls);
        if (!isLocked) node.href = '/lesson/' + encodeURIComponent(l.slug);
        var inner =
          (isCurrent && l.status !== 'done' ? '<span class="here-tag">أنت هنا</span>' : '') +
          '<span class="pnode-btn">' +
          (l.status === 'done' ? ICO.check : isLocked ? ICO.lock : ar(i + 1)) +
          '</span>' +
          '<span class="pnode-t">' + esc(l.title) + '</span>';
        inner += l.status === 'done'
          ? '<span class="pnode-m">' + (l.best ? ar(l.best) + '/' + ar(l.bestTotal) : 'خلصت') + ' · +' + ar(l.xp || 10) + ' نقطة</span>'
          : isLocked
            ? '<span class="pnode-m">يتفتح بعد اللي قبله</span>'
            : '<span class="pnode-m">' + ar(l.minutes || 20) + ' دقيقة · +' + ar(l.xp || 10) + ' نقطة</span>';
        node.innerHTML = inner;
        if (l.status === 'done') node.appendChild(starRow(l.stars || 0));
        row.appendChild(node);
        path.appendChild(row);
      });
      unit.appendChild(path);
      wrap.appendChild(unit);
    });

    root.appendChild(wrap);

    // عدّادات
    Array.prototype.forEach.call(root.querySelectorAll('[data-count]'), function (node) {
      var target = parseInt(node.getAttribute('data-count'), 10) || 0;
      if (reduced() || target === 0) {
        node.textContent = ar(target);
        return;
      }
      var start = performance.now();
      (function tick(t) {
        var k = Math.min(1, (t - start) / 700);
        node.textContent = ar(Math.round(target * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(tick);
      })(performance.now());
    });
    var cur = root.querySelector('.pnode.current .pnode-btn');
    if (cur) cur.classList.add('pop-in');
  }

  function initPath() {
    var root = document.querySelector('[data-learn]');
    if (!root) return;
    api('/api/learn/state').then(function (st) {
      if (st.status === 401) {
        root.innerHTML = loginCard();
        return;
      }
      if (!st.ok) {
        root.innerHTML = setupCard();
        return;
      }
      renderPath(root, st);
    });
  }

  /* ============================================================
     المراجعة
     ============================================================ */
  function initReview() {
    var root = document.querySelector('[data-review]');
    if (!root) return;
    api('/api/learn/review').then(function (res) {
      if (res.status === 401 || !res.ok) {
        root.innerHTML = loginCard();
        return;
      }
      var cards = res.cards || [];
      var wrap = root.querySelector('.flash-wrap');
      if (!cards.length) {
        root.innerHTML =
          '<div class="lock-card" style="text-align:center;padding:36px 22px;max-width:520px;margin:20px auto">' +
          '<div class="lock-ic" style="margin:0 auto 10px">' + ICO.target + '</div><h2>مفيش كلمات مستحقة النهاردة</h2>' +
          '<p>الكلمات بترجع لك في اليوم اللي محتاجة مراجعة فيه. خلّص درس جديد عشان تضيف كلمات.</p>' +
          '<div class="lock-actions"><a class="btn primary" href="/learn">ارجع لمسارك</a></div></div>';
        return;
      }
      var i = 0,
        results = [],
        locked = false;
      var flash = root.querySelector('.flash'),
        enEl = root.querySelector('.flash-en'),
        sayEl = root.querySelector('.flash-say'),
        arEl = root.querySelector('.flash-ar'),
        lessonEl = root.querySelector('[data-rev-lesson]'),
        fill = root.querySelector('.rev-progress i'),
        count = root.querySelector('.rev-count'),
        actions = root.querySelector('.rev-actions');

      function show() {
        var c = cards[i];
        flash.classList.remove('flipped');
        enEl.textContent = c.en;
        sayEl.textContent = c.say || '';
        arEl.textContent = c.ar || '';
        lessonEl.textContent = c.lessonTitle || '';
        locked = false;
        if (fill) fill.style.width = Math.round((i / cards.length) * 100) + '%';
        if (count) count.textContent = ar(i + 1) + ' من ' + ar(cards.length);
      }
      function flip() {
        flash.classList.add('flipped');
        locked = true;
      }
      flash.addEventListener('click', flip);
      flash.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          flip();
        }
      });
      flash.setAttribute('tabindex', '0');

      Array.prototype.forEach.call(actions.querySelectorAll('[data-grade]'), function (b) {
        b.addEventListener('click', function () {
          if (!locked) {
            flip();
            return;
          }
          results.push({ key: cards[i].key, ok: b.getAttribute('data-grade') === '1' });
          i++;
          if (i < cards.length) show();
          else finish();
        });
      });

      function finish() {
        if (fill) fill.style.width = '100%';
        var ok = results.filter(function (r) {
          return r.ok;
        }).length;
        api('/api/learn/review', { results: results }).then(function (r) {
          root.innerHTML =
            '<div class="result-hero" style="padding:44px 20px">' +
            '<div class="rh-title pop-in">خلصت المراجعة 🎉</div>' +
            '<div class="rh-sub">' + ar(ok) + ' كلمة عرفتها من ' + ar(results.length) + '</div>' +
            '<div class="xp-chip">⚡ +' + ar(r.xp || 0) + ' نقطة</div>' +
            (r.streak ? '<div class="rh-sub">🔥 ستريك ' + ar(r.streak) + ' يوم</div>' : '') +
            '<div class="result-actions"><a class="btn primary" href="/learn">ارجع لمسارك</a>' +
            '<a class="btn ghost" href="/review">مراجعة تاني</a></div></div>';
          LEARN.confetti(52);
        });
      }
      show();
    });
  }

  /* ============================================================
     الواجبات
     ============================================================ */
  function dueChip(dueOn) {
    var today = new Date();
    var d = (dueOn || '').slice(0, 10);
    if (!d) return '';
    var t = new Date(today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0'));
    var dd = new Date(d);
    var days = Math.round((dd - t) / 86400000);
    var cls = days < 0 ? 'due late' : days <= 1 ? 'due soon' : 'due';
    var label = days < 0 ? 'متأخر' : days === 0 ? 'النهاردة' : days === 1 ? 'بكرة' : 'باقي ' + days + ' يوم';
    return '<span class="' + cls + '">' + label + '</span>';
  }

  function initHomework() {
    var root = document.querySelector('[data-hw-page]');
    if (!root) return;
    var id = Number(new URLSearchParams(location.search).get('id'));

    if (!id) {
      api('/api/learn/homework').then(function (res) {
        if (res.status === 401 || !res.ok) {
          root.innerHTML = loginCard();
          return;
        }
        var rows = res.homework || [];
        if (!rows.length) {
          root.innerHTML =
            '<div class="lock-card" style="text-align:center;padding:36px 22px;max-width:520px;margin:20px auto">' +
            '<div class="lock-ic" style="margin:0 auto 10px">' + ICO.note + '</div><h2>مفيش واجبات لسه</h2>' +
            '<p>أول ما تخلّص درس، واجبه بيظهر هنا.</p>' +
            '<div class="lock-actions"><a class="btn primary" href="/learn">ارجع لمسارك</a></div></div>';
          return;
        }
        root.innerHTML = '';
        var list = el('div', 'hw-list');
        rows.forEach(function (h) {
          var a = el('a', 'hw-item');
          a.href = '/homework?id=' + h.id;
          a.innerHTML =
            '<span class="hi-ic">' + (h.status === 'done' ? ICO.check : ICO.note) + '</span>' +
            '<span class="hi-b"><b class="hi-t">' + esc(h.title) + '</b>' +
            '<span class="hi-s">' + (h.status === 'done' ? 'خلّصته — ' + ar(h.score) + '/' + ar(h.total) : ar(h.total) + ' مهام') + '</span></span>' +
            '<span class="hi-r">' + (h.status === 'done' ? '' : dueChip(h.due_on)) + '</span>';
          list.appendChild(a);
        });
        root.appendChild(list);
      });
      return;
    }

    // واجب واحد
    api('/api/learn/homework?id=' + id).then(function (res) {
      if (res.status === 401 || !res.ok) {
        root.innerHTML = loginCard();
        return;
      }
      var hw = res.homework;
      if (hw.status === 'done') {
        root.innerHTML =
          '<div class="result-hero" style="padding:40px 20px"><div class="rh-title">الواجب ده خلص ✅</div>' +
          '<div class="rh-sub">نتيجتك ' + ar(hw.score) + ' من ' + ar(hw.total) + '</div>' +
          '<div class="result-actions"><a class="btn primary" href="/homework">كل الواجبات</a>' +
          '<a class="btn ghost" href="/learn">مساري</a></div></div>';
        return;
      }
      var items = hw.items || [];
      var i = 0,
        answers = [];
      root.innerHTML =
        '<div class="flash-wrap" style="max-width:620px">' +
        '<div class="rev-progress"><i style="width:0"></i></div><p class="rev-count"></p>' +
        '<div data-hw-stage></div></div>';
      var stage = root.querySelector('[data-hw-stage]');
      var fill = root.querySelector('.rev-progress i');
      var count = root.querySelector('.rev-count');

      function step() {
        if (fill) fill.style.width = Math.round((i / items.length) * 100) + '%';
        if (count) count.textContent = ar(i + 1) + ' من ' + ar(items.length);
      }
      function feedback(ok, model) {
        return el(
          'div',
          'q-feedback ' + (ok ? 'ok' : 'no'),
          '<b>' + (ok ? 'صح ✓' : 'مش صح') + '</b>' +
            (!ok && model ? ' <span class="qf-ans">الإجابة: <b dir="ltr">' + esc(model) + '</b></span>' : '')
        );
      }
      function next(ok) {
        answers.push({ i: i, ok: ok });
        i++;
        if (i < items.length) render();
        else finish();
      }

      function render() {
        var it = items[i];
        stage.innerHTML = '';
        var card = el('div', 'hw-task');
        card.appendChild(el('span', 'ht-kind', esc(it.kindLabel || 'مهمة')));
        card.appendChild(el('div', 'ht-q', it.q));
        if (it.sub) card.appendChild(el('div', 'ht-sub', esc(it.sub)));

        if (it.type === 'order') {
          var pool = el('div', 'q-pool'),
            line = el('div', 'q-line'),
            chosen = [];
          var words = it.words || [];
          function redraw() {
            pool.innerHTML = '';
            words.forEach(function (w, k) {
              if (chosen.indexOf(k) > -1) return;
              var b = el('button', 'q-chip', esc(w));
              b.type = 'button';
              b.dir = 'ltr';
              b.addEventListener('click', function () {
                chosen.push(k);
                redraw();
              });
              pool.appendChild(b);
            });
            line.innerHTML = '';
            chosen.forEach(function (k, pos) {
              var b = el('button', 'q-chip picked', esc(words[k]));
              b.type = 'button';
              b.dir = 'ltr';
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
            var built = chosen.map(function (k) {
              return words[k];
            });
            check.disabled = true;
            api('/api/learn/homework', { id: id, check: { i: i, value: built.join(' ') } }).then(function (r) {
              line.classList.add(r.right ? 'right' : 'wrong');
              card.appendChild(feedback(!!r.right, r.model));
              var nx = el('button', 'btn primary q-next', i + 1 < items.length ? 'اللي بعده' : 'شوف نتيجتك');
              nx.type = 'button';
              nx.addEventListener('click', function () {
                next(!!r.right);
              });
              card.appendChild(nx);
            });
          });
          redraw();
          card.appendChild(line);
          card.appendChild(pool);
          card.appendChild(check);
          stage.appendChild(card);
          step();
          return;
        }

        // ترجمة / فراغ / كتابة
        var form = el('form', 'q-gap');
        var input = el('input', 'q-input');
        input.type = 'text';
        input.dir = 'ltr';
        input.autocomplete = 'off';
        input.spellcheck = false;
        input.placeholder = it.type === 'translate' ? 'اكتب بالإنجليزي' : 'اكتب الكلمة أو الجملة';
        var btn = el('button', 'btn primary', 'تحقّق');
        btn.type = 'submit';
        form.appendChild(input);
        form.appendChild(btn);
        card.appendChild(form);
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var v = input.value;
          if (!norm(v)) return;
          input.disabled = true;
          btn.disabled = true;
          api('/api/learn/homework', { id: id, check: { i: i, value: v } }).then(function (r) {
            input.classList.add(r.right ? 'right' : 'wrong');
            card.appendChild(feedback(!!r.right, r.model));
            var nx = el('button', 'btn primary q-next', i + 1 < items.length ? 'اللي بعده' : 'شوف نتيجتك');
            nx.type = 'button';
            nx.addEventListener('click', function () {
              next(!!r.right);
            });
            card.appendChild(nx);
            nx.focus();
          });
        });
        stage.appendChild(card);
        step();
        input.focus();
      }

      function finish() {
        var ok = answers.filter(function (a) {
          return a.ok;
        }).length;
        api('/api/learn/homework', { id: id, answers: answers }).then(function (r) {
          stage.innerHTML =
            '<div class="result-hero" style="padding:34px 18px">' +
            '<div class="rh-title pop-in">' + (ok === items.length ? 'الواجب كامل 🎉' : 'الواجب خلص ✅') + '</div>' +
            '<div class="rh-sub">' + ar(ok) + ' صح من ' + ar(items.length) + '</div>' +
            '<div class="xp-chip">⚡ +' + ar(r.xp || 0) + ' نقطة</div>' +
            '<div class="result-actions"><a class="btn primary" href="/learn">ارجع لمسارك</a>' +
            '<a class="btn ghost" href="/homework">كل الواجبات</a></div></div>';
          if (fill) fill.style.width = '100%';
          LEARN.confetti(ok === items.length ? 62 : 36);
        });
      }

      render();
    });
  }

  /* ============================================================
     نهاية الدرس
     ============================================================ */
  LEARN.lessonDone = function (p) {
    var end = document.getElementById('quizEnd');
    if (!end) return;
    var card = end.querySelector('.qe-card') || end;

    Array.prototype.forEach.call(card.querySelectorAll('.fin'), function (n) {
      n.remove();
    });

    var fin = el('div', 'fin');

    var stars = starRow(p.stars || 0, 'xl');
    stars.className += ' fin-stars';
    fin.appendChild(stars);
    fin.appendChild(el('h2', 'fin-title', 'خلصت الدرس'));
    fin.appendChild(el('p', 'fin-score', ar(p.score) + ' صح من ' + ar(p.total)));

    var rewards = el('div', 'fin-rewards');
    var xpBox = el('div', 'fin-reward');
    var xpNum = el('b', 'fr-num', '0');
    xpBox.appendChild(xpNum);
    xpBox.appendChild(el('span', 'fr-lbl', 'نقطة'));
    rewards.appendChild(xpBox);

    var streakNum = null;
    var streakFrom = Math.max(0, (p.streak || 0) - (p.first ? 1 : 0));
    if (p.streak) {
      var stBox = el('div', 'fin-reward');
      streakNum = el('b', 'fr-num', ar(streakFrom));
      stBox.appendChild(streakNum);
      stBox.appendChild(el('span', 'fr-lbl', 'يوم ورا يوم'));
      rewards.appendChild(stBox);
    }
    fin.appendChild(rewards);

    if (p.next) {
      var nx = el('a', 'btn primary fin-next', 'الدرس اللي بعده ←');
      nx.href = '/lesson/' + encodeURIComponent(p.next.slug);
      fin.appendChild(nx);
      fin.appendChild(el('p', 'fin-note', esc(p.next.title)));
    } else {
      var back = el('a', 'btn primary fin-next', 'ارجع لمسارك ←');
      back.href = '/learn';
      fin.appendChild(back);
    }

    card.insertBefore(fin, card.firstChild);

    // الدرس خلص: زرار «رجوع» بتاع الخطوات مش محتاجينه
    var fnav = document.querySelector('[data-flow-nav]');
    if (fnav) fnav.hidden = true;

    countTo(xpNum, p.xp || 0);
    if (streakNum) countTo(streakNum, p.streak, streakFrom);

    // النتيجة القديمة تتشال عشان مفيش تكرار
    Array.prototype.forEach.call(card.querySelectorAll('.qe-score, [data-end-msg], .qe-actions'), function (n) {
      if (fin.contains(n)) return;
      n.style.display = 'none';
      n.classList.add('hide-on-result');
    });

    if (p.wrong && p.wrong.length) {
      var wl = el('div', 'wrong-list');
      wl.appendChild(el('h4', '', 'اللي محتاج مراجعة (' + ar(p.wrong.length) + ')'));
      p.wrong.slice(0, 6).forEach(function (w, i) {
        wl.appendChild(
          el(
            'div',
            'wrong-item',
            '<span class="wi-n">' + ar(i + 1) + '</span><span' +
              (/[\u0600-\u06FF]/.test(w.q || '') ? '' : ' dir="ltr" style="text-align:left"') + '>' +
              esc(w.q || '') + (w.correct ? ' — <b dir="ltr">' + esc(w.correct) + '</b>' : '') + '</span>'
          )
        );
      });
      card.appendChild(wl);
    }

    LEARN.xpFloat(p.xp || 0, fin);
  };

  /* ---------- تشغيل ---------- */
  function boot() {
    initPath();
    initReview();
    initHomework();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
