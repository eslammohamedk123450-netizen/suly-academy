// مِداد أكاديمي — تفاعلات بسيطة (بدون أي مكتبات)
(function () {
  'use strict';

  // الهيدر يفضل ثابت فوق + خلفية وقت التمرير
  var head = document.querySelector('.site-head');
  if (head) {
    var onScroll = function () {
      head.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // قائمة الموبايل
  var btn = document.querySelector('[data-menu-btn]');
  var menu = document.querySelector('[data-menu]');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        menu.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 880 && menu.classList.contains('open')) {
        menu.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // البحث — الصفحة الرئيسية بس، مفيش نتائج لسه
  var search = document.querySelector('[data-search]');
  if (search) {
    search.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = search.querySelector('input');
      if (input) input.blur();
    });
  }

  // تثبيت الشريط النشط في التصنيفات
  var chips = document.querySelectorAll('.chips .chip');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('on'); });
      chip.classList.add('on');
    });
  });

  // تبويبات الكورسات
  var tabs = document.querySelectorAll('.tabs .tab');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('on'); });
      tab.classList.add('on');
    });
  });
})();
