// مِداد أكاديمي — لوحة الإدارة
(function () {
  'use strict';
  var root = document.querySelector('[data-admin]');
  if (!root) return;
  var api = window.mmApi;
  var state = { users: [], q: '', selected: null, detail: null };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function d(s) { return s ? String(s).slice(0, 10) : '—'; }

  function shell() {
    root.innerHTML =
      '<div class="admin-bar">' +
        '<input class="admin-search" data-q type="search" placeholder="دوّر بالإيميل أو الاسم أو الموبايل">' +
        '<div class="admin-counts" data-counts></div>' +
      '</div>' +
      '<div class="admin-grid">' +
        '<div class="admin-list" data-list></div>' +
        '<div class="admin-detail" data-detail><div class="auth-card"><p class="auth-sub">اختار مستخدم من القائمة.</p></div></div>' +
      '</div>';

    var q = root.querySelector('[data-q]');
    var t;
    q.addEventListener('input', function () {
      clearTimeout(t);
      t = setTimeout(function () { state.q = q.value.trim(); load(); }, 250);
    });
  }

  function load() {
    return api('/api/admin/users' + (state.q ? '?q=' + encodeURIComponent(state.q) : '')).then(function (r) {
      if (r.status === 401) { location.href = '/login?next=/admin'; return; }
      if (r.status === 403) {
        root.innerHTML = '<div class="auth-card"><h2>مش مسموح</h2><p class="auth-sub">الصفحة دي للمشرفين بس.</p></div>';
        return;
      }
      state.users = (r.data && r.data.users) || [];
      var c = (r.data && r.data.counts) || {};
      root.querySelector('[data-counts]').innerHTML =
        '<span class="chip on">الكل ' + (c.total || 0) + '</span>' +
        '<span class="chip">مفعّل ' + (c.active || 0) + '</span>' +
        '<span class="chip">منتهي ' + (c.expired || 0) + '</span>' +
        '<span class="chip">بدون اشتراك ' + (c.none || 0) + '</span>';
      list();
    });
  }

  function list() {
    var box = root.querySelector('[data-list]');
    if (!state.users.length) {
      box.innerHTML = '<p class="auth-sub" style="padding:16px">مفيش نتائج.</p>';
      return;
    }
    box.innerHTML = state.users.map(function (u) {
      return '<button class="urow' + (state.selected === u.id ? ' on' : '') + '" data-id="' + u.id + '">' +
        '<span class="urow-main"><b>' + esc(u.name) + '</b><small dir="ltr">' + esc(u.email) + '</small></span>' +
        '<span class="urow-meta">' +
          '<span class="pill ' + (u.active ? 'on' : 'off') + '">' + (u.active ? 'مفعّل' : (u.ends_at ? 'منتهي' : 'بدون اشتراك')) + '</span>' +
          '<small>' + (u.ends_at ? 'لحد ' + d(u.ends_at) : '—') + '</small>' +
        '</span>' +
      '</button>';
    }).join('');

    box.querySelectorAll('.urow').forEach(function (b) {
      b.addEventListener('click', function () { open(b.getAttribute('data-id')); });
    });
  }

  function open(id) {
    state.selected = id;
    list();
    var box = root.querySelector('[data-detail]');
    box.innerHTML = '<div class="auth-card"><p class="auth-sub">بنحمّل…</p></div>';
    api('/api/admin/users/' + id).then(function (r) {
      if (r.status !== 200) { box.innerHTML = '<div class="auth-card"><p class="auth-sub">تعذّر تحميل المستخدم.</p></div>'; return; }
      state.detail = r.data;
      detail();
    });
  }

  function detail() {
    var d0 = state.detail, u = d0.user;
    var box = root.querySelector('[data-detail]');
    var today = new Date();
    var def = new Date(today.getTime() + 30 * 86400000).toISOString().slice(0, 10);

    box.innerHTML =
      '<div class="auth-card">' +
        '<h2>' + esc(u.name) + '</h2>' +
        '<p class="auth-sub" dir="ltr">' + esc(u.email) + '</p>' +
        '<dl class="kv">' +
          '<div><dt>الحالة</dt><dd><span class="pill ' + (u.active ? 'on' : 'off') + '">' + (u.active ? 'مفعّل' : 'مش مفعّل') + '</span></dd></div>' +
          '<div><dt>بينتهي في</dt><dd>' + d(u.ends_at) + '</dd></div>' +
          '<div><dt>الموبايل</dt><dd dir="ltr">' + (u.phone ? esc(u.phone) : '—') + '</dd></div>' +
          '<div><dt>اتعمل في</dt><dd>' + d(u.created_at) + '</dd></div>' +
          '<div><dt>الصلاحية</dt><dd>' + (u.role === 'admin' ? 'مشرف' : 'طالب') + '</dd></div>' +
        '</dl>' +

        '<h3 class="admin-h3">تفعيل / تمديد</h3>' +
        '<form id="subForm" class="admin-form">' +
          '<div class="admin-row">' +
            '<label class="field"><span>عدد الأيام</span><input type="number" name="days" min="1" max="1825" value="30" dir="ltr"></label>' +
            '<label class="field"><span>أو تاريخ الانتهاء</span><input type="date" name="date" value="' + def + '" dir="ltr"></label>' +
          '</div>' +
          '<label class="field"><span>ملاحظة (اختياري)</span><input type="text" name="note" maxlength="200" placeholder="مثال: تحويل فودافون كاش"></label>' +
          '<div class="form-msg" data-msg role="status" aria-live="polite"></div>' +
          '<div class="admin-actions">' +
            '<button class="btn primary" type="submit" data-act="activate">تفعيل</button>' +
            '<button class="btn ghost" type="button" data-act="extend">تمديد بالأيام</button>' +
            '<button class="btn ghost danger" type="button" data-act="deactivate">إيقاف الاشتراك</button>' +
          '</div>' +
        '</form>' +

        '<h3 class="admin-h3">كلمة السر</h3>' +
        '<p class="auth-note">لو الطالب نسي كلمة السر، ولّد كلمة سر مؤقتة وقولها له، وهو يغيّرها من حسابه.</p>' +
        '<div class="admin-actions"><button class="btn ghost" type="button" data-act="password">كلمة سر مؤقتة</button></div>' +
        '<div class="form-msg" data-pwmsg role="status" aria-live="polite"></div>' +

        '<h3 class="admin-h3">الاشتراكات</h3>' +
        '<ul class="admin-hist">' +
          (d0.subscriptions.length
            ? d0.subscriptions.map(function (s) {
                return '<li><span dir="ltr">' + d(s.starts_at) + ' → ' + d(s.ends_at) + '</span>' +
                  (s.note ? '<em>' + esc(s.note) + '</em>' : '') + '</li>';
              }).join('')
            : '<li>مفيش اشتراكات.</li>') +
        '</ul>' +

        '<h3 class="admin-h3">سجل الإجراءات</h3>' +
        '<ul class="admin-hist">' +
          (d0.audit.length
            ? d0.audit.map(function (a) {
                return '<li><span>' + esc(a.action) + '</span><small>' + d(a.created_at) + '</em>' +
                  (a.detail ? '<em>' + esc(a.detail) + '</em>' : '') + '</li>';
              }).join('')
            : '<li>مفيش إجراءات.</li>') +
        '</ul>' +
      '</div>';

    var form = box.querySelector('#subForm');
    var m = form.querySelector('[data-msg]');

    function send(action, extra) {
      var payload = Object.assign({ action: action, note: form.note.value }, extra || {});
      m.textContent = '';
      m.className = 'form-msg';
      api('/api/admin/users/' + u.id + '/subscription', payload).then(function (r) {
        if (r.status === 200) {
          m.textContent = 'تم. الاشتراك لحد ' + d(r.data.ends_at);
          m.className = 'form-msg ok';
          load().then(function () { open(u.id); });
        } else {
          m.textContent = (r.data && r.data.error) || 'حصلت مشكلة';
          m.className = 'form-msg err';
        }
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var dateVal = form.date.value;
      if (dateVal) send('activate', { ends_at: dateVal });
      else send('activate', { days: Number(form.days.value) });
    });

    form.querySelector('[data-act="extend"]').addEventListener('click', function () {
      var days = Number(form.days.value);
      if (!days || days < 1) { m.textContent = 'اكتب عدد أيام صحيح'; m.className = 'form-msg err'; return; }
      send('extend', { days: days });
    });

    form.querySelector('[data-act="deactivate"]').addEventListener('click', function () {
      if (!confirm('متأكد إنك عايز توقف اشتراك ' + u.name + '؟ الإجراء بيتسجل في السجل.')) return;
      send('deactivate');
    });

    box.querySelector('[data-act="password"]').addEventListener('click', function () {
      if (!confirm('توليد كلمة سر مؤقتة لـ ' + u.name + '؟ كلمة السر القديمة هتبقى مش صالحة.')) return;
      var pm = box.querySelector('[data-pwmsg]');
      api('/api/admin/users/' + u.id + '/password', {}).then(function (r) {
        if (r.status === 200) {
          pm.textContent = 'كلمة سر مؤقتة: ' + r.data.temp_password + ' — قولها للطالب، وهو يغيّرها من حسابه.';
          pm.className = 'form-msg ok';
        } else {
          pm.textContent = (r.data && r.data.error) || 'حصلت مشكلة';
          pm.className = 'form-msg err';
        }
      });
    });
  }

  shell();
  load();
})();
