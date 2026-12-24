import { header, footer, lessons, V } from '../_generated.js';
import { accessOf, progressOf } from '../_lib/util.js';
import { lessonVideo, lessonAudio } from '../_lib/media.js';
import { starsFor, nextOf, reviewDueCount } from '../_lib/learn.js';

const page = ({ title, robots, body, solinaCss }) => `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="robots" content="${robots}">
<meta name="theme-color" content="#4D6BFE">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/assets/favicon.svg?v=${V}" type="image/svg+xml">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon-180.png?v=${V}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&family=Inter:wght@400;500;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/style.css?v=${V}">
${solinaCss ? `<link rel="stylesheet" href="/solina/solina.css?v=${V}">` : ''}
<link rel="stylesheet" href="/assets/learn.css?v=${V}">
</head>
<body class="inner">
<a class="sr-only" href="#main">تخطَّ إلى المحتوى</a>
${header}
<main id="main">
${body}
</main>
${footer}
<script src="/assets/app.js?v=${V}" defer></script>
<script src="/assets/auth.js?v=${V}" defer></script>
<script src="/assets/lesson.js?v=${V}" defer></script>
<script src="/assets/lesson-flow.js?v=${V}" defer></script>
${solinaCss ? `<script src="/solina/solina.js?v=${V}"></script>
<script>document.addEventListener('DOMContentLoaded',function(){if(window.SolinaVoice)SolinaVoice.autoMount();});</script>` : ''}
<script src="/assets/learn.js?v=${V}" defer></script>
</body>
</html>`;

const html = (body, status = 200) =>
  new Response(body, {
    status,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'private, no-store' },
  });

// ---------- أجزاء الدرس ----------
const tableHtml = (t) =>
  t
    ? `<div class="ls-table-wrap"><table class="ls-table">
          <thead><tr>${t.head.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
          <tbody>${t.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>`
    : '';

const sectionHtml = (s) => `        <section class="ls">
          <h2>${s.h}</h2>
          <p class="ls-ar">${s.ar}</p>
          ${
            s.en && s.en.length
              ? `<ul class="en-list">${s.en
                  .map(
                    (e) => `<li><span class="en-line" dir="ltr">${e.en}</span><span class="ar-line">${e.ar}</span></li>`
                  )
                  .join('')}</ul>`
              : ''
          }
          ${tableHtml(s.table)}
          ${s.tip ? `<p class="ls-tip"><span aria-hidden="true">💡</span> ${s.tip}</p>` : ''}
        </section>`;

const vocabHtml = (v, audio) =>
  v && v.length
    ? `      <section class="vocab-sec">
        <h2>كلمات الدرس</h2>
        <p class="sec-sub">اقرا الكلمة بصوت عالي، وبعدها معناها. النطق مكتوب بالعربي بين علامتين «».</p>
        <div class="vocab-grid">
${v
  .map((w) => {
    const src = audio && audio[w.en];
    return `          <div class="vocab-card">
            <div class="vc-head">
              <b class="vc-en" dir="ltr">${w.en}</b>
              ${
                src
                  ? `<button class="vc-play" type="button" data-say="${src}" aria-label="اسمع نطق ${w.en}"><svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button>`
                  : ''
              }
            </div>
            <span class="vc-say">${w.say}</span>
            <span class="vc-ar">${w.ar}</span>
          </div>`;
  })
  .join('\n')}
        </div>
      </section>`
    : '';

const videoHtml = (found, v) => {
  if (found && found.kind === 'file') {
    return `      <div class="video-slot ready">
        <video class="vs-video" controls preload="metadata" playsinline src="${found.src}">
          متصفحك مش بيدعم تشغيل الفيديو. <a href="${found.src}">حمّل الفيديو</a>
        </video>
      </div>`;
  }
  if (found && found.kind === 'embed') {
    return `      <div class="video-slot ready">
        <div class="vs-frame"><iframe src="${found.src}" title="فيديو شرح الدرس" allowfullscreen loading="lazy"></iframe></div>
      </div>`;
  }
  return `      <div class="video-slot" id="video">
        <div class="vs-inner">
          <span class="vs-play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
          <div class="vs-txt">
            <b>فيديو شرح الدرس</b>
            <p>${(v && v.note) || 'هيتسجّل ويتحط هنا.'}</p>
          </div>
          <span class="vs-tag">قريبًا</span>
        </div>
      </div>`;
};

