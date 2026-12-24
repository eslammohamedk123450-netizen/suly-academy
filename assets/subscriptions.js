// مِداد أكاديمي — طلب اشتراك: تفاصيل الدفع ثم الفورم ثم التأكيد
(function () {
  'use strict';
  var modal = document.getElementById('orderModal');
  var dataEl = document.getElementById('plansData');
  if (!modal || !dataEl) return;

  var data = {};
  try { data = JSON.parse(dataEl.textContent || '{}'); } catch (e) { return; }
  var plans = data.plans || [];
  var pay = data.pay || {};
  var current = null;

  var steps = {
    0: modal.querySelector('[data-step="0"]'),
    1: modal.querySelector('[data-step="1"]'),
    2: modal.querySelector('[data-step="2"]'),
    3: modal.querySelector('[data-step="3"]'),
  };
  var form = document.getElementById('orderForm');

  function show(n) {
    Object.keys(steps).forEach(function (k) { if (steps[k]) steps[k].hidden = Number(k) !== n; });
  }
  function open(id) {
    current = plans.filter(function (p) { return p.id === id; })[0];
    if (!current) return;
    modal.hidden = false;
    document.body.classList.add('om-open');
    // لازم يكون داخل بحساب عشان نقدر نفعّل حسابه بعد التحويل
    fetch('/api/auth/me', { credentials: 'same-origin' }).then(function (r) {
      if (r.status === 200) { fillAndShow(1); } else { show(0); }
    }).catch(function () { show(0); });
  }

  function fillAndShow(n) {
    modal.querySelector('[data-om-plan]').textContent = current.name;
    modal.querySelector('[data-om-days]').textContent = String(current.days).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[Number(d)]; }) + ' يوم';
    modal.querySelector('[data-om-amount]').textContent = current.amount
      ? Number(current.amount).toLocaleString('en-US') + ' جنيه'
      : 'على واتساب';
    modal.querySelector('[data-om-number]').textContent = pay.vodafoneCashDisplay || pay.vodafoneCash || '';
    show(n);
    var f = modal.querySelector('[data-step="1"]');
    if (f) f.focus();
  }
  function close() {
    modal.hidden = true;
    document.body.classList.remove('om-open');
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-plan]');
    if (btn) { open(btn.getAttribute('data-plan')); return; }
    if (e.target.closest('[data-om-close]')) { close(); return; }
    if (e.target.closest('[data-om-next]')) { show(2); var i = form && form.querySelector('input[name=name]'); if (i) i.focus(); return; }
    if (e.target.closest('[data-om-back]')) { show(1); return; }
    var cp = e.target.closest('[data-copy-num]');
    if (cp) {
      var num = String(pay.vodafoneCash || '');
      var done = function () {
        var t = cp.querySelector('span') || cp;
        var old = t.textContent;
        t.textContent = 'اتنسخ ✓';
        cp.classList.add('is-copied');
        setTimeout(function () { t.textContent = old; cp.classList.remove('is-copied'); }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(num).then(done, function () { fallbackCopy(num); done(); });
      } else { fallbackCopy(num); done(); }
      return;
    }
  });
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) close(); });

  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = form.querySelector('[data-om-msg]');
    var submit = form.querySelector('button[type=submit]');
    var name = (form.name.value || '').trim();
    var phone = (form.phone.value || '').replace(/[^\d+]/g, '');
    var ref = (form.ref.value || '').trim();
    msg.className = 'form-msg';
    msg.textContent = '';

    if (name.length < 3) { msg.className = 'form-msg err'; msg.textContent = 'اكتب اسمك بالكامل.'; return; }
    if (!/^01[0125]\d{8}$/.test(phone)) { msg.className = 'form-msg err'; msg.textContent = 'رقم الموبايل لازم يكون ١١ رقم ويبدأ بـ 010 أو 011 أو 012 أو 015.'; return; }

    submit.disabled = true;
    fetch('/api/orders', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ plan: current.id, name: name, phone: phone, ref: ref }),
    }).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (d) { return { s: r.status, d: d }; });
    }).then(function (r) {
      submit.disabled = false;
      if (r.s === 201 && r.d && r.d.order) {
        modal.querySelector('[data-om-id]').textContent = r.d.order.id.slice(0, 8).toUpperCase();
        form.reset();
        show(3);
      } else {
        msg.className = 'form-msg err';
        msg.textContent = (r.d && r.d.error) || 'حصلت مشكلة، جرّب تاني.';
      }
    }).catch(function () {
      submit.disabled = false;
      msg.className = 'form-msg err';
      msg.textContent = 'النت وصل؟ جرّب تاني.';
    });
  });
})();
