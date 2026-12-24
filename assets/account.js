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
        '<div class="auth-card">' +
          '<h2>تغيير كلمة السر</h2>' +
          '<form id="pwForm" novalidate>' +
            '<label class="field"><span>كلمة السر الحالية</span><input type="password" name="current" dir="ltr" autocomplete="current-password" required></label>' +
            '<label class="field"><span>كلمة السر الجديدة</span><input type="password" name="next" dir="ltr" autocomplete="new-password" minlength="8" required></label>' +
            '<div class="form-msg" data-msg role="status" aria-live="polite"></div>' +
            '<button class="btn primary auth-submit" type="submit">حفظ</button>' +
          '</form>' +
        '</div>' +
      '</div>';

    var out = root.querySelector('[data-logout]');
    if (out) out.addEventListener('click', function (e) {
      e.preventDefault();
      api('/api/auth/logout', {}).then(function () { location.href = '/'; });
    });

    var form = root.querySelector('#pwForm');
    form.addEventListener('submit', function (e) {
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

  api('/api/auth/me').then(function (r) {
    if (r.status === 200 && r.data && r.data.user) render(r.data.user);
    else location.href = '/login?next=/account';
  });
})();
