// هل الملف موجود في الموقع؟ بنسأل الأصول نفسها (Pages assets) قبل ما نعرض مشغّل.
// عشان مفيش مشغّل فاضي ولا زرار صوت بيضرب 404.
export async function assetExists(env, request, path) {
  try {
    const url = new URL(path, request.url);
    const res = await env.ASSETS.fetch(new Request(url.toString(), { method: 'HEAD' }));
    return res.ok;
  } catch {
    return false;
  }
}

// اسم الملف من الكلمة الإنجليزية: "Good morning" → "good-morning"
export const fileSlug = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

// فيديو الدرس: ملف في /media/lessons/ أو رابط خارجي متسجّل في البيانات
export async function lessonVideo(env, request, lesson) {
  const v = lesson.video || {};
  if (v.url) return { kind: 'embed', src: v.url };
  const names = v.file
    ? [v.file]
    : [`${lesson.slug}.mp4`, `${lesson.slug}.webm`, `${lesson.slug}.m4v`];
  for (const n of names) {
    const path = `/media/lessons/${n}`;
    if (await assetExists(env, request, path)) return { kind: 'file', src: path };
  }
  return null;
}

// صوت كل كلمة: /media/audio/<lesson-slug>/<word-slug>.mp3 (أو wav/m4a/ogg)
export async function lessonAudio(env, request, lesson) {
  const words = lesson.vocab || [];
  if (!words.length) return {};
  const exts = ['mp3', 'm4a', 'wav', 'ogg'];
  const found = await Promise.all(
    words.map(async (w) => {
      if (!w || !w.en) return null;
      const base = w.audio ? [w.audio] : exts.map((e) => `${fileSlug(w.en)}.${e}`);
      for (const name of base) {
        const path = `/media/audio/${lesson.slug}/${name}`;
        if (await assetExists(env, request, path)) return [w.en, path];
      }
      return null;
    })
  );
  const out = {};
  for (const f of found) if (f) out[f[0]] = f[1];
  return out;
}
