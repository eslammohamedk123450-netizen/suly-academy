// ============================================================
//  A1.2 — الدرس التاني: الأكل والشرب
// ============================================================
export const foodLesson = {
  slug: 'a1-2-food-drink',
  title: 'الأكل والشرب',
  titleEn: 'Food & Drink',
  code: 'A1.2 · الدرس ٢',
  kind: 'درس مسجّل',
  price: 'بالاشتراك',
  minutes: 22,
  summary: 'تطلب أكل وشرب، تقول بتحب إيه ومبتحبش إيه، وتسأل عن السعر والحساب في مطعم.',

  video: {
    status: 'pending',
    url: '',
    note: 'فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين.',
  },

  goals: [
    'تسمّي الأكل والشرب الأساسي وتعرف a / an / some',
    'تطلب في مطعم: I’d like… / Can I have…?',
    'تسأل عن السعر والحساب',
    'تقول بتحب إيه ومبتحبش إيه',
  ],

  sections: [
    {
      h: '١) أكل وشرب أساسي',
      ar: 'الدرس ده بيبني كلمات بتحتاجها كل يوم. الأكل اللي بيتعدّ (مفرد) بياخد <b>a / an</b>، واللي مبيتعدّش (مية، رز، عيش) بياخد <b>some</b> أو من غيره خالص.',
      table: {
        head: ['الكلمة', 'المعنى', 'النطق'],
        rows: [
          ['bread', 'عيش', 'برِد'],
          ['rice', 'رز', 'رايس'],
          ['chicken', 'فراخ', 'تشِكِن'],
          ['fish', 'سمك', 'فِش'],
          ['water', 'ميّة', 'ووتَر'],
          ['tea', 'شاي', 'تي'],
          ['coffee', 'قهوة', 'كوفي'],
          ['milk', 'لبن', 'مِلك'],
        ],
      },
      tip: '<b>bread</b> و<b>rice</b> و<b>water</b> مش بنعدّهم: بنقول <b>some bread</b>، مش <b>a bread</b>.',
    },
    {
      h: '٢) أطلب أكل — I’d like / Can I have',
      ar: 'في المطعم أو الكافيه أسلوب الطلب المهذّب: <b>I’d like…</b> (اختصار I would like) أو <b>Can I have…?</b> بعدهم الطلب مباشرة من غير «أنا عايز» الحرفية.',
      en: [
        { en: 'I’d like a cup of tea, please.', ar: 'عايز كوباية شاي، لو سمحت.' },
        { en: 'Can I have the chicken, please?', ar: 'ممكن الفراخ، لو سمحت؟' },
        { en: 'I’d like some water.', ar: 'عايز شوية ميّة.' },
        { en: 'A bottle of water, please.', ar: 'إزازة ميّة، لو سمحت.' },
      ],
      tip: 'كلمة <b>please</b> مش رفاهية في الإنجليزي — من غيرها الطلب بيبان أمر. وحطها في آخر الطلب.',
    },
    {
      h: '٣) الكمية: a cup of / a glass of / a bottle of',
      ar: 'عشان تقول كمية محتاجة كلمة الكمية + <b>of</b>: <b>a cup of tea</b> (كوباية شاي)، <b>a glass of water</b> (كوباية ميّة)، <b>a bottle of water</b> (إزازة)، <b>a plate of rice</b> (طبق رز).',
      en: [
        { en: 'Two cups of coffee, please.', ar: 'اتنين قهوة، لو سمحت.' },
        { en: 'A glass of water, please.', ar: 'كوباية ميّة، لو سمحت.' },
        { en: 'I’d like a plate of rice and some fish.', ar: 'عايز طبق رز وشوية سمك.' },
        { en: 'How much is a cup of tea?', ar: 'كوباية الشاي بكام؟' },
      ],
      tip: '<b>cup</b> للشاي والقهوة، و<b>glass</b> للميّة والعصير، و<b>bottle</b> للإزازة المقفولة.',
    },
    {
      h: '٤) السعر والحساب',
      ar: 'السؤال عن السعر: <b>How much is it?</b> (بكام؟) أو <b>How much are they?</b> (بكام هما؟). والحساب في الآخر: <b>Can I have the bill, please?</b>',
      en: [
        { en: 'How much is it? — It’s fifty pounds.', ar: 'بكام؟ — بخمسين جنيه.' },
        { en: 'That’s too expensive.', ar: 'ده غالي أوي.' },
        { en: 'Can I have the bill, please?', ar: 'ممكن الحساب، لو سمحت؟' },
        { en: 'Here you are. — Thank you.', ar: 'اتفضل. — شكراً.' },
      ],
      tip: 'في إنجلترا وأمريكا الحساب اسمه <b>bill</b> (أو <b>check</b> في أمريكا)، و<b>receipt</b> هي الفاتورة اللي بتاخدها بعد الدفع.',
    },
    {
      h: '٥) بحب ومبحبش',
      ar: 'عشان تقول رأيك في أكل: <b>I like…</b> / <b>I don’t like…</b> / <b>I love…</b>. ولو بتسأل حد: <b>Do you like…?</b> والرد <b>Yes, I do</b> أو <b>No, I don’t</b>.',
      en: [
        { en: 'I like tea, but I don’t like coffee.', ar: 'بحب الشاي، بس مببحبش القهوة.' },
        { en: 'Do you like fish? — Yes, I do.', ar: 'بتحب السمك؟ — أيوه.' },
        { en: 'I love chicken with rice.', ar: 'بحب الفراخ بالرز أوي.' },
        { en: 'I don’t eat meat.', ar: 'مبكلش لحمة.' },
      ],
      tip: 'بعد <b>like / love / don’t like</b> بنحط اسم أو فعل + <b>-ing</b>: <b>I like cooking</b> (بحب الطبخ).',
    },
  ],

  vocab: [
    { en: 'bread', ar: 'عيش', say: 'برِد' },
    { en: 'rice', ar: 'رز', say: 'رايس' },
    { en: 'chicken', ar: 'فراخ', say: 'تشِكِن' },
    { en: 'fish', ar: 'سمك', say: 'فِش' },
    { en: 'water', ar: 'ميّة', say: 'ووتَر' },
    { en: 'tea', ar: 'شاي', say: 'تي' },
    { en: 'coffee', ar: 'قهوة', say: 'كوفي' },
    { en: 'milk', ar: 'لبن', say: 'مِلك' },
    { en: 'a cup of', ar: 'كوباية', say: 'أ كَب أوف' },
    { en: 'a bottle of', ar: 'إزازة', say: 'أ بوتِل أوف' },
    { en: "I'd like", ar: 'عايز (بأدب)', say: 'آيد لايك' },
    { en: 'How much is it?', ar: 'بكام؟', say: 'هاو مَتش إز إت' },
    { en: 'the bill', ar: 'الحساب', say: 'ذَ بِل' },
    { en: 'breakfast', ar: 'فطار', say: 'بريكفَست' },
    { en: 'lunch', ar: 'غدا', say: 'لَنش' },
    { en: 'dinner', ar: 'عشا', say: 'دِنَر' },
  ],

  exercises: [
    { a: 'mcq', q: 'I’d like ___ cup of tea, please.', options: ['a', 'some', 'an'], answer: 0, why: '<b>cup</b> اسم بيتعدّ ومفرد → <b>a cup of tea</b>.' },
    { a: 'mcq', q: 'Can I have ___ water, please?', options: ['a', 'an', 'some'], answer: 2, why: '<b>water</b> مبيتعدّش → <b>some water</b>.' },
    { a: 'mcq', q: '___ much is a glass of juice?', options: ['How', 'What', 'Where'], answer: 0, why: 'السؤال عن السعر: <b>How much is…?</b>' },
    { a: 'mcq', q: 'Can I have the ___, please? (الحساب)', options: ['bill', 'bread', 'milk'], answer: 0, why: 'الحساب = <b>the bill</b>.' },
    { a: 'mcq', q: 'I ___ like coffee. (مببحبش)', options: ['do', 'don’t', 'not'], answer: 1, why: 'النفي: <b>I don’t like coffee</b>.' },
    { a: 'mcq', q: 'We eat ___ in the morning.', options: ['dinner', 'breakfast', 'lunch'], answer: 1, why: 'فطار الصبح = <b>breakfast</b>.' },
    { a: 'mcq', q: 'Two ___ of coffee, please.', options: ['cup', 'cups', 'a cup'], answer: 1, why: 'بعد الرقم الجمع بياخد s: <b>two cups</b>.' },
    { a: 'gap', q: 'I’d like a ___ of water. (إزازة)', answer: ['bottle'], hint: 'إزازة', why: '<b>a bottle of water</b>.' },
    { a: 'gap', q: 'How ___ is it? — It’s thirty pounds.', answer: ['much'], hint: 'السؤال عن السعر', why: '<b>How much</b> للسعر، و<b>how many</b> للعدد.' },
    { a: 'gap', q: 'I don’t like ___. (قهوة)', answer: ['coffee'], hint: 'قهوة', why: '<b>coffee</b> = قهوة.' },
    { a: 'gap', q: 'Do you ___ fish? — Yes, I do.', answer: ['like'], hint: 'بتحب', why: 'السؤال: <b>Do you like…?</b>' },
    { a: 'gap', q: 'We have ___ at eight in the evening. (عشا)', answer: ['dinner'], hint: 'عشا', why: '<b>dinner</b> = عشا.' },
    { a: 'order', q: 'رتّب الكلمات: «عايز كوباية شاي، لو سمحت.»', words: ["I'd", 'like', 'a', 'cup', 'of', 'tea', 'please'], answer: "I'd like a cup of tea please", why: 'I’d like + الكمية + اللي عايزه + please.' },
    { a: 'order', q: 'رتّب الكلمات: «ممكن الحساب، لو سمحت؟»', words: ['Can', 'I', 'have', 'the', 'bill', 'please'], answer: 'Can I have the bill please', why: 'الطلب المهذّب: Can I have + الحاجة + please.' },
    { a: 'order', q: 'رتّب الكلمات: «بحب الشاي، بس مببحبش القهوة.»', words: ['I', 'like', 'tea', 'but', 'I', "don't", 'like', 'coffee'], answer: "I like tea but I don't like coffee", why: 'but بتربط الجملتين، وبعدها النفي بـ don’t.' },
    { a: 'match', q: 'وصّل كل كلمة بمعناها.', pairs: [['breakfast', 'فطار'], ['lunch', 'غدا'], ['dinner', 'عشا'], ['bill', 'الحساب']], why: 'تلات وجبات + الحساب — كلهم بيتكرروا في أي مطعم.' },
  ],
};
