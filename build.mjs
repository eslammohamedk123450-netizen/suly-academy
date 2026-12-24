// ============================================================
//  مِداد أكاديمي — بناء الموقع
//  node build.mjs  →  بيولّد صفحات HTML في جذر المشروع
//  الهيدر والفوتر في src/layout.html و src/partials.mjs (مكان واحد)
//  المحتوى كله في src/data.mjs
// ============================================================
import { readFileSync, writeFileSync } from 'node:fs';
import { site, pay, plans, visibleTracks, visibleCourses, visibleInstructors, trackLessons, lessonIndex, curriculumIndex } from './src/data.mjs';

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const V = site.version;

// ---------- أجزاء مشتركة ----------
const money = (n) => Number(n).toLocaleString('en-US');

const arNum = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
const planPrice = (p) => (p.amount ? `${money(p.amount)} جنيه` : 'السعر على واتساب');
const planCard = (p) => `        <div class="plan">
          <h3>${p.name}</h3>
          <div class="dur">${arNum(p.days)} يوم</div>
          <div class="pr">${planPrice(p)}<small>تحويل ${pay.methodLabel} — الإدارة بتفعّل حسابك بعد المراجعة</small></div>
          <ul>
            <li>كل حصص المسار المفتوحة</li>
            <li>تمارين وتصحيح فوري</li>
            <li>سولينا للتدريب على النطق</li>
            <li>متابعة تقدّمك ونقاطك</li>
          </ul>
          <button class="btn primary" type="button" data-plan="${p.id}">اشترك</button>
        </div>`;

const navLinks = (current) =>
  site.nav
    .map((n) => {
      const on = n.path === current;
      return `<a href="${n.path}"${on ? ' aria-current="page"' : ''}>${n.label}</a>`;
    })
    .join('\n      ');

const header = (current) => `  <header class="site-head">
    <div class="head-in">
      <a class="brand" href="/" aria-label="${site.name} — الصفحة الرئيسية">
        <img src="/assets/midad-mark.svg?v=${V}" width="24" height="42" alt="${site.name}">
        <span class="brand-txt"><b>${site.name}</b><small>MIDAD ACADEMY</small></span>
      </a>

      <nav class="head-nav" aria-label="التنقل الرئيسي">
      ${navLinks(current)}
      </nav>

      <div class="head-act">
        <!--AUTH_ACT--><a class="login-link" href="/login">تسجيل الدخول</a>
        <a class="btn-cta" href="/signup">إنشاء حساب</a><!--/AUTH_ACT-->
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobileMenu" data-menu-btn>
          <span class="sr-only">القائمة</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
    </div>

    <div class="mobile-menu" id="mobileMenu" data-menu>
      <nav aria-label="التنقل على الموبايل">
      ${navLinks(current)}
        <div class="mm-actions">
          <!--AUTH_MM--><a class="btn soft" href="/login">تسجيل الدخول</a>
          <a class="btn primary" href="/signup">إنشاء حساب</a><!--/AUTH_MM-->
        </div>
      </nav>
    </div>
  </header>`;

const footer = () => `  <footer>
    <div class="wrap">
      <div class="f-grid">
        <div class="f-brand">
          <a class="logo" href="/" aria-label="${site.name}">
            <img class="logo-img" src="/assets/midad-mark.svg?v=${V}" width="23" height="42" alt="${site.name}">
            <span class="logo-txt"><b>${site.name}</b><span>SULY TECHNOLOGIES</span></span>
          </a>
          <p>${site.name} تابعة لـ <span style="white-space:nowrap">${site.parent}</span>. تعلّم · إتقان · نجاح.</p>
        </div>
        <div class="f-col">
          <h5>المسارات</h5>
${visibleTracks().map((t) => `          <a href="/tracks">${t.short}</a>`).join('\n')}
        </div>
        <div class="f-col">
          <h5>الأكاديمية</h5>
          <a href="/">عن الأكاديمية</a>
          <a href="/instructors">المدربين</a>
          <a href="/contact">إزاي تبدأ</a>
        </div>
        <div class="f-col">
          <h5>المساعدة</h5>
          <a href="/tracks">المسارات</a>
          <a href="/lessons">الحصص</a>
          <a href="/contact">تواصل معنا</a>
        </div>
      </div>
      <div class="f-bottom">
        <span>© 2026 ${site.name} — <span style="white-space:nowrap">${site.parent}</span>. كل الحقوق محفوظة.</span>
        <span><a href="/privacy">سياسة الخصوصية</a> · <a href="/privacy-terms">الشروط والأحكام</a> · ${site.name} — تعلّم · إتقان · نجاح</span>
      </div>
    </div>
  </footer>`;

