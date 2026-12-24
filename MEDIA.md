# ميديا الدروس — فين بيتحط كل ملف

الميديا مش جزء من الكود، هي ملفات بتتحط في الفولدرات دي وبس.
الصفحة بتشيّك على وجود الملف بنفسها: **لو الملف مش موجود، المشغّل/الزرار مش بيظهروا خالص.**

## فيديو الدرس
```
media/lessons/<slug>.mp4        ← الأولوية
media/lessons/<slug>.webm
media/lessons/<slug>.m4v
```
مثال: `media/lessons/a1-1-greetings.mp4`
أو تحط اسم ملف مختلف في بيانات الدرس: `video: { file: 'intro.mp4' }`
أو رابط خارجي (يوتيوب مثلاً): `video: { url: 'https://...' }`

## صوت الكلمات
```
media/audio/<slug>/<word-slug>.mp3     ← أو .m4a / .wav / .ogg
```
`word-slug` = الكلمة الإنجليزية بحروف صغيرة وشرطات:
- `Hello` → `hello.mp3`
- `Good morning` → `good-morning.mp3`
- `How are you?` → `how-are-you.mp3`

مثال كامل: `media/audio/a1-1-greetings/good-morning.mp3`
أو حدّد اسم الملف بنفسك في بيانات الدرس: `{ en: 'Hello', ar: 'أهلاً', say: 'هِلُو', audio: 'hello-final.mp3' }`

## بعد ما تحط الملفات
1. حطّها في `dist/media/...` (نفس الشكل فوق).
2. `cd dist && node build.mjs` (لو غيّرت نسخة الموقع).
3. انشر زي العادي — الفولدر بيطلع مع النشر.
4. غيّر `site.version` في `src/data.mjs` عشان الكاش.
