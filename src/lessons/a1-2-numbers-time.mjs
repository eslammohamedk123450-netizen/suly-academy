// ============================================================
//  A1.2 — الدرس الأول: الأرقام والوقت
// ============================================================
export const numbersLesson = {
  slug: 'a1-2-numbers-time',
  title: 'الأرقام والوقت',
  titleEn: 'Numbers & Telling Time',
  code: 'A1.2 · الدرس ١',
  kind: 'درس مسجّل',
  price: 'بالاشتراك',
  minutes: 22,
  summary: 'أول درس في A1.2: الأرقام من واحد لمية، وتسأل عن الساعة وتقول الوقت، وأيام الأسبوع.',

  video: {
    status: 'pending',
    url: '',
    note: 'فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين.',
  },

  goals: [
    'تعدّ من ١ لـ ٢٠ وتفهم العشرات والمئات',
    'تسأل «What time is it?» وتقول الوقت بالساعة والربع والنص',
    'تستخدم at مع الوقت و on مع اليوم',
    'تتكلم عن ميعاد: «عندي درس الساعة ٧»',
  ],

  sections: [
    {
      h: '١) الأرقام من ١ لـ ٢٠',
      ar: 'الأرقام أول حاجة محتاجها في أي لغة: السعر، الميعاد، رقم الموبايل. من ١ لـ ١٢ بنحفظهم زي ما هما، ومن ١٣ لـ ١٩ بناخد رقم الوحدات ونضيف <b>-teen</b> في الآخر، ما عدا <b>thirteen</b> و<b>fifteen</b> بنشيل حرف منهم.',
      table: {
        head: ['الرقم', 'بالإنجليزي', 'النطق'],
        rows: [
          ['1', 'one', 'وَن'],
          ['2', 'two', 'تُو'],
          ['3', 'three', 'ثري'],
          ['4', 'four', 'فور'],
          ['5', 'five', 'فايف'],
          ['6', 'six', 'سِكس'],
          ['7', 'seven', 'سِفَن'],
          ['8', 'eight', 'إيت'],
          ['9', 'nine', 'ناين'],
          ['10', 'ten', 'تِن'],
        ],
      },
      tip: 'خد بالك من الفرق في النطق بين <b>thirteen</b> (١٣) و<b>thirty</b> (٣٠): الأول آخره «ـتين» مشدد، والتاني آخره «ـتي».',
    },
    {
      h: '٢) العشرات والمئات',
      ar: 'العشرات كلها بآخر <b>-ty</b>: twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety. وبعد المية بنقول <b>a hundred</b>، والأرقام المركبة بتتجمع بشرطة: <b>twenty-one</b> (٢١)، <b>forty-five</b> (٤٥).',
      en: [
        { en: 'I am twenty years old.', ar: 'عندي عشرين سنة.' },
        { en: 'The book costs ninety-five pounds.', ar: 'الكتاب بخمسة وتسعين جنيه.' },
        { en: 'There are sixty minutes in an hour.', ar: 'في ستين دقيقة في الساعة.' },
        { en: 'My number is zero one two, three four five.', ar: 'رقمي صفر واحد اتنين، تلاتة أربعة خمسة.' },
      ],
      tip: 'في أرقام التليفون بنقول كل رقم لوحده، و<b>0</b> بنسميها <b>zero</b> أو <b>oh</b>: «oh one oh…».',
    },
    {
      h: '٣) تسأل عن الساعة — What time is it?',
      ar: 'السؤال الثابت: <b>What time is it?</b> أو <b>What\'s the time?</b> والرد بيبدأ بـ <b>It\'s…</b> الساعة بالظبط بنقول <b>It\'s seven o\'clock</b>. والربع والنص والثلث بنستخدم <b>past</b> (بعد الساعة) و<b>to</b> (قبل الساعة الجاية).',
      table: {
        head: ['الوقت', 'بالإنجليزي', 'المعنى'],
        rows: [
          ['7:00', "It's seven o'clock", 'الساعة سبعة'],
          ['7:15', "It's quarter past seven", 'سبعة وربع'],
          ['7:30', "It's half past seven", 'سبعة ونص'],
          ['7:45', "It's quarter to eight", 'تلاتة إلا ربع'],
          ['7:10', "It's ten past seven", 'سبعة وعشرة'],
        ],
      },
      tip: 'في الإنجليزي بنقول <b>quarter to eight</b> لـ ٧:٤٥ — يعني «ربع قبل التمانية». عكس العربي اللي بيعدّ للورا من الساعة الجاية.',
    },
    {
      h: '٤) at للوقت و on لليوم',
      ar: 'قاعدة صغيرة بتفرق كتير: <b>at</b> مع الساعة، <b>on</b> مع اليوم، <b>in</b> مع الجزء من اليوم (الصبح/بالليل) والشهر.',
      en: [
        { en: 'The lesson starts at seven o’clock.', ar: 'الدرس يبدأ الساعة سبعة.' },
        { en: 'I have English on Monday.', ar: 'عندي إنجليزي يوم الاتنين.' },
        { en: 'I study in the morning.', ar: 'بذاكر الصبح.' },
        { en: 'See you at half past six.', ar: 'أشوفك ستة ونص.' },
      ],
      tip: 'بنقول <b>at night</b> مش <b>in the night</b>، لكن <b>in the morning</b> و<b>in the afternoon</b> و<b>in the evening</b>.',
    },
    {
      h: '٥) أيام الأسبوع',
      ar: 'أيام الأسبوع بتبدأ بحرف كابيتال دايمًا في الإنجليزي: <b>Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday</b>. والويك إند = <b>Saturday</b> و<b>Sunday</b>.',
      en: [
        { en: 'Today is Wednesday.', ar: 'النهاردة الأربع.' },
        { en: 'The exam is on Sunday morning.', ar: 'الامتحان يوم الحد الصبح.' },
        { en: 'I am free on Friday.', ar: 'أنا فاضي يوم الجمعة.' },
        { en: 'The week has seven days.', ar: 'الأسبوع فيه سبعة أيام.' },
      ],
      tip: 'خد بالك من نطق <b>Wednesday</b> — بنقولها «وِنزدي» والـ d الوسطانية مش بتتنطق.',
    },
  ],

  vocab: [
    { en: 'one', ar: 'واحد', say: 'وَن' },
    { en: 'two', ar: 'اتنين', say: 'تُو' },
    { en: 'three', ar: 'تلاتة', say: 'ثري' },
    { en: 'ten', ar: 'عشرة', say: 'تِن' },
    { en: 'twenty', ar: 'عشرين', say: 'توِنتي' },
    { en: 'hundred', ar: 'مية', say: 'هَندرِد' },
    { en: 'hour', ar: 'ساعة (مدة)', say: 'آوَر' },
    { en: 'minute', ar: 'دقيقة', say: 'مِنِت' },
    { en: "o'clock", ar: 'بالظبط (مع الساعة)', say: 'أوكلاك' },
    { en: 'quarter past', ar: 'وربع', say: 'كوَارتَر باست' },
    { en: 'half past', ar: 'ونص', say: 'هاف باست' },
    { en: 'quarter to', ar: 'إلا ربع', say: 'كوَارتَر تُو' },
    { en: 'What time is it?', ar: 'الساعة كام؟', say: 'وات تايم إز إت' },
    { en: 'Monday', ar: 'الاتنين', say: 'مَندي' },
    { en: 'Wednesday', ar: 'الأربع', say: 'وِنزدي' },
    { en: 'week', ar: 'أسبوع', say: 'وِيك' },
  ],

  exercises: [
    { a: 'mcq', q: 'There are ___ minutes in an hour.', options: ['sixty', 'sixteen', 'six'], answer: 0, why: '<b>sixty</b> = ٦٠. <b>sixteen</b> = ١٦، و<b>six</b> = ٦.' },
    { a: 'mcq', q: "It's 7:15. It's ___ past seven.", options: ['half', 'quarter', 'ten'], answer: 1, why: 'الربع = <b>quarter</b>. النص = <b>half</b>.' },
    { a: 'mcq', q: "It's 7:30. It's ___ seven.", options: ['half past', 'quarter to', 'quarter past'], answer: 0, why: '٧:٣٠ = <b>half past seven</b>.' },
    { a: 'mcq', q: 'The lesson starts ___ seven o’clock.', options: ['on', 'in', 'at'], answer: 2, why: 'مع الساعة بنستخدم <b>at</b>.' },
    { a: 'mcq', q: 'I have English ___ Monday.', options: ['at', 'on', 'in'], answer: 1, why: 'مع اليوم بنستخدم <b>on</b>: on Monday.' },
    { a: 'mcq', q: 'Twenty + one = ___', options: ['twenty-one', 'twelve', 'twenty-ten'], answer: 0, why: '٢١ = <b>twenty-one</b>، وبنكتبها بشرطة.' },
    { a: 'gap', q: 'It’s 7:45. It’s quarter ___ eight.', answer: ['to'], hint: 'إلا ربع', why: '٧:٤٥ = <b>quarter to eight</b> — ربع قبل التمانية.' },
    { a: 'gap', q: 'There are seven days in a ___.', answer: ['week'], hint: 'أسبوع', why: '<b>week</b> = أسبوع.' },
    { a: 'gap', q: 'I study in the ___ . (الصبح)', answer: ['morning'], hint: 'الصبح', why: '<b>in the morning</b> — الجزء من اليوم بياخد in.' },
    { a: 'gap', q: 'Ten, eleven, twelve, ___, fourteen.', answer: ['thirteen'], hint: '١٣', why: '<b>thirteen</b> = ١٣، وآخرها -teen.' },
    { a: 'gap', q: 'What ___ is it? — It’s six o’clock.', answer: ['time'], hint: 'السؤال عن الساعة', why: 'السؤال الثابت: <b>What time is it?</b>' },
    { a: 'order', q: 'رتّب الكلمات: «الساعة سبعة بالظبط.»', words: ["It's", 'seven', "o'clock"], answer: "It's seven o'clock", why: 'الرد بيبدأ بـ It’s + الرقم + o’clock.' },
    { a: 'order', q: 'رتّب الكلمات: «عندي إنجليزي يوم الاتنين.»', words: ['I', 'have', 'English', 'on', 'Monday'], answer: 'I have English on Monday', why: 'الفاعل + الفعل + المفعول + on + اليوم.' },
    { a: 'order', q: 'رتّب الكلمات: «الدرس يبدأ الساعة تمانية.»', words: ['The', 'lesson', 'starts', 'at', 'eight'], answer: 'The lesson starts at eight', why: 'at + الساعة في آخر الجملة.' },
    { a: 'match', q: 'وصّل كل رقم بالكلمة الصح.', pairs: [['30', 'thirty'], ['13', 'thirteen'], ['100', 'a hundred'], ['45', 'forty-five']], why: 'العشرات بآخر -ty، والمراهقين (١٣–١٩) بآخر -teen.' },
  ],
};