// ---------- كروت ----------
const trackCard = (t) => `        <article class="stage">
          <span class="stage-ic ${t.iconTone}" aria-hidden="true">${t.letter}</span>
          <h3>${t.name}</h3>
          <p class="stage-sub">${t.tagline}</p>
          <ul class="stage-list">
${t.bullets.map((b) => `            <li>${b}</li>`).join('\n')}
          </ul>
          <span class="stage-tag">${t.status}</span>
        </article>`;

const lvlLabel = (c) => (c.sublevel ? c.sublevel.code : c.level || '');

const courseCard = (c) => `        <article class="course">
          <a class="course-link" href="/lesson/${c.slug}">
            <div class="thumb ${c.thumb || 'a'}"><span class="lvl">${lvlLabel(c)}</span><span class="big" aria-hidden="true">${c.letter || c.track.letter}</span></div>
            <div class="course-body">
              <h4>${c.title}</h4>
              <div class="by"><span class="ava" aria-hidden="true">${c.track.letter}</span> مسار ${c.track.short}</div>
              <div class="course-foot">${c.kind ? `<span class="rate">${c.kind}</span>` : ''}${c.price ? `<span class="price">${c.price}</span>` : ''}</div>
            </div>
          </a>
        </article>`;

const instructorCard = (i) => `        <div class="inst">
          <span class="ph" style="${i.tone === 'gold' ? 'background:var(--gold-soft);color:var(--gold-ink)' : i.tone === 'navy' ? 'background:#EAECF3;color:var(--ink)' : 'background:var(--tint-2);color:var(--accent-dark)'}" aria-hidden="true">${i.letter}</span>
          <div><h4>${i.name}</h4><div class="role">${i.role}</div><div class="n">${i.note}</div></div>
        </div>`;

// سطر درس جوه المستوى الفرعي
const lessonRow = (l, n) => `            <a class="lesson-row${l.placeholder ? ' soon' : ''}" href="/lesson/${l.slug}">
              <span class="lr-n">${n}</span>
              <span class="lr-body">
                <b>${l.title}</b>
                <small>${l.summary || ''}</small>
              </span>
              <span class="lr-meta">${l.placeholder ? 'ضمن الخطة' : l.minutes + ' دقيقة'}</span>
            </a>`;

// المسار بمستوياته: المسار → المستوى → الدرس
const levelsBlock = (t) =>
  t.levels
    ? t.levels
        .map(
          (lv) => `      <div class="level">
        <div class="level-head">
          <span class="level-code" aria-hidden="true">${lv.code}</span>
          <div><h3>${lv.name} <span class="level-en">${lv.en}</span></h3><p>${lv.summary}</p></div>
        </div>
        <div class="sublevels">
${lv.sublevels
  .map(
    (sl) => `          <div class="sublevel">
            <div class="sl-head"><span class="sl-code">${sl.code}</span><div><h4>${sl.name}</h4><p>${sl.summary}</p></div></div>
            ${
              sl.lessons.length
                ? `<div class="lesson-list">\n${sl.lessons.map((l, i) => lessonRow(l, i + 1)).join('\n')}\n            </div>`
                : '<p class="sl-empty">حصص الجزء ده في خطة المسار.</p>'
            }
          </div>`
  )
  .join('\n')}
        </div>
      </div>`
        )
        .join('\n')
    : `<div class="card-grid">\n${(t.courses || []).map((c) => courseCard({ ...c, track: t })).join('\n')}\n      </div>`;