export async function onRequestGet({ env, data, params, request }) {
  const slug = String(params.slug || '');
  const lesson = lessons[slug];

  if (!lesson) {
    return html(
      page({
        title: 'الحصة مش موجودة | مِداد أكاديمي',
        robots: 'noindex,nofollow',
        body: `<section><div class="wrap"><div class="page-head"><h1>الحصة مش موجودة</h1>
          <p>الرابط ده مش على الموقع. شوف الحصص المتاحة في صفحة الحصص.</p></div>
          <p style="margin-top:22px"><a class="btn primary" href="/lessons">كل الحصص</a></p></div></section>`,
      }),
      404
    );
  }

  // 1) مش مسجّل دخول → تسجيل الدخول وبعدها يرجع لنفس الحصة
  if (!data.user) {
    return new Response(null, {
      status: 302,
      headers: { location: `/login?next=${encodeURIComponent('/lesson/' + slug)}`, 'cache-control': 'no-store' },
    });
  }

  const sub = await accessOf(env, data.user);

  // 2) مسجّل بس الاشتراك مش نشط → قفل
  if (!sub.active) {
    return html(
      page({
        title: `${lesson.title} — محتاجة اشتراك | مِداد أكاديمي`,
        robots: 'noindex,nofollow',
        body: `<section><div class="wrap">
          <div class="page-head">
            <h1>${lesson.title}</h1>
            <p>${lesson.summary}</p>
          </div>
          <div class="lock-card">
            <div class="lock-ic" aria-hidden="true">🔒</div>
            <h2>الحصة دي محتاجة اشتراك</h2>
            <p>حسابك مسجّل، بس الاشتراك مش مفعّل${
              sub.ends_at ? ` (انتهى في ${String(sub.ends_at).slice(0, 10)})` : ''
            }. كلّمنا على info@suly.cloud عشان نفعّل لك المسار، وبنفعّل الحساب على طول.</p>
            <div class="lock-actions">
              <a class="btn primary" href="mailto:info@suly.cloud?subject=${encodeURIComponent('تفعيل اشتراك — ' + lesson.title)}">كلّمنا على الإيميل</a>
              <a class="btn ghost" href="/lessons">رجوع للحصص</a>
            </div>
          </div>
        </div></section>`,
      }),
      403
    );
  }

  // 3) اشتراك نشط → الدرس كامل
  const prog = await progressOf(env, data.user.id, slug);
  const [video, audio] = await Promise.all([lessonVideo(env, request, lesson), lessonAudio(env, request, lesson)]);
  let learn = null;
  let reviewDue = 0;
  try {
    learn = await env.DB.prepare(
      'SELECT status, best_score, best_total, stars, attempts FROM learn_state WHERE user_id = ? AND lesson_slug = ?'
    )
      .bind(data.user.id, slug)
      .first();
    reviewDue = await reviewDueCount(env, data.user.id);
  } catch {
    learn = null;
  }
  const stars = learn?.stars ?? (prog?.status === 'completed' ? starsFor(prog.score || 0, prog.total || 0) : 0);
  const next = nextOf(slug);
  const exercises = lesson.exercises || [];
  const quizData = JSON.stringify({
    slug,
    exercises: exercises.map((e, i) => ({
      i: i + 1,
      a: e.a,
      q: e.q,
      options: e.options || null,
      answer: e.a === 'mcq' ? e.answer : e.a === 'gap' ? e.answer : e.a === 'order' ? e.answer : null,
      words: e.words || null,
      pairs: e.pairs || null,
      why: e.why || '',
    })),
  });

  const flowSteps = [];

  flowSteps.push(`<article class="flow-card is-on" data-step>
          <p class="flow-kicker">${lesson.code || lesson.levelCode || ''}</p>
          <h1>${lesson.title}</h1>
          <p class="flow-en" dir="ltr">${lesson.titleEn || ''}</p>
          <p class="flow-lede">${lesson.summary || ''}</p>
          ${
            lesson.goals && lesson.goals.length
              ? `<ul class="flow-goals">${lesson.goals.map((g) => `<li>${g}</li>`).join('')}</ul>`
              : ''
          }
          <p class="flow-meta">${lesson.minutes || 20} دقيقة · ${(lesson.sections || []).length} أجزاء · ${
            (lesson.vocab || []).length
          } كلمة · ${exercises.length} تمرين</p>
        </article>`);

  if (video && (video.kind === 'file' || video.kind === 'embed')) {
    flowSteps.push(`<article class="flow-card" data-step>
          <div class="flow-h"><span><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span><h2>فيديو الشرح</h2></div>
          ${videoHtml(video, lesson)}
        </article>`);
  }

  (lesson.sections || []).forEach((sec, i) => {
    flowSteps.push(`<article class="flow-card" data-step>
          <div class="flow-h"><span>${i + 1}</span><h2>${sec.h}</h2></div>
          <p class="flow-ar">${sec.ar}</p>
          ${
            sec.en && sec.en.length
              ? `<div class="phrase-cards">${sec.en
                  .map((e) => `<div class="phrase"><b dir="ltr">${e.en}</b><span>${e.ar}</span></div>`)
                  .join('')}</div>`
              : ''
          }
          ${tableHtml(sec.table)}
          ${sec.tip ? `<p class="flow-tip"><b>خلّي بالك:</b> ${sec.tip}</p>` : ''}
        </article>`);
  });

  if (lesson.vocab && lesson.vocab.length) {
    flowSteps.push(`<article class="flow-card" data-step>
          <div class="flow-h"><span>★</span><h2>كلمات الدرس</h2></div>
          <p class="flow-ar">دوس على ▶ تسمع النطق. النطق بالعربي بين علامتين «».</p>
          <div class="flow-vocab">
${lesson.vocab
  .map((w) => {
    const src = audio && audio[w.en];
    return `            <div class="vocab-card">
              <div class="vc-head">
                <b class="vc-en" dir="ltr">${w.en}</b>
                ${
                  src
                    ? `<button class="vc-play" type="button" data-say="${src}" aria-label="اسمع نطق ${w.en}"><svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button>`
                    : ''
                }
              </div>
              <span class="vc-say">${w.say}</span>
              <span class="vc-ar">${w.ar}</span>
            </div>`;
  })
  .join('\n')}
          </div>
        </article>`);
  }

  if (lesson.solina) {
    flowSteps.push(`<article class="flow-card" data-step>
          <div class="flow-h"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.6" width="6" height="11" rx="3"/><path d="M5.5 11.4a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3.4"/><path d="M8.6 21.4h6.8"/></svg></span><h2>اتكلم مع سولينا</h2></div>
          <p class="flow-ar">مدرّسة محادثة صوتية: بتنطق الجملة، تسمعك، وتقولك نطقك صح ولا محتاج تعيد. محتاجة إذن الميكروفون.</p>
          <button type="button" class="btn primary sc-btn" data-solina-open data-lesson="${slug}">ابدأ المحادثة</button>
        </article>`);
  }

  if (exercises.length) {
    flowSteps.push(`<article class="flow-card flow-quiz" data-step data-nav="off">
          <div class="practice" data-lesson="${slug}" data-done="${prog && prog.status === 'completed' ? 1 : 0}">
            <div class="practice-head">
              <div>
                <h2>تمرين الدرس</h2>
                <p class="sec-sub">${exercises.length} سؤال — واحد ورا التاني. كل سؤال بيقولك صح ليه وغلط ليه.</p>
              </div>
              <div class="quiz-hud" aria-live="polite">
                <span class="hud-item"><b data-hud-done>0</b><small>من ${exercises.length}</small></span>
                <span class="hud-item"><b data-hud-score>0</b><small>صح</small></span>
              </div>
            </div>
            <div class="quiz" id="quiz"></div>
            <div class="quiz-end" id="quizEnd" hidden>
              <div class="qe-card">
                <div class="qe-score"><b data-end-score>0</b><span>/ ${exercises.length}</span></div>
                <p data-end-msg></p>
                <div class="qe-actions">
                  <button class="btn primary" type="button" data-retry>عيد التمرين</button>
                  <a class="btn ghost" href="/lessons">كل الحصص</a>
                </div>
                <p class="qe-note" data-end-note hidden>تم حفظ إنك خلّصت الدرس ✓</p>
              </div>
            </div>
          </div>
          <script type="application/json" id="lesson-data">${quizData.replace(/</g, '\\u003c')}</script>
        </article>`);
  }

  const body = `<section class="flow" data-flow>
      <div class="flow-bar">
        <a class="flow-x" href="/lessons" aria-label="خروج من الدرس">✕</a>
        <div class="flow-prog" role="progressbar" aria-label="تقدّم الدرس"><span class="flow-fill" data-flow-fill></span></div>
        <div class="flow-count"><b data-flow-now>1</b>/<span data-flow-total>${flowSteps.length}</span></div>
      </div>
      <div class="flow-stage">
${flowSteps.join('\n')}
      </div>
      <div class="flow-nav" data-flow-nav>
        <button class="btn ghost" type="button" data-flow-prev>رجوع</button>
        <button class="btn primary" type="button" data-flow-next>التالي</button>
      </div>
    </section>`;

  return html(page({ title: `${lesson.title} | مِداد أكاديمي`, robots: 'noindex,nofollow', body, solinaCss: !!lesson.solina }));
}

export const onRequest = () => html('method not allowed', 405);
