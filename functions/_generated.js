// ملف مولّد آليًا من build.mjs — مينفعش يتعدّل بالإيد
export const V = "20261224f";
export const header = "  <header class=\"site-head\">\n    <div class=\"head-in\">\n      <a class=\"brand\" href=\"/\" aria-label=\"مِداد أكاديمي — الصفحة الرئيسية\">\n        <img src=\"/assets/midad-mark.svg?v=20261224f\" width=\"24\" height=\"42\" alt=\"مِداد أكاديمي\">\n        <span class=\"brand-txt\"><b>مِداد أكاديمي</b><small>MIDAD ACADEMY</small></span>\n      </a>\n\n      <nav class=\"head-nav\" aria-label=\"التنقل الرئيسي\">\n      <a href=\"/tracks\">المسارات</a>\n      <a href=\"/lessons\" aria-current=\"page\">الحصص</a>\n      <a href=\"/instructors\">المدربين</a>\n      <a href=\"/contact\">تواصل معنا</a>\n      </nav>\n\n      <div class=\"head-act\">\n        <a class=\"login-link\" href=\"/login\">تسجيل الدخول</a>\n        <a class=\"btn-cta\" href=\"/signup\">إنشاء حساب</a>\n        <button class=\"menu-btn\" type=\"button\" aria-expanded=\"false\" aria-controls=\"mobileMenu\" data-menu-btn>\n          <span class=\"sr-only\">القائمة</span>\n          <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M4 7h16M4 12h16M4 17h16\"/></svg>\n        </button>\n      </div>\n    </div>\n\n    <div class=\"mobile-menu\" id=\"mobileMenu\" data-menu>\n      <nav aria-label=\"التنقل على الموبايل\">\n      <a href=\"/tracks\">المسارات</a>\n      <a href=\"/lessons\" aria-current=\"page\">الحصص</a>\n      <a href=\"/instructors\">المدربين</a>\n      <a href=\"/contact\">تواصل معنا</a>\n        <div class=\"mm-actions\">\n          <a class=\"btn soft\" href=\"/login\">تسجيل الدخول</a>\n          <a class=\"btn primary\" href=\"/signup\">إنشاء حساب</a>\n        </div>\n      </nav>\n    </div>\n  </header>";
export const footer = "  <footer>\n    <div class=\"wrap\">\n      <div class=\"f-grid\">\n        <div class=\"f-brand\">\n          <a class=\"logo\" href=\"/\" aria-label=\"مِداد أكاديمي\">\n            <img class=\"logo-img\" src=\"/assets/midad-mark.svg?v=20261224f\" width=\"23\" height=\"42\" alt=\"مِداد أكاديمي\">\n            <span class=\"logo-txt\"><b>مِداد أكاديمي</b><span>SULY TECHNOLOGIES</span></span>\n          </a>\n          <p>مِداد أكاديمي تابعة لـ <span style=\"white-space:nowrap\">Suly Technologies</span>. الصفحة دي النسخة الأولى، والمحتوى المعروض توضيحي.</p>\n        </div>\n        <div class=\"f-col\">\n          <h5>المسارات</h5>\n          <a href=\"/tracks\">إنجليزي</a>\n        </div>\n        <div class=\"f-col\">\n          <h5>الأكاديمية</h5>\n          <a href=\"/\">عن الأكاديمية</a>\n          <a href=\"/instructors\">المدربين</a>\n          <a href=\"/contact\">إزاي تبدأ</a>\n        </div>\n        <div class=\"f-col\">\n          <h5>المساعدة</h5>\n          <a href=\"/tracks\">المسارات</a>\n          <a href=\"/lessons\">الحصص</a>\n          <a href=\"/contact\">تواصل معنا</a>\n        </div>\n      </div>\n      <div class=\"f-bottom\">\n        <span>© 2026 مِداد أكاديمي — <span style=\"white-space:nowrap\">Suly Technologies</span>. كل الحقوق محفوظة.</span>\n        <span><a href=\"/privacy\">سياسة الخصوصية</a> · <a href=\"/privacy-terms\">الشروط والأحكام</a> · مِداد أكاديمي — النسخة الأولى</span>\n      </div>\n    </div>\n  </footer>";
export const lessons = {
  "a1-1-greetings": {
    "slug": "a1-1-greetings",
    "title": "التحيات والتعريف بالنفس",
    "titleEn": "Greetings & Introducing Yourself",
    "code": "A1.1 · الدرس ١",
    "kind": "درس مسجّل",
    "solina": true,
    "price": "بالاشتراك",
    "minutes": 25,
    "summary": "أول درس في المستوى A1: تتسلّم وتودّع، تعرّف بنفسك في أربع جمل، وتستخدم am / is / are صح.",
    "video": {
      "status": "pending",
      "url": "",
      "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
    },
    "goals": [
      "تسلّم وتودّع في أي وقت من اليوم",
      "تعرّف بنفسك: اسمك، بلدك، شغلك",
      "ضمائر الفاعل السبعة ومعناها",
      "متى تستخدم am ومتى is ومتى are"
    ],
    "sections": [
      {
        "h": "١) التحيات — Greetings",
        "ar": "في الإنجليزي التحية بتتغيّر حسب الوقت. الصبح نقول <b>Good morning</b>، وبعد الضهر <b>Good afternoon</b>، وبالليل <b>Good evening</b>. أما <b>Good night</b> فمش تحية وصول — دي بتتقال قبل ما تنام أو قبل ما تمشي بالليل.",
        "en": [
          {
            "en": "Hello, Ahmed.",
            "ar": "أهلاً يا أحمد."
          },
          {
            "en": "Good morning, Miss Sara.",
            "ar": "صباح الخير يا أستاذة سارة."
          },
          {
            "en": "Good evening, sir.",
            "ar": "مساء الخير يا أستاذ."
          },
          {
            "en": "Goodbye. See you tomorrow.",
            "ar": "مع السلامة. أشوفك بكرة."
          }
        ],
        "tip": "<b>Hi</b> أهلاً ودّية أكتر من <b>Hello</b>، وبنتقال للصحاب والأهل. في الشغل مع حد كبير في السن أو أول مرة تقابله، استخدم <b>Hello</b> أو التحية الكاملة."
      },
      {
        "h": "٢) السؤال عن الحال والرد",
        "ar": "السؤال الثابت هو <b>How are you?</b> ومعناها «إزيك؟». الرد الشائع <b>I'm fine, thank you.</b> ولو عايز تسأل عنه بعد ما ترد، بتقول <b>And you?</b>",
        "en": [
          {
            "en": "How are you?",
            "ar": "إزيك؟"
          },
          {
            "en": "I'm fine, thank you. And you?",
            "ar": "أنا بخير، شكراً. وأنت؟"
          },
          {
            "en": "I'm OK, thanks.",
            "ar": "أنا تمام، شكراً."
          },
          {
            "en": "Nice to meet you.",
            "ar": "تشرفنا."
          }
        ],
        "tip": "<b>Nice to meet you</b> بتتقال أول مرة بس. لو قابلته قبل كده، قول <b>Nice to see you again</b>."
      },
      {
        "h": "٣) التعريف بالنفس",
        "ar": "التعريف بالنفس في الإنجليزي بسيط: اسمك، بعدين بلدك، بعدين شغلك. كل جملة بتبدأ بـ <b>I</b> أو <b>My</b>.",
        "en": [
          {
            "en": "My name is Ahmed. / I'm Ahmed.",
            "ar": "اسمي أحمد."
          },
          {
            "en": "I'm from Egypt.",
            "ar": "أنا من مصر."
          },
          {
            "en": "I'm a student.",
            "ar": "أنا طالب."
          },
          {
            "en": "I'm twenty years old.",
            "ar": "عندي عشرين سنة."
          },
          {
            "en": "This is my friend, Sara.",
            "ar": "دي صاحبتي سارة."
          }
        ],
        "tip": "قبل الشغل بنحط <b>a</b>: <b>I'm a teacher</b> — مش <b>I'm teacher</b>. الاستثناء الوحيد إن الشغل جمع: <b>I'm a student</b> بس <b>We are students</b> بدون a."
      },
      {
        "h": "٤) ضمائر الفاعل — Subject pronouns",
        "ar": "الضمائر دي بتحل مكان الاسم في أول الجملة، ومفيش جملة إنجليزي من غير فاعل.",
        "table": {
          "head": [
            "الضمير",
            "المعنى",
            "مثال"
          ],
          "rows": [
            [
              "I",
              "أنا",
              "I'm from Cairo."
            ],
            [
              "you",
              "أنت / أنتم",
              "You are a student."
            ],
            [
              "he",
              "هو",
              "He is my teacher."
            ],
            [
              "she",
              "هي",
              "She is Sara."
            ],
            [
              "it",
              "هو / هي (لغير العاقل)",
              "It's a book."
            ],
            [
              "we",
              "احنا",
              "We are friends."
            ],
            [
              "they",
              "هما",
              "They are students."
            ]
          ]
        },
        "tip": "في الإنجليزي <b>I</b> بتتكتب كابيتال دايمًا، حتى في وسط الجملة."
      },
      {
        "h": "٥) فعل to be — am / is / are",
        "ar": "أهم فعل في الإنجليزي. معناه «يكون»، وفي العربي بنستخدمه ضمنيًا: <b>I'm Ahmed</b> = «أنا أحمد» من غير ما نقول «أكون». القاعدة: <b>am</b> مع I بس، <b>is</b> مع he / she / it والمفرد، <b>are</b> مع you / we / they والجمع.",
        "table": {
          "head": [
            "الضمير",
            "to be",
            "الاختصار",
            "النفي"
          ],
          "rows": [
            [
              "I",
              "am",
              "I'm",
              "I'm not"
            ],
            [
              "you",
              "are",
              "you're",
              "you aren't"
            ],
            [
              "he",
              "is",
              "he's",
              "he isn't"
            ],
            [
              "she",
              "is",
              "she's",
              "she isn't"
            ],
            [
              "it",
              "is",
              "it's",
              "it isn't"
            ],
            [
              "we",
              "are",
              "we're",
              "we aren't"
            ],
            [
              "they",
              "are",
              "they're",
              "they aren't"
            ]
          ]
        },
        "tip": "السؤال بنقلب الفعل قبل الضمير: <b>You are Egyptian</b> → <b>Are you Egyptian?</b> والرد: <b>Yes, I am</b> أو <b>No, I'm not</b>."
      }
    ],
    "vocab": [
      {
        "en": "Hello",
        "ar": "أهلاً",
        "say": "هِلُو"
      },
      {
        "en": "Hi",
        "ar": "هاي (أهلاً)",
        "say": "هاي"
      },
      {
        "en": "Good morning",
        "ar": "صباح الخير",
        "say": "جُود مُورنِنج"
      },
      {
        "en": "Good evening",
        "ar": "مساء الخير",
        "say": "جُود إيفنِنج"
      },
      {
        "en": "Good night",
        "ar": "تصبح على خير",
        "say": "جُود نايت"
      },
      {
        "en": "Goodbye",
        "ar": "مع السلامة",
        "say": "جُود باي"
      },
      {
        "en": "See you later",
        "ar": "أشوفك بعدين",
        "say": "سِي يُو لِيتَر"
      },
      {
        "en": "How are you?",
        "ar": "إزيك؟",
        "say": "هاو آر يُو"
      },
      {
        "en": "I'm fine",
        "ar": "أنا بخير",
        "say": "آيم فاين"
      },
      {
        "en": "thank you",
        "ar": "شكراً",
        "say": "ثانك يُو"
      },
      {
        "en": "Nice to meet you",
        "ar": "تشرفنا",
        "say": "نايس تُو مِيت يُو"
      },
      {
        "en": "My name is",
        "ar": "اسمي",
        "say": "ماي نِيم إز"
      },
      {
        "en": "I'm from",
        "ar": "أنا من",
        "say": "آيم فروم"
      },
      {
        "en": "student",
        "ar": "طالب",
        "say": "ستيودِنت"
      },
      {
        "en": "teacher",
        "ar": "مدرّس",
        "say": "تيتشَر"
      },
      {
        "en": "friend",
        "ar": "صاحب",
        "say": "فرِند"
      }
    ],
    "exercises": [
      {
        "a": "mcq",
        "q": "___ name is Ahmed.",
        "options": [
          "My",
          "I",
          "Me"
        ],
        "answer": 0,
        "why": "قبل الاسم بنستخدم <b>My</b>: My name is Ahmed. كلمة <b>I</b> لوحدها فاعل، و<b>Me</b> مفعول."
      },
      {
        "a": "mcq",
        "q": "She ___ from Egypt.",
        "options": [
          "am",
          "is",
          "are"
        ],
        "answer": 1,
        "why": "مع he / she / it بنستخدم <b>is</b>: She is from Egypt."
      },
      {
        "a": "mcq",
        "q": "Good ___! I am going to bed.",
        "options": [
          "morning",
          "night",
          "name"
        ],
        "answer": 1,
        "why": "<b>Good night</b> بتتقال قبل النوم. <b>Good morning</b> تحية الصبح."
      },
      {
        "a": "mcq",
        "q": "How ___ you?",
        "options": [
          "are",
          "is",
          "am"
        ],
        "answer": 0,
        "why": "مع <b>you</b> دايمًا <b>are</b>: How are you?"
      },
      {
        "a": "mcq",
        "q": "___ are students.",
        "options": [
          "We",
          "He",
          "She"
        ],
        "answer": 0,
        "why": "<b>are</b> بتتبعت بـ we / you / they. he و she بياخدوا <b>is</b>."
      },
      {
        "a": "mcq",
        "q": "Nice to ___ you.",
        "options": [
          "meet",
          "meat",
          "met"
        ],
        "answer": 0,
        "why": "التعبير الصح <b>Nice to meet you</b>. كلمة <b>meat</b> معناها «لحمة» — نفس النطق تقريبًا وقصة تانية خالص."
      },
      {
        "a": "mcq",
        "q": "It ___ a book.",
        "options": [
          "is",
          "are",
          "am"
        ],
        "answer": 0,
        "why": "<b>it</b> مفرد → <b>is</b>."
      },
      {
        "a": "gap",
        "q": "I ___ fine, thank you.",
        "answer": [
          "am",
          "'m"
        ],
        "hint": "فعل to be مع I",
        "why": "مع <b>I</b> بنستخدم <b>am</b>: I am fine."
      },
      {
        "a": "gap",
        "q": "They ___ my friends.",
        "answer": [
          "are"
        ],
        "hint": "فعل to be مع they",
        "why": "مع <b>they</b> بنستخدم <b>are</b>."
      },
      {
        "a": "gap",
        "q": "___ morning! My name is Sara.",
        "answer": [
          "good"
        ],
        "hint": "أول كلمة في تحية الصبح",
        "why": "التحية الكاملة <b>Good morning</b>."
      },
      {
        "a": "gap",
        "q": "He ___ a teacher.",
        "answer": [
          "is"
        ],
        "hint": "فعل to be مع he",
        "why": "مع <b>he</b> بنستخدم <b>is</b>."
      },
      {
        "a": "gap",
        "q": "We ___ from Cairo.",
        "answer": [
          "are"
        ],
        "hint": "فعل to be مع we",
        "why": "مع <b>we</b> بنستخدم <b>are</b>."
      },
      {
        "a": "gap",
        "q": "___ you from Egypt?",
        "answer": [
          "are"
        ],
        "hint": "سؤال — الفعل بييجي الأول",
        "why": "السؤال بيبدأ بالفعل: <b>Are you from Egypt?</b>"
      },
      {
        "a": "order",
        "q": "رتّب الكلمات: «اسمي محمد.»",
        "words": [
          "My",
          "name",
          "is",
          "Mohamed"
        ],
        "answer": "My name is Mohamed",
        "why": "الترتيب: My + name + is + الاسم."
      },
      {
        "a": "order",
        "q": "رتّب الكلمات: «أنا من مصر.»",
        "words": [
          "I",
          "am",
          "from",
          "Egypt"
        ],
        "answer": "I am from Egypt",
        "why": "الفاعل الأول، بعده الفعل، بعده المكان."
      },
      {
        "a": "order",
        "q": "رتّب الكلمات: «هي طالبة.»",
        "words": [
          "She",
          "is",
          "a",
          "student"
        ],
        "answer": "She is a student",
        "why": "قبل الشغل المفرد بنحط <b>a</b>: a student."
      },
      {
        "a": "match",
        "q": "وصّل كل تحية بمعناها.",
        "pairs": [
          [
            "Hello",
            "أهلاً"
          ],
          [
            "Good morning",
            "صباح الخير"
          ],
          [
            "Nice to meet you",
            "تشرفنا"
          ],
          [
            "Goodbye",
            "مع السلامة"
          ]
        ],
        "why": "دي أشهر أربع تحيات في الدرس، وكل واحدة ليها وقتها."
      }
    ],
    "track": "اللغة الإنجليزية",
    "level": {
      "id": "a1",
      "code": "A1",
      "name": "المستوى المبتدئ",
      "en": "Beginner",
      "summary": "أول مستوى في المسار: الأساسيات اللي بيتبني عليها كل حاجة بعد كده — التحيات، التعريف بالنفس، والأزمنة البسيطة.",
      "sublevels": [
        {
          "id": "a1-1",
          "code": "A1.1",
          "name": "البدايات",
          "summary": "أول خطوة: تتسلّم، تعرّف بنفسك، وتستخدم am / is / are صح.",
          "lessons": [
            {
              "slug": "a1-1-greetings",
              "title": "التحيات والتعريف بالنفس",
              "titleEn": "Greetings & Introducing Yourself",
              "code": "A1.1 · الدرس ١",
              "kind": "درس مسجّل",
              "solina": true,
              "price": "بالاشتراك",
              "minutes": 25,
              "summary": "أول درس في المستوى A1: تتسلّم وتودّع، تعرّف بنفسك في أربع جمل، وتستخدم am / is / are صح.",
              "video": {
                "status": "pending",
                "url": "",
                "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
              },
              "goals": [
                "تسلّم وتودّع في أي وقت من اليوم",
                "تعرّف بنفسك: اسمك، بلدك، شغلك",
                "ضمائر الفاعل السبعة ومعناها",
                "متى تستخدم am ومتى is ومتى are"
              ],
              "sections": [
                {
                  "h": "١) التحيات — Greetings",
                  "ar": "في الإنجليزي التحية بتتغيّر حسب الوقت. الصبح نقول <b>Good morning</b>، وبعد الضهر <b>Good afternoon</b>، وبالليل <b>Good evening</b>. أما <b>Good night</b> فمش تحية وصول — دي بتتقال قبل ما تنام أو قبل ما تمشي بالليل.",
                  "en": [
                    {
                      "en": "Hello, Ahmed.",
                      "ar": "أهلاً يا أحمد."
                    },
                    {
                      "en": "Good morning, Miss Sara.",
                      "ar": "صباح الخير يا أستاذة سارة."
                    },
                    {
                      "en": "Good evening, sir.",
                      "ar": "مساء الخير يا أستاذ."
                    },
                    {
                      "en": "Goodbye. See you tomorrow.",
                      "ar": "مع السلامة. أشوفك بكرة."
                    }
                  ],
                  "tip": "<b>Hi</b> أهلاً ودّية أكتر من <b>Hello</b>، وبنتقال للصحاب والأهل. في الشغل مع حد كبير في السن أو أول مرة تقابله، استخدم <b>Hello</b> أو التحية الكاملة."
                },
                {
                  "h": "٢) السؤال عن الحال والرد",
                  "ar": "السؤال الثابت هو <b>How are you?</b> ومعناها «إزيك؟». الرد الشائع <b>I'm fine, thank you.</b> ولو عايز تسأل عنه بعد ما ترد، بتقول <b>And you?</b>",
                  "en": [
                    {
                      "en": "How are you?",
                      "ar": "إزيك؟"
                    },
                    {
                      "en": "I'm fine, thank you. And you?",
                      "ar": "أنا بخير، شكراً. وأنت؟"
                    },
                    {
                      "en": "I'm OK, thanks.",
                      "ar": "أنا تمام، شكراً."
                    },
                    {
                      "en": "Nice to meet you.",
                      "ar": "تشرفنا."
                    }
                  ],
                  "tip": "<b>Nice to meet you</b> بتتقال أول مرة بس. لو قابلته قبل كده، قول <b>Nice to see you again</b>."
                },
                {
                  "h": "٣) التعريف بالنفس",
                  "ar": "التعريف بالنفس في الإنجليزي بسيط: اسمك، بعدين بلدك، بعدين شغلك. كل جملة بتبدأ بـ <b>I</b> أو <b>My</b>.",
                  "en": [
                    {
                      "en": "My name is Ahmed. / I'm Ahmed.",
                      "ar": "اسمي أحمد."
                    },
                    {
                      "en": "I'm from Egypt.",
                      "ar": "أنا من مصر."
                    },
                    {
                      "en": "I'm a student.",
                      "ar": "أنا طالب."
                    },
                    {
                      "en": "I'm twenty years old.",
                      "ar": "عندي عشرين سنة."
                    },
                    {
                      "en": "This is my friend, Sara.",
                      "ar": "دي صاحبتي سارة."
                    }
                  ],
                  "tip": "قبل الشغل بنحط <b>a</b>: <b>I'm a teacher</b> — مش <b>I'm teacher</b>. الاستثناء الوحيد إن الشغل جمع: <b>I'm a student</b> بس <b>We are students</b> بدون a."
                },
                {
                  "h": "٤) ضمائر الفاعل — Subject pronouns",
                  "ar": "الضمائر دي بتحل مكان الاسم في أول الجملة، ومفيش جملة إنجليزي من غير فاعل.",
                  "table": {
                    "head": [
                      "الضمير",
                      "المعنى",
                      "مثال"
                    ],
                    "rows": [
                      [
                        "I",
                        "أنا",
                        "I'm from Cairo."
                      ],
                      [
                        "you",
                        "أنت / أنتم",
                        "You are a student."
                      ],
                      [
                        "he",
                        "هو",
                        "He is my teacher."
                      ],
                      [
                        "she",
                        "هي",
                        "She is Sara."
                      ],
                      [
                        "it",
                        "هو / هي (لغير العاقل)",
                        "It's a book."
                      ],
                      [
                        "we",
                        "احنا",
                        "We are friends."
                      ],
                      [
                        "they",
                        "هما",
                        "They are students."
                      ]
                    ]
                  },
                  "tip": "في الإنجليزي <b>I</b> بتتكتب كابيتال دايمًا، حتى في وسط الجملة."
                },
                {
                  "h": "٥) فعل to be — am / is / are",
                  "ar": "أهم فعل في الإنجليزي. معناه «يكون»، وفي العربي بنستخدمه ضمنيًا: <b>I'm Ahmed</b> = «أنا أحمد» من غير ما نقول «أكون». القاعدة: <b>am</b> مع I بس، <b>is</b> مع he / she / it والمفرد، <b>are</b> مع you / we / they والجمع.",
                  "table": {
                    "head": [
                      "الضمير",
                      "to be",
                      "الاختصار",
                      "النفي"
                    ],
                    "rows": [
                      [
                        "I",
                        "am",
                        "I'm",
                        "I'm not"
                      ],
                      [
                        "you",
                        "are",
                        "you're",
                        "you aren't"
                      ],
                      [
                        "he",
                        "is",
                        "he's",
                        "he isn't"
                      ],
                      [
                        "she",
                        "is",
                        "she's",
                        "she isn't"
                      ],
                      [
                        "it",
                        "is",
                        "it's",
                        "it isn't"
                      ],
                      [
                        "we",
                        "are",
                        "we're",
                        "we aren't"
                      ],
                      [
                        "they",
                        "are",
                        "they're",
                        "they aren't"
                      ]
                    ]
                  },
                  "tip": "السؤال بنقلب الفعل قبل الضمير: <b>You are Egyptian</b> → <b>Are you Egyptian?</b> والرد: <b>Yes, I am</b> أو <b>No, I'm not</b>."
                }
              ],
              "vocab": [
                {
                  "en": "Hello",
                  "ar": "أهلاً",
                  "say": "هِلُو"
                },
                {
                  "en": "Hi",
                  "ar": "هاي (أهلاً)",
                  "say": "هاي"
                },
                {
                  "en": "Good morning",
                  "ar": "صباح الخير",
                  "say": "جُود مُورنِنج"
                },
                {
                  "en": "Good evening",
                  "ar": "مساء الخير",
                  "say": "جُود إيفنِنج"
                },
                {
                  "en": "Good night",
                  "ar": "تصبح على خير",
                  "say": "جُود نايت"
                },
                {
                  "en": "Goodbye",
                  "ar": "مع السلامة",
                  "say": "جُود باي"
                },
                {
                  "en": "See you later",
                  "ar": "أشوفك بعدين",
                  "say": "سِي يُو لِيتَر"
                },
                {
                  "en": "How are you?",
                  "ar": "إزيك؟",
                  "say": "هاو آر يُو"
                },
                {
                  "en": "I'm fine",
                  "ar": "أنا بخير",
                  "say": "آيم فاين"
                },
                {
                  "en": "thank you",
                  "ar": "شكراً",
                  "say": "ثانك يُو"
                },
                {
                  "en": "Nice to meet you",
                  "ar": "تشرفنا",
                  "say": "نايس تُو مِيت يُو"
                },
                {
                  "en": "My name is",
                  "ar": "اسمي",
                  "say": "ماي نِيم إز"
                },
                {
                  "en": "I'm from",
                  "ar": "أنا من",
                  "say": "آيم فروم"
                },
                {
                  "en": "student",
                  "ar": "طالب",
                  "say": "ستيودِنت"
                },
                {
                  "en": "teacher",
                  "ar": "مدرّس",
                  "say": "تيتشَر"
                },
                {
                  "en": "friend",
                  "ar": "صاحب",
                  "say": "فرِند"
                }
              ],
              "exercises": [
                {
                  "a": "mcq",
                  "q": "___ name is Ahmed.",
                  "options": [
                    "My",
                    "I",
                    "Me"
                  ],
                  "answer": 0,
                  "why": "قبل الاسم بنستخدم <b>My</b>: My name is Ahmed. كلمة <b>I</b> لوحدها فاعل، و<b>Me</b> مفعول."
                },
                {
                  "a": "mcq",
                  "q": "She ___ from Egypt.",
                  "options": [
                    "am",
                    "is",
                    "are"
                  ],
                  "answer": 1,
                  "why": "مع he / she / it بنستخدم <b>is</b>: She is from Egypt."
                },
                {
                  "a": "mcq",
                  "q": "Good ___! I am going to bed.",
                  "options": [
                    "morning",
                    "night",
                    "name"
                  ],
                  "answer": 1,
                  "why": "<b>Good night</b> بتتقال قبل النوم. <b>Good morning</b> تحية الصبح."
                },
                {
                  "a": "mcq",
                  "q": "How ___ you?",
                  "options": [
                    "are",
                    "is",
                    "am"
                  ],
                  "answer": 0,
                  "why": "مع <b>you</b> دايمًا <b>are</b>: How are you?"
                },
                {
                  "a": "mcq",
                  "q": "___ are students.",
                  "options": [
                    "We",
                    "He",
                    "She"
                  ],
                  "answer": 0,
                  "why": "<b>are</b> بتتبعت بـ we / you / they. he و she بياخدوا <b>is</b>."
                },
                {
                  "a": "mcq",
                  "q": "Nice to ___ you.",
                  "options": [
                    "meet",
                    "meat",
                    "met"
                  ],
                  "answer": 0,
                  "why": "التعبير الصح <b>Nice to meet you</b>. كلمة <b>meat</b> معناها «لحمة» — نفس النطق تقريبًا وقصة تانية خالص."
                },
                {
                  "a": "mcq",
                  "q": "It ___ a book.",
                  "options": [
                    "is",
                    "are",
                    "am"
                  ],
                  "answer": 0,
                  "why": "<b>it</b> مفرد → <b>is</b>."
                },
                {
                  "a": "gap",
                  "q": "I ___ fine, thank you.",
                  "answer": [
                    "am",
                    "'m"
                  ],
                  "hint": "فعل to be مع I",
                  "why": "مع <b>I</b> بنستخدم <b>am</b>: I am fine."
                },
                {
                  "a": "gap",
                  "q": "They ___ my friends.",
                  "answer": [
                    "are"
                  ],
                  "hint": "فعل to be مع they",
                  "why": "مع <b>they</b> بنستخدم <b>are</b>."
                },
                {
                  "a": "gap",
                  "q": "___ morning! My name is Sara.",
                  "answer": [
                    "good"
                  ],
                  "hint": "أول كلمة في تحية الصبح",
                  "why": "التحية الكاملة <b>Good morning</b>."
                },
                {
                  "a": "gap",
                  "q": "He ___ a teacher.",
                  "answer": [
                    "is"
                  ],
                  "hint": "فعل to be مع he",
                  "why": "مع <b>he</b> بنستخدم <b>is</b>."
                },
                {
                  "a": "gap",
                  "q": "We ___ from Cairo.",
                  "answer": [
                    "are"
                  ],
                  "hint": "فعل to be مع we",
                  "why": "مع <b>we</b> بنستخدم <b>are</b>."
                },
                {
                  "a": "gap",
                  "q": "___ you from Egypt?",
                  "answer": [
                    "are"
                  ],
                  "hint": "سؤال — الفعل بييجي الأول",
                  "why": "السؤال بيبدأ بالفعل: <b>Are you from Egypt?</b>"
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «اسمي محمد.»",
                  "words": [
                    "My",
                    "name",
                    "is",
                    "Mohamed"
                  ],
                  "answer": "My name is Mohamed",
                  "why": "الترتيب: My + name + is + الاسم."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «أنا من مصر.»",
                  "words": [
                    "I",
                    "am",
                    "from",
                    "Egypt"
                  ],
                  "answer": "I am from Egypt",
                  "why": "الفاعل الأول، بعده الفعل، بعده المكان."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «هي طالبة.»",
                  "words": [
                    "She",
                    "is",
                    "a",
                    "student"
                  ],
                  "answer": "She is a student",
                  "why": "قبل الشغل المفرد بنحط <b>a</b>: a student."
                },
                {
                  "a": "match",
                  "q": "وصّل كل تحية بمعناها.",
                  "pairs": [
                    [
                      "Hello",
                      "أهلاً"
                    ],
                    [
                      "Good morning",
                      "صباح الخير"
                    ],
                    [
                      "Nice to meet you",
                      "تشرفنا"
                    ],
                    [
                      "Goodbye",
                      "مع السلامة"
                    ]
                  ],
                  "why": "دي أشهر أربع تحيات في الدرس، وكل واحدة ليها وقتها."
                }
              ]
            }
          ]
        },
        {
          "id": "a1-2",
          "code": "A1.2",
          "name": "الحياة اليومية",
          "summary": "الجزء التاني من A1: الأرقام والوقت، والأكل والشرب، والروتين اليومي.",
          "lessons": []
        }
      ]
    },
    "sublevel": {
      "id": "a1-1",
      "code": "A1.1",
      "name": "البدايات",
      "summary": "أول خطوة: تتسلّم، تعرّف بنفسك، وتستخدم am / is / are صح.",
      "lessons": [
        {
          "slug": "a1-1-greetings",
          "title": "التحيات والتعريف بالنفس",
          "titleEn": "Greetings & Introducing Yourself",
          "code": "A1.1 · الدرس ١",
          "kind": "درس مسجّل",
          "solina": true,
          "price": "بالاشتراك",
          "minutes": 25,
          "summary": "أول درس في المستوى A1: تتسلّم وتودّع، تعرّف بنفسك في أربع جمل، وتستخدم am / is / are صح.",
          "video": {
            "status": "pending",
            "url": "",
            "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
          },
          "goals": [
            "تسلّم وتودّع في أي وقت من اليوم",
            "تعرّف بنفسك: اسمك، بلدك، شغلك",
            "ضمائر الفاعل السبعة ومعناها",
            "متى تستخدم am ومتى is ومتى are"
          ],
          "sections": [
            {
              "h": "١) التحيات — Greetings",
              "ar": "في الإنجليزي التحية بتتغيّر حسب الوقت. الصبح نقول <b>Good morning</b>، وبعد الضهر <b>Good afternoon</b>، وبالليل <b>Good evening</b>. أما <b>Good night</b> فمش تحية وصول — دي بتتقال قبل ما تنام أو قبل ما تمشي بالليل.",
              "en": [
                {
                  "en": "Hello, Ahmed.",
                  "ar": "أهلاً يا أحمد."
                },
                {
                  "en": "Good morning, Miss Sara.",
                  "ar": "صباح الخير يا أستاذة سارة."
                },
                {
                  "en": "Good evening, sir.",
                  "ar": "مساء الخير يا أستاذ."
                },
                {
                  "en": "Goodbye. See you tomorrow.",
                  "ar": "مع السلامة. أشوفك بكرة."
                }
              ],
              "tip": "<b>Hi</b> أهلاً ودّية أكتر من <b>Hello</b>، وبنتقال للصحاب والأهل. في الشغل مع حد كبير في السن أو أول مرة تقابله، استخدم <b>Hello</b> أو التحية الكاملة."
            },
            {
              "h": "٢) السؤال عن الحال والرد",
              "ar": "السؤال الثابت هو <b>How are you?</b> ومعناها «إزيك؟». الرد الشائع <b>I'm fine, thank you.</b> ولو عايز تسأل عنه بعد ما ترد، بتقول <b>And you?</b>",
              "en": [
                {
                  "en": "How are you?",
                  "ar": "إزيك؟"
                },
                {
                  "en": "I'm fine, thank you. And you?",
                  "ar": "أنا بخير، شكراً. وأنت؟"
                },
                {
                  "en": "I'm OK, thanks.",
                  "ar": "أنا تمام، شكراً."
                },
                {
                  "en": "Nice to meet you.",
                  "ar": "تشرفنا."
                }
              ],
              "tip": "<b>Nice to meet you</b> بتتقال أول مرة بس. لو قابلته قبل كده، قول <b>Nice to see you again</b>."
            },
            {
              "h": "٣) التعريف بالنفس",
              "ar": "التعريف بالنفس في الإنجليزي بسيط: اسمك، بعدين بلدك، بعدين شغلك. كل جملة بتبدأ بـ <b>I</b> أو <b>My</b>.",
              "en": [
                {
                  "en": "My name is Ahmed. / I'm Ahmed.",
                  "ar": "اسمي أحمد."
                },
                {
                  "en": "I'm from Egypt.",
                  "ar": "أنا من مصر."
                },
                {
                  "en": "I'm a student.",
                  "ar": "أنا طالب."
                },
                {
                  "en": "I'm twenty years old.",
                  "ar": "عندي عشرين سنة."
                },
                {
                  "en": "This is my friend, Sara.",
                  "ar": "دي صاحبتي سارة."
                }
              ],
              "tip": "قبل الشغل بنحط <b>a</b>: <b>I'm a teacher</b> — مش <b>I'm teacher</b>. الاستثناء الوحيد إن الشغل جمع: <b>I'm a student</b> بس <b>We are students</b> بدون a."
            },
            {
              "h": "٤) ضمائر الفاعل — Subject pronouns",
              "ar": "الضمائر دي بتحل مكان الاسم في أول الجملة، ومفيش جملة إنجليزي من غير فاعل.",
              "table": {
                "head": [
                  "الضمير",
                  "المعنى",
                  "مثال"
                ],
                "rows": [
                  [
                    "I",
                    "أنا",
                    "I'm from Cairo."
                  ],
                  [
                    "you",
                    "أنت / أنتم",
                    "You are a student."
                  ],
                  [
                    "he",
                    "هو",
                    "He is my teacher."
                  ],
                  [
                    "she",
                    "هي",
                    "She is Sara."
                  ],
                  [
                    "it",
                    "هو / هي (لغير العاقل)",
                    "It's a book."
                  ],
                  [
                    "we",
                    "احنا",
                    "We are friends."
                  ],
                  [
                    "they",
                    "هما",
                    "They are students."
                  ]
                ]
              },
              "tip": "في الإنجليزي <b>I</b> بتتكتب كابيتال دايمًا، حتى في وسط الجملة."
            },
            {
              "h": "٥) فعل to be — am / is / are",
              "ar": "أهم فعل في الإنجليزي. معناه «يكون»، وفي العربي بنستخدمه ضمنيًا: <b>I'm Ahmed</b> = «أنا أحمد» من غير ما نقول «أكون». القاعدة: <b>am</b> مع I بس، <b>is</b> مع he / she / it والمفرد، <b>are</b> مع you / we / they والجمع.",
              "table": {
                "head": [
                  "الضمير",
                  "to be",
                  "الاختصار",
                  "النفي"
                ],
                "rows": [
                  [
                    "I",
                    "am",
                    "I'm",
                    "I'm not"
                  ],
                  [
                    "you",
                    "are",
                    "you're",
                    "you aren't"
                  ],
                  [
                    "he",
                    "is",
                    "he's",
                    "he isn't"
                  ],
                  [
                    "she",
                    "is",
                    "she's",
                    "she isn't"
                  ],
                  [
                    "it",
                    "is",
                    "it's",
                    "it isn't"
                  ],
                  [
                    "we",
                    "are",
                    "we're",
                    "we aren't"
                  ],
                  [
                    "they",
                    "are",
                    "they're",
                    "they aren't"
                  ]
                ]
              },
              "tip": "السؤال بنقلب الفعل قبل الضمير: <b>You are Egyptian</b> → <b>Are you Egyptian?</b> والرد: <b>Yes, I am</b> أو <b>No, I'm not</b>."
            }
          ],
          "vocab": [
            {
              "en": "Hello",
              "ar": "أهلاً",
              "say": "هِلُو"
            },
            {
              "en": "Hi",
              "ar": "هاي (أهلاً)",
              "say": "هاي"
            },
            {
              "en": "Good morning",
              "ar": "صباح الخير",
              "say": "جُود مُورنِنج"
            },
            {
              "en": "Good evening",
              "ar": "مساء الخير",
              "say": "جُود إيفنِنج"
            },
            {
              "en": "Good night",
              "ar": "تصبح على خير",
              "say": "جُود نايت"
            },
            {
              "en": "Goodbye",
              "ar": "مع السلامة",
              "say": "جُود باي"
            },
            {
              "en": "See you later",
              "ar": "أشوفك بعدين",
              "say": "سِي يُو لِيتَر"
            },
            {
              "en": "How are you?",
              "ar": "إزيك؟",
              "say": "هاو آر يُو"
            },
            {
              "en": "I'm fine",
              "ar": "أنا بخير",
              "say": "آيم فاين"
            },
            {
              "en": "thank you",
              "ar": "شكراً",
              "say": "ثانك يُو"
            },
            {
              "en": "Nice to meet you",
              "ar": "تشرفنا",
              "say": "نايس تُو مِيت يُو"
            },
            {
              "en": "My name is",
              "ar": "اسمي",
              "say": "ماي نِيم إز"
            },
            {
              "en": "I'm from",
              "ar": "أنا من",
              "say": "آيم فروم"
            },
            {
              "en": "student",
              "ar": "طالب",
              "say": "ستيودِنت"
            },
            {
              "en": "teacher",
              "ar": "مدرّس",
              "say": "تيتشَر"
            },
            {
              "en": "friend",
              "ar": "صاحب",
              "say": "فرِند"
            }
          ],
          "exercises": [
            {
              "a": "mcq",
              "q": "___ name is Ahmed.",
              "options": [
                "My",
                "I",
                "Me"
              ],
              "answer": 0,
              "why": "قبل الاسم بنستخدم <b>My</b>: My name is Ahmed. كلمة <b>I</b> لوحدها فاعل، و<b>Me</b> مفعول."
            },
            {
              "a": "mcq",
              "q": "She ___ from Egypt.",
              "options": [
                "am",
                "is",
                "are"
              ],
              "answer": 1,
              "why": "مع he / she / it بنستخدم <b>is</b>: She is from Egypt."
            },
            {
              "a": "mcq",
              "q": "Good ___! I am going to bed.",
              "options": [
                "morning",
                "night",
                "name"
              ],
              "answer": 1,
              "why": "<b>Good night</b> بتتقال قبل النوم. <b>Good morning</b> تحية الصبح."
            },
            {
              "a": "mcq",
              "q": "How ___ you?",
              "options": [
                "are",
                "is",
                "am"
              ],
              "answer": 0,
              "why": "مع <b>you</b> دايمًا <b>are</b>: How are you?"
            },
            {
              "a": "mcq",
              "q": "___ are students.",
              "options": [
                "We",
                "He",
                "She"
              ],
              "answer": 0,
              "why": "<b>are</b> بتتبعت بـ we / you / they. he و she بياخدوا <b>is</b>."
            },
            {
              "a": "mcq",
              "q": "Nice to ___ you.",
              "options": [
                "meet",
                "meat",
                "met"
              ],
              "answer": 0,
              "why": "التعبير الصح <b>Nice to meet you</b>. كلمة <b>meat</b> معناها «لحمة» — نفس النطق تقريبًا وقصة تانية خالص."
            },
            {
              "a": "mcq",
              "q": "It ___ a book.",
              "options": [
                "is",
                "are",
                "am"
              ],
              "answer": 0,
              "why": "<b>it</b> مفرد → <b>is</b>."
            },
            {
              "a": "gap",
              "q": "I ___ fine, thank you.",
              "answer": [
                "am",
                "'m"
              ],
              "hint": "فعل to be مع I",
              "why": "مع <b>I</b> بنستخدم <b>am</b>: I am fine."
            },
            {
              "a": "gap",
              "q": "They ___ my friends.",
              "answer": [
                "are"
              ],
              "hint": "فعل to be مع they",
              "why": "مع <b>they</b> بنستخدم <b>are</b>."
            },
            {
              "a": "gap",
              "q": "___ morning! My name is Sara.",
              "answer": [
                "good"
              ],
              "hint": "أول كلمة في تحية الصبح",
              "why": "التحية الكاملة <b>Good morning</b>."
            },
            {
              "a": "gap",
              "q": "He ___ a teacher.",
              "answer": [
                "is"
              ],
              "hint": "فعل to be مع he",
              "why": "مع <b>he</b> بنستخدم <b>is</b>."
            },
            {
              "a": "gap",
              "q": "We ___ from Cairo.",
              "answer": [
                "are"
              ],
              "hint": "فعل to be مع we",
              "why": "مع <b>we</b> بنستخدم <b>are</b>."
            },
            {
              "a": "gap",
              "q": "___ you from Egypt?",
              "answer": [
                "are"
              ],
              "hint": "سؤال — الفعل بييجي الأول",
              "why": "السؤال بيبدأ بالفعل: <b>Are you from Egypt?</b>"
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «اسمي محمد.»",
              "words": [
                "My",
                "name",
                "is",
                "Mohamed"
              ],
              "answer": "My name is Mohamed",
              "why": "الترتيب: My + name + is + الاسم."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «أنا من مصر.»",
              "words": [
                "I",
                "am",
                "from",
                "Egypt"
              ],
              "answer": "I am from Egypt",
              "why": "الفاعل الأول، بعده الفعل، بعده المكان."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «هي طالبة.»",
              "words": [
                "She",
                "is",
                "a",
                "student"
              ],
              "answer": "She is a student",
              "why": "قبل الشغل المفرد بنحط <b>a</b>: a student."
            },
            {
              "a": "match",
              "q": "وصّل كل تحية بمعناها.",
              "pairs": [
                [
                  "Hello",
                  "أهلاً"
                ],
                [
                  "Good morning",
                  "صباح الخير"
                ],
                [
                  "Nice to meet you",
                  "تشرفنا"
                ],
                [
                  "Goodbye",
                  "مع السلامة"
                ]
              ],
              "why": "دي أشهر أربع تحيات في الدرس، وكل واحدة ليها وقتها."
            }
          ]
        }
      ]
    },
    "trackShort": "إنجليزي",
    "levelCode": "A1 · A1.1",
    "levelName": "البدايات — A1.1"
  }
};