// ---------- الصفحات ----------
const pages = [
  {
    out: 'index.html',
    dark: true,
    file: 'src/pages/home.html',
    path: '/',
    inner: false,
    title: 'مِداد أكاديمي | اللغة الإنجليزية من الأساسيات للمحادثة — Suly Technologies',
    ogTitle: 'مِداد أكاديمي | اللغة الإنجليزية من الأساسيات للمحادثة',
    description:
      'مِداد أكاديمي: مسار اللغة الإنجليزية من الأساسيات للمحادثة — حصص مرتّبة واختبار بعد كل درس. تعلّم · إتقان · نجاح. من منتجات Suly Technologies.',
    tokens: () => ({
      TRACK_CARDS: visibleTracks().map(trackCard).join('\n'),
      COURSE_PREVIEW: visibleCourses().slice(0, 3).map(courseCard).join('\n'),
    }),
  },
  {
    out: 'tracks.html',
    file: 'src/pages/tracks.html',
    path: '/tracks',
    inner: true,
    title: 'المسارات | مِداد أكاديمي',
    ogTitle: 'المسارات | مِداد أكاديمي',
    description: 'مسارات مِداد أكاديمي: اللغة الإنجليزية من الأساسيات للمحادثة، بترتيب واضح واختبار بعد كل درس.',
    tokens: () => ({
      TRACK_DETAIL: visibleTracks()
        .map(
          (t) => `      <div class="track-detail">
        <div class="stage-row single">
${trackCard(t)}
        </div>
        <div>
          <div class="sec-head" style="margin-bottom:18px">
            <div><h2 style="font-size:24px">المستويات والحصص</h2><p>المسار مقسّم مستويات، وكل مستوى فيه حصص بالترتيب.</p></div>
            <a class="sec-link" href="/lessons">كل الحصص ←</a>
          </div>
          ${levelsBlock(t)}
        </div>
      </div>`
        )
        .join('\n'),
    }),
  },
  {
    out: 'lessons.html',
    file: 'src/pages/lessons.html',
    path: '/lessons',
    inner: true,
    title: 'الحصص | مِداد أكاديمي',
    ogTitle: 'الحصص | مِداد أكاديمي',
    description: 'حصص مِداد أكاديمي: حصص مسجّلة مرتّبة بالترتيب، من قواعد الأساس لحد المحادثة.',
    tokens: () => ({
      LESSON_SECTIONS: visibleTracks()
        .map(
          (t) => `      <div class="sec-head" style="margin-bottom:18px">
        <div><h2 style="font-size:24px">مسار ${t.short}</h2><p>${t.tagline}</p></div>
        <a class="sec-link" href="/tracks">شوف المسار ←</a>
      </div>
      ${levelsBlock(t)}`
        )
        .join('\n'),
    }),
  },
  {
    out: 'instructors.html',
    file: 'src/pages/instructors.html',
    path: '/instructors',
    inner: true,
    title: 'المدربين | مِداد أكاديمي',
    ogTitle: 'المدربين | مِداد أكاديمي',
    description: 'مدربين مِداد أكاديمي — هيتعلنوا مع إطلاق المسار.',
    tokens: () => ({
      INSTRUCTOR_CARDS: visibleInstructors().map(instructorCard).join('\n'),
      INST_GRID_CLASS: visibleInstructors().length === 1 ? ' solo' : '',
    }),
  },
  {
    out: 'subscriptions.html',
    file: 'src/pages/subscriptions.html',
    path: '/subscriptions',
    inner: true,
    title: 'الاشتراكات | مِداد أكاديمي',
    ogTitle: 'الاشتراكات | مِداد أكاديمي',
    description: 'باقات مِداد أكاديمي ومددها، والدفع تحويل يدوي والإدارة بتفعّل الحساب.',
    script: 'subscriptions.js',
    tokens: () => ({ PLAN_CARDS: plans.map(planCard).join('\n'), PLANS_JSON: JSON.stringify({ plans, pay }) }),
  },
  {
    out: 'contact.html',
    file: 'src/pages/contact.html',
    path: '/contact',
    inner: true,
    title: 'تواصل معنا | مِداد أكاديمي',
    ogTitle: 'تواصل معنا | مِداد أكاديمي',
    description: 'تواصل مع مِداد أكاديمي — info@suly.cloud.',
    tokens: () => ({}),
  },
  {
    out: 'login.html',
    file: 'src/pages/login.html',
    path: '/login',
    inner: true,
    title: 'تسجيل الدخول | مِداد أكاديمي',
    ogTitle: 'تسجيل الدخول | مِداد أكاديمي',
    description: 'ادخل على حسابك في مِداد أكاديمي.',
    tokens: () => ({}),
  },
  {
    out: 'signup.html',
    file: 'src/pages/signup.html',
    path: '/signup',
    inner: true,
    title: 'إنشاء حساب | مِداد أكاديمي',
    ogTitle: 'إنشاء حساب | مِداد أكاديمي',
    description: 'اعمل حساب في مِداد أكاديمي عشان تفتح حصص المسار.',
    tokens: () => ({}),
  },
  {
    out: 'account.html',
    file: 'src/pages/account.html',
    path: '/account',
    inner: true,
    script: 'account.js',
    title: 'حسابي | مِداد أكاديمي',
    ogTitle: 'حسابي | مِداد أكاديمي',
    description: 'بيانات حسابك وحالة الاشتراك في مِداد أكاديمي.',
    tokens: () => ({}),
  },
  {
    out: 'admin.html',
    file: 'src/pages/admin.html',
    path: '/admin',
    inner: true,
    noindex: true,
    script: 'admin.js',
    title: 'لوحة الإدارة | مِداد أكاديمي',
    ogTitle: 'لوحة الإدارة | مِداد أكاديمي',
    description: 'لوحة إدارة مِداد أكاديمي.',
    tokens: () => ({}),
  },
  {
    out: 'privacy.html',
    file: 'src/pages/privacy.html',
    path: '/privacy',
    inner: true,
    title: 'سياسة الخصوصية | مِداد أكاديمي',
    ogTitle: 'سياسة الخصوصية | مِداد أكاديمي',
    description: 'سياسة الخصوصية في مِداد أكاديمي: إيه البيانات اللي بنجمعها، ليه، ومين بيشوفها.',
    tokens: () => ({}),
  },
  {
    out: 'privacy-terms.html',
    file: 'src/pages/privacy-terms.html',
    path: '/privacy-terms',
    inner: true,
    title: 'الشروط والأحكام | مِداد أكاديمي',
    ogTitle: 'الشروط والأحكام | مِداد أكاديمي',
    description: 'شروط استخدام مِداد أكاديمي: الحساب، الاشتراك، المحتوى، والاستخدام العادل.',
    tokens: () => ({}),
  },
  {
    out: 'learn.html',
    file: 'src/pages/learn.html',
    path: '/learn',
    inner: true,
    noindex: true,
    script: 'learn.js',
    title: 'مساري | مِداد أكاديمي',
    ogTitle: 'مساري | مِداد أكاديمي',
    description: 'مسارك في مِداد أكاديمي: دروسك بالترتيب، نتيجتك، نقاطك، وستريكك.',
    tokens: () => ({}),
  },
  {
    out: 'review.html',
    file: 'src/pages/review.html',
    path: '/review',
    inner: true,
    noindex: true,
    script: 'learn.js',
    title: 'المراجعة | مِداد أكاديمي',
    ogTitle: 'المراجعة | مِداد أكاديمي',
    description: 'مراجعة كلمات الدروس بالتكرار المتباعد في مِداد أكاديمي.',
    tokens: () => ({}),
  },
  {
    out: 'homework.html',
    file: 'src/pages/homework.html',
    path: '/homework',
    inner: true,
    noindex: true,
    script: 'learn.js',
    title: 'الواجبات | مِداد أكاديمي',
    ogTitle: 'الواجبات | مِداد أكاديمي',
    description: 'واجبات دروس مِداد أكاديمي.',
    tokens: () => ({}),
  },
  {
    out: '404.html',
    file: 'src/pages/404.html',
    path: '/404.html',
    inner: true,
    title: 'الصفحة مش موجودة | مِداد أكاديمي',
    ogTitle: 'الصفحة مش موجودة | مِداد أكاديمي',
    description: 'الصفحة المطلوبة مش موجودة على موقع مِداد أكاديمي.',
    tokens: () => ({}),
  },
];

