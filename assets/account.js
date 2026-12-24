// مِداد أكاديمي — صفحة الحساب
(function () {
  'use strict';
  var root = document.querySelector('[data-account]');
  if (!root) return;
  var api = window.mmApi;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function date(s) {
    if (!s) return '—';
    return String(s).slice(0, 10);
  }

  function render(user) {
    var sub = user.subscription || {};
    var active = !!sub.active;
    root.innerHTML =
      '<div class="account-grid">' +
        '<div class="auth-card">' +
          '<h2>' + esc(user.name) + '</h2>' +
          '<p class="auth-sub" dir="ltr">' + esc(user.email) + '</p>' +
          '<dl class="kv">' +
            '<div><dt>حالة الاشتراك</dt><dd><span class="pill ' + (active ? 'on' : 'off') + '">' + (active ? 'مفعّل' : 'مش مفعّل') + '</span></dd></div>' +
            '<div><dt>بينتهي في</dt><dd>' + (sub.ends_at ? date(sub.ends_at) : '—') + '</dd></div>' +
            (user.phone ? '<div><dt>الموبايل</dt><dd dir="ltr">' + esc(user.phone) + '</dd></div>' : '') +
          '</dl>' +
          (active
            ? '<p class="auth-note">اشتراكك شغّال، تقدر تفتح أي حصة من <a href="/lessons">صفحة الحصص</a>.</p>'
            : '<p class="auth-note">الاشتراك مش مفعّل. كلّمنا على <a href="mailto:info@suly.cloud">info@suly.cloud</a> ونفعّله لك.</p>') +
          '<div class="account-actions">' +
            '<a class="btn primary" href="/lessons">الحصص</a>' +
            '<a class="btn ghost" href="#" data-logout>تسجيل الخروج</a>' +
          '</div>' +
        '</div>' +
        (user.google
          ? '<div class="auth-card">' +
              '<h2>كلمة السر</h2>' +
              '<p class="auth-note">حسابك مسجّل بجوجل، ومفيش كلمة سر على مِداد. بتدخل بزرار «الدخول بجوجل» من صفحة الدخول.</p>' +
            '</div>'
          : '<div class="auth-card">' +
          '<h2>تغيير كلمة السر</h2>' +
          '<form id="pwForm" novalidate>' +
            '<label class="field"><span>كلمة السر الحالية</span><input type="password" name="current" dir="ltr" autocomplete="current-password" required></label>' +
            '<label class="field"><span>كلمة السر الجديدة</span><input type="password" name="next" dir="ltr" autocomplete="new-password" minlength="8" required></label>' +
            '<div class="form-msg" data-msg role="status" aria-live="polite"></div>' +
            '<button class="btn primary auth-submit" type="submit">حفظ</button>' +
          '</form>' +
        '</div>') +
      '</div>' +
      (user.role === 'admin'
        ? '<div class="auth-card admin-stats" id="adminStats" style="max-width:none;width:100%;margin-top:22px;box-sizing:border-box">' +
            '<div class="adm-tabs" role="tablist">' +
              '<button class="adm-tab on" type="button" role="tab" data-tab="stats">الأرقام</button>' +
              '<button class="adm-tab" type="button" role="tab" data-tab="orders">الطلبات <span class="adm-badge" data-orders-count hidden></span></button>' +
            '</div>' +
            '<div data-panel="stats">' +
              '<p class="auth-sub">أرقام حقيقية من قاعدة البيانات، بتتحدّث مع كل تحميل للصفحة.</p>' +
              '<div class="stats-grid" data-stats><p class="auth-sub">بنحسب…</p></div>' +
              '<p class="auth-note"><a href="/admin">إدارة المستخدمين والاشتراكات</a></p>' +
            '</div>' +
            '<div data-panel="orders" hidden>' +
              '<p class="auth-sub">كل طلبات الاشتراك. راجع التحويل وبعدها فعّل الحساب.</p>' +
              '<div class="orders-wrap" data-orders><p class="auth-sub">بنحمّل الطلبات…</p></div>' +
            '</div>' +
          '</div>'
        : '');

    var out = root.querySelector('[data-logout]');
    if (out) out.addEventListener('click', function (e) {
      e.preventDefault();
      api('/api/auth/logout', {}).then(function () { location.href = '/'; });
    });

    if (user.role === 'admin') { loadStats(); wireTabs(); loadOrders(); }

    var form = root.querySelector('#pwForm');
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      var m = form.querySelector('[data-msg]');
      var btn = form.querySelector('button[type=submit]');
      btn.disabled = true;
      api('/api/account/password', { current: form.current.value, next: form.next.value }).then(function (r) {
        btn.disabled = false;
        if (r.status === 200) {
          form.reset();
          m.textContent = 'تم تغيير كلمة السر.';
          m.className = 'form-msg ok';
        } else {
          m.textContent = (r.data && r.data.error) || 'حصلت مشكلة';
          m.className = 'form-msg err';
        }
      });
    });
  }

  function wireTabs() {
    var tabs = root.querySelectorAll('.adm-tab');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        var name = this.getAttribute('data-tab');
        var all = root.querySelectorAll('.adm-tab');
        for (var j = 0; j < all.length; j++) all[j].classList.toggle('on', all[j] === this);
        var panels = root.querySelectorAll('[data-panel]');
        for (var k = 0; k < panels.length; k++) panels[k].hidden = panels[k].getAttribute('data-panel') !== name;
      });
    }
  }

  function orderDate(v) {
    if (!v) return '—';
    try { return new Date(v).toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' }); } catch (e) { return String(v).slice(0, 16).replace('T', ' '); }
  }

  function loadOrders() {
    var box = root.querySelector('[data-orders]');
    if (!box) return;
    api('/api/admin/orders').then(function (r) {
      if (r.status !== 200 || !r.data || !r.data.orders) {
        box.innerHTML = '<p class="auth-sub">مش قادر أجيب الطلبات دلوقتي.</p>';
        return;
      }
      var rows = r.data.orders;
      var badge = root.querySelector('[data-orders-count]');
      if (badge) {
        var pend = r.data.counts ? r.data.counts.pending : rows.filter(function (o) { return o.status === 'pending'; }).length;
        badge.textContent = pend;
        badge.hidden = !pend;
      }
      if (!rows.length) { box.innerHTML = '<p class="auth-sub">مفيش طلبات لسه.</p>'; return; }
      var html = '<table class="orders"><thead><tr>' +
        '<th>الاسم</th><th>الموبايل</th><th>الباقة</th><th>المبلغ</th><th>رقم العملية</th><th>التاريخ</th><th>الحالة</th><th></th>' +
        '</tr></thead><tbody>';
      rows.forEach(function (o) {
        var st = o.status === 'activated'
          ? '<span class="pill on">متفعّل</span>'
          : o.status === 'rejected' ? '<span class="pill off">مرفوض</span>' : '<span class="pill wait">قيد المراجعة</span>';
        html += '<tr>' +
          '<td>' + esc(o.name) + '</td>' +
          '<td dir="ltr">' + esc(o.phone) + '</td>' +
          '<td>' + esc(o.plan_name) + '<br><small>' + esc(String(o.days)) + ' يوم</small></td>' +
          '<td>' + esc(String(o.amount)) + ' ج</td>' +
          '<td dir="ltr">' + esc(o.transfer_ref || '—') + '</td>' +
          '<td>' + esc(orderDate(o.created_at)) + '</td>' +
          '<td>' + st + '</td>' +
          '<td>' + (o.status === 'activated' ? '' : '<button class="btn primary btn-sm" type="button" data-activate="' + esc(o.id) + '">فعّل الحساب</button>') + '</td>' +
          '</tr>';
      });
      html += '</tbody></table>';
      box.innerHTML = html;
      var btns = box.querySelectorAll('[data-activate]');
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function () { activate(this); });
      }
    });
  }

  function activate(btn) {
    var id = btn.getAttribute('data-activate');
    if (!id) return;
    if (!window.confirm('تفعيل الاشتراك للعميل ده؟')) return;
    btn.disabled = true;
    btn.textContent = 'بنفعّل…';
    api('/api/admin/orders/activate', { id: id }).then(function (r) {
      if (r.status === 200) {
        loadOrders(); loadStats();
      } else {
        btn.disabled = false;
        btn.textContent = 'فعّل الحساب';
        window.alert((r.data && r.data.error) || 'حصلت مشكلة');
      }
    });
  }

  function loadStats() {
    var box = root.querySelector('[data-stats]');
    if (!box) return;
    api('/api/admin/stats').then(function (r) {
      if (r.status !== 200 || !r.data || !r.data.stats) {
        box.innerHTML = '<p class="auth-sub">مش قادر أجيب الأرقام دلوقتي.</p>';
        return;
      }
      var s = r.data.stats;
      var n = function (v) { var x = Number(v); return Number.isFinite(x) ? x.toLocaleString('en-US') : '0'; };
      var items = [
        ['الطلاب', s.students],
        ['المدرسين', s.teachers],
        ['الأدمن', s.admins],
        ['اشتراكات نشطة', s.subs_active],
        ['دروس مخلّصة', s.lessons_done],
        ['محاولات تعلّم', s.attempts],
        ['واجبات مسلّمة', s.homework_done],
        ['كلمات في الحفظ', s.vocab_words],
        ['إجمالي النقاط', s.xp_total],
        ['حسابات جديدة (٧ أيام)', s.new_users_week],
        ['محاولات آخر ٢٤ ساعة', s.attempts_24h],
        ['طلاب بيتعلّموا', s.learners],
      ];
      box.innerHTML = items.map(function (it) {
        return '<div class="stat"><b>' + n(it[1]) + '</b><span>' + esc(it[0]) + '</span></div>';
      }).join('');
    });
  }

  api('/api/auth/me').then(function (r) {
    if (r.status === 200 && r.data && r.data.user) render(r.data.user);
    else location.href = '/login?next=/account';
  });
})();
