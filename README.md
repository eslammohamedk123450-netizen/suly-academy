# مِداد أكاديمي — Midad Academy

موقع أكاديمية مِداد (التابعة لـ Suly Technologies) — موقع ثابت مبني بـ Node، مع Cloudflare Pages Functions للحسابات والاشتراكات ولوحة الإدارة.

- الموقع الحي: https://midad.academy.suly.cloud
- المعاينة: https://preview-auth.suly-academy.pages.dev

## شكل المشروع

```
src/            ← المصدر: بيانات الموقع والصفحات والدروس
  data.mjs      ← المسارات والمستويات (كل المحتوى)
  lessons/      ← درس في كل ملف (الشرح + الكلمات + التمارين)
  pages/        ← قوالب الصفحات
  layout.html   ← الهيدر/الفوتر المشترك
build.mjs       ← بيولّد صفحات HTML + functions/_generated.js
assets/         ← CSS و JS واللوجو والأيقونات (بتتنشر زي ما هي)
functions/      ← Cloudflare Pages Functions (API + صفحة الدرس المقفولة)
db/             ← SQL: schema.sql (المستخدمين والاشتراكات) + progress.sql (تقدّم الدروس)
media/          ← فيديو الدروس وصوت الكلمات (شوف MEDIA.md)
*.html          ← مولّدة من build.mjs — متعدّلش فيها بالإيد
functions/_generated.js ← مولّد كذلك
```

## البناء والنشر

```bash
node build.mjs                      # يولّد الصفحات + _generated.js
npx wrangler pages deploy . --project-name suly-academy --branch main
```

- المشروع على Cloudflare Pages باسم `suly-academy`.
- قاعدة البيانات: D1 باسم `midad-academy`، مربوطة كـ `DB` في بيئتي production و preview.
- المفتاح `SESSION_SECRET` موجود كـ secret في إعدادات المشروع (مش في الكود).
- بعد أي تعديل على `db/*.sql`: `npx wrangler d1 execute midad-academy --remote --file=db/<file>.sql`

## الميديا

الفيديو وصوت الكلمات ملفات منفصلة، والصفحة بتشيّك على وجودها قبل ما تعرض أي مشغّل — التفاصيل في `MEDIA.md`.

## الحسابات

- تسجيل/دخول بالإيميل وكلمة السر (PBKDF2-SHA512، ١٠٠ ألف دورة، salt لكل مستخدم، جلسة في كوكي HttpOnly موقّعة).
- الاشتراك بيتفعّل يدويًا من لوحة الإدارة `/admin` بتاريخ انتهاء.
- حصص المسار الإنجليزي مقفولة لأي حد مش مشترك؛ باقي الصفحات مفتوحة.