// ---------- التجميع ----------
const layout = read('src/layout.html');

for (const p of pages) {
  let html = layout
    .replaceAll('{{TITLE}}', p.title)
    .replaceAll('{{OG_TITLE}}', p.ogTitle)
    .replaceAll('{{DESCRIPTION}}', p.description)
    .replaceAll('{{CANONICAL}}', site.url + p.path)
    .replaceAll('{{SITE_URL}}', site.url)
    .replaceAll('{{V}}', V)
    .replaceAll('{{ROBOTS}}', p.noindex ? 'noindex,nofollow' : 'index,follow')
    .replaceAll('{{PAGE_SCRIPT}}', p.script ? `<script src="/assets/${p.script}?v=${V}" defer></script>` : '')
    .replaceAll('{{BODY_CLASS}}', p.inner || p.dark ? ' class="inner dark"' : '')
    .replaceAll('{{HEADER}}', header(p.path))
    .replaceAll('{{BODY}}', read(p.file))
    .replaceAll('{{FOOTER}}', footer());

  for (const [k, v] of Object.entries(p.tokens())) html = html.replaceAll(`{{${k}}}`, v);

  writeFileSync(new URL(p.out, import.meta.url), html);
  console.log('✓', p.out, '—', p.path);
}

// ---------- ملف مشترك مع Pages Functions ----------
// بيتولّد من نفس البيانات واللّايه أوت، عشان الهيدر والفوتر يفضلوا مكان واحد
const lessonsMap = lessonIndex();

const generated = `// ملف مولّد آليًا من build.mjs — مينفعش يتعدّل بالإيد
export const V = ${JSON.stringify(V)};
export const header = ${JSON.stringify(header('/lessons'))};
export const footer = ${JSON.stringify(footer())};
export const lessons = ${JSON.stringify(lessonsMap, null, 2)};
export const curriculum = ${JSON.stringify(curriculumIndex(), null, 2)};
export const plans = ${JSON.stringify(plans, null, 2)};
export const pay = ${JSON.stringify(pay, null, 2)};
`;
writeFileSync(new URL('functions/_generated.js', import.meta.url), generated);
console.log('✓ functions/_generated.js —', Object.keys(lessonsMap).length, 'lessons');
