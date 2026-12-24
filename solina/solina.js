/*!
 * سولينا — مدرّسة محادثة صوتية لمِداد أكاديمي
 * Solina Voice Tutor v1.0
 *
 * بتشتغل بالكامل في المتصفح بـ Web Speech API:
 *   - SpeechRecognition (السمع)  +  SpeechSynthesis (النطق)
 *   - صفر تكلفة، صفر سيرفر، صفر مفاتيح API.
 *
 * التركيب في أي صفحة درس:
 *   <link rel="stylesheet" href="/solina/solina.css">
 *   <script src="/solina/solina.js"></script>
 *   <script>SolinaVoice.mount({ lesson: 'a1-1-greetings' });</script>
 *
 * أو بزرار جوه الصفحة نفسها:
 *   <button data-solina-open data-lesson="a1-1-greetings">تحدث مع سولينا</button>
 *   <script>SolinaVoice.autoMount();</script>
 *
 * كل محتوى الدرس في الكائن LESSONS تحت — عدّله من غير ما تلمس المنطق.
 */
(function (global) {
  'use strict';

  var VERSION = '1.0.0';

  /* ============================================================
     1) محتوى الدروس
     ============================================================ */
  var LESSONS = {
    'a1-1-greetings': {
      id: 'a1-1-greetings',
      title: 'التحيات والتعريف بالنفس',
      level: 'A1.1',
      blurb: 'التحيات، التعريف بالنفس، و am / is / are.',

      /* جُمل التدريب: سولينا بتنطقها والطالب بيعيدها */
      repeat: [
        { en: 'Hello', ar: 'أهلاً', tip: 'تحية في أي وقت من اليوم.' },
        { en: 'Good morning', ar: 'صباح الخير', tip: 'من الصبح للظهر.' },
        { en: 'How are you?', ar: 'إزيك؟', tip: 'سؤال عن الحال.' },
        { en: 'I am fine, thank you', ar: 'أنا بخير، شكرًا', tip: 'ده الرد على How are you.' },
        { en: 'Nice to meet you', ar: 'تشرّفت بمعرفتك', tip: 'أول مرة تقابل حد.' },
        { en: 'See you later', ar: 'أشوفك بعدين', tip: 'توديع ودّي.' },
        { en: 'I am a student', ar: 'أنا طالب', tip: 'بنستخدم am مع I.' },
        { en: 'She is a teacher', ar: 'هي مدرّسة', tip: 'بنستخدم is مع she / he / it.' },
        { en: 'They are students', ar: 'هم طلبة', tip: 'بنستخدم are مع they / we / you.' },
        { en: 'Goodbye', ar: 'مع السلامة', tip: 'وقت المغادرة.' }
      ],

      /* أسئلة اختبار الدرس */
      quiz: [
        { q: 'إزاي تقول «صباح الخير»؟', en: 'Good morning' },
        { q: 'إزاي تسأل حد «إزيك؟»', en: 'How are you?' },
        { q: 'إزاي تقول «أنا بخير، شكرًا»؟', en: 'I am fine, thank you' },
        { q: 'إزاي تقول «تشرّفت بمعرفتك»؟', en: 'Nice to meet you' },
        { q: 'كمّل الجملة: I … a student', en: 'I am a student' },
        { q: 'كمّل الجملة: She … a teacher', en: 'She is a teacher' },
        { q: 'كمّل الجملة: They … students', en: 'They are students' },
        { q: 'إزاي تقول «مع السلامة»؟', en: 'Goodbye' }
      ],

      /* مراجعة من المسار اللي قبله (A1.2 اللي في المسار) */
      review: [
        { q: 'مراجعة: قول الأرقام من واحد لتلاتة', en: 'one two three' },
        { q: 'مراجعة: «الساعة كام؟»', en: 'What time is it?' },
        { q: 'مراجعة: «الساعة سبعة»', en: 'It is seven o clock' },
        { q: 'مراجعة: «بشرب مياه»', en: 'I drink water' },
        { q: 'مراجعة: «بفطر الصبح»', en: 'I eat breakfast' },
        { q: 'مراجعة: «بصحى الساعة ستة»', en: 'I wake up at six' }
      ],

      /* التعريف بالنفس في أربع جمل */
      introSteps: [
        { kind: 'name', ask: 'أول جملة: اسمك. قول: My name is …', example: 'My name is Ahmed' },
        { kind: 'from', ask: 'تاني جملة: انت منين؟ قول: I am from …', example: 'I am from Egypt' },
        { kind: 'job', ask: 'تالت جملة: بتدرس ولا بتشتغل؟ قول: I am a student.', example: 'I am a student' },
        { kind: 'phrase', ask: 'آخر جملة: قول: Nice to meet you.', example: 'Nice to meet you' }
      ],

      /* كلام حر: سولينا بتسأل، والطالب بيرد */
      chat: [
        { kind: 'phrase', ask: 'هنبدأ بالتحية. قول: Hello!', example: 'Hello' },
        { kind: 'name', ask: 'اسمك إيه؟ قول: My name is …', example: 'My name is Ahmed' },
        { kind: 'how', ask: 'إزيك؟ قول: I am fine, thank you.', example: 'I am fine, thank you' },
        { kind: 'from', ask: 'انت منين؟ قول: I am from Egypt.', example: 'I am from Egypt' },
        { kind: 'bye', ask: 'آخر حاجة: ودّعني. قول: Goodbye!', example: 'Goodbye' }
      ]
    }
  };

  /* ============================================================
     2) أدوات مساعدة
     ============================================================ */
  var PRAISE = ['عاش!', 'تمام كده!', 'برافو!', 'كده بالظبط!', 'جميل!'];
  var NUDGE = ['قربت، جرّب تاني.', 'معلش، مرة كمان.', 'خد نفسك وجرّب تاني.'];

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function h(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }

  var CONTRACTIONS = [
    [/i'm/g, 'i am'], [/you're/g, 'you are'], [/he's/g, 'he is'], [/she's/g, 'she is'],
    [/it's/g, 'it is'], [/we're/g, 'we are'], [/they're/g, 'they are'], [/that's/g, 'that is'],
    [/what's/g, 'what is'], [/name's/g, 'name is'], [/i'll/g, 'i will'], [/don't/g, 'do not'],
    [/can't/g, 'can not'], [/cannot/g, 'can not'], [/o'clock/g, 'o clock']
  ];

  function norm(s) {
    s = String(s == null ? '' : s).toLowerCase();
    s = s.replace(/[’`´]/g, "'");
    for (var i = 0; i < CONTRACTIONS.length; i++) s = s.replace(CONTRACTIONS[i][0], CONTRACTIONS[i][1]);
    s = s.replace(/[.,!?؟،؛;:"“”'()\[\]\-–—_]/g, ' ');
    s = s.replace(/\s+/g, ' ').trim();
    return s;
  }

  function hasArabic(s) { return /[\u0600-\u06FF]/.test(String(s || '')); }

  function lev(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length, prev = [], cur = [], i, j;
    if (!m) return n;
    if (!n) return m;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
      }
      prev = cur.slice();
    }
    return prev[n];
  }

  /* نسبة تشابه 0..1 بين اللي الطالب قاله والجملة المطلوبة */
  function similarity(heard, target) {
    var a = norm(heard), b = norm(target);
    if (!a || !b) return 0;
    if (a === b) return 1;
    var charScore = 1 - lev(a, b) / Math.max(a.length, b.length);
    var bw = b.split(' '), aw = a.split(' '), hit = 0;
    for (var i = 0; i < bw.length; i++) if (aw.indexOf(bw[i]) !== -1) hit++;
    var wordScore = bw.length ? hit / bw.length : 0;
    return Math.max(charScore, wordScore * 0.94);
  }

  function stripEmoji(s) {
    return String(s || '')
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{2190}-\u{21FF}]/gu, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function chunkText(text, max) {
    /* بنقسّم على علامات الوقف — من غير lookbehind عشان تشتغل على Safari القديم */
    var out = [], parts = String(text).replace(/([.!?؟،,])\s+/g, '$1|').split('|'), buf = '';
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (!p) continue;
      if ((buf + ' ' + p).trim().length > max && buf) { out.push(buf.trim()); buf = p; }
      else buf = (buf ? buf + ' ' : '') + p;
    }
    if (buf.trim()) out.push(buf.trim());
    return out.length ? out : [String(text)];
  }

  /* ============================================================
     3) النطق (TTS)
     ============================================================ */
  var Speaker = {
    supported: 'speechSynthesis' in global && 'SpeechSynthesisUtterance' in global,
    arVoice: null,
    enVoice: null,
    hasArabicVoice: false,
    _watchdog: null,

    init: function () {
      if (!this.supported) return;
      var self = this;
      this.refresh();
      if (typeof global.speechSynthesis.addEventListener === 'function') {
        global.speechSynthesis.addEventListener('voiceschanged', function () { self.refresh(); });
      } else {
        global.speechSynthesis.onvoiceschanged = function () { self.refresh(); };
      }
    },

    refresh: function () {
      if (!this.supported) return;
      var voices = global.speechSynthesis.getVoices() || [];
      if (!voices.length) return;
      var best = function (langs, names) {
        var winner = null, bestScore = -1;
        voices.forEach(function (v) {
          var lang = String(v.lang || '').toLowerCase().replace('_', '-');
          var name = String(v.name || '').toLowerCase();
          var score = -1;
          for (var i = 0; i < langs.length; i++) {
            if (lang === langs[i]) { score = 100 - i * 10; break; }
            if (lang.indexOf(langs[i].split('-')[0]) === 0) { score = Math.max(score, 50 - i * 5); }
          }
          if (score < 0) return;
          for (var j = 0; j < names.length; j++) if (name.indexOf(names[j]) !== -1) { score += 12; break; }
          if (v.localService) score += 3;
          if (score > bestScore) { bestScore = score; winner = v; }
        });
        return winner;
      };
      this.arVoice = best(['ar-eg', 'ar-sa', 'ar'], ['maged', 'laila', 'hoda', 'naayf', 'arabic', 'ar']);
      this.enVoice = best(['en-us', 'en-gb', 'en'], ['google us english', 'samantha', 'aria', 'zira', 'karen', 'daniel', 'english']);
      this.hasArabicVoice = !!this.arVoice;
    },

    cancel: function () {
      if (!this.supported) return;
      if (this._watchdog) { clearTimeout(this._watchdog); this._watchdog = null; }
      try { global.speechSynthesis.cancel(); } catch (e) {}
    },

    /* فتح الصوت على iOS: لازم أول نطق يحصل جوه لمسة المستخدم */
    prime: function () {
      if (!this.supported) return;
      try {
        var u = new SpeechSynthesisUtterance(' ');
        u.volume = 0;
        global.speechSynthesis.speak(u);
      } catch (e) {}
    },

    /* segments: [{lang:'ar'|'en', text:'...'}] — بيرجع Promise بيخلص لما الكلام يخلص */
    speak: function (segments) {
      var self = this;
      if (!this.supported) return Promise.resolve();
      if (!this.arVoice && !this.enVoice) this.refresh();
      this.cancel();

      var queue = [];
      (segments || []).forEach(function (seg) {
        var text = stripEmoji(seg && seg.text);
        if (!text) return;
        chunkText(text, 170).forEach(function (c) {
          queue.push({ text: c, lang: seg.lang === 'en' ? 'en' : 'ar' });
        });
      });
      if (!queue.length) return Promise.resolve();

      return new Promise(function (resolve) {
        var i = 0, settled = false;
        function finish() {
          if (settled) return;
          settled = true;
          if (self._watchdog) { clearTimeout(self._watchdog); self._watchdog = null; }
          resolve();
        }
        function next() {
          if (settled) return;
          if (i >= queue.length) return finish();
          var item = queue[i++];
          var utter = new SpeechSynthesisUtterance(item.text);
          var voice = item.lang === 'en' ? self.enVoice : self.arVoice;
          if (voice) { utter.voice = voice; utter.lang = voice.lang; }
          else { utter.lang = item.lang === 'en' ? 'en-US' : 'ar-EG'; }
          utter.rate = item.lang === 'en' ? 0.82 : 0.98;
          utter.pitch = 1.03;
          utter.volume = 1;
          utter.onend = function () { if (self._watchdog) { clearTimeout(self._watchdog); self._watchdog = null; } next(); };
          utter.onerror = function () { if (self._watchdog) { clearTimeout(self._watchdog); self._watchdog = null; } next(); };
          /* حماية لو onend ما اشتغلتش (بيحصل في Chrome أحيانًا) */
          var estimate = 900 + item.text.length * (item.lang === 'en' ? 95 : 120);
          self._watchdog = setTimeout(function () { next(); }, estimate);
          try { global.speechSynthesis.speak(utter); } catch (e) { next(); }
        }
        /* Chrome محتاج وقفة صغيرة بعد cancel */
        setTimeout(next, 60);
      });
    }
  };

  /* ============================================================
     4) السمع (STT)
     ============================================================ */
  var SR = global.SpeechRecognition || global.webkitSpeechRecognition || null;

  var Ear = {
    supported: !!SR,
    rec: null,
    listening: false,

    stop: function () {
      if (this.rec) {
        try { this.rec.abort(); } catch (e) {}
        this.rec = null;
      }
      this.listening = false;
    },

    /* handlers: onStart, onInterim(text), onFinal(text), onError(code), onEnd() */
    listen: function (handlers) {
      var self = this;
      this.stop();
      if (!SR) { handlers.onError && handlers.onError('unsupported'); return false; }
      var rec = new SR();
      this.rec = rec;
      rec.lang = 'en-US';
      rec.continuous = false;
      rec.interimResults = true;
      rec.maxAlternatives = 3;
      var finalText = '', gotError = false;

      rec.onstart = function () { self.listening = true; handlers.onStart && handlers.onStart(); };
      rec.onresult = function (e) {
        var interim = '';
        for (var i = e.resultIndex; i < e.results.length; i++) {
          var r = e.results[i];
          if (r.isFinal) finalText += r[0].transcript + ' ';
          else interim += r[0].transcript + ' ';
        }
        if (handlers.onInterim) handlers.onInterim((finalText + ' ' + interim).trim());
      };
      rec.onerror = function (e) {
        gotError = true;
        handlers.onError && handlers.onError(e && e.error ? e.error : 'unknown');
      };
      rec.onend = function () {
        self.listening = false;
        if (self.rec === rec) self.rec = null;
        var text = finalText.trim();
        if (handlers.onFinal) handlers.onFinal(text, gotError);
        if (handlers.onEnd) handlers.onEnd(text, gotError);
      };
      try { rec.start(); } catch (err) {
        self.rec = null;
        handlers.onError && handlers.onError('start-failed');
        return false;
      }
      return true;
    }
  };

  /* ============================================================
     5) واجهة المحادثة
     ============================================================ */
  var ICONS = {
    mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15a3.5 3.5 0 0 0 3.5-3.5V6a3.5 3.5 0 1 0-7 0v5.5A3.5 3.5 0 0 0 12 15Z"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>',
    stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.5"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6.5 9H3.5v6h3L11 19V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>',
    keyboard: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6.5" width="19" height="11" rx="2.5"/><path d="M7 10h.01M11 10h.01M15 10h.01M7 14h10"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12 20 5l-7 15-2.5-6.5L4 12Z"/></svg>'
  };

  function createApp(options) {
    var opts = options || {};
    var lesson = LESSONS[opts.lesson] || LESSONS['a1-1-greetings'];
    var maxItems = opts.maxItems || 6;

    var app = {
      lesson: lesson,
      opts: opts,
      sessionId: 0,
      busy: false,
      answers: null,       /* resolver لو مستنيين رد */
      textMode: false,
      permKnown: false,
      everSpoke: false,
      score: { right: 0, total: 0 },
      root: null, ui: null
    };

    /* ---------- بناء الواجهة ---------- */
    function buildUI(host) {
      var root = h('div', 'sv-app');
      root.setAttribute('data-open', 'false');
      root.setAttribute('dir', 'rtl');

      var overlay = h('div', 'sv-overlay');
      var sheet = h('div', 'sv-sheet');
      sheet.setAttribute('role', 'dialog');
      sheet.setAttribute('aria-modal', 'true');
      sheet.setAttribute('aria-label', 'محادثة صوتية مع سولينا');

      /* الهيدر */
      var head = h('header', 'sv-head');
      var orb = h('div', 'sv-orb');
      orb.setAttribute('data-state', 'idle');
      orb.innerHTML = '<span class="sv-orb-core"></span><span class="sv-ring"></span><span class="sv-ring sv-ring-2"></span>';
      var idbox = h('div', 'sv-id');
      var name = h('b', null, 'سولينا');
      var status = h('span', 'sv-status', 'مدرّسة المحادثة');
      idbox.appendChild(name); idbox.appendChild(status);
      var close = h('button', 'sv-close');
      close.type = 'button';
      close.setAttribute('aria-label', 'اقفل المحادثة');
      close.innerHTML = ICONS.close;
      head.appendChild(orb); head.appendChild(idbox); head.appendChild(close);

      /* اختيار الوضع */
      var modes = h('div', 'sv-modes');
      var MODES = [
        { id: 'drill', label: 'تدريب الدرس' },
        { id: 'quiz', label: 'اختبار' },
        { id: 'review', label: 'مراجعة اللي فات' },
        { id: 'chat', label: 'كلام حر' }
      ];
      var modeBtns = {};
      MODES.forEach(function (m) {
        var b = h('button', 'sv-mode', m.label);
        b.type = 'button';
        b.setAttribute('data-mode', m.id);
        modeBtns[m.id] = b;
        modes.appendChild(b);
      });

      /* سجل المحادثة */
      var log = h('div', 'sv-log');
      log.setAttribute('role', 'log');
      log.setAttribute('aria-live', 'polite');

      /* بانر التنبيهات (عدم الدعم، إذن المايك...) */
      var banner = h('div', 'sv-banner');
      banner.hidden = true;

      /* شريط الإدخال */
      var compose = h('div', 'sv-compose');
      var micBtn = h('button', 'sv-mic');
      micBtn.type = 'button';
      micBtn.innerHTML = ICONS.mic;
      micBtn.setAttribute('aria-label', 'ابدأ الكلام');
      var hint = h('div', 'sv-hint', 'دوس المايك واتكلم');
      var kbBtn = h('button', 'sv-kb');
      kbBtn.type = 'button';
      kbBtn.innerHTML = ICONS.keyboard;
      kbBtn.setAttribute('aria-label', 'اكتب بدل الكلام');

      var typebar = h('div', 'sv-typebar');
      typebar.hidden = true;
      var input = h('input', 'sv-input');
      input.type = 'text';
      input.setAttribute('placeholder', 'اكتب ردك بالإنجليزي…');
      input.setAttribute('autocomplete', 'off');
      var send = h('button', 'sv-send');
      send.type = 'button';
      send.innerHTML = ICONS.send;
      send.setAttribute('aria-label', 'ابعت');
      typebar.appendChild(input); typebar.appendChild(send);

      compose.appendChild(micBtn);
      compose.appendChild(hint);
      compose.appendChild(kbBtn);

      sheet.appendChild(head);
      sheet.appendChild(modes);
      sheet.appendChild(log);
      sheet.appendChild(banner);
      sheet.appendChild(typebar);
      sheet.appendChild(compose);
      overlay.appendChild(sheet);
      root.appendChild(overlay);
      host.appendChild(root);

      var ui = {
        root: root, overlay: overlay, sheet: sheet, orb: orb, status: status,
        log: log, banner: banner, micBtn: micBtn, hint: hint, kbBtn: kbBtn,
        typebar: typebar, input: input, send: send, close: close, modes: modeBtns
      };
      return ui;
    }

    /* ---------- أدوات الواجهة ---------- */
    function setStatus(text) { app.ui.status.textContent = text; }
    function setOrb(state) { app.ui.orb.setAttribute('data-state', state); }
    function scrollLog() {
      requestAnimationFrame(function () {
        app.ui.log.scrollTop = app.ui.log.scrollHeight;
      });
    }

    function bubble(who, parts) {
      var wrap = h('div', 'sv-msg sv-' + who);
      var body = h('div', 'sv-bubble');
      (parts || []).forEach(function (p) {
        if (!p || !p.text) return;
        if (p.lang === 'en') {
          var row = h('div', 'sv-en');
          var txt = h('span', 'sv-en-text', p.text);
          var btn = h('button', 'sv-replay');
          btn.type = 'button';
          btn.innerHTML = ICONS.speaker;
          btn.setAttribute('aria-label', 'اسمعها تاني');
          btn.addEventListener('click', function () {
            Speaker.speak([{ lang: 'en', text: p.text }]);
          });
          row.appendChild(txt); row.appendChild(btn);
          body.appendChild(row);
        } else {
          body.appendChild(h('div', 'sv-ar', p.text));
        }
      });
      wrap.appendChild(body);
      app.ui.log.appendChild(wrap);
      scrollLog();
      return wrap;
    }

    function note(text, tone) {
      var n = h('div', 'sv-note' + (tone ? ' sv-note-' + tone : ''), text);
      app.ui.log.appendChild(n);
      scrollLog();
      return n;
    }

    function quickReplies(list) {
      var box = h('div', 'sv-quick');
      list.forEach(function (item) {
        var b = h('button', 'sv-chip', item.label);
        b.type = 'button';
        b.addEventListener('click', function () { item.onClick(); });
        box.appendChild(b);
      });
      app.ui.log.appendChild(box);
      scrollLog();
      return box;
    }

    function showBanner(html, tone) {
      app.ui.banner.className = 'sv-banner' + (tone ? ' sv-banner-' + tone : '');
      app.ui.banner.innerHTML = html;
      app.ui.banner.hidden = false;
    }
    function hideBanner() { app.ui.banner.hidden = true; }

    /* ---------- حالات المايك ---------- */
    function micState(state, hintText) {
      var btn = app.ui.micBtn;
      btn.setAttribute('data-state', state);
      if (state === 'listening') {
        btn.innerHTML = ICONS.stop;
        btn.setAttribute('aria-label', 'اقفل المايك');
      } else {
        btn.innerHTML = ICONS.mic;
        btn.setAttribute('aria-label', 'ابدأ الكلام');
      }
      if (hintText) app.ui.hint.textContent = hintText;
    }

    /* ---------- النطق + العرض ---------- */
    async function say(segments, opts2) {
      opts2 = opts2 || {};
      if (!opts2.silentBubble) bubble('solina', segments);
      setOrb('speaking');
      setStatus('بتتكلم…');
      await Speaker.speak(segments);
      if (opts2.keepState) return;
      setOrb('idle');
      setStatus('جاهزة');
    }

    /* ---------- استقبال رد ---------- */
    function waitForAnswer(sid) {
      return new Promise(function (resolve) {
        app.answers = { resolve: resolve, sid: sid };
      });
    }

    function resolveAnswer(text, via) {
      if (!app.answers) return;
      var a = app.answers;
      app.answers = null;
      a.resolve({ text: text, via: via });
    }

    /* لو الجلسة اتقفلت أو اتغيّر الوضع وفيه رد مستني، بنحلّه فاضي
       عشان الحلقة ماتفضلش معلّقة */
    function releasePendingAnswer() {
      if (!app.answers) return;
      var a = app.answers;
      app.answers = null;
      a.resolve({ text: '', via: 'abort' });
    }

    /* ---------- إذن المايك ---------- */
    function permissionCard() {
      return new Promise(function (resolve) {
        var card = h('div', 'sv-perm');
        card.appendChild(h('b', null, 'سولينا محتاجة الميكروفون'));
        card.appendChild(h('p', null, 'عشان تسمعك وترد عليك. الكلام بيتحوّل لنص عشان سولينا تفهمك — إحنا مش بنسجّل صوتك ولا بنخزّنه.'));
        var allow = h('button', 'sv-btn sv-btn-primary', 'اسمح بالميكروفون');
        allow.type = 'button';
        var typeInstead = h('button', 'sv-btn', 'أكتب بدل الكلام');
        typeInstead.type = 'button';
        card.appendChild(allow);
        card.appendChild(typeInstead);
        app.ui.log.appendChild(card);
        scrollLog();

        allow.addEventListener('click', function () {
          card.remove();
          resolve('allow');
        });
        typeInstead.addEventListener('click', function () {
          card.remove();
          resolve('type');
        });
      });
    }

    function permissionHelp(kind) {
      var steps;
      if (kind === 'service-not-allowed' || kind === 'not-allowed') {
        steps = 'الميكروفون متقفّل للموقع ده.<br>' +
          '<b>على أندرويد (Chrome):</b> دوس على علامة القفل 🔒 جنب اللينك فوق ← الأذونات ← الميكروفون ← اسمح، وبعدين اعمل تحديث للصفحة.<br>' +
          '<b>على آيفون (Safari):</b> الإعدادات ← Safari ← الميكروفون ← اسمح، وبعدين ارجع للصفحة.<br>' +
          '<b>على الكمبيوتر:</b> دوس على أيقونة الميكروفون في شريط العنوان واختار «سماح».';
      } else if (kind === 'network') {
        steps = 'التعرّف على الكلام محتاج إنترنت. اتأكد إن النت شغال وجرّب تاني.';
      } else if (kind === 'audio-capture') {
        steps = 'مش لاقي ميكروفون على الجهاز. وصّل هيدسِت أو جرّب من الموبايل.';
      } else if (kind === 'no-speech') {
        steps = 'مسمعتش حاجة. قرّب الميكروفون منك واتكلم بصوت أعلى شوية.';
      } else {
        steps = 'حصلت مشكلة في المايك. جرّب تاني، أو اكتب ردك من زرار الكيبورد.';
      }
      showBanner(steps, 'warn');
    }

    /* ---------- الاستماع ---------- */
    /* بيبدأ استماع واحد للرد المفتوح حاليًا. لو فشل، الرد يفضل مفتوح
       والمستخدم يدوس المايك تاني أو يكتب. */
    function beginListen() {
      if (!app.answers || !Ear.supported) return;
      var started = Ear.listen({
        onStart: function () {
          micState('listening', 'بتسمعك… اتكلم');
          setOrb('listening');
          setStatus('بتسمعك…');
        },
        onInterim: function (text) {
          if (text) app.ui.hint.textContent = text;
        },
        onFinal: function (text, gotError) {
          setOrb('idle');
          setStatus('جاهزة');
          micState('idle', 'دوس المايك واتكلم');
          if (text) { app.permKnown = true; app.everSpoke = true; resolveAnswer(text, 'voice'); }
          else if (!gotError) { app.ui.hint.textContent = 'مسمعتش حاجة — دوس المايك وجرّب تاني'; }
        },
        onError: function (code) {
          setOrb('idle');
          setStatus('جاهزة');
          micState('idle', 'دوس المايك واتكلم');
          if (code === 'aborted') return;
          if (code === 'no-speech') {
            showBanner('مسمعتش حاجة — قرّب الميكروفون واتكلم تاني.', 'warn');
            return;
          }
          /* لو الطالب اتكلم قبل كده، غالبًا المتصفح محتاج لمسة على المايك
             (زي Safari على iOS) — منقفلش الصوت عليه. */
          if ((code === 'not-allowed' || code === 'service-not-allowed') && app.everSpoke) {
            app.ui.hint.textContent = 'دوس المايك واتكلم';
            return;
          }
          permissionHelp(code);
          if (code === 'not-allowed' || code === 'service-not-allowed' || code === 'unsupported') {
            app.textMode = true;
            app.ui.typebar.hidden = false;
            app.ui.input.focus();
            micState('disabled', 'اكتب ردك تحت');
          }
        }
      });
      if (!started) {
        app.textMode = true;
        app.ui.typebar.hidden = false;
        app.ui.input.focus();
      }
    }

    /* ---------- الرد الكامل: صوت أو كتابة ---------- */
    async function getAnswer(sid) {
      if (sid !== app.sessionId) throw 'aborted';

      if (app.textMode) {
        app.ui.typebar.hidden = false;
        app.ui.input.focus();
        micState('idle', 'اكتب ردك تحت');
        return await waitForAnswer(sid);
      }
      if (!Ear.supported) {
        permissionHelp('unsupported');
        app.textMode = true;
        return getAnswer(sid);
      }
      if (!app.permKnown) {
        var choice = await permissionCard();
        if (sid !== app.sessionId) throw 'aborted';
        if (choice === 'type') {
          app.textMode = true;
          return getAnswer(sid);
        }
        app.permKnown = true;
      }
      var pending = waitForAnswer(sid);
      beginListen();
      return await pending;
    }

    /* ---------- تقييم الإجابة ---------- */
    async function evaluate(sid, item, scoreFn) {
      var tries = 0;
      var target = item.en;
      while (tries < 3) {
        tries++;
        if (sid !== app.sessionId) throw 'aborted';
        var ans = await getAnswer(sid);
        if (sid !== app.sessionId) throw 'aborted';
        var text = (ans.text || '').trim();
        if (!text) continue;
        bubble('me', [{ lang: 'ar', text: text }]);

        if (hasArabic(text)) {
          await say([
            { lang: 'ar', text: 'خلّينا بالإنجليزي. اسمع: ' },
            { lang: 'en', text: target },
            { lang: 'ar', text: 'جرّب انت كمان.' }
          ]);
          continue;
        }

        var s = scoreFn ? scoreFn(text) : similarity(text, target);
        if (s >= 0.85) {
          app.score.right++; app.score.total++;
          await say([{ lang: 'ar', text: pick(PRAISE) }, { lang: 'en', text: target }], { silentBubble: true });
          note('صح ✓\u200F', 'ok');
          return true;
        }
        if (s >= 0.58) {
          await say([
            { lang: 'ar', text: pick(NUDGE) + ' اسمعها تاني: ' },
            { lang: 'en', text: target },
            { lang: 'ar', text: item.tip ? item.tip : '' }
          ]);
          continue;
        }
        await say([
          { lang: 'ar', text: 'معلش، الصح: ' },
          { lang: 'en', text: target },
          { lang: 'ar', text: (item.tip ? item.tip + ' ' : '') + 'جرّب ورايا.' }
        ]);
      }
      app.score.total++;
      note('لسه محتاجة تدريب ✗\u200F', 'bad');
      return false;
    }

    /* ---------- الأوضاع ---------- */
    async function runDrill(sid) {
      var items = lesson.repeat.slice(0, maxItems);
      var failed = [];
      note('تدريب الدرس: ' + items.length + ' جملة. هسمّعك الجملة وأقول معناها، وبعدها تقولها انت.', 'info');
      for (var i = 0; i < items.length; i++) {
        if (sid !== app.sessionId) throw 'aborted';
        var it = items[i];
        await say([
          { lang: 'ar', text: 'جملة ' + (i + 1) + '. اسمع: ' },
          { lang: 'en', text: it.en },
          { lang: 'ar', text: it.ar + '. قولها انت.' }
        ]);
        var ok = await evaluate(sid, it);
        if (!ok) failed.push(it);
      }
      var introFailed = await runIntro(sid);
      failed = failed.concat(introFailed || []);
      await finish(sid, failed);
    }

    async function runIntro(sid) {
      await say([{ lang: 'ar', text: 'دلوقتي عرّفني بنفسك في أربع جمل، واحدة ورا التانية.' }]);
      var collected = [];
      var failed = [];
      for (var i = 0; i < lesson.introSteps.length; i++) {
        if (sid !== app.sessionId) throw 'aborted';
        var step = lesson.introSteps[i];
        await say([{ lang: 'ar', text: step.ask }, { lang: 'en', text: step.example }]);
        var ok = await evaluate(sid, { en: step.example, tip: '', ar: step.example }, function (text) {
          var parsed = parseChatAnswer(step.kind, text, step.example);
          return parsed.ok ? 1 : similarity(text, step.example);
        });
        if (ok) collected.push(step.example);
        else failed.push({ en: step.example, ar: step.example });
      }
      if (collected.length) {
        await say([{ lang: 'ar', text: 'كده انت عرّفت نفسك. اسمعها كلها مع بعض:' }]);
        collected.forEach(function (s) { bubble('solina', [{ lang: 'en', text: s }]); });
        await Speaker.speak(collected.map(function (s) { return { lang: 'en', text: s }; }));
      }
      return failed;
    }

    async function runQuiz(sid, bank, label) {
      var items = bank.slice();
      note(label + ': ' + items.length + ' سؤال. هسألك بالعربي وترد بالإنجليزي.', 'info');
      var wrong = [];
      for (var i = 0; i < items.length; i++) {
        if (sid !== app.sessionId) throw 'aborted';
        var it = items[i];
        var question = it.q || ('إزاي تقول «' + (it.ar || it.en) + '»؟');
        await say([{ lang: 'ar', text: 'سؤال ' + (i + 1) + ': ' + question }]);
        var ok = await evaluate(sid, it);
        if (!ok) wrong.push(it);
      }
      await finish(sid, wrong);
    }

    async function runChat(sid) {
      note('كلام حر: هسألك أسئلة بسيطة من الدرس، رد عليّ بالإنجليزي.', 'info');
      var studentName = '';
      for (var i = 0; i < lesson.chat.length; i++) {
        if (sid !== app.sessionId) throw 'aborted';
        var step = lesson.chat[i];
        await say([{ lang: 'ar', text: step.ask }, { lang: 'en', text: step.example }]);

        var tries = 0, accepted = false, lastText = '';
        while (tries < 2 && !accepted) {
          tries++;
          var ans = await getAnswer(sid);
          if (sid !== app.sessionId) throw 'aborted';
          var text = (ans.text || '').trim();
          if (!text) continue;
          bubble('me', [{ lang: 'ar', text: text }]);
          if (hasArabic(text)) {
            await say([{ lang: 'ar', text: 'بالإنجليزي بقى، زي كده: ' }, { lang: 'en', text: step.example }]);
            continue;
          }
          lastText = text;
          var parsed = parseChatAnswer(step.kind, text, step.example);
          if (parsed.ok) {
            accepted = true;
            app.score.right++; app.score.total++;
            if (parsed.name) studentName = parsed.name;
            var praise = pick(PRAISE);
            if (step.kind === 'name' && studentName) {
              await say([
                { lang: 'ar', text: praise + ' تشرّفت يا ' + studentName + '!' },
                { lang: 'en', text: 'Nice to meet you, ' + studentName + '.' }
              ]);
            } else if (step.kind === 'how') {
              await say([{ lang: 'ar', text: praise }, { lang: 'en', text: 'Great! I am fine too.' }]);
            } else if (step.kind === 'from') {
              await say([{ lang: 'ar', text: praise }, { lang: 'en', text: 'Oh, nice!' }]);
            } else {
              await say([{ lang: 'ar', text: praise }]);
            }
          } else {
            await say([
              { lang: 'ar', text: 'معلش، قولها كده: ' },
              { lang: 'en', text: step.example },
              { lang: 'ar', text: 'جرّب تاني.' }
            ]);
          }
        }
        if (!accepted) {
          app.score.total++;
          note('عدّينا السؤال ده ✗\u200F', 'bad');
        }
      }
      if (studentName) {
        await say([{ lang: 'ar', text: 'خلصنا يا ' + studentName + '! اتكلمت معايا بالإنجليزي من أول مرة.' }]);
      }
      await finish(sid);
    }

    function parseChatAnswer(kind, text, example) {
      var t = norm(text);
      if (kind === 'name') {
        var m = t.match(/my name is ([a-z]+)/) || t.match(/(?:i am|im) ([a-z]+)$/);
        if (m) {
          var nm = m[1];
          if (['fine', 'good', 'ok', 'okay', 'here', 'from', 'a', 'student'].indexOf(nm) === -1) {
            return { ok: true, name: nm.charAt(0).toUpperCase() + nm.slice(1) };
          }
        }
        return { ok: similarity(text, example) >= 0.6 };
      }
      if (kind === 'from') {
        var f = t.match(/from ([a-z ]+)/);
        if (f && f[1].trim().length > 2) return { ok: true };
        return { ok: similarity(text, example) >= 0.6 };
      }
      if (kind === 'how') {
        if (/(fine|good|great|ok|okay|tired|happy)/.test(t)) return { ok: true };
        return { ok: similarity(text, example) >= 0.6 };
      }
      if (kind === 'bye') {
        if (/(bye|goodbye|see you)/.test(t)) return { ok: true };
        return { ok: similarity(text, example) >= 0.6 };
      }
      return { ok: similarity(text, example) >= 0.8 };
    }

    async function finish(sid, wrong) {
      if (sid !== app.sessionId) throw 'aborted';
      var total = app.score.total, right = app.score.right;
      var line = 'خلصنا! ' + right + ' صح من ' + total + '.';
      var tail = ' ممتاز!';
      if (!total || right / total < 0.5) tail = ' لسه محتاج شوية تدريب، والأحسن نعيد اللي غلطت فيه.';
      else if (right / total < 0.85) tail = ' كويس، وكمّل تدريب.';
      await say([{ lang: 'ar', text: line + tail }]);
      var actions = [];
      if (wrong && wrong.length) {
        actions.push({
          label: 'أعيد اللي غلطت فيه (' + wrong.length + ')',
          onClick: function () {
            startSession('quiz', wrong);
          }
        });
      }
      actions.push({ label: 'من الأول', onClick: function () { startSession('drill'); } });
      quickReplies(actions);
      setStatus('خلصنا');
      setOrb('idle');
      app.busy = false;
    }

    /* ---------- تشغيل جلسة ---------- */
    async function startSession(mode, customBank) {
      app.sessionId++;
      var sid = app.sessionId;
      app.busy = true;
      app.score = { right: 0, total: 0 };
      releasePendingAnswer();
      Speaker.cancel();
      Ear.stop();
      hideBanner();
      app.ui.log.innerHTML = '';
      app.ui.typebar.hidden = !app.textMode;
      Object.keys(app.ui.modes).forEach(function (k) {
        app.ui.modes[k].setAttribute('data-active', String(k === mode));
      });
      setStatus('بتحضّر…');
      try {
        if (mode === 'drill') await runDrill(sid);
        else if (mode === 'quiz') await runQuiz(sid, customBank || lesson.quiz, 'اختبار الدرس');
        else if (mode === 'review') await runQuiz(sid, customBank || lesson.review, 'مراجعة');
        else if (mode === 'chat') await runChat(sid);
      } catch (err) {
        if (err !== 'aborted' && global.console) console.warn('[solina]', err);
      } finally {
        if (sid === app.sessionId) app.busy = false;
      }
    }

    /* ---------- فتح/قفل ---------- */
    function open() {
      if (app.ui.root.getAttribute('data-open') === 'true') return;
      app.ui.root.setAttribute('data-open', 'true');
      document.documentElement.classList.add('sv-lock');
      Speaker.init();
      Speaker.prime();
      checkSupport();
      setTimeout(function () {
        if (Speaker.supported && Speaker.voices.length && !Speaker.hasArabicVoice && app.ui.banner.hidden) {
          showBanner('جهازك مفيهوش صوت عربي. هتلاقي الشرح مكتوب قدامك، والنطق الإنجليزي شغال عادي.', 'warn');
        }
      }, 1400);
      startSession('drill');
    }

    function close() {
      app.sessionId++;
      app.busy = false;
      releasePendingAnswer();
      Speaker.cancel();
      Ear.stop();
      app.ui.root.setAttribute('data-open', 'false');
      document.documentElement.classList.remove('sv-lock');
      setOrb('idle');
      setStatus('مدرّسة المحادثة');
    }

    function checkSupport() {
      var notes = [];
      if (!Ear.supported) {
        notes.push('المتصفح ده مش بيدعم الكلام الصوتي. جرّب <b>Chrome</b> على الموبايل أو الكمبيوتر، أو اكتب ردودك من زرار الكيبورد.');
        app.textMode = true;
        app.ui.typebar.hidden = false;
        app.ui.micBtn.setAttribute('data-state', 'disabled');
        app.ui.hint.textContent = 'الكلام مش متاح هنا — اكتب ردك تحت';
      }
      if (!Speaker.supported) {
        notes.push('جهازك مش بيدعم النطق، فهتلاقي كل حاجة مكتوبة قدامك.');
      } else if (!Speaker.hasArabicVoice && Speaker.arVoice === null) {
        Speaker.refresh();
      }
      if (notes.length) showBanner(notes.join('<br>'), 'warn');
    }

    /* ---------- الأحداث ---------- */
    function bind() {
      var ui = app.ui;
      ui.close.addEventListener('click', close);
      ui.overlay.addEventListener('click', function (e) { if (e.target === ui.overlay) close(); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && ui.root.getAttribute('data-open') === 'true') close();
      });
      Object.keys(ui.modes).forEach(function (mode) {
        ui.modes[mode].addEventListener('click', function () {
          if (app.busy) { app.sessionId++; app.busy = false; }
          startSession(mode);
        });
      });

      ui.micBtn.addEventListener('click', function () {
        if (!app.answers) return;
        Speaker.prime();
        if (Ear.listening) {
          Ear.stop();
          micState('idle', 'دوس المايك لما تكون جاهز');
          return;
        }
        hideBanner();
        beginListen();
      });

      ui.kbBtn.addEventListener('click', function () {
        app.textMode = !app.textMode;
        ui.typebar.hidden = !app.textMode;
        if (app.textMode) { ui.input.focus(); ui.hint.textContent = 'اكتب ردك بالإنجليزي'; }
        else { ui.hint.textContent = 'دوس المايك واتكلم'; }
      });

      function submitTyped() {
        var v = ui.input.value.trim();
        if (!v) return;
        ui.input.value = '';
        if (app.answers) { resolveAnswer(v, 'text'); }
        else { bubble('me', [{ lang: 'ar', text: v }]); }
      }
      ui.send.addEventListener('click', submitTyped);
      ui.input.addEventListener('focus', function () {
        setTimeout(function () {
          if (ui.typebar.scrollIntoView) ui.typebar.scrollIntoView({ block: 'nearest' });
        }, 250);
      });
      ui.input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); submitTyped(); }
      });
    }

    /* ---------- معاينة للشكل من غير ميكروفون (للمراجعة والصور) ---------- */
    function preview() {
      app.ui.root.setAttribute('data-open', 'true');
      document.documentElement.classList.add('sv-lock');
      app.ui.modes.drill.setAttribute('data-active', 'true');
      note('تدريب الدرس: ٦ جمل. هسمّعك الجملة وأقول معناها، وبعدها تقولها انت.', 'info');
      bubble('solina', [
        { lang: 'ar', text: 'جملة ١. اسمع: ' },
        { lang: 'en', text: 'Good morning' },
        { lang: 'ar', text: 'صباح الخير. قولها انت.' }
      ]);
      bubble('me', [{ lang: 'ar', text: 'Good morning' }]);
      note('صح ✓\u200F', 'ok');
      bubble('solina', [
        { lang: 'ar', text: 'عاش! ' },
        { lang: 'en', text: 'Good morning' }
      ]);
      bubble('solina', [
        { lang: 'ar', text: 'جملة ٢. اسمع: ' },
        { lang: 'en', text: 'How are you?' },
        { lang: 'ar', text: 'إزيك؟ قولها انت.' }
      ]);
      setStatus('بتسمعك…');
      setOrb('listening');
      micState('listening', 'بتسمعك… اتكلم');
    }

    /* ---------- التركيب ---------- */
    function mount(host) {
      var hostEl = host || document.body;
      app.ui = buildUI(hostEl);
      app.root = app.ui.root;
      bind();
      Speaker.init();
      return app;
    }

    return {
      mount: mount,
      open: open,
      close: close,
      preview: preview,
      app: app,
      lesson: lesson
    };
  }

  /* ============================================================
     6) API العامة
     ============================================================ */
  var instances = {};

  function mount(options) {
    var opts = options || {};
    var key = opts.lesson || 'a1-1-greetings';
    var api = createApp(opts);
    api.mount(opts.host || document.body);
    if (opts.fab) {
      var fab = document.createElement('button');
      fab.type = 'button';
      fab.className = 'sv-fab';
      fab.innerHTML = ICONS.mic + '<span>تحدث مع سولينا</span>';
      fab.addEventListener('click', function () { api.open(); });
      document.body.appendChild(fab);
    }
    instances[key] = api;
    return api;
  }

  function autoMount() {
    var buttons = document.querySelectorAll('[data-solina-open]');
    Array.prototype.forEach.call(buttons, function (btn) {
      var lessonId = btn.getAttribute('data-lesson') || 'a1-1-greetings';
      btn.addEventListener('click', function () {
        var api = instances[lessonId] || mount({ lesson: lessonId });
        api.open();
      });
    });
  }

  global.SolinaVoice = {
    version: VERSION,
    lessons: LESSONS,
    mount: mount,
    autoMount: autoMount,
    open: function (lessonId) {
      var api = instances[lessonId] || mount({ lesson: lessonId });
      api.open();
      return api;
    },
    preview: function (lessonId) {
      var api = instances[lessonId] || mount({ lesson: lessonId });
      api.preview();
      return api;
    },
    supported: { speech: Ear.supported, synthesis: Speaker.supported },
    _debug: { Ear: Ear, Speaker: Speaker }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoMount);
  } else {
    autoMount();
  }
})(window);
