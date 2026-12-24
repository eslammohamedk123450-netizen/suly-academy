// ============================================================
//  A1.2 — الدرس التالت: الروتين اليومي
// ============================================================
export const routineLesson = {
  slug: 'a1-2-daily-routine',
  title: 'الروتين اليومي',
  titleEn: 'Daily Routine',
  code: 'A1.2 · الدرس ٣',
  kind: 'درس مسجّل',
  price: 'بالاشتراك',
  minutes: 24,
  summary: 'آخر درس في A1.2: تحكي يومك من الصحيان للنوم، وتستخدم المضارع البسيط وظروف التكرار.',

  video: {
    status: 'pending',
    url: '',
    note: 'فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين.',
  },

  goals: [
    'تحكي يومك بعشر جمل متصلة',
    'تصرّف المضارع البسيط مع I / you / we / they و he / she / it',
    'تستخدم always / usually / sometimes / never في مكانها الصح',
    'تفرّق بين at / in / on في اليوم',
  ],

  sections: [
    {
      h: '١) أفعال اليوم',
      ar: 'الروتين اليومي بيتحكي بأفعال قصيرة متكررة. الفعل مع <b>I</b> بييجي زي ما هو، من غير أي إضافة.',
      table: {
        head: ['الفعل', 'المعنى', 'النطق'],
        rows: [
          ['wake up', 'أصحى', 'وِيك أب'],
          ['get up', 'أقوم من السرير', 'جِت أب'],
          ['brush my teeth', 'أغسل سناني', 'برَش ماي ثيث'],
          ['have breakfast', 'أفطر', 'هاف بريكفَست'],
          ['go to work', 'أروح الشغل', 'جو تُو وِرك'],
          ['come home', 'أرجع البيت', 'كَم هوم'],
          ['study', 'أذاكر', 'ستَدي'],
          ['go to bed', 'أنام', 'جو تُو بِد'],
        ],
      },
      tip: '<b>wake up</b> = تصحى (تفتح عينك)، و<b>get up</b> = تقوم من السرير. ممكن تصحى وتفضل نايم تاني!',
    },
    {
      h: '٢) المضارع البسيط — he / she / it بياخدوا s',
      ar: 'أهم قاعدة في الدرس: مع <b>I / you / we / they</b> الفعل زي ما هو، ومع <b>he / she / it</b> بنزوّد <b>s</b> في الآخر. الفعل <b>have</b> بيبقى <b>has</b>.',
      table: {
        head: ['الضمير', 'الفعل', 'مثال'],
        rows: [
          ['I', 'wake up', 'I wake up at seven.'],
          ['you / we / they', 'wake up', 'They wake up early.'],
          ['he / she / it', 'wakes up', 'She wakes up at six.'],
          ['he / she / it', 'has', 'He has breakfast at eight.'],
        ],
      },
      tip: 'لو الفعل آخره <b>o, s, sh, ch, x</b> بنزوّد <b>es</b>: <b>go → goes</b>، <b>watch → watches</b>.',
    },
    {
      h: '٣) ظروف التكرار',
      ar: 'عشان تقول الفعل بيتكرر قد إيه: <b>always</b> (دايمًا)، <b>usually</b> (عادة)، <b>sometimes</b> (أحيانًا)، <b>never</b> (أبدًا). مكانها <b>قبل الفعل</b> الأساسي وبعد فعل to be.',
      en: [
        { en: 'I always have breakfast at eight.', ar: 'أنا دايمًا بفطر الساعة تمانية.' },
        { en: 'She usually studies in the evening.', ar: 'هي عادة بتذاكر بالليل.' },
        { en: 'We sometimes watch TV after dinner.', ar: 'أحيانًا بنتفرج على التليفزيون بعد العشا.' },
        { en: 'I never go to bed late.', ar: 'أنا عمري ما بنام متأخر.' },
      ],
      tip: '<b>never</b> بتخلي الجملة منفية لوحدها — متقولش <b>I don’t never</b>.',
    },
    {
      h: '٤) at / in / on في اليوم',
      ar: 'الساعة بـ <b>at</b>، والجزء من اليوم بـ <b>in</b>، واليوم بـ <b>on</b>. الجملة النموذجية: <b>I wake up at seven in the morning.</b>',
      en: [
        { en: 'I get up at six thirty.', ar: 'بقوم ستة ونص.' },
        { en: 'I study in the evening.', ar: 'بذاكر بالليل.' },
        { en: 'I don’t work on Friday.', ar: 'مبشتغلش يوم الجمعة.' },
        { en: 'He goes to bed at eleven at night.', ar: 'هو بينام الساعة حداشر بالليل.' },
      ],
      tip: 'الترتيب في الجملة: الفاعل + ظرف التكرار + الفعل + الوقت + المكان.',
    },
    {
      h: '٥) نموذج: يومي',
      ar: 'لو حبيت تحكي يومك، اربط الجمل بأدوات الربط: <b>then</b> (بعدين)، <b>after that</b> (بعد كده)، <b>and</b> (و). متحكيش كل جملة لوحدها — الوصل هو اللي بيخلي الكلام طبيعي.',
      en: [
        { en: 'I wake up at seven. Then I brush my teeth.', ar: 'بصحى سبعة، وبعدين بغسل سناني.' },
        { en: 'I have breakfast and go to work.', ar: 'بفطر وأروح الشغل.' },
        { en: 'After that, I come home and study.', ar: 'بعد كده برجع البيت وأذاكر.' },
        { en: 'I usually go to bed at eleven.', ar: 'عادة بنام الساعة حداشر.' },
      ],
      tip: 'لو عايز تحكي عن حد تاني (he / she) متنساش الـ s: <b>She wakes up at six. She has breakfast. She goes to work.</b>',
    },
  ],

  vocab: [
    { en: 'wake up', ar: 'أصحى', say: 'وِيك أب' },
    { en: 'get up', ar: 'أقوم من السرير', say: 'جِت أب' },
    { en: 'brush my teeth', ar: 'أغسل سناني', say: 'برَش ماي ثيث' },
    { en: 'have breakfast', ar: 'أفطر', say: 'هاف بريكفَست' },
    { en: 'go to work', ar: 'أروح الشغل', say: 'جو تُو وِرك' },
    { en: 'come home', ar: 'أرجع البيت', say: 'كَم هوم' },
    { en: 'study', ar: 'أذاكر', say: 'ستَدي' },
    { en: 'watch TV', ar: 'أتفرج على التليفزيون', say: 'واتش تيفي' },
    { en: 'go to bed', ar: 'أنام', say: 'جو تُو بِد' },
    { en: 'always', ar: 'دايمًا', say: 'ألوِيز' },
    { en: 'usually', ar: 'عادة', say: 'يوجُوالي' },
    { en: 'sometimes', ar: 'أحيانًا', say: 'سَمتايمز' },
    { en: 'never', ar: 'أبدًا', say: 'نِفَر' },
    { en: 'early', ar: 'مبكر', say: 'إيرلي' },
    { en: 'late', ar: 'متأخر', say: 'لِيت' },
    { en: 'then', ar: 'بعدين', say: 'ذِن' },
  ],

  exercises: [
    { a: 'mcq', q: 'She ___ up at six every day.', options: ['wake', 'wakes', 'waking'], answer: 1, why: 'مع <b>she</b> بنزوّد s: <b>she wakes up</b>.' },
    { a: 'mcq', q: 'He ___ breakfast at eight.', options: ['have', 'has', 'haves'], answer: 1, why: '<b>have</b> مع he / she / it بتبقى <b>has</b>.' },
    { a: 'mcq', q: 'I ___ go to bed late. (أبدًا)', options: ['always', 'never', 'sometimes'], answer: 1, why: '<b>never</b> = أبدًا، وبتحل محل النفي.' },
    { a: 'mcq', q: 'I wake up ___ seven.', options: ['on', 'in', 'at'], answer: 2, why: 'الساعة بـ <b>at</b>.' },
    { a: 'mcq', q: 'I study ___ the evening.', options: ['at', 'in', 'on'], answer: 1, why: 'الجزء من اليوم بـ <b>in</b>: in the evening.' },
    { a: 'mcq', q: 'They ___ to work by bus.', options: ['go', 'goes', 'going'], answer: 0, why: 'مع <b>they</b> الفعل من غير s: <b>go</b>.' },
    { a: 'mcq', q: 'I brush ___ teeth after breakfast.', options: ['my', 'me', 'I'], answer: 0, why: 'الملكية: <b>my teeth</b>.' },
    { a: 'gap', q: 'He ___ up at seven. (يصحي)', answer: ['wakes'], hint: 'مع he', why: 'مع <b>he</b>: <b>wakes up</b>.' },
    { a: 'gap', q: 'I ___ have breakfast at eight. (دايمًا)', answer: ['always'], hint: 'دايمًا', why: '<b>always</b> مكانها قبل الفعل الأساسي.' },
    { a: 'gap', q: 'We come ___ after work. (البيت)', answer: ['home'], hint: 'البيت', why: '<b>come home</b> — من غير to.' },
    { a: 'gap', q: 'I go to ___ at eleven at night.', answer: ['bed'], hint: 'أنام', why: '<b>go to bed</b> = أنام.' },
    { a: 'gap', q: 'She ___ TV after dinner. (بتتفرج)', answer: ['watches'], hint: 'watch + es', why: 'مع she: <b>watches</b> — بنزوّد es بعد ch.' },
    { a: 'order', q: 'رتّب الكلمات: «بقوم الساعة ستة ونص.»', words: ['I', 'get', 'up', 'at', 'six', 'thirty'], answer: 'I get up at six thirty', why: 'الفاعل + الفعل + at + الوقت.' },
    { a: 'order', q: 'رتّب الكلمات: «هي عادة بتذاكر بالليل.»', words: ['She', 'usually', 'studies', 'in', 'the', 'evening'], answer: 'She usually studies in the evening', why: 'ظرف التكرار بعد الفاعل وقبل الفعل.' },
    { a: 'order', q: 'رتّب الكلمات: «بعد كده برجع البيت وأذاكر.»', words: ['After', 'that', 'I', 'come', 'home', 'and', 'study'], answer: 'After that I come home and study', why: 'After that بتربط الجملتين.' },
    { a: 'match', q: 'وصّل كل فعل بمعناه.', pairs: [['wake up', 'أصحى'], ['get up', 'أقوم من السرير'], ['go to bed', 'أنام'], ['come home', 'أرجع البيت']], why: 'أربع أفعال أساسية في أي روتين يومي.' },
  ],
};
