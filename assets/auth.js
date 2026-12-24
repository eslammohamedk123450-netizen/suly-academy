// مِداد أكاديمي — حالة الدخول في الهيدر + نماذج الدخول والتسجيل
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  function setMsg(el, text, kind) {
    if (!el) return;
    el.textContent = text || '';
    el.className = 'form-msg' + (kind ? ' ' + kind : '');
  }

  function api(path, body) {
    return fetch(path, {
      method: body ? 'POST' : 'GET',
      credentials: 'same-origin',
      headers: body ? { 'content-type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined,
    }).then(function (res) {
      return res.json().catch(function () { return null; }).then(function (data) {
        return { status: res.status, data: data };
      });
    });
  }
  window.mmApi = api;

  function logout(e) {
    e.preventDefault();
    api('/api/auth/logout', {}).then(function () { location.href = '/'; });
  }

  function paint(user) {
    var act = $('.head-act');
    if (act) {
      var login = $('.login-link:not(.admin-link)', act);
      var cta = $('.btn-cta', act);
      if (user) {
        if (login) login.remove();
        if (cta) { cta.textContent = 'حسابي'; cta.setAttribute('href', '/account'); }
        if (user.role === 'admin' && !$('.admin-link', act)) {
          var a = document.createElement('a');
          a.className = 'login-link admin-link';
          a.href = '/admin';
          a.textContent = 'الإدارة';
          act.insertBefore(a, cta);
        }
      }
    }

    var mm = $('.mobile-menu .mm-actions');
    if (mm && user) {
      mm.innerHTML =
        '<a class="btn soft" href="/account">حسابي</a>' +
        (user.role === 'admin'
          ? '<a class="btn primary" href="/admin">الإدارة</a>'
          : '<a class="btn primary" href="#" data-logout>خروج</a>');
    }

    var nodes = document.querySelectorAll('[data-logout]');
    for (var i = 0; i < nodes.length; i++) nodes[i].addEventListener('click', logout);
  }

  api('/api/auth/me').then(function (r) {
    if (r.status === 200 && r.data && r.data.user) paint(r.data.user);
    window.mmUser = r.status === 200 && r.data ? r.data.user : null;
  });

  var lf = $('#loginForm');
  if (lf) {
    lf.addEventListener('submit', function (e) {
      e.preventDefault();
      var m = $('[data-msg]', lf);
      var btn = $('button[type=submit]', lf);
      btn.disabled = true;
      setMsg(m, '');
      api('/api/auth/login', { email: lf.email.value, password: lf.password.value }).then(function (r) {
        btn.disabled = false;
        if (r.status === 200) {
          var next = new URLSearchParams(location.search).get('next');
          location.href = next && next.charAt(0) === '/' && next.charAt(1) !== '/' ? next : '/account';
        } else {
          setMsg(m, (r.data && r.data.error) || 'حصلت مشكلة، جرّب تاني', 'err');
        }
      });
    });
  }

  var sf = $('#signupForm');
  if (sf) {
    sf.addEventListener('submit', function (e) {
      e.preventDefault();
      var m = $('[data-msg]', sf);
      var btn = $('button[type=submit]', sf);
      btn.disabled = true;
      setMsg(m, '');
      api('/api/auth/signup', {
        name: sf.name.value,
        email: sf.email.value,
        phone: sf.phone.value,
        password: sf.password.value,
      }).then(function (r) {
        btn.disabled = false;
        if (r.status === 201) {
          location.href = '/account';
        } else {
          setMsg(m, (r.data && r.data.error) || 'حصلت مشكلة، جرّب تاني', 'err');
        }
      });
    });
  }
})();
