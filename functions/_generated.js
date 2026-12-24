// ملف مولّد آليًا من build.mjs — مينفعش يتعدّل بالإيد
export const V = "20261224y";
export const header = "  <header class=\"site-head\">\n    <div class=\"head-in\">\n      <a class=\"brand\" href=\"/\" aria-label=\"مِداد أكاديمي — الصفحة الرئيسية\">\n        <img src=\"/assets/midad-mark.svg?v=20261224y\" width=\"24\" height=\"42\" alt=\"مِداد أكاديمي\">\n        <span class=\"brand-txt\"><b>مِداد أكاديمي</b><small>MIDAD ACADEMY</small></span>\n      </a>\n\n      <nav class=\"head-nav\" aria-label=\"التنقل الرئيسي\">\n      <a href=\"/tracks\">المسارات</a>\n      <a href=\"/learn\">مساري</a>\n      <a href=\"/lessons\" aria-current=\"page\">الحصص</a>\n      <a href=\"/instructors\">المدربين</a>\n      <a href=\"/subscriptions\">الاشتراكات</a>\n      <a href=\"/contact\">تواصل</a>\n      </nav>\n\n      <div class=\"head-act\">\n        <!--AUTH_ACT--><a class=\"login-link\" href=\"/login\">تسجيل الدخول</a>\n        <a class=\"btn-cta\" href=\"/signup\">إنشاء حساب</a><!--/AUTH_ACT-->\n        <button class=\"menu-btn\" type=\"button\" aria-expanded=\"false\" aria-controls=\"mobileMenu\" data-menu-btn>\n          <span class=\"sr-only\">القائمة</span>\n          <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M4 7h16M4 12h16M4 17h16\"/></svg>\n        </button>\n      </div>\n    </div>\n\n    <div class=\"mobile-menu\" id=\"mobileMenu\" data-menu>\n      <nav aria-label=\"التنقل على الموبايل\">\n      <a href=\"/tracks\">المسارات</a>\n      <a href=\"/learn\">مساري</a>\n      <a href=\"/lessons\" aria-current=\"page\">الحصص</a>\n      <a href=\"/instructors\">المدربين</a>\n      <a href=\"/subscriptions\">الاشتراكات</a>\n      <a href=\"/contact\">تواصل</a>\n        <div class=\"mm-actions\">\n          <!--AUTH_MM--><a class=\"btn soft\" href=\"/login\">تسجيل الدخول</a>\n          <a class=\"btn primary\" href=\"/signup\">إنشاء حساب</a><!--/AUTH_MM-->\n        </div>\n      </nav>\n    </div>\n  </header>";
export const footer = "  <footer>\n    <div class=\"wrap\">\n      <div class=\"f-grid\">\n        <div class=\"f-brand\">\n          <a class=\"logo\" href=\"/\" aria-label=\"مِداد أكاديمي\">\n            <img class=\"logo-img\" src=\"/assets/midad-mark.svg?v=20261224y\" width=\"23\" height=\"42\" alt=\"مِداد أكاديمي\">\n            <span class=\"logo-txt\"><b>مِداد أكاديمي</b><span>SULY TECHNOLOGIES</span></span>\n          </a>\n          <p>مِداد أكاديمي تابعة لـ <span style=\"white-space:nowrap\">Suly Technologies</span>. تعلّم · إتقان · نجاح.</p>\n        </div>\n        <div class=\"f-col\">\n          <h5>المسارات</h5>\n          <a href=\"/tracks\">إنجليزي</a>\n        </div>\n        <div class=\"f-col\">\n          <h5>الأكاديمية</h5>\n          <a href=\"/\">عن الأكاديمية</a>\n          <a href=\"/instructors\">المدربين</a>\n          <a href=\"/contact\">إزاي تبدأ</a>\n        </div>\n        <div class=\"f-col\">\n          <h5>المساعدة</h5>\n          <a href=\"/tracks\">المسارات</a>\n          <a href=\"/lessons\">الحصص</a>\n          <a href=\"/contact\">تواصل معنا</a>\n        </div>\n      </div>\n      <div class=\"f-bottom\">\n        <span>© 2026 مِداد أكاديمي — <span style=\"white-space:nowrap\">Suly Technologies</span>. كل الحقوق محفوظة.</span>\n        <span><a href=\"/privacy\">سياسة الخصوصية</a> · <a href=\"/privacy-terms\">الشروط والأحكام</a> · مِداد أكاديمي — تعلّم · إتقان · نجاح</span>\n      </div>\n    </div>\n  </footer>";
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
          "lessons": [
            {
              "slug": "a1-2-numbers-time",
              "title": "الأرقام والوقت",
              "titleEn": "Numbers & Telling Time",
              "code": "A1.2 · الدرس ١",
              "kind": "درس مسجّل",
              "price": "بالاشتراك",
              "minutes": 22,
              "summary": "أول درس في A1.2: الأرقام من واحد لمية، وتسأل عن الساعة وتقول الوقت، وأيام الأسبوع.",
              "video": {
                "status": "pending",
                "url": "",
                "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
              },
              "goals": [
                "تعدّ من ١ لـ ٢٠ وتفهم العشرات والمئات",
                "تسأل «What time is it?» وتقول الوقت بالساعة والربع والنص",
                "تستخدم at مع الوقت و on مع اليوم",
                "تتكلم عن ميعاد: «عندي درس الساعة ٧»"
              ],
              "sections": [
                {
                  "h": "١) الأرقام من ١ لـ ٢٠",
                  "ar": "الأرقام أول حاجة محتاجها في أي لغة: السعر، الميعاد، رقم الموبايل. من ١ لـ ١٢ بنحفظهم زي ما هما، ومن ١٣ لـ ١٩ بناخد رقم الوحدات ونضيف <b>-teen</b> في الآخر، ما عدا <b>thirteen</b> و<b>fifteen</b> بنشيل حرف منهم.",
                  "table": {
                    "head": [
                      "الرقم",
                      "بالإنجليزي",
                      "النطق"
                    ],
                    "rows": [
                      [
                        "1",
                        "one",
                        "وَن"
                      ],
                      [
                        "2",
                        "two",
                        "تُو"
                      ],
                      [
                        "3",
                        "three",
                        "ثري"
                      ],
                      [
                        "4",
                        "four",
                        "فور"
                      ],
                      [
                        "5",
                        "five",
                        "فايف"
                      ],
                      [
                        "6",
                        "six",
                        "سِكس"
                      ],
                      [
                        "7",
                        "seven",
                        "سِفَن"
                      ],
                      [
                        "8",
                        "eight",
                        "إيت"
                      ],
                      [
                        "9",
                        "nine",
                        "ناين"
                      ],
                      [
                        "10",
                        "ten",
                        "تِن"
                      ]
                    ]
                  },
                  "tip": "خد بالك من الفرق في النطق بين <b>thirteen</b> (١٣) و<b>thirty</b> (٣٠): الأول آخره «ـتين» مشدد، والتاني آخره «ـتي»."
                },
                {
                  "h": "٢) العشرات والمئات",
                  "ar": "العشرات كلها بآخر <b>-ty</b>: twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety. وبعد المية بنقول <b>a hundred</b>، والأرقام المركبة بتتجمع بشرطة: <b>twenty-one</b> (٢١)، <b>forty-five</b> (٤٥).",
                  "en": [
                    {
                      "en": "I am twenty years old.",
                      "ar": "عندي عشرين سنة."
                    },
                    {
                      "en": "The book costs ninety-five pounds.",
                      "ar": "الكتاب بخمسة وتسعين جنيه."
                    },
                    {
                      "en": "There are sixty minutes in an hour.",
                      "ar": "في ستين دقيقة في الساعة."
                    },
                    {
                      "en": "My number is zero one two, three four five.",
                      "ar": "رقمي صفر واحد اتنين، تلاتة أربعة خمسة."
                    }
                  ],
                  "tip": "في أرقام التليفون بنقول كل رقم لوحده، و<b>0</b> بنسميها <b>zero</b> أو <b>oh</b>: «oh one oh…»."
                },
                {
                  "h": "٣) تسأل عن الساعة — What time is it?",
                  "ar": "السؤال الثابت: <b>What time is it?</b> أو <b>What's the time?</b> والرد بيبدأ بـ <b>It's…</b> الساعة بالظبط بنقول <b>It's seven o'clock</b>. والربع والنص والثلث بنستخدم <b>past</b> (بعد الساعة) و<b>to</b> (قبل الساعة الجاية).",
                  "table": {
                    "head": [
                      "الوقت",
                      "بالإنجليزي",
                      "المعنى"
                    ],
                    "rows": [
                      [
                        "7:00",
                        "It's seven o'clock",
                        "الساعة سبعة"
                      ],
                      [
                        "7:15",
                        "It's quarter past seven",
                        "سبعة وربع"
                      ],
                      [
                        "7:30",
                        "It's half past seven",
                        "سبعة ونص"
                      ],
                      [
                        "7:45",
                        "It's quarter to eight",
                        "تلاتة إلا ربع"
                      ],
                      [
                        "7:10",
                        "It's ten past seven",
                        "سبعة وعشرة"
                      ]
                    ]
                  },
                  "tip": "في الإنجليزي بنقول <b>quarter to eight</b> لـ ٧:٤٥ — يعني «ربع قبل التمانية». عكس العربي اللي بيعدّ للورا من الساعة الجاية."
                },
                {
                  "h": "٤) at للوقت و on لليوم",
                  "ar": "قاعدة صغيرة بتفرق كتير: <b>at</b> مع الساعة، <b>on</b> مع اليوم، <b>in</b> مع الجزء من اليوم (الصبح/بالليل) والشهر.",
                  "en": [
                    {
                      "en": "The lesson starts at seven o’clock.",
                      "ar": "الدرس يبدأ الساعة سبعة."
                    },
                    {
                      "en": "I have English on Monday.",
                      "ar": "عندي إنجليزي يوم الاتنين."
                    },
                    {
                      "en": "I study in the morning.",
                      "ar": "بذاكر الصبح."
                    },
                    {
                      "en": "See you at half past six.",
                      "ar": "أشوفك ستة ونص."
                    }
                  ],
                  "tip": "بنقول <b>at night</b> مش <b>in the night</b>، لكن <b>in the morning</b> و<b>in the afternoon</b> و<b>in the evening</b>."
                },
                {
                  "h": "٥) أيام الأسبوع",
                  "ar": "أيام الأسبوع بتبدأ بحرف كابيتال دايمًا في الإنجليزي: <b>Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday</b>. والويك إند = <b>Saturday</b> و<b>Sunday</b>.",
                  "en": [
                    {
                      "en": "Today is Wednesday.",
                      "ar": "النهاردة الأربع."
                    },
                    {
                      "en": "The exam is on Sunday morning.",
                      "ar": "الامتحان يوم الحد الصبح."
                    },
                    {
                      "en": "I am free on Friday.",
                      "ar": "أنا فاضي يوم الجمعة."
                    },
                    {
                      "en": "The week has seven days.",
                      "ar": "الأسبوع فيه سبعة أيام."
                    }
                  ],
                  "tip": "خد بالك من نطق <b>Wednesday</b> — بنقولها «وِنزدي» والـ d الوسطانية مش بتتنطق."
                }
              ],
              "vocab": [
                {
                  "en": "one",
                  "ar": "واحد",
                  "say": "وَن"
                },
                {
                  "en": "two",
                  "ar": "اتنين",
                  "say": "تُو"
                },
                {
                  "en": "three",
                  "ar": "تلاتة",
                  "say": "ثري"
                },
                {
                  "en": "ten",
                  "ar": "عشرة",
                  "say": "تِن"
                },
                {
                  "en": "twenty",
                  "ar": "عشرين",
                  "say": "توِنتي"
                },
                {
                  "en": "hundred",
                  "ar": "مية",
                  "say": "هَندرِد"
                },
                {
                  "en": "hour",
                  "ar": "ساعة (مدة)",
                  "say": "آوَر"
                },
                {
                  "en": "minute",
                  "ar": "دقيقة",
                  "say": "مِنِت"
                },
                {
                  "en": "o'clock",
                  "ar": "بالظبط (مع الساعة)",
                  "say": "أوكلاك"
                },
                {
                  "en": "quarter past",
                  "ar": "وربع",
                  "say": "كوَارتَر باست"
                },
                {
                  "en": "half past",
                  "ar": "ونص",
                  "say": "هاف باست"
                },
                {
                  "en": "quarter to",
                  "ar": "إلا ربع",
                  "say": "كوَارتَر تُو"
                },
                {
                  "en": "What time is it?",
                  "ar": "الساعة كام؟",
                  "say": "وات تايم إز إت"
                },
                {
                  "en": "Monday",
                  "ar": "الاتنين",
                  "say": "مَندي"
                },
                {
                  "en": "Wednesday",
                  "ar": "الأربع",
                  "say": "وِنزدي"
                },
                {
                  "en": "week",
                  "ar": "أسبوع",
                  "say": "وِيك"
                }
              ],
              "exercises": [
                {
                  "a": "mcq",
                  "q": "There are ___ minutes in an hour.",
                  "options": [
                    "sixty",
                    "sixteen",
                    "six"
                  ],
                  "answer": 0,
                  "why": "<b>sixty</b> = ٦٠. <b>sixteen</b> = ١٦، و<b>six</b> = ٦."
                },
                {
                  "a": "mcq",
                  "q": "It's 7:15. It's ___ past seven.",
                  "options": [
                    "half",
                    "quarter",
                    "ten"
                  ],
                  "answer": 1,
                  "why": "الربع = <b>quarter</b>. النص = <b>half</b>."
                },
                {
                  "a": "mcq",
                  "q": "It's 7:30. It's ___ seven.",
                  "options": [
                    "half past",
                    "quarter to",
                    "quarter past"
                  ],
                  "answer": 0,
                  "why": "٧:٣٠ = <b>half past seven</b>."
                },
                {
                  "a": "mcq",
                  "q": "The lesson starts ___ seven o’clock.",
                  "options": [
                    "on",
                    "in",
                    "at"
                  ],
                  "answer": 2,
                  "why": "مع الساعة بنستخدم <b>at</b>."
                },
                {
                  "a": "mcq",
                  "q": "I have English ___ Monday.",
                  "options": [
                    "at",
                    "on",
                    "in"
                  ],
                  "answer": 1,
                  "why": "مع اليوم بنستخدم <b>on</b>: on Monday."
                },
                {
                  "a": "mcq",
                  "q": "Twenty + one = ___",
                  "options": [
                    "twenty-one",
                    "twelve",
                    "twenty-ten"
                  ],
                  "answer": 0,
                  "why": "٢١ = <b>twenty-one</b>، وبنكتبها بشرطة."
                },
                {
                  "a": "gap",
                  "q": "It’s 7:45. It’s quarter ___ eight.",
                  "answer": [
                    "to"
                  ],
                  "hint": "إلا ربع",
                  "why": "٧:٤٥ = <b>quarter to eight</b> — ربع قبل التمانية."
                },
                {
                  "a": "gap",
                  "q": "There are seven days in a ___.",
                  "answer": [
                    "week"
                  ],
                  "hint": "أسبوع",
                  "why": "<b>week</b> = أسبوع."
                },
                {
                  "a": "gap",
                  "q": "I study in the ___ . (الصبح)",
                  "answer": [
                    "morning"
                  ],
                  "hint": "الصبح",
                  "why": "<b>in the morning</b> — الجزء من اليوم بياخد in."
                },
                {
                  "a": "gap",
                  "q": "Ten, eleven, twelve, ___, fourteen.",
                  "answer": [
                    "thirteen"
                  ],
                  "hint": "١٣",
                  "why": "<b>thirteen</b> = ١٣، وآخرها -teen."
                },
                {
                  "a": "gap",
                  "q": "What ___ is it? — It’s six o’clock.",
                  "answer": [
                    "time"
                  ],
                  "hint": "السؤال عن الساعة",
                  "why": "السؤال الثابت: <b>What time is it?</b>"
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «الساعة سبعة بالظبط.»",
                  "words": [
                    "It's",
                    "seven",
                    "o'clock"
                  ],
                  "answer": "It's seven o'clock",
                  "why": "الرد بيبدأ بـ It’s + الرقم + o’clock."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «عندي إنجليزي يوم الاتنين.»",
                  "words": [
                    "I",
                    "have",
                    "English",
                    "on",
                    "Monday"
                  ],
                  "answer": "I have English on Monday",
                  "why": "الفاعل + الفعل + المفعول + on + اليوم."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «الدرس يبدأ الساعة تمانية.»",
                  "words": [
                    "The",
                    "lesson",
                    "starts",
                    "at",
                    "eight"
                  ],
                  "answer": "The lesson starts at eight",
                  "why": "at + الساعة في آخر الجملة."
                },
                {
                  "a": "match",
                  "q": "وصّل كل رقم بالكلمة الصح.",
                  "pairs": [
                    [
                      "30",
                      "thirty"
                    ],
                    [
                      "13",
                      "thirteen"
                    ],
                    [
                      "100",
                      "a hundred"
                    ],
                    [
                      "45",
                      "forty-five"
                    ]
                  ],
                  "why": "العشرات بآخر -ty، والمراهقين (١٣–١٩) بآخر -teen."
                }
              ]
            },
            {
              "slug": "a1-2-food-drink",
              "title": "الأكل والشرب",
              "titleEn": "Food & Drink",
              "code": "A1.2 · الدرس ٢",
              "kind": "درس مسجّل",
              "price": "بالاشتراك",
              "minutes": 22,
              "summary": "تطلب أكل وشرب، تقول بتحب إيه ومبتحبش إيه، وتسأل عن السعر والحساب في مطعم.",
              "video": {
                "status": "pending",
                "url": "",
                "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
              },
              "goals": [
                "تسمّي الأكل والشرب الأساسي وتعرف a / an / some",
                "تطلب في مطعم: I’d like… / Can I have…?",
                "تسأل عن السعر والحساب",
                "تقول بتحب إيه ومبتحبش إيه"
              ],
              "sections": [
                {
                  "h": "١) أكل وشرب أساسي",
                  "ar": "الدرس ده بيبني كلمات بتحتاجها كل يوم. الأكل اللي بيتعدّ (مفرد) بياخد <b>a / an</b>، واللي مبيتعدّش (مية، رز، عيش) بياخد <b>some</b> أو من غيره خالص.",
                  "table": {
                    "head": [
                      "الكلمة",
                      "المعنى",
                      "النطق"
                    ],
                    "rows": [
                      [
                        "bread",
                        "عيش",
                        "برِد"
                      ],
                      [
                        "rice",
                        "رز",
                        "رايس"
                      ],
                      [
                        "chicken",
                        "فراخ",
                        "تشِكِن"
                      ],
                      [
                        "fish",
                        "سمك",
                        "فِش"
                      ],
                      [
                        "water",
                        "ميّة",
                        "ووتَر"
                      ],
                      [
                        "tea",
                        "شاي",
                        "تي"
                      ],
                      [
                        "coffee",
                        "قهوة",
                        "كوفي"
                      ],
                      [
                        "milk",
                        "لبن",
                        "مِلك"
                      ]
                    ]
                  },
                  "tip": "<b>bread</b> و<b>rice</b> و<b>water</b> مش بنعدّهم: بنقول <b>some bread</b>، مش <b>a bread</b>."
                },
                {
                  "h": "٢) أطلب أكل — I’d like / Can I have",
                  "ar": "في المطعم أو الكافيه أسلوب الطلب المهذّب: <b>I’d like…</b> (اختصار I would like) أو <b>Can I have…?</b> بعدهم الطلب مباشرة من غير «أنا عايز» الحرفية.",
                  "en": [
                    {
                      "en": "I’d like a cup of tea, please.",
                      "ar": "عايز كوباية شاي، لو سمحت."
                    },
                    {
                      "en": "Can I have the chicken, please?",
                      "ar": "ممكن الفراخ، لو سمحت؟"
                    },
                    {
                      "en": "I’d like some water.",
                      "ar": "عايز شوية ميّة."
                    },
                    {
                      "en": "A bottle of water, please.",
                      "ar": "إزازة ميّة، لو سمحت."
                    }
                  ],
                  "tip": "كلمة <b>please</b> مش رفاهية في الإنجليزي — من غيرها الطلب بيبان أمر. وحطها في آخر الطلب."
                },
                {
                  "h": "٣) الكمية: a cup of / a glass of / a bottle of",
                  "ar": "عشان تقول كمية محتاجة كلمة الكمية + <b>of</b>: <b>a cup of tea</b> (كوباية شاي)، <b>a glass of water</b> (كوباية ميّة)، <b>a bottle of water</b> (إزازة)، <b>a plate of rice</b> (طبق رز).",
                  "en": [
                    {
                      "en": "Two cups of coffee, please.",
                      "ar": "اتنين قهوة، لو سمحت."
                    },
                    {
                      "en": "A glass of water, please.",
                      "ar": "كوباية ميّة، لو سمحت."
                    },
                    {
                      "en": "I’d like a plate of rice and some fish.",
                      "ar": "عايز طبق رز وشوية سمك."
                    },
                    {
                      "en": "How much is a cup of tea?",
                      "ar": "كوباية الشاي بكام؟"
                    }
                  ],
                  "tip": "<b>cup</b> للشاي والقهوة، و<b>glass</b> للميّة والعصير، و<b>bottle</b> للإزازة المقفولة."
                },
                {
                  "h": "٤) السعر والحساب",
                  "ar": "السؤال عن السعر: <b>How much is it?</b> (بكام؟) أو <b>How much are they?</b> (بكام هما؟). والحساب في الآخر: <b>Can I have the bill, please?</b>",
                  "en": [
                    {
                      "en": "How much is it? — It’s fifty pounds.",
                      "ar": "بكام؟ — بخمسين جنيه."
                    },
                    {
                      "en": "That’s too expensive.",
                      "ar": "ده غالي أوي."
                    },
                    {
                      "en": "Can I have the bill, please?",
                      "ar": "ممكن الحساب، لو سمحت؟"
                    },
                    {
                      "en": "Here you are. — Thank you.",
                      "ar": "اتفضل. — شكراً."
                    }
                  ],
                  "tip": "في إنجلترا وأمريكا الحساب اسمه <b>bill</b> (أو <b>check</b> في أمريكا)، و<b>receipt</b> هي الفاتورة اللي بتاخدها بعد الدفع."
                },
                {
                  "h": "٥) بحب ومبحبش",
                  "ar": "عشان تقول رأيك في أكل: <b>I like…</b> / <b>I don’t like…</b> / <b>I love…</b>. ولو بتسأل حد: <b>Do you like…?</b> والرد <b>Yes, I do</b> أو <b>No, I don’t</b>.",
                  "en": [
                    {
                      "en": "I like tea, but I don’t like coffee.",
                      "ar": "بحب الشاي، بس مببحبش القهوة."
                    },
                    {
                      "en": "Do you like fish? — Yes, I do.",
                      "ar": "بتحب السمك؟ — أيوه."
                    },
                    {
                      "en": "I love chicken with rice.",
                      "ar": "بحب الفراخ بالرز أوي."
                    },
                    {
                      "en": "I don’t eat meat.",
                      "ar": "مبكلش لحمة."
                    }
                  ],
                  "tip": "بعد <b>like / love / don’t like</b> بنحط اسم أو فعل + <b>-ing</b>: <b>I like cooking</b> (بحب الطبخ)."
                }
              ],
              "vocab": [
                {
                  "en": "bread",
                  "ar": "عيش",
                  "say": "برِد"
                },
                {
                  "en": "rice",
                  "ar": "رز",
                  "say": "رايس"
                },
                {
                  "en": "chicken",
                  "ar": "فراخ",
                  "say": "تشِكِن"
                },
                {
                  "en": "fish",
                  "ar": "سمك",
                  "say": "فِش"
                },
                {
                  "en": "water",
                  "ar": "ميّة",
                  "say": "ووتَر"
                },
                {
                  "en": "tea",
                  "ar": "شاي",
                  "say": "تي"
                },
                {
                  "en": "coffee",
                  "ar": "قهوة",
                  "say": "كوفي"
                },
                {
                  "en": "milk",
                  "ar": "لبن",
                  "say": "مِلك"
                },
                {
                  "en": "a cup of",
                  "ar": "كوباية",
                  "say": "أ كَب أوف"
                },
                {
                  "en": "a bottle of",
                  "ar": "إزازة",
                  "say": "أ بوتِل أوف"
                },
                {
                  "en": "I'd like",
                  "ar": "عايز (بأدب)",
                  "say": "آيد لايك"
                },
                {
                  "en": "How much is it?",
                  "ar": "بكام؟",
                  "say": "هاو مَتش إز إت"
                },
                {
                  "en": "the bill",
                  "ar": "الحساب",
                  "say": "ذَ بِل"
                },
                {
                  "en": "breakfast",
                  "ar": "فطار",
                  "say": "بريكفَست"
                },
                {
                  "en": "lunch",
                  "ar": "غدا",
                  "say": "لَنش"
                },
                {
                  "en": "dinner",
                  "ar": "عشا",
                  "say": "دِنَر"
                }
              ],
              "exercises": [
                {
                  "a": "mcq",
                  "q": "I’d like ___ cup of tea, please.",
                  "options": [
                    "a",
                    "some",
                    "an"
                  ],
                  "answer": 0,
                  "why": "<b>cup</b> اسم بيتعدّ ومفرد → <b>a cup of tea</b>."
                },
                {
                  "a": "mcq",
                  "q": "Can I have ___ water, please?",
                  "options": [
                    "a",
                    "an",
                    "some"
                  ],
                  "answer": 2,
                  "why": "<b>water</b> مبيتعدّش → <b>some water</b>."
                },
                {
                  "a": "mcq",
                  "q": "___ much is a glass of juice?",
                  "options": [
                    "How",
                    "What",
                    "Where"
                  ],
                  "answer": 0,
                  "why": "السؤال عن السعر: <b>How much is…?</b>"
                },
                {
                  "a": "mcq",
                  "q": "Can I have the ___, please? (الحساب)",
                  "options": [
                    "bill",
                    "bread",
                    "milk"
                  ],
                  "answer": 0,
                  "why": "الحساب = <b>the bill</b>."
                },
                {
                  "a": "mcq",
                  "q": "I ___ like coffee. (مببحبش)",
                  "options": [
                    "do",
                    "don’t",
                    "not"
                  ],
                  "answer": 1,
                  "why": "النفي: <b>I don’t like coffee</b>."
                },
                {
                  "a": "mcq",
                  "q": "We eat ___ in the morning.",
                  "options": [
                    "dinner",
                    "breakfast",
                    "lunch"
                  ],
                  "answer": 1,
                  "why": "فطار الصبح = <b>breakfast</b>."
                },
                {
                  "a": "mcq",
                  "q": "Two ___ of coffee, please.",
                  "options": [
                    "cup",
                    "cups",
                    "a cup"
                  ],
                  "answer": 1,
                  "why": "بعد الرقم الجمع بياخد s: <b>two cups</b>."
                },
                {
                  "a": "gap",
                  "q": "I’d like a ___ of water. (إزازة)",
                  "answer": [
                    "bottle"
                  ],
                  "hint": "إزازة",
                  "why": "<b>a bottle of water</b>."
                },
                {
                  "a": "gap",
                  "q": "How ___ is it? — It’s thirty pounds.",
                  "answer": [
                    "much"
                  ],
                  "hint": "السؤال عن السعر",
                  "why": "<b>How much</b> للسعر، و<b>how many</b> للعدد."
                },
                {
                  "a": "gap",
                  "q": "I don’t like ___. (قهوة)",
                  "answer": [
                    "coffee"
                  ],
                  "hint": "قهوة",
                  "why": "<b>coffee</b> = قهوة."
                },
                {
                  "a": "gap",
                  "q": "Do you ___ fish? — Yes, I do.",
                  "answer": [
                    "like"
                  ],
                  "hint": "بتحب",
                  "why": "السؤال: <b>Do you like…?</b>"
                },
                {
                  "a": "gap",
                  "q": "We have ___ at eight in the evening. (عشا)",
                  "answer": [
                    "dinner"
                  ],
                  "hint": "عشا",
                  "why": "<b>dinner</b> = عشا."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «عايز كوباية شاي، لو سمحت.»",
                  "words": [
                    "I'd",
                    "like",
                    "a",
                    "cup",
                    "of",
                    "tea",
                    "please"
                  ],
                  "answer": "I'd like a cup of tea please",
                  "why": "I’d like + الكمية + اللي عايزه + please."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «ممكن الحساب، لو سمحت؟»",
                  "words": [
                    "Can",
                    "I",
                    "have",
                    "the",
                    "bill",
                    "please"
                  ],
                  "answer": "Can I have the bill please",
                  "why": "الطلب المهذّب: Can I have + الحاجة + please."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «بحب الشاي، بس مببحبش القهوة.»",
                  "words": [
                    "I",
                    "like",
                    "tea",
                    "but",
                    "I",
                    "don't",
                    "like",
                    "coffee"
                  ],
                  "answer": "I like tea but I don't like coffee",
                  "why": "but بتربط الجملتين، وبعدها النفي بـ don’t."
                },
                {
                  "a": "match",
                  "q": "وصّل كل كلمة بمعناها.",
                  "pairs": [
                    [
                      "breakfast",
                      "فطار"
                    ],
                    [
                      "lunch",
                      "غدا"
                    ],
                    [
                      "dinner",
                      "عشا"
                    ],
                    [
                      "bill",
                      "الحساب"
                    ]
                  ],
                  "why": "تلات وجبات + الحساب — كلهم بيتكرروا في أي مطعم."
                }
              ]
            },
            {
              "slug": "a1-2-daily-routine",
              "title": "الروتين اليومي",
              "titleEn": "Daily Routine",
              "code": "A1.2 · الدرس ٣",
              "kind": "درس مسجّل",
              "price": "بالاشتراك",
              "minutes": 24,
              "summary": "آخر درس في A1.2: تحكي يومك من الصحيان للنوم، وتستخدم المضارع البسيط وظروف التكرار.",
              "video": {
                "status": "pending",
                "url": "",
                "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
              },
              "goals": [
                "تحكي يومك بعشر جمل متصلة",
                "تصرّف المضارع البسيط مع I / you / we / they و he / she / it",
                "تستخدم always / usually / sometimes / never في مكانها الصح",
                "تفرّق بين at / in / on في اليوم"
              ],
              "sections": [
                {
                  "h": "١) أفعال اليوم",
                  "ar": "الروتين اليومي بيتحكي بأفعال قصيرة متكررة. الفعل مع <b>I</b> بييجي زي ما هو، من غير أي إضافة.",
                  "table": {
                    "head": [
                      "الفعل",
                      "المعنى",
                      "النطق"
                    ],
                    "rows": [
                      [
                        "wake up",
                        "أصحى",
                        "وِيك أب"
                      ],
                      [
                        "get up",
                        "أقوم من السرير",
                        "جِت أب"
                      ],
                      [
                        "brush my teeth",
                        "أغسل سناني",
                        "برَش ماي ثيث"
                      ],
                      [
                        "have breakfast",
                        "أفطر",
                        "هاف بريكفَست"
                      ],
                      [
                        "go to work",
                        "أروح الشغل",
                        "جو تُو وِرك"
                      ],
                      [
                        "come home",
                        "أرجع البيت",
                        "كَم هوم"
                      ],
                      [
                        "study",
                        "أذاكر",
                        "ستَدي"
                      ],
                      [
                        "go to bed",
                        "أنام",
                        "جو تُو بِد"
                      ]
                    ]
                  },
                  "tip": "<b>wake up</b> = تصحى (تفتح عينك)، و<b>get up</b> = تقوم من السرير. ممكن تصحى وتفضل نايم تاني!"
                },
                {
                  "h": "٢) المضارع البسيط — he / she / it بياخدوا s",
                  "ar": "أهم قاعدة في الدرس: مع <b>I / you / we / they</b> الفعل زي ما هو، ومع <b>he / she / it</b> بنزوّد <b>s</b> في الآخر. الفعل <b>have</b> بيبقى <b>has</b>.",
                  "table": {
                    "head": [
                      "الضمير",
                      "الفعل",
                      "مثال"
                    ],
                    "rows": [
                      [
                        "I",
                        "wake up",
                        "I wake up at seven."
                      ],
                      [
                        "you / we / they",
                        "wake up",
                        "They wake up early."
                      ],
                      [
                        "he / she / it",
                        "wakes up",
                        "She wakes up at six."
                      ],
                      [
                        "he / she / it",
                        "has",
                        "He has breakfast at eight."
                      ]
                    ]
                  },
                  "tip": "لو الفعل آخره <b>o, s, sh, ch, x</b> بنزوّد <b>es</b>: <b>go → goes</b>، <b>watch → watches</b>."
                },
                {
                  "h": "٣) ظروف التكرار",
                  "ar": "عشان تقول الفعل بيتكرر قد إيه: <b>always</b> (دايمًا)، <b>usually</b> (عادة)، <b>sometimes</b> (أحيانًا)، <b>never</b> (أبدًا). مكانها <b>قبل الفعل</b> الأساسي وبعد فعل to be.",
                  "en": [
                    {
                      "en": "I always have breakfast at eight.",
                      "ar": "أنا دايمًا بفطر الساعة تمانية."
                    },
                    {
                      "en": "She usually studies in the evening.",
                      "ar": "هي عادة بتذاكر بالليل."
                    },
                    {
                      "en": "We sometimes watch TV after dinner.",
                      "ar": "أحيانًا بنتفرج على التليفزيون بعد العشا."
                    },
                    {
                      "en": "I never go to bed late.",
                      "ar": "أنا عمري ما بنام متأخر."
                    }
                  ],
                  "tip": "<b>never</b> بتخلي الجملة منفية لوحدها — متقولش <b>I don’t never</b>."
                },
                {
                  "h": "٤) at / in / on في اليوم",
                  "ar": "الساعة بـ <b>at</b>، والجزء من اليوم بـ <b>in</b>، واليوم بـ <b>on</b>. الجملة النموذجية: <b>I wake up at seven in the morning.</b>",
                  "en": [
                    {
                      "en": "I get up at six thirty.",
                      "ar": "بقوم ستة ونص."
                    },
                    {
                      "en": "I study in the evening.",
                      "ar": "بذاكر بالليل."
                    },
                    {
                      "en": "I don’t work on Friday.",
                      "ar": "مبشتغلش يوم الجمعة."
                    },
                    {
                      "en": "He goes to bed at eleven at night.",
                      "ar": "هو بينام الساعة حداشر بالليل."
                    }
                  ],
                  "tip": "الترتيب في الجملة: الفاعل + ظرف التكرار + الفعل + الوقت + المكان."
                },
                {
                  "h": "٥) نموذج: يومي",
                  "ar": "لو حبيت تحكي يومك، اربط الجمل بأدوات الربط: <b>then</b> (بعدين)، <b>after that</b> (بعد كده)، <b>and</b> (و). متحكيش كل جملة لوحدها — الوصل هو اللي بيخلي الكلام طبيعي.",
                  "en": [
                    {
                      "en": "I wake up at seven. Then I brush my teeth.",
                      "ar": "بصحى سبعة، وبعدين بغسل سناني."
                    },
                    {
                      "en": "I have breakfast and go to work.",
                      "ar": "بفطر وأروح الشغل."
                    },
                    {
                      "en": "After that, I come home and study.",
                      "ar": "بعد كده برجع البيت وأذاكر."
                    },
                    {
                      "en": "I usually go to bed at eleven.",
                      "ar": "عادة بنام الساعة حداشر."
                    }
                  ],
                  "tip": "لو عايز تحكي عن حد تاني (he / she) متنساش الـ s: <b>She wakes up at six. She has breakfast. She goes to work.</b>"
                }
              ],
              "vocab": [
                {
                  "en": "wake up",
                  "ar": "أصحى",
                  "say": "وِيك أب"
                },
                {
                  "en": "get up",
                  "ar": "أقوم من السرير",
                  "say": "جِت أب"
                },
                {
                  "en": "brush my teeth",
                  "ar": "أغسل سناني",
                  "say": "برَش ماي ثيث"
                },
                {
                  "en": "have breakfast",
                  "ar": "أفطر",
                  "say": "هاف بريكفَست"
                },
                {
                  "en": "go to work",
                  "ar": "أروح الشغل",
                  "say": "جو تُو وِرك"
                },
                {
                  "en": "come home",
                  "ar": "أرجع البيت",
                  "say": "كَم هوم"
                },
                {
                  "en": "study",
                  "ar": "أذاكر",
                  "say": "ستَدي"
                },
                {
                  "en": "watch TV",
                  "ar": "أتفرج على التليفزيون",
                  "say": "واتش تيفي"
                },
                {
                  "en": "go to bed",
                  "ar": "أنام",
                  "say": "جو تُو بِد"
                },
                {
                  "en": "always",
                  "ar": "دايمًا",
                  "say": "ألوِيز"
                },
                {
                  "en": "usually",
                  "ar": "عادة",
                  "say": "يوجُوالي"
                },
                {
                  "en": "sometimes",
                  "ar": "أحيانًا",
                  "say": "سَمتايمز"
                },
                {
                  "en": "never",
                  "ar": "أبدًا",
                  "say": "نِفَر"
                },
                {
                  "en": "early",
                  "ar": "مبكر",
                  "say": "إيرلي"
                },
                {
                  "en": "late",
                  "ar": "متأخر",
                  "say": "لِيت"
                },
                {
                  "en": "then",
                  "ar": "بعدين",
                  "say": "ذِن"
                }
              ],
              "exercises": [
                {
                  "a": "mcq",
                  "q": "She ___ up at six every day.",
                  "options": [
                    "wake",
                    "wakes",
                    "waking"
                  ],
                  "answer": 1,
                  "why": "مع <b>she</b> بنزوّد s: <b>she wakes up</b>."
                },
                {
                  "a": "mcq",
                  "q": "He ___ breakfast at eight.",
                  "options": [
                    "have",
                    "has",
                    "haves"
                  ],
                  "answer": 1,
                  "why": "<b>have</b> مع he / she / it بتبقى <b>has</b>."
                },
                {
                  "a": "mcq",
                  "q": "I ___ go to bed late. (أبدًا)",
                  "options": [
                    "always",
                    "never",
                    "sometimes"
                  ],
                  "answer": 1,
                  "why": "<b>never</b> = أبدًا، وبتحل محل النفي."
                },
                {
                  "a": "mcq",
                  "q": "I wake up ___ seven.",
                  "options": [
                    "on",
                    "in",
                    "at"
                  ],
                  "answer": 2,
                  "why": "الساعة بـ <b>at</b>."
                },
                {
                  "a": "mcq",
                  "q": "I study ___ the evening.",
                  "options": [
                    "at",
                    "in",
                    "on"
                  ],
                  "answer": 1,
                  "why": "الجزء من اليوم بـ <b>in</b>: in the evening."
                },
                {
                  "a": "mcq",
                  "q": "They ___ to work by bus.",
                  "options": [
                    "go",
                    "goes",
                    "going"
                  ],
                  "answer": 0,
                  "why": "مع <b>they</b> الفعل من غير s: <b>go</b>."
                },
                {
                  "a": "mcq",
                  "q": "I brush ___ teeth after breakfast.",
                  "options": [
                    "my",
                    "me",
                    "I"
                  ],
                  "answer": 0,
                  "why": "الملكية: <b>my teeth</b>."
                },
                {
                  "a": "gap",
                  "q": "He ___ up at seven. (يصحي)",
                  "answer": [
                    "wakes"
                  ],
                  "hint": "مع he",
                  "why": "مع <b>he</b>: <b>wakes up</b>."
                },
                {
                  "a": "gap",
                  "q": "I ___ have breakfast at eight. (دايمًا)",
                  "answer": [
                    "always"
                  ],
                  "hint": "دايمًا",
                  "why": "<b>always</b> مكانها قبل الفعل الأساسي."
                },
                {
                  "a": "gap",
                  "q": "We come ___ after work. (البيت)",
                  "answer": [
                    "home"
                  ],
                  "hint": "البيت",
                  "why": "<b>come home</b> — من غير to."
                },
                {
                  "a": "gap",
                  "q": "I go to ___ at eleven at night.",
                  "answer": [
                    "bed"
                  ],
                  "hint": "أنام",
                  "why": "<b>go to bed</b> = أنام."
                },
                {
                  "a": "gap",
                  "q": "She ___ TV after dinner. (بتتفرج)",
                  "answer": [
                    "watches"
                  ],
                  "hint": "watch + es",
                  "why": "مع she: <b>watches</b> — بنزوّد es بعد ch."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «بقوم الساعة ستة ونص.»",
                  "words": [
                    "I",
                    "get",
                    "up",
                    "at",
                    "six",
                    "thirty"
                  ],
                  "answer": "I get up at six thirty",
                  "why": "الفاعل + الفعل + at + الوقت."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «هي عادة بتذاكر بالليل.»",
                  "words": [
                    "She",
                    "usually",
                    "studies",
                    "in",
                    "the",
                    "evening"
                  ],
                  "answer": "She usually studies in the evening",
                  "why": "ظرف التكرار بعد الفاعل وقبل الفعل."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «بعد كده برجع البيت وأذاكر.»",
                  "words": [
                    "After",
                    "that",
                    "I",
                    "come",
                    "home",
                    "and",
                    "study"
                  ],
                  "answer": "After that I come home and study",
                  "why": "After that بتربط الجملتين."
                },
                {
                  "a": "match",
                  "q": "وصّل كل فعل بمعناه.",
                  "pairs": [
                    [
                      "wake up",
                      "أصحى"
                    ],
                    [
                      "get up",
                      "أقوم من السرير"
                    ],
                    [
                      "go to bed",
                      "أنام"
                    ],
                    [
                      "come home",
                      "أرجع البيت"
                    ]
                  ],
                  "why": "أربع أفعال أساسية في أي روتين يومي."
                }
              ]
            }
          ]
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
  },
  "a1-2-numbers-time": {
    "slug": "a1-2-numbers-time",
    "title": "الأرقام والوقت",
    "titleEn": "Numbers & Telling Time",
    "code": "A1.2 · الدرس ١",
    "kind": "درس مسجّل",
    "price": "بالاشتراك",
    "minutes": 22,
    "summary": "أول درس في A1.2: الأرقام من واحد لمية، وتسأل عن الساعة وتقول الوقت، وأيام الأسبوع.",
    "video": {
      "status": "pending",
      "url": "",
      "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
    },
    "goals": [
      "تعدّ من ١ لـ ٢٠ وتفهم العشرات والمئات",
      "تسأل «What time is it?» وتقول الوقت بالساعة والربع والنص",
      "تستخدم at مع الوقت و on مع اليوم",
      "تتكلم عن ميعاد: «عندي درس الساعة ٧»"
    ],
    "sections": [
      {
        "h": "١) الأرقام من ١ لـ ٢٠",
        "ar": "الأرقام أول حاجة محتاجها في أي لغة: السعر، الميعاد، رقم الموبايل. من ١ لـ ١٢ بنحفظهم زي ما هما، ومن ١٣ لـ ١٩ بناخد رقم الوحدات ونضيف <b>-teen</b> في الآخر، ما عدا <b>thirteen</b> و<b>fifteen</b> بنشيل حرف منهم.",
        "table": {
          "head": [
            "الرقم",
            "بالإنجليزي",
            "النطق"
          ],
          "rows": [
            [
              "1",
              "one",
              "وَن"
            ],
            [
              "2",
              "two",
              "تُو"
            ],
            [
              "3",
              "three",
              "ثري"
            ],
            [
              "4",
              "four",
              "فور"
            ],
            [
              "5",
              "five",
              "فايف"
            ],
            [
              "6",
              "six",
              "سِكس"
            ],
            [
              "7",
              "seven",
              "سِفَن"
            ],
            [
              "8",
              "eight",
              "إيت"
            ],
            [
              "9",
              "nine",
              "ناين"
            ],
            [
              "10",
              "ten",
              "تِن"
            ]
          ]
        },
        "tip": "خد بالك من الفرق في النطق بين <b>thirteen</b> (١٣) و<b>thirty</b> (٣٠): الأول آخره «ـتين» مشدد، والتاني آخره «ـتي»."
      },
      {
        "h": "٢) العشرات والمئات",
        "ar": "العشرات كلها بآخر <b>-ty</b>: twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety. وبعد المية بنقول <b>a hundred</b>، والأرقام المركبة بتتجمع بشرطة: <b>twenty-one</b> (٢١)، <b>forty-five</b> (٤٥).",
        "en": [
          {
            "en": "I am twenty years old.",
            "ar": "عندي عشرين سنة."
          },
          {
            "en": "The book costs ninety-five pounds.",
            "ar": "الكتاب بخمسة وتسعين جنيه."
          },
          {
            "en": "There are sixty minutes in an hour.",
            "ar": "في ستين دقيقة في الساعة."
          },
          {
            "en": "My number is zero one two, three four five.",
            "ar": "رقمي صفر واحد اتنين، تلاتة أربعة خمسة."
          }
        ],
        "tip": "في أرقام التليفون بنقول كل رقم لوحده، و<b>0</b> بنسميها <b>zero</b> أو <b>oh</b>: «oh one oh…»."
      },
      {
        "h": "٣) تسأل عن الساعة — What time is it?",
        "ar": "السؤال الثابت: <b>What time is it?</b> أو <b>What's the time?</b> والرد بيبدأ بـ <b>It's…</b> الساعة بالظبط بنقول <b>It's seven o'clock</b>. والربع والنص والثلث بنستخدم <b>past</b> (بعد الساعة) و<b>to</b> (قبل الساعة الجاية).",
        "table": {
          "head": [
            "الوقت",
            "بالإنجليزي",
            "المعنى"
          ],
          "rows": [
            [
              "7:00",
              "It's seven o'clock",
              "الساعة سبعة"
            ],
            [
              "7:15",
              "It's quarter past seven",
              "سبعة وربع"
            ],
            [
              "7:30",
              "It's half past seven",
              "سبعة ونص"
            ],
            [
              "7:45",
              "It's quarter to eight",
              "تلاتة إلا ربع"
            ],
            [
              "7:10",
              "It's ten past seven",
              "سبعة وعشرة"
            ]
          ]
        },
        "tip": "في الإنجليزي بنقول <b>quarter to eight</b> لـ ٧:٤٥ — يعني «ربع قبل التمانية». عكس العربي اللي بيعدّ للورا من الساعة الجاية."
      },
      {
        "h": "٤) at للوقت و on لليوم",
        "ar": "قاعدة صغيرة بتفرق كتير: <b>at</b> مع الساعة، <b>on</b> مع اليوم، <b>in</b> مع الجزء من اليوم (الصبح/بالليل) والشهر.",
        "en": [
          {
            "en": "The lesson starts at seven o’clock.",
            "ar": "الدرس يبدأ الساعة سبعة."
          },
          {
            "en": "I have English on Monday.",
            "ar": "عندي إنجليزي يوم الاتنين."
          },
          {
            "en": "I study in the morning.",
            "ar": "بذاكر الصبح."
          },
          {
            "en": "See you at half past six.",
            "ar": "أشوفك ستة ونص."
          }
        ],
        "tip": "بنقول <b>at night</b> مش <b>in the night</b>، لكن <b>in the morning</b> و<b>in the afternoon</b> و<b>in the evening</b>."
      },
      {
        "h": "٥) أيام الأسبوع",
        "ar": "أيام الأسبوع بتبدأ بحرف كابيتال دايمًا في الإنجليزي: <b>Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday</b>. والويك إند = <b>Saturday</b> و<b>Sunday</b>.",
        "en": [
          {
            "en": "Today is Wednesday.",
            "ar": "النهاردة الأربع."
          },
          {
            "en": "The exam is on Sunday morning.",
            "ar": "الامتحان يوم الحد الصبح."
          },
          {
            "en": "I am free on Friday.",
            "ar": "أنا فاضي يوم الجمعة."
          },
          {
            "en": "The week has seven days.",
            "ar": "الأسبوع فيه سبعة أيام."
          }
        ],
        "tip": "خد بالك من نطق <b>Wednesday</b> — بنقولها «وِنزدي» والـ d الوسطانية مش بتتنطق."
      }
    ],
    "vocab": [
      {
        "en": "one",
        "ar": "واحد",
        "say": "وَن"
      },
      {
        "en": "two",
        "ar": "اتنين",
        "say": "تُو"
      },
      {
        "en": "three",
        "ar": "تلاتة",
        "say": "ثري"
      },
      {
        "en": "ten",
        "ar": "عشرة",
        "say": "تِن"
      },
      {
        "en": "twenty",
        "ar": "عشرين",
        "say": "توِنتي"
      },
      {
        "en": "hundred",
        "ar": "مية",
        "say": "هَندرِد"
      },
      {
        "en": "hour",
        "ar": "ساعة (مدة)",
        "say": "آوَر"
      },
      {
        "en": "minute",
        "ar": "دقيقة",
        "say": "مِنِت"
      },
      {
        "en": "o'clock",
        "ar": "بالظبط (مع الساعة)",
        "say": "أوكلاك"
      },
      {
        "en": "quarter past",
        "ar": "وربع",
        "say": "كوَارتَر باست"
      },
      {
        "en": "half past",
        "ar": "ونص",
        "say": "هاف باست"
      },
      {
        "en": "quarter to",
        "ar": "إلا ربع",
        "say": "كوَارتَر تُو"
      },
      {
        "en": "What time is it?",
        "ar": "الساعة كام؟",
        "say": "وات تايم إز إت"
      },
      {
        "en": "Monday",
        "ar": "الاتنين",
        "say": "مَندي"
      },
      {
        "en": "Wednesday",
        "ar": "الأربع",
        "say": "وِنزدي"
      },
      {
        "en": "week",
        "ar": "أسبوع",
        "say": "وِيك"
      }
    ],
    "exercises": [
      {
        "a": "mcq",
        "q": "There are ___ minutes in an hour.",
        "options": [
          "sixty",
          "sixteen",
          "six"
        ],
        "answer": 0,
        "why": "<b>sixty</b> = ٦٠. <b>sixteen</b> = ١٦، و<b>six</b> = ٦."
      },
      {
        "a": "mcq",
        "q": "It's 7:15. It's ___ past seven.",
        "options": [
          "half",
          "quarter",
          "ten"
        ],
        "answer": 1,
        "why": "الربع = <b>quarter</b>. النص = <b>half</b>."
      },
      {
        "a": "mcq",
        "q": "It's 7:30. It's ___ seven.",
        "options": [
          "half past",
          "quarter to",
          "quarter past"
        ],
        "answer": 0,
        "why": "٧:٣٠ = <b>half past seven</b>."
      },
      {
        "a": "mcq",
        "q": "The lesson starts ___ seven o’clock.",
        "options": [
          "on",
          "in",
          "at"
        ],
        "answer": 2,
        "why": "مع الساعة بنستخدم <b>at</b>."
      },
      {
        "a": "mcq",
        "q": "I have English ___ Monday.",
        "options": [
          "at",
          "on",
          "in"
        ],
        "answer": 1,
        "why": "مع اليوم بنستخدم <b>on</b>: on Monday."
      },
      {
        "a": "mcq",
        "q": "Twenty + one = ___",
        "options": [
          "twenty-one",
          "twelve",
          "twenty-ten"
        ],
        "answer": 0,
        "why": "٢١ = <b>twenty-one</b>، وبنكتبها بشرطة."
      },
      {
        "a": "gap",
        "q": "It’s 7:45. It’s quarter ___ eight.",
        "answer": [
          "to"
        ],
        "hint": "إلا ربع",
        "why": "٧:٤٥ = <b>quarter to eight</b> — ربع قبل التمانية."
      },
      {
        "a": "gap",
        "q": "There are seven days in a ___.",
        "answer": [
          "week"
        ],
        "hint": "أسبوع",
        "why": "<b>week</b> = أسبوع."
      },
      {
        "a": "gap",
        "q": "I study in the ___ . (الصبح)",
        "answer": [
          "morning"
        ],
        "hint": "الصبح",
        "why": "<b>in the morning</b> — الجزء من اليوم بياخد in."
      },
      {
        "a": "gap",
        "q": "Ten, eleven, twelve, ___, fourteen.",
        "answer": [
          "thirteen"
        ],
        "hint": "١٣",
        "why": "<b>thirteen</b> = ١٣، وآخرها -teen."
      },
      {
        "a": "gap",
        "q": "What ___ is it? — It’s six o’clock.",
        "answer": [
          "time"
        ],
        "hint": "السؤال عن الساعة",
        "why": "السؤال الثابت: <b>What time is it?</b>"
      },
      {
        "a": "order",
        "q": "رتّب الكلمات: «الساعة سبعة بالظبط.»",
        "words": [
          "It's",
          "seven",
          "o'clock"
        ],
        "answer": "It's seven o'clock",
        "why": "الرد بيبدأ بـ It’s + الرقم + o’clock."
      },
      {
        "a": "order",
        "q": "رتّب الكلمات: «عندي إنجليزي يوم الاتنين.»",
        "words": [
          "I",
          "have",
          "English",
          "on",
          "Monday"
        ],
        "answer": "I have English on Monday",
        "why": "الفاعل + الفعل + المفعول + on + اليوم."
      },
      {
        "a": "order",
        "q": "رتّب الكلمات: «الدرس يبدأ الساعة تمانية.»",
        "words": [
          "The",
          "lesson",
          "starts",
          "at",
          "eight"
        ],
        "answer": "The lesson starts at eight",
        "why": "at + الساعة في آخر الجملة."
      },
      {
        "a": "match",
        "q": "وصّل كل رقم بالكلمة الصح.",
        "pairs": [
          [
            "30",
            "thirty"
          ],
          [
            "13",
            "thirteen"
          ],
          [
            "100",
            "a hundred"
          ],
          [
            "45",
            "forty-five"
          ]
        ],
        "why": "العشرات بآخر -ty، والمراهقين (١٣–١٩) بآخر -teen."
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
          "lessons": [
            {
              "slug": "a1-2-numbers-time",
              "title": "الأرقام والوقت",
              "titleEn": "Numbers & Telling Time",
              "code": "A1.2 · الدرس ١",
              "kind": "درس مسجّل",
              "price": "بالاشتراك",
              "minutes": 22,
              "summary": "أول درس في A1.2: الأرقام من واحد لمية، وتسأل عن الساعة وتقول الوقت، وأيام الأسبوع.",
              "video": {
                "status": "pending",
                "url": "",
                "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
              },
              "goals": [
                "تعدّ من ١ لـ ٢٠ وتفهم العشرات والمئات",
                "تسأل «What time is it?» وتقول الوقت بالساعة والربع والنص",
                "تستخدم at مع الوقت و on مع اليوم",
                "تتكلم عن ميعاد: «عندي درس الساعة ٧»"
              ],
              "sections": [
                {
                  "h": "١) الأرقام من ١ لـ ٢٠",
                  "ar": "الأرقام أول حاجة محتاجها في أي لغة: السعر، الميعاد، رقم الموبايل. من ١ لـ ١٢ بنحفظهم زي ما هما، ومن ١٣ لـ ١٩ بناخد رقم الوحدات ونضيف <b>-teen</b> في الآخر، ما عدا <b>thirteen</b> و<b>fifteen</b> بنشيل حرف منهم.",
                  "table": {
                    "head": [
                      "الرقم",
                      "بالإنجليزي",
                      "النطق"
                    ],
                    "rows": [
                      [
                        "1",
                        "one",
                        "وَن"
                      ],
                      [
                        "2",
                        "two",
                        "تُو"
                      ],
                      [
                        "3",
                        "three",
                        "ثري"
                      ],
                      [
                        "4",
                        "four",
                        "فور"
                      ],
                      [
                        "5",
                        "five",
                        "فايف"
                      ],
                      [
                        "6",
                        "six",
                        "سِكس"
                      ],
                      [
                        "7",
                        "seven",
                        "سِفَن"
                      ],
                      [
                        "8",
                        "eight",
                        "إيت"
                      ],
                      [
                        "9",
                        "nine",
                        "ناين"
                      ],
                      [
                        "10",
                        "ten",
                        "تِن"
                      ]
                    ]
                  },
                  "tip": "خد بالك من الفرق في النطق بين <b>thirteen</b> (١٣) و<b>thirty</b> (٣٠): الأول آخره «ـتين» مشدد، والتاني آخره «ـتي»."
                },
                {
                  "h": "٢) العشرات والمئات",
                  "ar": "العشرات كلها بآخر <b>-ty</b>: twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety. وبعد المية بنقول <b>a hundred</b>، والأرقام المركبة بتتجمع بشرطة: <b>twenty-one</b> (٢١)، <b>forty-five</b> (٤٥).",
                  "en": [
                    {
                      "en": "I am twenty years old.",
                      "ar": "عندي عشرين سنة."
                    },
                    {
                      "en": "The book costs ninety-five pounds.",
                      "ar": "الكتاب بخمسة وتسعين جنيه."
                    },
                    {
                      "en": "There are sixty minutes in an hour.",
                      "ar": "في ستين دقيقة في الساعة."
                    },
                    {
                      "en": "My number is zero one two, three four five.",
                      "ar": "رقمي صفر واحد اتنين، تلاتة أربعة خمسة."
                    }
                  ],
                  "tip": "في أرقام التليفون بنقول كل رقم لوحده، و<b>0</b> بنسميها <b>zero</b> أو <b>oh</b>: «oh one oh…»."
                },
                {
                  "h": "٣) تسأل عن الساعة — What time is it?",
                  "ar": "السؤال الثابت: <b>What time is it?</b> أو <b>What's the time?</b> والرد بيبدأ بـ <b>It's…</b> الساعة بالظبط بنقول <b>It's seven o'clock</b>. والربع والنص والثلث بنستخدم <b>past</b> (بعد الساعة) و<b>to</b> (قبل الساعة الجاية).",
                  "table": {
                    "head": [
                      "الوقت",
                      "بالإنجليزي",
                      "المعنى"
                    ],
                    "rows": [
                      [
                        "7:00",
                        "It's seven o'clock",
                        "الساعة سبعة"
                      ],
                      [
                        "7:15",
                        "It's quarter past seven",
                        "سبعة وربع"
                      ],
                      [
                        "7:30",
                        "It's half past seven",
                        "سبعة ونص"
                      ],
                      [
                        "7:45",
                        "It's quarter to eight",
                        "تلاتة إلا ربع"
                      ],
                      [
                        "7:10",
                        "It's ten past seven",
                        "سبعة وعشرة"
                      ]
                    ]
                  },
                  "tip": "في الإنجليزي بنقول <b>quarter to eight</b> لـ ٧:٤٥ — يعني «ربع قبل التمانية». عكس العربي اللي بيعدّ للورا من الساعة الجاية."
                },
                {
                  "h": "٤) at للوقت و on لليوم",
                  "ar": "قاعدة صغيرة بتفرق كتير: <b>at</b> مع الساعة، <b>on</b> مع اليوم، <b>in</b> مع الجزء من اليوم (الصبح/بالليل) والشهر.",
                  "en": [
                    {
                      "en": "The lesson starts at seven o’clock.",
                      "ar": "الدرس يبدأ الساعة سبعة."
                    },
                    {
                      "en": "I have English on Monday.",
                      "ar": "عندي إنجليزي يوم الاتنين."
                    },
                    {
                      "en": "I study in the morning.",
                      "ar": "بذاكر الصبح."
                    },
                    {
                      "en": "See you at half past six.",
                      "ar": "أشوفك ستة ونص."
                    }
                  ],
                  "tip": "بنقول <b>at night</b> مش <b>in the night</b>، لكن <b>in the morning</b> و<b>in the afternoon</b> و<b>in the evening</b>."
                },
                {
                  "h": "٥) أيام الأسبوع",
                  "ar": "أيام الأسبوع بتبدأ بحرف كابيتال دايمًا في الإنجليزي: <b>Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday</b>. والويك إند = <b>Saturday</b> و<b>Sunday</b>.",
                  "en": [
                    {
                      "en": "Today is Wednesday.",
                      "ar": "النهاردة الأربع."
                    },
                    {
                      "en": "The exam is on Sunday morning.",
                      "ar": "الامتحان يوم الحد الصبح."
                    },
                    {
                      "en": "I am free on Friday.",
                      "ar": "أنا فاضي يوم الجمعة."
                    },
                    {
                      "en": "The week has seven days.",
                      "ar": "الأسبوع فيه سبعة أيام."
                    }
                  ],
                  "tip": "خد بالك من نطق <b>Wednesday</b> — بنقولها «وِنزدي» والـ d الوسطانية مش بتتنطق."
                }
              ],
              "vocab": [
                {
                  "en": "one",
                  "ar": "واحد",
                  "say": "وَن"
                },
                {
                  "en": "two",
                  "ar": "اتنين",
                  "say": "تُو"
                },
                {
                  "en": "three",
                  "ar": "تلاتة",
                  "say": "ثري"
                },
                {
                  "en": "ten",
                  "ar": "عشرة",
                  "say": "تِن"
                },
                {
                  "en": "twenty",
                  "ar": "عشرين",
                  "say": "توِنتي"
                },
                {
                  "en": "hundred",
                  "ar": "مية",
                  "say": "هَندرِد"
                },
                {
                  "en": "hour",
                  "ar": "ساعة (مدة)",
                  "say": "آوَر"
                },
                {
                  "en": "minute",
                  "ar": "دقيقة",
                  "say": "مِنِت"
                },
                {
                  "en": "o'clock",
                  "ar": "بالظبط (مع الساعة)",
                  "say": "أوكلاك"
                },
                {
                  "en": "quarter past",
                  "ar": "وربع",
                  "say": "كوَارتَر باست"
                },
                {
                  "en": "half past",
                  "ar": "ونص",
                  "say": "هاف باست"
                },
                {
                  "en": "quarter to",
                  "ar": "إلا ربع",
                  "say": "كوَارتَر تُو"
                },
                {
                  "en": "What time is it?",
                  "ar": "الساعة كام؟",
                  "say": "وات تايم إز إت"
                },
                {
                  "en": "Monday",
                  "ar": "الاتنين",
                  "say": "مَندي"
                },
                {
                  "en": "Wednesday",
                  "ar": "الأربع",
                  "say": "وِنزدي"
                },
                {
                  "en": "week",
                  "ar": "أسبوع",
                  "say": "وِيك"
                }
              ],
              "exercises": [
                {
                  "a": "mcq",
                  "q": "There are ___ minutes in an hour.",
                  "options": [
                    "sixty",
                    "sixteen",
                    "six"
                  ],
                  "answer": 0,
                  "why": "<b>sixty</b> = ٦٠. <b>sixteen</b> = ١٦، و<b>six</b> = ٦."
                },
                {
                  "a": "mcq",
                  "q": "It's 7:15. It's ___ past seven.",
                  "options": [
                    "half",
                    "quarter",
                    "ten"
                  ],
                  "answer": 1,
                  "why": "الربع = <b>quarter</b>. النص = <b>half</b>."
                },
                {
                  "a": "mcq",
                  "q": "It's 7:30. It's ___ seven.",
                  "options": [
                    "half past",
                    "quarter to",
                    "quarter past"
                  ],
                  "answer": 0,
                  "why": "٧:٣٠ = <b>half past seven</b>."
                },
                {
                  "a": "mcq",
                  "q": "The lesson starts ___ seven o’clock.",
                  "options": [
                    "on",
                    "in",
                    "at"
                  ],
                  "answer": 2,
                  "why": "مع الساعة بنستخدم <b>at</b>."
                },
                {
                  "a": "mcq",
                  "q": "I have English ___ Monday.",
                  "options": [
                    "at",
                    "on",
                    "in"
                  ],
                  "answer": 1,
                  "why": "مع اليوم بنستخدم <b>on</b>: on Monday."
                },
                {
                  "a": "mcq",
                  "q": "Twenty + one = ___",
                  "options": [
                    "twenty-one",
                    "twelve",
                    "twenty-ten"
                  ],
                  "answer": 0,
                  "why": "٢١ = <b>twenty-one</b>، وبنكتبها بشرطة."
                },
                {
                  "a": "gap",
                  "q": "It’s 7:45. It’s quarter ___ eight.",
                  "answer": [
                    "to"
                  ],
                  "hint": "إلا ربع",
                  "why": "٧:٤٥ = <b>quarter to eight</b> — ربع قبل التمانية."
                },
                {
                  "a": "gap",
                  "q": "There are seven days in a ___.",
                  "answer": [
                    "week"
                  ],
                  "hint": "أسبوع",
                  "why": "<b>week</b> = أسبوع."
                },
                {
                  "a": "gap",
                  "q": "I study in the ___ . (الصبح)",
                  "answer": [
                    "morning"
                  ],
                  "hint": "الصبح",
                  "why": "<b>in the morning</b> — الجزء من اليوم بياخد in."
                },
                {
                  "a": "gap",
                  "q": "Ten, eleven, twelve, ___, fourteen.",
                  "answer": [
                    "thirteen"
                  ],
                  "hint": "١٣",
                  "why": "<b>thirteen</b> = ١٣، وآخرها -teen."
                },
                {
                  "a": "gap",
                  "q": "What ___ is it? — It’s six o’clock.",
                  "answer": [
                    "time"
                  ],
                  "hint": "السؤال عن الساعة",
                  "why": "السؤال الثابت: <b>What time is it?</b>"
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «الساعة سبعة بالظبط.»",
                  "words": [
                    "It's",
                    "seven",
                    "o'clock"
                  ],
                  "answer": "It's seven o'clock",
                  "why": "الرد بيبدأ بـ It’s + الرقم + o’clock."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «عندي إنجليزي يوم الاتنين.»",
                  "words": [
                    "I",
                    "have",
                    "English",
                    "on",
                    "Monday"
                  ],
                  "answer": "I have English on Monday",
                  "why": "الفاعل + الفعل + المفعول + on + اليوم."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «الدرس يبدأ الساعة تمانية.»",
                  "words": [
                    "The",
                    "lesson",
                    "starts",
                    "at",
                    "eight"
                  ],
                  "answer": "The lesson starts at eight",
                  "why": "at + الساعة في آخر الجملة."
                },
                {
                  "a": "match",
                  "q": "وصّل كل رقم بالكلمة الصح.",
                  "pairs": [
                    [
                      "30",
                      "thirty"
                    ],
                    [
                      "13",
                      "thirteen"
                    ],
                    [
                      "100",
                      "a hundred"
                    ],
                    [
                      "45",
                      "forty-five"
                    ]
                  ],
                  "why": "العشرات بآخر -ty، والمراهقين (١٣–١٩) بآخر -teen."
                }
              ]
            },
            {
              "slug": "a1-2-food-drink",
              "title": "الأكل والشرب",
              "titleEn": "Food & Drink",
              "code": "A1.2 · الدرس ٢",
              "kind": "درس مسجّل",
              "price": "بالاشتراك",
              "minutes": 22,
              "summary": "تطلب أكل وشرب، تقول بتحب إيه ومبتحبش إيه، وتسأل عن السعر والحساب في مطعم.",
              "video": {
                "status": "pending",
                "url": "",
                "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
              },
              "goals": [
                "تسمّي الأكل والشرب الأساسي وتعرف a / an / some",
                "تطلب في مطعم: I’d like… / Can I have…?",
                "تسأل عن السعر والحساب",
                "تقول بتحب إيه ومبتحبش إيه"
              ],
              "sections": [
                {
                  "h": "١) أكل وشرب أساسي",
                  "ar": "الدرس ده بيبني كلمات بتحتاجها كل يوم. الأكل اللي بيتعدّ (مفرد) بياخد <b>a / an</b>، واللي مبيتعدّش (مية، رز، عيش) بياخد <b>some</b> أو من غيره خالص.",
                  "table": {
                    "head": [
                      "الكلمة",
                      "المعنى",
                      "النطق"
                    ],
                    "rows": [
                      [
                        "bread",
                        "عيش",
                        "برِد"
                      ],
                      [
                        "rice",
                        "رز",
                        "رايس"
                      ],
                      [
                        "chicken",
                        "فراخ",
                        "تشِكِن"
                      ],
                      [
                        "fish",
                        "سمك",
                        "فِش"
                      ],
                      [
                        "water",
                        "ميّة",
                        "ووتَر"
                      ],
                      [
                        "tea",
                        "شاي",
                        "تي"
                      ],
                      [
                        "coffee",
                        "قهوة",
                        "كوفي"
                      ],
                      [
                        "milk",
                        "لبن",
                        "مِلك"
                      ]
                    ]
                  },
                  "tip": "<b>bread</b> و<b>rice</b> و<b>water</b> مش بنعدّهم: بنقول <b>some bread</b>، مش <b>a bread</b>."
                },
                {
                  "h": "٢) أطلب أكل — I’d like / Can I have",
                  "ar": "في المطعم أو الكافيه أسلوب الطلب المهذّب: <b>I’d like…</b> (اختصار I would like) أو <b>Can I have…?</b> بعدهم الطلب مباشرة من غير «أنا عايز» الحرفية.",
                  "en": [
                    {
                      "en": "I’d like a cup of tea, please.",
                      "ar": "عايز كوباية شاي، لو سمحت."
                    },
                    {
                      "en": "Can I have the chicken, please?",
                      "ar": "ممكن الفراخ، لو سمحت؟"
                    },
                    {
                      "en": "I’d like some water.",
                      "ar": "عايز شوية ميّة."
                    },
                    {
                      "en": "A bottle of water, please.",
                      "ar": "إزازة ميّة، لو سمحت."
                    }
                  ],
                  "tip": "كلمة <b>please</b> مش رفاهية في الإنجليزي — من غيرها الطلب بيبان أمر. وحطها في آخر الطلب."
                },
                {
                  "h": "٣) الكمية: a cup of / a glass of / a bottle of",
                  "ar": "عشان تقول كمية محتاجة كلمة الكمية + <b>of</b>: <b>a cup of tea</b> (كوباية شاي)، <b>a glass of water</b> (كوباية ميّة)، <b>a bottle of water</b> (إزازة)، <b>a plate of rice</b> (طبق رز).",
                  "en": [
                    {
                      "en": "Two cups of coffee, please.",
                      "ar": "اتنين قهوة، لو سمحت."
                    },
                    {
                      "en": "A glass of water, please.",
                      "ar": "كوباية ميّة، لو سمحت."
                    },
                    {
                      "en": "I’d like a plate of rice and some fish.",
                      "ar": "عايز طبق رز وشوية سمك."
                    },
                    {
                      "en": "How much is a cup of tea?",
                      "ar": "كوباية الشاي بكام؟"
                    }
                  ],
                  "tip": "<b>cup</b> للشاي والقهوة، و<b>glass</b> للميّة والعصير، و<b>bottle</b> للإزازة المقفولة."
                },
                {
                  "h": "٤) السعر والحساب",
                  "ar": "السؤال عن السعر: <b>How much is it?</b> (بكام؟) أو <b>How much are they?</b> (بكام هما؟). والحساب في الآخر: <b>Can I have the bill, please?</b>",
                  "en": [
                    {
                      "en": "How much is it? — It’s fifty pounds.",
                      "ar": "بكام؟ — بخمسين جنيه."
                    },
                    {
                      "en": "That’s too expensive.",
                      "ar": "ده غالي أوي."
                    },
                    {
                      "en": "Can I have the bill, please?",
                      "ar": "ممكن الحساب، لو سمحت؟"
                    },
                    {
                      "en": "Here you are. — Thank you.",
                      "ar": "اتفضل. — شكراً."
                    }
                  ],
                  "tip": "في إنجلترا وأمريكا الحساب اسمه <b>bill</b> (أو <b>check</b> في أمريكا)، و<b>receipt</b> هي الفاتورة اللي بتاخدها بعد الدفع."
                },
                {
                  "h": "٥) بحب ومبحبش",
                  "ar": "عشان تقول رأيك في أكل: <b>I like…</b> / <b>I don’t like…</b> / <b>I love…</b>. ولو بتسأل حد: <b>Do you like…?</b> والرد <b>Yes, I do</b> أو <b>No, I don’t</b>.",
                  "en": [
                    {
                      "en": "I like tea, but I don’t like coffee.",
                      "ar": "بحب الشاي، بس مببحبش القهوة."
                    },
                    {
                      "en": "Do you like fish? — Yes, I do.",
                      "ar": "بتحب السمك؟ — أيوه."
                    },
                    {
                      "en": "I love chicken with rice.",
                      "ar": "بحب الفراخ بالرز أوي."
                    },
                    {
                      "en": "I don’t eat meat.",
                      "ar": "مبكلش لحمة."
                    }
                  ],
                  "tip": "بعد <b>like / love / don’t like</b> بنحط اسم أو فعل + <b>-ing</b>: <b>I like cooking</b> (بحب الطبخ)."
                }
              ],
              "vocab": [
                {
                  "en": "bread",
                  "ar": "عيش",
                  "say": "برِد"
                },
                {
                  "en": "rice",
                  "ar": "رز",
                  "say": "رايس"
                },
                {
                  "en": "chicken",
                  "ar": "فراخ",
                  "say": "تشِكِن"
                },
                {
                  "en": "fish",
                  "ar": "سمك",
                  "say": "فِش"
                },
                {
                  "en": "water",
                  "ar": "ميّة",
                  "say": "ووتَر"
                },
                {
                  "en": "tea",
                  "ar": "شاي",
                  "say": "تي"
                },
                {
                  "en": "coffee",
                  "ar": "قهوة",
                  "say": "كوفي"
                },
                {
                  "en": "milk",
                  "ar": "لبن",
                  "say": "مِلك"
                },
                {
                  "en": "a cup of",
                  "ar": "كوباية",
                  "say": "أ كَب أوف"
                },
                {
                  "en": "a bottle of",
                  "ar": "إزازة",
                  "say": "أ بوتِل أوف"
                },
                {
                  "en": "I'd like",
                  "ar": "عايز (بأدب)",
                  "say": "آيد لايك"
                },
                {
                  "en": "How much is it?",
                  "ar": "بكام؟",
                  "say": "هاو مَتش إز إت"
                },
                {
                  "en": "the bill",
                  "ar": "الحساب",
                  "say": "ذَ بِل"
                },
                {
                  "en": "breakfast",
                  "ar": "فطار",
                  "say": "بريكفَست"
                },
                {
                  "en": "lunch",
                  "ar": "غدا",
                  "say": "لَنش"
                },
                {
                  "en": "dinner",
                  "ar": "عشا",
                  "say": "دِنَر"
                }
              ],
              "exercises": [
                {
                  "a": "mcq",
                  "q": "I’d like ___ cup of tea, please.",
                  "options": [
                    "a",
                    "some",
                    "an"
                  ],
                  "answer": 0,
                  "why": "<b>cup</b> اسم بيتعدّ ومفرد → <b>a cup of tea</b>."
                },
                {
                  "a": "mcq",
                  "q": "Can I have ___ water, please?",
                  "options": [
                    "a",
                    "an",
                    "some"
                  ],
                  "answer": 2,
                  "why": "<b>water</b> مبيتعدّش → <b>some water</b>."
                },
                {
                  "a": "mcq",
                  "q": "___ much is a glass of juice?",
                  "options": [
                    "How",
                    "What",
                    "Where"
                  ],
                  "answer": 0,
                  "why": "السؤال عن السعر: <b>How much is…?</b>"
                },
                {
                  "a": "mcq",
                  "q": "Can I have the ___, please? (الحساب)",
                  "options": [
                    "bill",
                    "bread",
                    "milk"
                  ],
                  "answer": 0,
                  "why": "الحساب = <b>the bill</b>."
                },
                {
                  "a": "mcq",
                  "q": "I ___ like coffee. (مببحبش)",
                  "options": [
                    "do",
                    "don’t",
                    "not"
                  ],
                  "answer": 1,
                  "why": "النفي: <b>I don’t like coffee</b>."
                },
                {
                  "a": "mcq",
                  "q": "We eat ___ in the morning.",
                  "options": [
                    "dinner",
                    "breakfast",
                    "lunch"
                  ],
                  "answer": 1,
                  "why": "فطار الصبح = <b>breakfast</b>."
                },
                {
                  "a": "mcq",
                  "q": "Two ___ of coffee, please.",
                  "options": [
                    "cup",
                    "cups",
                    "a cup"
                  ],
                  "answer": 1,
                  "why": "بعد الرقم الجمع بياخد s: <b>two cups</b>."
                },
                {
                  "a": "gap",
                  "q": "I’d like a ___ of water. (إزازة)",
                  "answer": [
                    "bottle"
                  ],
                  "hint": "إزازة",
                  "why": "<b>a bottle of water</b>."
                },
                {
                  "a": "gap",
                  "q": "How ___ is it? — It’s thirty pounds.",
                  "answer": [
                    "much"
                  ],
                  "hint": "السؤال عن السعر",
                  "why": "<b>How much</b> للسعر، و<b>how many</b> للعدد."
                },
                {
                  "a": "gap",
                  "q": "I don’t like ___. (قهوة)",
                  "answer": [
                    "coffee"
                  ],
                  "hint": "قهوة",
                  "why": "<b>coffee</b> = قهوة."
                },
                {
                  "a": "gap",
                  "q": "Do you ___ fish? — Yes, I do.",
                  "answer": [
                    "like"
                  ],
                  "hint": "بتحب",
                  "why": "السؤال: <b>Do you like…?</b>"
                },
                {
                  "a": "gap",
                  "q": "We have ___ at eight in the evening. (عشا)",
                  "answer": [
                    "dinner"
                  ],
                  "hint": "عشا",
                  "why": "<b>dinner</b> = عشا."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «عايز كوباية شاي، لو سمحت.»",
                  "words": [
                    "I'd",
                    "like",
                    "a",
                    "cup",
                    "of",
                    "tea",
                    "please"
                  ],
                  "answer": "I'd like a cup of tea please",
                  "why": "I’d like + الكمية + اللي عايزه + please."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «ممكن الحساب، لو سمحت؟»",
                  "words": [
                    "Can",
                    "I",
                    "have",
                    "the",
                    "bill",
                    "please"
                  ],
                  "answer": "Can I have the bill please",
                  "why": "الطلب المهذّب: Can I have + الحاجة + please."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «بحب الشاي، بس مببحبش القهوة.»",
                  "words": [
                    "I",
                    "like",
                    "tea",
                    "but",
                    "I",
                    "don't",
                    "like",
                    "coffee"
                  ],
                  "answer": "I like tea but I don't like coffee",
                  "why": "but بتربط الجملتين، وبعدها النفي بـ don’t."
                },
                {
                  "a": "match",
                  "q": "وصّل كل كلمة بمعناها.",
                  "pairs": [
                    [
                      "breakfast",
                      "فطار"
                    ],
                    [
                      "lunch",
                      "غدا"
                    ],
                    [
                      "dinner",
                      "عشا"
                    ],
                    [
                      "bill",
                      "الحساب"
                    ]
                  ],
                  "why": "تلات وجبات + الحساب — كلهم بيتكرروا في أي مطعم."
                }
              ]
            },
            {
              "slug": "a1-2-daily-routine",
              "title": "الروتين اليومي",
              "titleEn": "Daily Routine",
              "code": "A1.2 · الدرس ٣",
              "kind": "درس مسجّل",
              "price": "بالاشتراك",
              "minutes": 24,
              "summary": "آخر درس في A1.2: تحكي يومك من الصحيان للنوم، وتستخدم المضارع البسيط وظروف التكرار.",
              "video": {
                "status": "pending",
                "url": "",
                "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
              },
              "goals": [
                "تحكي يومك بعشر جمل متصلة",
                "تصرّف المضارع البسيط مع I / you / we / they و he / she / it",
                "تستخدم always / usually / sometimes / never في مكانها الصح",
                "تفرّق بين at / in / on في اليوم"
              ],
              "sections": [
                {
                  "h": "١) أفعال اليوم",
                  "ar": "الروتين اليومي بيتحكي بأفعال قصيرة متكررة. الفعل مع <b>I</b> بييجي زي ما هو، من غير أي إضافة.",
                  "table": {
                    "head": [
                      "الفعل",
                      "المعنى",
                      "النطق"
                    ],
                    "rows": [
                      [
                        "wake up",
                        "أصحى",
                        "وِيك أب"
                      ],
                      [
                        "get up",
                        "أقوم من السرير",
                        "جِت أب"
                      ],
                      [
                        "brush my teeth",
                        "أغسل سناني",
                        "برَش ماي ثيث"
                      ],
                      [
                        "have breakfast",
                        "أفطر",
                        "هاف بريكفَست"
                      ],
                      [
                        "go to work",
                        "أروح الشغل",
                        "جو تُو وِرك"
                      ],
                      [
                        "come home",
                        "أرجع البيت",
                        "كَم هوم"
                      ],
                      [
                        "study",
                        "أذاكر",
                        "ستَدي"
                      ],
                      [
                        "go to bed",
                        "أنام",
                        "جو تُو بِد"
                      ]
                    ]
                  },
                  "tip": "<b>wake up</b> = تصحى (تفتح عينك)، و<b>get up</b> = تقوم من السرير. ممكن تصحى وتفضل نايم تاني!"
                },
                {
                  "h": "٢) المضارع البسيط — he / she / it بياخدوا s",
                  "ar": "أهم قاعدة في الدرس: مع <b>I / you / we / they</b> الفعل زي ما هو، ومع <b>he / she / it</b> بنزوّد <b>s</b> في الآخر. الفعل <b>have</b> بيبقى <b>has</b>.",
                  "table": {
                    "head": [
                      "الضمير",
                      "الفعل",
                      "مثال"
                    ],
                    "rows": [
                      [
                        "I",
                        "wake up",
                        "I wake up at seven."
                      ],
                      [
                        "you / we / they",
                        "wake up",
                        "They wake up early."
                      ],
                      [
                        "he / she / it",
                        "wakes up",
                        "She wakes up at six."
                      ],
                      [
                        "he / she / it",
                        "has",
                        "He has breakfast at eight."
                      ]
                    ]
                  },
                  "tip": "لو الفعل آخره <b>o, s, sh, ch, x</b> بنزوّد <b>es</b>: <b>go → goes</b>، <b>watch → watches</b>."
                },
                {
                  "h": "٣) ظروف التكرار",
                  "ar": "عشان تقول الفعل بيتكرر قد إيه: <b>always</b> (دايمًا)، <b>usually</b> (عادة)، <b>sometimes</b> (أحيانًا)، <b>never</b> (أبدًا). مكانها <b>قبل الفعل</b> الأساسي وبعد فعل to be.",
                  "en": [
                    {
                      "en": "I always have breakfast at eight.",
                      "ar": "أنا دايمًا بفطر الساعة تمانية."
                    },
                    {
                      "en": "She usually studies in the evening.",
                      "ar": "هي عادة بتذاكر بالليل."
                    },
                    {
                      "en": "We sometimes watch TV after dinner.",
                      "ar": "أحيانًا بنتفرج على التليفزيون بعد العشا."
                    },
                    {
                      "en": "I never go to bed late.",
                      "ar": "أنا عمري ما بنام متأخر."
                    }
                  ],
                  "tip": "<b>never</b> بتخلي الجملة منفية لوحدها — متقولش <b>I don’t never</b>."
                },
                {
                  "h": "٤) at / in / on في اليوم",
                  "ar": "الساعة بـ <b>at</b>، والجزء من اليوم بـ <b>in</b>، واليوم بـ <b>on</b>. الجملة النموذجية: <b>I wake up at seven in the morning.</b>",
                  "en": [
                    {
                      "en": "I get up at six thirty.",
                      "ar": "بقوم ستة ونص."
                    },
                    {
                      "en": "I study in the evening.",
                      "ar": "بذاكر بالليل."
                    },
                    {
                      "en": "I don’t work on Friday.",
                      "ar": "مبشتغلش يوم الجمعة."
                    },
                    {
                      "en": "He goes to bed at eleven at night.",
                      "ar": "هو بينام الساعة حداشر بالليل."
                    }
                  ],
                  "tip": "الترتيب في الجملة: الفاعل + ظرف التكرار + الفعل + الوقت + المكان."
                },
                {
                  "h": "٥) نموذج: يومي",
                  "ar": "لو حبيت تحكي يومك، اربط الجمل بأدوات الربط: <b>then</b> (بعدين)، <b>after that</b> (بعد كده)، <b>and</b> (و). متحكيش كل جملة لوحدها — الوصل هو اللي بيخلي الكلام طبيعي.",
                  "en": [
                    {
                      "en": "I wake up at seven. Then I brush my teeth.",
                      "ar": "بصحى سبعة، وبعدين بغسل سناني."
                    },
                    {
                      "en": "I have breakfast and go to work.",
                      "ar": "بفطر وأروح الشغل."
                    },
                    {
                      "en": "After that, I come home and study.",
                      "ar": "بعد كده برجع البيت وأذاكر."
                    },
                    {
                      "en": "I usually go to bed at eleven.",
                      "ar": "عادة بنام الساعة حداشر."
                    }
                  ],
                  "tip": "لو عايز تحكي عن حد تاني (he / she) متنساش الـ s: <b>She wakes up at six. She has breakfast. She goes to work.</b>"
                }
              ],
              "vocab": [
                {
                  "en": "wake up",
                  "ar": "أصحى",
                  "say": "وِيك أب"
                },
                {
                  "en": "get up",
                  "ar": "أقوم من السرير",
                  "say": "جِت أب"
                },
                {
                  "en": "brush my teeth",
                  "ar": "أغسل سناني",
                  "say": "برَش ماي ثيث"
                },
                {
                  "en": "have breakfast",
                  "ar": "أفطر",
                  "say": "هاف بريكفَست"
                },
                {
                  "en": "go to work",
                  "ar": "أروح الشغل",
                  "say": "جو تُو وِرك"
                },
                {
                  "en": "come home",
                  "ar": "أرجع البيت",
                  "say": "كَم هوم"
                },
                {
                  "en": "study",
                  "ar": "أذاكر",
                  "say": "ستَدي"
                },
                {
                  "en": "watch TV",
                  "ar": "أتفرج على التليفزيون",
                  "say": "واتش تيفي"
                },
                {
                  "en": "go to bed",
                  "ar": "أنام",
                  "say": "جو تُو بِد"
                },
                {
                  "en": "always",
                  "ar": "دايمًا",
                  "say": "ألوِيز"
                },
                {
                  "en": "usually",
                  "ar": "عادة",
                  "say": "يوجُوالي"
                },
                {
                  "en": "sometimes",
                  "ar": "أحيانًا",
                  "say": "سَمتايمز"
                },
                {
                  "en": "never",
                  "ar": "أبدًا",
                  "say": "نِفَر"
                },
                {
                  "en": "early",
                  "ar": "مبكر",
                  "say": "إيرلي"
                },
                {
                  "en": "late",
                  "ar": "متأخر",
                  "say": "لِيت"
                },
                {
                  "en": "then",
                  "ar": "بعدين",
                  "say": "ذِن"
                }
              ],
              "exercises": [
                {
                  "a": "mcq",
                  "q": "She ___ up at six every day.",
                  "options": [
                    "wake",
                    "wakes",
                    "waking"
                  ],
                  "answer": 1,
                  "why": "مع <b>she</b> بنزوّد s: <b>she wakes up</b>."
                },
                {
                  "a": "mcq",
                  "q": "He ___ breakfast at eight.",
                  "options": [
                    "have",
                    "has",
                    "haves"
                  ],
                  "answer": 1,
                  "why": "<b>have</b> مع he / she / it بتبقى <b>has</b>."
                },
                {
                  "a": "mcq",
                  "q": "I ___ go to bed late. (أبدًا)",
                  "options": [
                    "always",
                    "never",
                    "sometimes"
                  ],
                  "answer": 1,
                  "why": "<b>never</b> = أبدًا، وبتحل محل النفي."
                },
                {
                  "a": "mcq",
                  "q": "I wake up ___ seven.",
                  "options": [
                    "on",
                    "in",
                    "at"
                  ],
                  "answer": 2,
                  "why": "الساعة بـ <b>at</b>."
                },
                {
                  "a": "mcq",
                  "q": "I study ___ the evening.",
                  "options": [
                    "at",
                    "in",
                    "on"
                  ],
                  "answer": 1,
                  "why": "الجزء من اليوم بـ <b>in</b>: in the evening."
                },
                {
                  "a": "mcq",
                  "q": "They ___ to work by bus.",
                  "options": [
                    "go",
                    "goes",
                    "going"
                  ],
                  "answer": 0,
                  "why": "مع <b>they</b> الفعل من غير s: <b>go</b>."
                },
                {
                  "a": "mcq",
                  "q": "I brush ___ teeth after breakfast.",
                  "options": [
                    "my",
                    "me",
                    "I"
                  ],
                  "answer": 0,
                  "why": "الملكية: <b>my teeth</b>."
                },
                {
                  "a": "gap",
                  "q": "He ___ up at seven. (يصحي)",
                  "answer": [
                    "wakes"
                  ],
                  "hint": "مع he",
                  "why": "مع <b>he</b>: <b>wakes up</b>."
                },
                {
                  "a": "gap",
                  "q": "I ___ have breakfast at eight. (دايمًا)",
                  "answer": [
                    "always"
                  ],
                  "hint": "دايمًا",
                  "why": "<b>always</b> مكانها قبل الفعل الأساسي."
                },
                {
                  "a": "gap",
                  "q": "We come ___ after work. (البيت)",
                  "answer": [
                    "home"
                  ],
                  "hint": "البيت",
                  "why": "<b>come home</b> — من غير to."
                },
                {
                  "a": "gap",
                  "q": "I go to ___ at eleven at night.",
                  "answer": [
                    "bed"
                  ],
                  "hint": "أنام",
                  "why": "<b>go to bed</b> = أنام."
                },
                {
                  "a": "gap",
                  "q": "She ___ TV after dinner. (بتتفرج)",
                  "answer": [
                    "watches"
                  ],
                  "hint": "watch + es",
                  "why": "مع she: <b>watches</b> — بنزوّد es بعد ch."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «بقوم الساعة ستة ونص.»",
                  "words": [
                    "I",
                    "get",
                    "up",
                    "at",
                    "six",
                    "thirty"
                  ],
                  "answer": "I get up at six thirty",
                  "why": "الفاعل + الفعل + at + الوقت."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «هي عادة بتذاكر بالليل.»",
                  "words": [
                    "She",
                    "usually",
                    "studies",
                    "in",
                    "the",
                    "evening"
                  ],
                  "answer": "She usually studies in the evening",
                  "why": "ظرف التكرار بعد الفاعل وقبل الفعل."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «بعد كده برجع البيت وأذاكر.»",
                  "words": [
                    "After",
                    "that",
                    "I",
                    "come",
                    "home",
                    "and",
                    "study"
                  ],
                  "answer": "After that I come home and study",
                  "why": "After that بتربط الجملتين."
                },
                {
                  "a": "match",
                  "q": "وصّل كل فعل بمعناه.",
                  "pairs": [
                    [
                      "wake up",
                      "أصحى"
                    ],
                    [
                      "get up",
                      "أقوم من السرير"
                    ],
                    [
                      "go to bed",
                      "أنام"
                    ],
                    [
                      "come home",
                      "أرجع البيت"
                    ]
                  ],
                  "why": "أربع أفعال أساسية في أي روتين يومي."
                }
              ]
            }
          ]
        }
      ]
    },
    "sublevel": {
      "id": "a1-2",
      "code": "A1.2",
      "name": "الحياة اليومية",
      "summary": "الجزء التاني من A1: الأرقام والوقت، والأكل والشرب، والروتين اليومي.",
      "lessons": [
        {
          "slug": "a1-2-numbers-time",
          "title": "الأرقام والوقت",
          "titleEn": "Numbers & Telling Time",
          "code": "A1.2 · الدرس ١",
          "kind": "درس مسجّل",
          "price": "بالاشتراك",
          "minutes": 22,
          "summary": "أول درس في A1.2: الأرقام من واحد لمية، وتسأل عن الساعة وتقول الوقت، وأيام الأسبوع.",
          "video": {
            "status": "pending",
            "url": "",
            "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
          },
          "goals": [
            "تعدّ من ١ لـ ٢٠ وتفهم العشرات والمئات",
            "تسأل «What time is it?» وتقول الوقت بالساعة والربع والنص",
            "تستخدم at مع الوقت و on مع اليوم",
            "تتكلم عن ميعاد: «عندي درس الساعة ٧»"
          ],
          "sections": [
            {
              "h": "١) الأرقام من ١ لـ ٢٠",
              "ar": "الأرقام أول حاجة محتاجها في أي لغة: السعر، الميعاد، رقم الموبايل. من ١ لـ ١٢ بنحفظهم زي ما هما، ومن ١٣ لـ ١٩ بناخد رقم الوحدات ونضيف <b>-teen</b> في الآخر، ما عدا <b>thirteen</b> و<b>fifteen</b> بنشيل حرف منهم.",
              "table": {
                "head": [
                  "الرقم",
                  "بالإنجليزي",
                  "النطق"
                ],
                "rows": [
                  [
                    "1",
                    "one",
                    "وَن"
                  ],
                  [
                    "2",
                    "two",
                    "تُو"
                  ],
                  [
                    "3",
                    "three",
                    "ثري"
                  ],
                  [
                    "4",
                    "four",
                    "فور"
                  ],
                  [
                    "5",
                    "five",
                    "فايف"
                  ],
                  [
                    "6",
                    "six",
                    "سِكس"
                  ],
                  [
                    "7",
                    "seven",
                    "سِفَن"
                  ],
                  [
                    "8",
                    "eight",
                    "إيت"
                  ],
                  [
                    "9",
                    "nine",
                    "ناين"
                  ],
                  [
                    "10",
                    "ten",
                    "تِن"
                  ]
                ]
              },
              "tip": "خد بالك من الفرق في النطق بين <b>thirteen</b> (١٣) و<b>thirty</b> (٣٠): الأول آخره «ـتين» مشدد، والتاني آخره «ـتي»."
            },
            {
              "h": "٢) العشرات والمئات",
              "ar": "العشرات كلها بآخر <b>-ty</b>: twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety. وبعد المية بنقول <b>a hundred</b>، والأرقام المركبة بتتجمع بشرطة: <b>twenty-one</b> (٢١)، <b>forty-five</b> (٤٥).",
              "en": [
                {
                  "en": "I am twenty years old.",
                  "ar": "عندي عشرين سنة."
                },
                {
                  "en": "The book costs ninety-five pounds.",
                  "ar": "الكتاب بخمسة وتسعين جنيه."
                },
                {
                  "en": "There are sixty minutes in an hour.",
                  "ar": "في ستين دقيقة في الساعة."
                },
                {
                  "en": "My number is zero one two, three four five.",
                  "ar": "رقمي صفر واحد اتنين، تلاتة أربعة خمسة."
                }
              ],
              "tip": "في أرقام التليفون بنقول كل رقم لوحده، و<b>0</b> بنسميها <b>zero</b> أو <b>oh</b>: «oh one oh…»."
            },
            {
              "h": "٣) تسأل عن الساعة — What time is it?",
              "ar": "السؤال الثابت: <b>What time is it?</b> أو <b>What's the time?</b> والرد بيبدأ بـ <b>It's…</b> الساعة بالظبط بنقول <b>It's seven o'clock</b>. والربع والنص والثلث بنستخدم <b>past</b> (بعد الساعة) و<b>to</b> (قبل الساعة الجاية).",
              "table": {
                "head": [
                  "الوقت",
                  "بالإنجليزي",
                  "المعنى"
                ],
                "rows": [
                  [
                    "7:00",
                    "It's seven o'clock",
                    "الساعة سبعة"
                  ],
                  [
                    "7:15",
                    "It's quarter past seven",
                    "سبعة وربع"
                  ],
                  [
                    "7:30",
                    "It's half past seven",
                    "سبعة ونص"
                  ],
                  [
                    "7:45",
                    "It's quarter to eight",
                    "تلاتة إلا ربع"
                  ],
                  [
                    "7:10",
                    "It's ten past seven",
                    "سبعة وعشرة"
                  ]
                ]
              },
              "tip": "في الإنجليزي بنقول <b>quarter to eight</b> لـ ٧:٤٥ — يعني «ربع قبل التمانية». عكس العربي اللي بيعدّ للورا من الساعة الجاية."
            },
            {
              "h": "٤) at للوقت و on لليوم",
              "ar": "قاعدة صغيرة بتفرق كتير: <b>at</b> مع الساعة، <b>on</b> مع اليوم، <b>in</b> مع الجزء من اليوم (الصبح/بالليل) والشهر.",
              "en": [
                {
                  "en": "The lesson starts at seven o’clock.",
                  "ar": "الدرس يبدأ الساعة سبعة."
                },
                {
                  "en": "I have English on Monday.",
                  "ar": "عندي إنجليزي يوم الاتنين."
                },
                {
                  "en": "I study in the morning.",
                  "ar": "بذاكر الصبح."
                },
                {
                  "en": "See you at half past six.",
                  "ar": "أشوفك ستة ونص."
                }
              ],
              "tip": "بنقول <b>at night</b> مش <b>in the night</b>، لكن <b>in the morning</b> و<b>in the afternoon</b> و<b>in the evening</b>."
            },
            {
              "h": "٥) أيام الأسبوع",
              "ar": "أيام الأسبوع بتبدأ بحرف كابيتال دايمًا في الإنجليزي: <b>Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday</b>. والويك إند = <b>Saturday</b> و<b>Sunday</b>.",
              "en": [
                {
                  "en": "Today is Wednesday.",
                  "ar": "النهاردة الأربع."
                },
                {
                  "en": "The exam is on Sunday morning.",
                  "ar": "الامتحان يوم الحد الصبح."
                },
                {
                  "en": "I am free on Friday.",
                  "ar": "أنا فاضي يوم الجمعة."
                },
                {
                  "en": "The week has seven days.",
                  "ar": "الأسبوع فيه سبعة أيام."
                }
              ],
              "tip": "خد بالك من نطق <b>Wednesday</b> — بنقولها «وِنزدي» والـ d الوسطانية مش بتتنطق."
            }
          ],
          "vocab": [
            {
              "en": "one",
              "ar": "واحد",
              "say": "وَن"
            },
            {
              "en": "two",
              "ar": "اتنين",
              "say": "تُو"
            },
            {
              "en": "three",
              "ar": "تلاتة",
              "say": "ثري"
            },
            {
              "en": "ten",
              "ar": "عشرة",
              "say": "تِن"
            },
            {
              "en": "twenty",
              "ar": "عشرين",
              "say": "توِنتي"
            },
            {
              "en": "hundred",
              "ar": "مية",
              "say": "هَندرِد"
            },
            {
              "en": "hour",
              "ar": "ساعة (مدة)",
              "say": "آوَر"
            },
            {
              "en": "minute",
              "ar": "دقيقة",
              "say": "مِنِت"
            },
            {
              "en": "o'clock",
              "ar": "بالظبط (مع الساعة)",
              "say": "أوكلاك"
            },
            {
              "en": "quarter past",
              "ar": "وربع",
              "say": "كوَارتَر باست"
            },
            {
              "en": "half past",
              "ar": "ونص",
              "say": "هاف باست"
            },
            {
              "en": "quarter to",
              "ar": "إلا ربع",
              "say": "كوَارتَر تُو"
            },
            {
              "en": "What time is it?",
              "ar": "الساعة كام؟",
              "say": "وات تايم إز إت"
            },
            {
              "en": "Monday",
              "ar": "الاتنين",
              "say": "مَندي"
            },
            {
              "en": "Wednesday",
              "ar": "الأربع",
              "say": "وِنزدي"
            },
            {
              "en": "week",
              "ar": "أسبوع",
              "say": "وِيك"
            }
          ],
          "exercises": [
            {
              "a": "mcq",
              "q": "There are ___ minutes in an hour.",
              "options": [
                "sixty",
                "sixteen",
                "six"
              ],
              "answer": 0,
              "why": "<b>sixty</b> = ٦٠. <b>sixteen</b> = ١٦، و<b>six</b> = ٦."
            },
            {
              "a": "mcq",
              "q": "It's 7:15. It's ___ past seven.",
              "options": [
                "half",
                "quarter",
                "ten"
              ],
              "answer": 1,
              "why": "الربع = <b>quarter</b>. النص = <b>half</b>."
            },
            {
              "a": "mcq",
              "q": "It's 7:30. It's ___ seven.",
              "options": [
                "half past",
                "quarter to",
                "quarter past"
              ],
              "answer": 0,
              "why": "٧:٣٠ = <b>half past seven</b>."
            },
            {
              "a": "mcq",
              "q": "The lesson starts ___ seven o’clock.",
              "options": [
                "on",
                "in",
                "at"
              ],
              "answer": 2,
              "why": "مع الساعة بنستخدم <b>at</b>."
            },
            {
              "a": "mcq",
              "q": "I have English ___ Monday.",
              "options": [
                "at",
                "on",
                "in"
              ],
              "answer": 1,
              "why": "مع اليوم بنستخدم <b>on</b>: on Monday."
            },
            {
              "a": "mcq",
              "q": "Twenty + one = ___",
              "options": [
                "twenty-one",
                "twelve",
                "twenty-ten"
              ],
              "answer": 0,
              "why": "٢١ = <b>twenty-one</b>، وبنكتبها بشرطة."
            },
            {
              "a": "gap",
              "q": "It’s 7:45. It’s quarter ___ eight.",
              "answer": [
                "to"
              ],
              "hint": "إلا ربع",
              "why": "٧:٤٥ = <b>quarter to eight</b> — ربع قبل التمانية."
            },
            {
              "a": "gap",
              "q": "There are seven days in a ___.",
              "answer": [
                "week"
              ],
              "hint": "أسبوع",
              "why": "<b>week</b> = أسبوع."
            },
            {
              "a": "gap",
              "q": "I study in the ___ . (الصبح)",
              "answer": [
                "morning"
              ],
              "hint": "الصبح",
              "why": "<b>in the morning</b> — الجزء من اليوم بياخد in."
            },
            {
              "a": "gap",
              "q": "Ten, eleven, twelve, ___, fourteen.",
              "answer": [
                "thirteen"
              ],
              "hint": "١٣",
              "why": "<b>thirteen</b> = ١٣، وآخرها -teen."
            },
            {
              "a": "gap",
              "q": "What ___ is it? — It’s six o’clock.",
              "answer": [
                "time"
              ],
              "hint": "السؤال عن الساعة",
              "why": "السؤال الثابت: <b>What time is it?</b>"
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «الساعة سبعة بالظبط.»",
              "words": [
                "It's",
                "seven",
                "o'clock"
              ],
              "answer": "It's seven o'clock",
              "why": "الرد بيبدأ بـ It’s + الرقم + o’clock."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «عندي إنجليزي يوم الاتنين.»",
              "words": [
                "I",
                "have",
                "English",
                "on",
                "Monday"
              ],
              "answer": "I have English on Monday",
              "why": "الفاعل + الفعل + المفعول + on + اليوم."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «الدرس يبدأ الساعة تمانية.»",
              "words": [
                "The",
                "lesson",
                "starts",
                "at",
                "eight"
              ],
              "answer": "The lesson starts at eight",
              "why": "at + الساعة في آخر الجملة."
            },
            {
              "a": "match",
              "q": "وصّل كل رقم بالكلمة الصح.",
              "pairs": [
                [
                  "30",
                  "thirty"
                ],
                [
                  "13",
                  "thirteen"
                ],
                [
                  "100",
                  "a hundred"
                ],
                [
                  "45",
                  "forty-five"
                ]
              ],
              "why": "العشرات بآخر -ty، والمراهقين (١٣–١٩) بآخر -teen."
            }
          ]
        },
        {
          "slug": "a1-2-food-drink",
          "title": "الأكل والشرب",
          "titleEn": "Food & Drink",
          "code": "A1.2 · الدرس ٢",
          "kind": "درس مسجّل",
          "price": "بالاشتراك",
          "minutes": 22,
          "summary": "تطلب أكل وشرب، تقول بتحب إيه ومبتحبش إيه، وتسأل عن السعر والحساب في مطعم.",
          "video": {
            "status": "pending",
            "url": "",
            "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
          },
          "goals": [
            "تسمّي الأكل والشرب الأساسي وتعرف a / an / some",
            "تطلب في مطعم: I’d like… / Can I have…?",
            "تسأل عن السعر والحساب",
            "تقول بتحب إيه ومبتحبش إيه"
          ],
          "sections": [
            {
              "h": "١) أكل وشرب أساسي",
              "ar": "الدرس ده بيبني كلمات بتحتاجها كل يوم. الأكل اللي بيتعدّ (مفرد) بياخد <b>a / an</b>، واللي مبيتعدّش (مية، رز، عيش) بياخد <b>some</b> أو من غيره خالص.",
              "table": {
                "head": [
                  "الكلمة",
                  "المعنى",
                  "النطق"
                ],
                "rows": [
                  [
                    "bread",
                    "عيش",
                    "برِد"
                  ],
                  [
                    "rice",
                    "رز",
                    "رايس"
                  ],
                  [
                    "chicken",
                    "فراخ",
                    "تشِكِن"
                  ],
                  [
                    "fish",
                    "سمك",
                    "فِش"
                  ],
                  [
                    "water",
                    "ميّة",
                    "ووتَر"
                  ],
                  [
                    "tea",
                    "شاي",
                    "تي"
                  ],
                  [
                    "coffee",
                    "قهوة",
                    "كوفي"
                  ],
                  [
                    "milk",
                    "لبن",
                    "مِلك"
                  ]
                ]
              },
              "tip": "<b>bread</b> و<b>rice</b> و<b>water</b> مش بنعدّهم: بنقول <b>some bread</b>، مش <b>a bread</b>."
            },
            {
              "h": "٢) أطلب أكل — I’d like / Can I have",
              "ar": "في المطعم أو الكافيه أسلوب الطلب المهذّب: <b>I’d like…</b> (اختصار I would like) أو <b>Can I have…?</b> بعدهم الطلب مباشرة من غير «أنا عايز» الحرفية.",
              "en": [
                {
                  "en": "I’d like a cup of tea, please.",
                  "ar": "عايز كوباية شاي، لو سمحت."
                },
                {
                  "en": "Can I have the chicken, please?",
                  "ar": "ممكن الفراخ، لو سمحت؟"
                },
                {
                  "en": "I’d like some water.",
                  "ar": "عايز شوية ميّة."
                },
                {
                  "en": "A bottle of water, please.",
                  "ar": "إزازة ميّة، لو سمحت."
                }
              ],
              "tip": "كلمة <b>please</b> مش رفاهية في الإنجليزي — من غيرها الطلب بيبان أمر. وحطها في آخر الطلب."
            },
            {
              "h": "٣) الكمية: a cup of / a glass of / a bottle of",
              "ar": "عشان تقول كمية محتاجة كلمة الكمية + <b>of</b>: <b>a cup of tea</b> (كوباية شاي)، <b>a glass of water</b> (كوباية ميّة)، <b>a bottle of water</b> (إزازة)، <b>a plate of rice</b> (طبق رز).",
              "en": [
                {
                  "en": "Two cups of coffee, please.",
                  "ar": "اتنين قهوة، لو سمحت."
                },
                {
                  "en": "A glass of water, please.",
                  "ar": "كوباية ميّة، لو سمحت."
                },
                {
                  "en": "I’d like a plate of rice and some fish.",
                  "ar": "عايز طبق رز وشوية سمك."
                },
                {
                  "en": "How much is a cup of tea?",
                  "ar": "كوباية الشاي بكام؟"
                }
              ],
              "tip": "<b>cup</b> للشاي والقهوة، و<b>glass</b> للميّة والعصير، و<b>bottle</b> للإزازة المقفولة."
            },
            {
              "h": "٤) السعر والحساب",
              "ar": "السؤال عن السعر: <b>How much is it?</b> (بكام؟) أو <b>How much are they?</b> (بكام هما؟). والحساب في الآخر: <b>Can I have the bill, please?</b>",
              "en": [
                {
                  "en": "How much is it? — It’s fifty pounds.",
                  "ar": "بكام؟ — بخمسين جنيه."
                },
                {
                  "en": "That’s too expensive.",
                  "ar": "ده غالي أوي."
                },
                {
                  "en": "Can I have the bill, please?",
                  "ar": "ممكن الحساب، لو سمحت؟"
                },
                {
                  "en": "Here you are. — Thank you.",
                  "ar": "اتفضل. — شكراً."
                }
              ],
              "tip": "في إنجلترا وأمريكا الحساب اسمه <b>bill</b> (أو <b>check</b> في أمريكا)، و<b>receipt</b> هي الفاتورة اللي بتاخدها بعد الدفع."
            },
            {
              "h": "٥) بحب ومبحبش",
              "ar": "عشان تقول رأيك في أكل: <b>I like…</b> / <b>I don’t like…</b> / <b>I love…</b>. ولو بتسأل حد: <b>Do you like…?</b> والرد <b>Yes, I do</b> أو <b>No, I don’t</b>.",
              "en": [
                {
                  "en": "I like tea, but I don’t like coffee.",
                  "ar": "بحب الشاي، بس مببحبش القهوة."
                },
                {
                  "en": "Do you like fish? — Yes, I do.",
                  "ar": "بتحب السمك؟ — أيوه."
                },
                {
                  "en": "I love chicken with rice.",
                  "ar": "بحب الفراخ بالرز أوي."
                },
                {
                  "en": "I don’t eat meat.",
                  "ar": "مبكلش لحمة."
                }
              ],
              "tip": "بعد <b>like / love / don’t like</b> بنحط اسم أو فعل + <b>-ing</b>: <b>I like cooking</b> (بحب الطبخ)."
            }
          ],
          "vocab": [
            {
              "en": "bread",
              "ar": "عيش",
              "say": "برِد"
            },
            {
              "en": "rice",
              "ar": "رز",
              "say": "رايس"
            },
            {
              "en": "chicken",
              "ar": "فراخ",
              "say": "تشِكِن"
            },
            {
              "en": "fish",
              "ar": "سمك",
              "say": "فِش"
            },
            {
              "en": "water",
              "ar": "ميّة",
              "say": "ووتَر"
            },
            {
              "en": "tea",
              "ar": "شاي",
              "say": "تي"
            },
            {
              "en": "coffee",
              "ar": "قهوة",
              "say": "كوفي"
            },
            {
              "en": "milk",
              "ar": "لبن",
              "say": "مِلك"
            },
            {
              "en": "a cup of",
              "ar": "كوباية",
              "say": "أ كَب أوف"
            },
            {
              "en": "a bottle of",
              "ar": "إزازة",
              "say": "أ بوتِل أوف"
            },
            {
              "en": "I'd like",
              "ar": "عايز (بأدب)",
              "say": "آيد لايك"
            },
            {
              "en": "How much is it?",
              "ar": "بكام؟",
              "say": "هاو مَتش إز إت"
            },
            {
              "en": "the bill",
              "ar": "الحساب",
              "say": "ذَ بِل"
            },
            {
              "en": "breakfast",
              "ar": "فطار",
              "say": "بريكفَست"
            },
            {
              "en": "lunch",
              "ar": "غدا",
              "say": "لَنش"
            },
            {
              "en": "dinner",
              "ar": "عشا",
              "say": "دِنَر"
            }
          ],
          "exercises": [
            {
              "a": "mcq",
              "q": "I’d like ___ cup of tea, please.",
              "options": [
                "a",
                "some",
                "an"
              ],
              "answer": 0,
              "why": "<b>cup</b> اسم بيتعدّ ومفرد → <b>a cup of tea</b>."
            },
            {
              "a": "mcq",
              "q": "Can I have ___ water, please?",
              "options": [
                "a",
                "an",
                "some"
              ],
              "answer": 2,
              "why": "<b>water</b> مبيتعدّش → <b>some water</b>."
            },
            {
              "a": "mcq",
              "q": "___ much is a glass of juice?",
              "options": [
                "How",
                "What",
                "Where"
              ],
              "answer": 0,
              "why": "السؤال عن السعر: <b>How much is…?</b>"
            },
            {
              "a": "mcq",
              "q": "Can I have the ___, please? (الحساب)",
              "options": [
                "bill",
                "bread",
                "milk"
              ],
              "answer": 0,
              "why": "الحساب = <b>the bill</b>."
            },
            {
              "a": "mcq",
              "q": "I ___ like coffee. (مببحبش)",
              "options": [
                "do",
                "don’t",
                "not"
              ],
              "answer": 1,
              "why": "النفي: <b>I don’t like coffee</b>."
            },
            {
              "a": "mcq",
              "q": "We eat ___ in the morning.",
              "options": [
                "dinner",
                "breakfast",
                "lunch"
              ],
              "answer": 1,
              "why": "فطار الصبح = <b>breakfast</b>."
            },
            {
              "a": "mcq",
              "q": "Two ___ of coffee, please.",
              "options": [
                "cup",
                "cups",
                "a cup"
              ],
              "answer": 1,
              "why": "بعد الرقم الجمع بياخد s: <b>two cups</b>."
            },
            {
              "a": "gap",
              "q": "I’d like a ___ of water. (إزازة)",
              "answer": [
                "bottle"
              ],
              "hint": "إزازة",
              "why": "<b>a bottle of water</b>."
            },
            {
              "a": "gap",
              "q": "How ___ is it? — It’s thirty pounds.",
              "answer": [
                "much"
              ],
              "hint": "السؤال عن السعر",
              "why": "<b>How much</b> للسعر، و<b>how many</b> للعدد."
            },
            {
              "a": "gap",
              "q": "I don’t like ___. (قهوة)",
              "answer": [
                "coffee"
              ],
              "hint": "قهوة",
              "why": "<b>coffee</b> = قهوة."
            },
            {
              "a": "gap",
              "q": "Do you ___ fish? — Yes, I do.",
              "answer": [
                "like"
              ],
              "hint": "بتحب",
              "why": "السؤال: <b>Do you like…?</b>"
            },
            {
              "a": "gap",
              "q": "We have ___ at eight in the evening. (عشا)",
              "answer": [
                "dinner"
              ],
              "hint": "عشا",
              "why": "<b>dinner</b> = عشا."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «عايز كوباية شاي، لو سمحت.»",
              "words": [
                "I'd",
                "like",
                "a",
                "cup",
                "of",
                "tea",
                "please"
              ],
              "answer": "I'd like a cup of tea please",
              "why": "I’d like + الكمية + اللي عايزه + please."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «ممكن الحساب، لو سمحت؟»",
              "words": [
                "Can",
                "I",
                "have",
                "the",
                "bill",
                "please"
              ],
              "answer": "Can I have the bill please",
              "why": "الطلب المهذّب: Can I have + الحاجة + please."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «بحب الشاي، بس مببحبش القهوة.»",
              "words": [
                "I",
                "like",
                "tea",
                "but",
                "I",
                "don't",
                "like",
                "coffee"
              ],
              "answer": "I like tea but I don't like coffee",
              "why": "but بتربط الجملتين، وبعدها النفي بـ don’t."
            },
            {
              "a": "match",
              "q": "وصّل كل كلمة بمعناها.",
              "pairs": [
                [
                  "breakfast",
                  "فطار"
                ],
                [
                  "lunch",
                  "غدا"
                ],
                [
                  "dinner",
                  "عشا"
                ],
                [
                  "bill",
                  "الحساب"
                ]
              ],
              "why": "تلات وجبات + الحساب — كلهم بيتكرروا في أي مطعم."
            }
          ]
        },
        {
          "slug": "a1-2-daily-routine",
          "title": "الروتين اليومي",
          "titleEn": "Daily Routine",
          "code": "A1.2 · الدرس ٣",
          "kind": "درس مسجّل",
          "price": "بالاشتراك",
          "minutes": 24,
          "summary": "آخر درس في A1.2: تحكي يومك من الصحيان للنوم، وتستخدم المضارع البسيط وظروف التكرار.",
          "video": {
            "status": "pending",
            "url": "",
            "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
          },
          "goals": [
            "تحكي يومك بعشر جمل متصلة",
            "تصرّف المضارع البسيط مع I / you / we / they و he / she / it",
            "تستخدم always / usually / sometimes / never في مكانها الصح",
            "تفرّق بين at / in / on في اليوم"
          ],
          "sections": [
            {
              "h": "١) أفعال اليوم",
              "ar": "الروتين اليومي بيتحكي بأفعال قصيرة متكررة. الفعل مع <b>I</b> بييجي زي ما هو، من غير أي إضافة.",
              "table": {
                "head": [
                  "الفعل",
                  "المعنى",
                  "النطق"
                ],
                "rows": [
                  [
                    "wake up",
                    "أصحى",
                    "وِيك أب"
                  ],
                  [
                    "get up",
                    "أقوم من السرير",
                    "جِت أب"
                  ],
                  [
                    "brush my teeth",
                    "أغسل سناني",
                    "برَش ماي ثيث"
                  ],
                  [
                    "have breakfast",
                    "أفطر",
                    "هاف بريكفَست"
                  ],
                  [
                    "go to work",
                    "أروح الشغل",
                    "جو تُو وِرك"
                  ],
                  [
                    "come home",
                    "أرجع البيت",
                    "كَم هوم"
                  ],
                  [
                    "study",
                    "أذاكر",
                    "ستَدي"
                  ],
                  [
                    "go to bed",
                    "أنام",
                    "جو تُو بِد"
                  ]
                ]
              },
              "tip": "<b>wake up</b> = تصحى (تفتح عينك)، و<b>get up</b> = تقوم من السرير. ممكن تصحى وتفضل نايم تاني!"
            },
            {
              "h": "٢) المضارع البسيط — he / she / it بياخدوا s",
              "ar": "أهم قاعدة في الدرس: مع <b>I / you / we / they</b> الفعل زي ما هو، ومع <b>he / she / it</b> بنزوّد <b>s</b> في الآخر. الفعل <b>have</b> بيبقى <b>has</b>.",
              "table": {
                "head": [
                  "الضمير",
                  "الفعل",
                  "مثال"
                ],
                "rows": [
                  [
                    "I",
                    "wake up",
                    "I wake up at seven."
                  ],
                  [
                    "you / we / they",
                    "wake up",
                    "They wake up early."
                  ],
                  [
                    "he / she / it",
                    "wakes up",
                    "She wakes up at six."
                  ],
                  [
                    "he / she / it",
                    "has",
                    "He has breakfast at eight."
                  ]
                ]
              },
              "tip": "لو الفعل آخره <b>o, s, sh, ch, x</b> بنزوّد <b>es</b>: <b>go → goes</b>، <b>watch → watches</b>."
            },
            {
              "h": "٣) ظروف التكرار",
              "ar": "عشان تقول الفعل بيتكرر قد إيه: <b>always</b> (دايمًا)، <b>usually</b> (عادة)، <b>sometimes</b> (أحيانًا)، <b>never</b> (أبدًا). مكانها <b>قبل الفعل</b> الأساسي وبعد فعل to be.",
              "en": [
                {
                  "en": "I always have breakfast at eight.",
                  "ar": "أنا دايمًا بفطر الساعة تمانية."
                },
                {
                  "en": "She usually studies in the evening.",
                  "ar": "هي عادة بتذاكر بالليل."
                },
                {
                  "en": "We sometimes watch TV after dinner.",
                  "ar": "أحيانًا بنتفرج على التليفزيون بعد العشا."
                },
                {
                  "en": "I never go to bed late.",
                  "ar": "أنا عمري ما بنام متأخر."
                }
              ],
              "tip": "<b>never</b> بتخلي الجملة منفية لوحدها — متقولش <b>I don’t never</b>."
            },
            {
              "h": "٤) at / in / on في اليوم",
              "ar": "الساعة بـ <b>at</b>، والجزء من اليوم بـ <b>in</b>، واليوم بـ <b>on</b>. الجملة النموذجية: <b>I wake up at seven in the morning.</b>",
              "en": [
                {
                  "en": "I get up at six thirty.",
                  "ar": "بقوم ستة ونص."
                },
                {
                  "en": "I study in the evening.",
                  "ar": "بذاكر بالليل."
                },
                {
                  "en": "I don’t work on Friday.",
                  "ar": "مبشتغلش يوم الجمعة."
                },
                {
                  "en": "He goes to bed at eleven at night.",
                  "ar": "هو بينام الساعة حداشر بالليل."
                }
              ],
              "tip": "الترتيب في الجملة: الفاعل + ظرف التكرار + الفعل + الوقت + المكان."
            },
            {
              "h": "٥) نموذج: يومي",
              "ar": "لو حبيت تحكي يومك، اربط الجمل بأدوات الربط: <b>then</b> (بعدين)، <b>after that</b> (بعد كده)، <b>and</b> (و). متحكيش كل جملة لوحدها — الوصل هو اللي بيخلي الكلام طبيعي.",
              "en": [
                {
                  "en": "I wake up at seven. Then I brush my teeth.",
                  "ar": "بصحى سبعة، وبعدين بغسل سناني."
                },
                {
                  "en": "I have breakfast and go to work.",
                  "ar": "بفطر وأروح الشغل."
                },
                {
                  "en": "After that, I come home and study.",
                  "ar": "بعد كده برجع البيت وأذاكر."
                },
                {
                  "en": "I usually go to bed at eleven.",
                  "ar": "عادة بنام الساعة حداشر."
                }
              ],
              "tip": "لو عايز تحكي عن حد تاني (he / she) متنساش الـ s: <b>She wakes up at six. She has breakfast. She goes to work.</b>"
            }
          ],
          "vocab": [
            {
              "en": "wake up",
              "ar": "أصحى",
              "say": "وِيك أب"
            },
            {
              "en": "get up",
              "ar": "أقوم من السرير",
              "say": "جِت أب"
            },
            {
              "en": "brush my teeth",
              "ar": "أغسل سناني",
              "say": "برَش ماي ثيث"
            },
            {
              "en": "have breakfast",
              "ar": "أفطر",
              "say": "هاف بريكفَست"
            },
            {
              "en": "go to work",
              "ar": "أروح الشغل",
              "say": "جو تُو وِرك"
            },
            {
              "en": "come home",
              "ar": "أرجع البيت",
              "say": "كَم هوم"
            },
            {
              "en": "study",
              "ar": "أذاكر",
              "say": "ستَدي"
            },
            {
              "en": "watch TV",
              "ar": "أتفرج على التليفزيون",
              "say": "واتش تيفي"
            },
            {
              "en": "go to bed",
              "ar": "أنام",
              "say": "جو تُو بِد"
            },
            {
              "en": "always",
              "ar": "دايمًا",
              "say": "ألوِيز"
            },
            {
              "en": "usually",
              "ar": "عادة",
              "say": "يوجُوالي"
            },
            {
              "en": "sometimes",
              "ar": "أحيانًا",
              "say": "سَمتايمز"
            },
            {
              "en": "never",
              "ar": "أبدًا",
              "say": "نِفَر"
            },
            {
              "en": "early",
              "ar": "مبكر",
              "say": "إيرلي"
            },
            {
              "en": "late",
              "ar": "متأخر",
              "say": "لِيت"
            },
            {
              "en": "then",
              "ar": "بعدين",
              "say": "ذِن"
            }
          ],
          "exercises": [
            {
              "a": "mcq",
              "q": "She ___ up at six every day.",
              "options": [
                "wake",
                "wakes",
                "waking"
              ],
              "answer": 1,
              "why": "مع <b>she</b> بنزوّد s: <b>she wakes up</b>."
            },
            {
              "a": "mcq",
              "q": "He ___ breakfast at eight.",
              "options": [
                "have",
                "has",
                "haves"
              ],
              "answer": 1,
              "why": "<b>have</b> مع he / she / it بتبقى <b>has</b>."
            },
            {
              "a": "mcq",
              "q": "I ___ go to bed late. (أبدًا)",
              "options": [
                "always",
                "never",
                "sometimes"
              ],
              "answer": 1,
              "why": "<b>never</b> = أبدًا، وبتحل محل النفي."
            },
            {
              "a": "mcq",
              "q": "I wake up ___ seven.",
              "options": [
                "on",
                "in",
                "at"
              ],
              "answer": 2,
              "why": "الساعة بـ <b>at</b>."
            },
            {
              "a": "mcq",
              "q": "I study ___ the evening.",
              "options": [
                "at",
                "in",
                "on"
              ],
              "answer": 1,
              "why": "الجزء من اليوم بـ <b>in</b>: in the evening."
            },
            {
              "a": "mcq",
              "q": "They ___ to work by bus.",
              "options": [
                "go",
                "goes",
                "going"
              ],
              "answer": 0,
              "why": "مع <b>they</b> الفعل من غير s: <b>go</b>."
            },
            {
              "a": "mcq",
              "q": "I brush ___ teeth after breakfast.",
              "options": [
                "my",
                "me",
                "I"
              ],
              "answer": 0,
              "why": "الملكية: <b>my teeth</b>."
            },
            {
              "a": "gap",
              "q": "He ___ up at seven. (يصحي)",
              "answer": [
                "wakes"
              ],
              "hint": "مع he",
              "why": "مع <b>he</b>: <b>wakes up</b>."
            },
            {
              "a": "gap",
              "q": "I ___ have breakfast at eight. (دايمًا)",
              "answer": [
                "always"
              ],
              "hint": "دايمًا",
              "why": "<b>always</b> مكانها قبل الفعل الأساسي."
            },
            {
              "a": "gap",
              "q": "We come ___ after work. (البيت)",
              "answer": [
                "home"
              ],
              "hint": "البيت",
              "why": "<b>come home</b> — من غير to."
            },
            {
              "a": "gap",
              "q": "I go to ___ at eleven at night.",
              "answer": [
                "bed"
              ],
              "hint": "أنام",
              "why": "<b>go to bed</b> = أنام."
            },
            {
              "a": "gap",
              "q": "She ___ TV after dinner. (بتتفرج)",
              "answer": [
                "watches"
              ],
              "hint": "watch + es",
              "why": "مع she: <b>watches</b> — بنزوّد es بعد ch."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «بقوم الساعة ستة ونص.»",
              "words": [
                "I",
                "get",
                "up",
                "at",
                "six",
                "thirty"
              ],
              "answer": "I get up at six thirty",
              "why": "الفاعل + الفعل + at + الوقت."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «هي عادة بتذاكر بالليل.»",
              "words": [
                "She",
                "usually",
                "studies",
                "in",
                "the",
                "evening"
              ],
              "answer": "She usually studies in the evening",
              "why": "ظرف التكرار بعد الفاعل وقبل الفعل."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «بعد كده برجع البيت وأذاكر.»",
              "words": [
                "After",
                "that",
                "I",
                "come",
                "home",
                "and",
                "study"
              ],
              "answer": "After that I come home and study",
              "why": "After that بتربط الجملتين."
            },
            {
              "a": "match",
              "q": "وصّل كل فعل بمعناه.",
              "pairs": [
                [
                  "wake up",
                  "أصحى"
                ],
                [
                  "get up",
                  "أقوم من السرير"
                ],
                [
                  "go to bed",
                  "أنام"
                ],
                [
                  "come home",
                  "أرجع البيت"
                ]
              ],
              "why": "أربع أفعال أساسية في أي روتين يومي."
            }
          ]
        }
      ]
    },
    "trackShort": "إنجليزي",
    "levelCode": "A1 · A1.2",
    "levelName": "الحياة اليومية — A1.2"
  },
  "a1-2-food-drink": {
    "slug": "a1-2-food-drink",
    "title": "الأكل والشرب",
    "titleEn": "Food & Drink",
    "code": "A1.2 · الدرس ٢",
    "kind": "درس مسجّل",
    "price": "بالاشتراك",
    "minutes": 22,
    "summary": "تطلب أكل وشرب، تقول بتحب إيه ومبتحبش إيه، وتسأل عن السعر والحساب في مطعم.",
    "video": {
      "status": "pending",
      "url": "",
      "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
    },
    "goals": [
      "تسمّي الأكل والشرب الأساسي وتعرف a / an / some",
      "تطلب في مطعم: I’d like… / Can I have…?",
      "تسأل عن السعر والحساب",
      "تقول بتحب إيه ومبتحبش إيه"
    ],
    "sections": [
      {
        "h": "١) أكل وشرب أساسي",
        "ar": "الدرس ده بيبني كلمات بتحتاجها كل يوم. الأكل اللي بيتعدّ (مفرد) بياخد <b>a / an</b>، واللي مبيتعدّش (مية، رز، عيش) بياخد <b>some</b> أو من غيره خالص.",
        "table": {
          "head": [
            "الكلمة",
            "المعنى",
            "النطق"
          ],
          "rows": [
            [
              "bread",
              "عيش",
              "برِد"
            ],
            [
              "rice",
              "رز",
              "رايس"
            ],
            [
              "chicken",
              "فراخ",
              "تشِكِن"
            ],
            [
              "fish",
              "سمك",
              "فِش"
            ],
            [
              "water",
              "ميّة",
              "ووتَر"
            ],
            [
              "tea",
              "شاي",
              "تي"
            ],
            [
              "coffee",
              "قهوة",
              "كوفي"
            ],
            [
              "milk",
              "لبن",
              "مِلك"
            ]
          ]
        },
        "tip": "<b>bread</b> و<b>rice</b> و<b>water</b> مش بنعدّهم: بنقول <b>some bread</b>، مش <b>a bread</b>."
      },
      {
        "h": "٢) أطلب أكل — I’d like / Can I have",
        "ar": "في المطعم أو الكافيه أسلوب الطلب المهذّب: <b>I’d like…</b> (اختصار I would like) أو <b>Can I have…?</b> بعدهم الطلب مباشرة من غير «أنا عايز» الحرفية.",
        "en": [
          {
            "en": "I’d like a cup of tea, please.",
            "ar": "عايز كوباية شاي، لو سمحت."
          },
          {
            "en": "Can I have the chicken, please?",
            "ar": "ممكن الفراخ، لو سمحت؟"
          },
          {
            "en": "I’d like some water.",
            "ar": "عايز شوية ميّة."
          },
          {
            "en": "A bottle of water, please.",
            "ar": "إزازة ميّة، لو سمحت."
          }
        ],
        "tip": "كلمة <b>please</b> مش رفاهية في الإنجليزي — من غيرها الطلب بيبان أمر. وحطها في آخر الطلب."
      },
      {
        "h": "٣) الكمية: a cup of / a glass of / a bottle of",
        "ar": "عشان تقول كمية محتاجة كلمة الكمية + <b>of</b>: <b>a cup of tea</b> (كوباية شاي)، <b>a glass of water</b> (كوباية ميّة)، <b>a bottle of water</b> (إزازة)، <b>a plate of rice</b> (طبق رز).",
        "en": [
          {
            "en": "Two cups of coffee, please.",
            "ar": "اتنين قهوة، لو سمحت."
          },
          {
            "en": "A glass of water, please.",
            "ar": "كوباية ميّة، لو سمحت."
          },
          {
            "en": "I’d like a plate of rice and some fish.",
            "ar": "عايز طبق رز وشوية سمك."
          },
          {
            "en": "How much is a cup of tea?",
            "ar": "كوباية الشاي بكام؟"
          }
        ],
        "tip": "<b>cup</b> للشاي والقهوة، و<b>glass</b> للميّة والعصير، و<b>bottle</b> للإزازة المقفولة."
      },
      {
        "h": "٤) السعر والحساب",
        "ar": "السؤال عن السعر: <b>How much is it?</b> (بكام؟) أو <b>How much are they?</b> (بكام هما؟). والحساب في الآخر: <b>Can I have the bill, please?</b>",
        "en": [
          {
            "en": "How much is it? — It’s fifty pounds.",
            "ar": "بكام؟ — بخمسين جنيه."
          },
          {
            "en": "That’s too expensive.",
            "ar": "ده غالي أوي."
          },
          {
            "en": "Can I have the bill, please?",
            "ar": "ممكن الحساب، لو سمحت؟"
          },
          {
            "en": "Here you are. — Thank you.",
            "ar": "اتفضل. — شكراً."
          }
        ],
        "tip": "في إنجلترا وأمريكا الحساب اسمه <b>bill</b> (أو <b>check</b> في أمريكا)، و<b>receipt</b> هي الفاتورة اللي بتاخدها بعد الدفع."
      },
      {
        "h": "٥) بحب ومبحبش",
        "ar": "عشان تقول رأيك في أكل: <b>I like…</b> / <b>I don’t like…</b> / <b>I love…</b>. ولو بتسأل حد: <b>Do you like…?</b> والرد <b>Yes, I do</b> أو <b>No, I don’t</b>.",
        "en": [
          {
            "en": "I like tea, but I don’t like coffee.",
            "ar": "بحب الشاي، بس مببحبش القهوة."
          },
          {
            "en": "Do you like fish? — Yes, I do.",
            "ar": "بتحب السمك؟ — أيوه."
          },
          {
            "en": "I love chicken with rice.",
            "ar": "بحب الفراخ بالرز أوي."
          },
          {
            "en": "I don’t eat meat.",
            "ar": "مبكلش لحمة."
          }
        ],
        "tip": "بعد <b>like / love / don’t like</b> بنحط اسم أو فعل + <b>-ing</b>: <b>I like cooking</b> (بحب الطبخ)."
      }
    ],
    "vocab": [
      {
        "en": "bread",
        "ar": "عيش",
        "say": "برِد"
      },
      {
        "en": "rice",
        "ar": "رز",
        "say": "رايس"
      },
      {
        "en": "chicken",
        "ar": "فراخ",
        "say": "تشِكِن"
      },
      {
        "en": "fish",
        "ar": "سمك",
        "say": "فِش"
      },
      {
        "en": "water",
        "ar": "ميّة",
        "say": "ووتَر"
      },
      {
        "en": "tea",
        "ar": "شاي",
        "say": "تي"
      },
      {
        "en": "coffee",
        "ar": "قهوة",
        "say": "كوفي"
      },
      {
        "en": "milk",
        "ar": "لبن",
        "say": "مِلك"
      },
      {
        "en": "a cup of",
        "ar": "كوباية",
        "say": "أ كَب أوف"
      },
      {
        "en": "a bottle of",
        "ar": "إزازة",
        "say": "أ بوتِل أوف"
      },
      {
        "en": "I'd like",
        "ar": "عايز (بأدب)",
        "say": "آيد لايك"
      },
      {
        "en": "How much is it?",
        "ar": "بكام؟",
        "say": "هاو مَتش إز إت"
      },
      {
        "en": "the bill",
        "ar": "الحساب",
        "say": "ذَ بِل"
      },
      {
        "en": "breakfast",
        "ar": "فطار",
        "say": "بريكفَست"
      },
      {
        "en": "lunch",
        "ar": "غدا",
        "say": "لَنش"
      },
      {
        "en": "dinner",
        "ar": "عشا",
        "say": "دِنَر"
      }
    ],
    "exercises": [
      {
        "a": "mcq",
        "q": "I’d like ___ cup of tea, please.",
        "options": [
          "a",
          "some",
          "an"
        ],
        "answer": 0,
        "why": "<b>cup</b> اسم بيتعدّ ومفرد → <b>a cup of tea</b>."
      },
      {
        "a": "mcq",
        "q": "Can I have ___ water, please?",
        "options": [
          "a",
          "an",
          "some"
        ],
        "answer": 2,
        "why": "<b>water</b> مبيتعدّش → <b>some water</b>."
      },
      {
        "a": "mcq",
        "q": "___ much is a glass of juice?",
        "options": [
          "How",
          "What",
          "Where"
        ],
        "answer": 0,
        "why": "السؤال عن السعر: <b>How much is…?</b>"
      },
      {
        "a": "mcq",
        "q": "Can I have the ___, please? (الحساب)",
        "options": [
          "bill",
          "bread",
          "milk"
        ],
        "answer": 0,
        "why": "الحساب = <b>the bill</b>."
      },
      {
        "a": "mcq",
        "q": "I ___ like coffee. (مببحبش)",
        "options": [
          "do",
          "don’t",
          "not"
        ],
        "answer": 1,
        "why": "النفي: <b>I don’t like coffee</b>."
      },
      {
        "a": "mcq",
        "q": "We eat ___ in the morning.",
        "options": [
          "dinner",
          "breakfast",
          "lunch"
        ],
        "answer": 1,
        "why": "فطار الصبح = <b>breakfast</b>."
      },
      {
        "a": "mcq",
        "q": "Two ___ of coffee, please.",
        "options": [
          "cup",
          "cups",
          "a cup"
        ],
        "answer": 1,
        "why": "بعد الرقم الجمع بياخد s: <b>two cups</b>."
      },
      {
        "a": "gap",
        "q": "I’d like a ___ of water. (إزازة)",
        "answer": [
          "bottle"
        ],
        "hint": "إزازة",
        "why": "<b>a bottle of water</b>."
      },
      {
        "a": "gap",
        "q": "How ___ is it? — It’s thirty pounds.",
        "answer": [
          "much"
        ],
        "hint": "السؤال عن السعر",
        "why": "<b>How much</b> للسعر، و<b>how many</b> للعدد."
      },
      {
        "a": "gap",
        "q": "I don’t like ___. (قهوة)",
        "answer": [
          "coffee"
        ],
        "hint": "قهوة",
        "why": "<b>coffee</b> = قهوة."
      },
      {
        "a": "gap",
        "q": "Do you ___ fish? — Yes, I do.",
        "answer": [
          "like"
        ],
        "hint": "بتحب",
        "why": "السؤال: <b>Do you like…?</b>"
      },
      {
        "a": "gap",
        "q": "We have ___ at eight in the evening. (عشا)",
        "answer": [
          "dinner"
        ],
        "hint": "عشا",
        "why": "<b>dinner</b> = عشا."
      },
      {
        "a": "order",
        "q": "رتّب الكلمات: «عايز كوباية شاي، لو سمحت.»",
        "words": [
          "I'd",
          "like",
          "a",
          "cup",
          "of",
          "tea",
          "please"
        ],
        "answer": "I'd like a cup of tea please",
        "why": "I’d like + الكمية + اللي عايزه + please."
      },
      {
        "a": "order",
        "q": "رتّب الكلمات: «ممكن الحساب، لو سمحت؟»",
        "words": [
          "Can",
          "I",
          "have",
          "the",
          "bill",
          "please"
        ],
        "answer": "Can I have the bill please",
        "why": "الطلب المهذّب: Can I have + الحاجة + please."
      },
      {
        "a": "order",
        "q": "رتّب الكلمات: «بحب الشاي، بس مببحبش القهوة.»",
        "words": [
          "I",
          "like",
          "tea",
          "but",
          "I",
          "don't",
          "like",
          "coffee"
        ],
        "answer": "I like tea but I don't like coffee",
        "why": "but بتربط الجملتين، وبعدها النفي بـ don’t."
      },
      {
        "a": "match",
        "q": "وصّل كل كلمة بمعناها.",
        "pairs": [
          [
            "breakfast",
            "فطار"
          ],
          [
            "lunch",
            "غدا"
          ],
          [
            "dinner",
            "عشا"
          ],
          [
            "bill",
            "الحساب"
          ]
        ],
        "why": "تلات وجبات + الحساب — كلهم بيتكرروا في أي مطعم."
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
          "lessons": [
            {
              "slug": "a1-2-numbers-time",
              "title": "الأرقام والوقت",
              "titleEn": "Numbers & Telling Time",
              "code": "A1.2 · الدرس ١",
              "kind": "درس مسجّل",
              "price": "بالاشتراك",
              "minutes": 22,
              "summary": "أول درس في A1.2: الأرقام من واحد لمية، وتسأل عن الساعة وتقول الوقت، وأيام الأسبوع.",
              "video": {
                "status": "pending",
                "url": "",
                "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
              },
              "goals": [
                "تعدّ من ١ لـ ٢٠ وتفهم العشرات والمئات",
                "تسأل «What time is it?» وتقول الوقت بالساعة والربع والنص",
                "تستخدم at مع الوقت و on مع اليوم",
                "تتكلم عن ميعاد: «عندي درس الساعة ٧»"
              ],
              "sections": [
                {
                  "h": "١) الأرقام من ١ لـ ٢٠",
                  "ar": "الأرقام أول حاجة محتاجها في أي لغة: السعر، الميعاد، رقم الموبايل. من ١ لـ ١٢ بنحفظهم زي ما هما، ومن ١٣ لـ ١٩ بناخد رقم الوحدات ونضيف <b>-teen</b> في الآخر، ما عدا <b>thirteen</b> و<b>fifteen</b> بنشيل حرف منهم.",
                  "table": {
                    "head": [
                      "الرقم",
                      "بالإنجليزي",
                      "النطق"
                    ],
                    "rows": [
                      [
                        "1",
                        "one",
                        "وَن"
                      ],
                      [
                        "2",
                        "two",
                        "تُو"
                      ],
                      [
                        "3",
                        "three",
                        "ثري"
                      ],
                      [
                        "4",
                        "four",
                        "فور"
                      ],
                      [
                        "5",
                        "five",
                        "فايف"
                      ],
                      [
                        "6",
                        "six",
                        "سِكس"
                      ],
                      [
                        "7",
                        "seven",
                        "سِفَن"
                      ],
                      [
                        "8",
                        "eight",
                        "إيت"
                      ],
                      [
                        "9",
                        "nine",
                        "ناين"
                      ],
                      [
                        "10",
                        "ten",
                        "تِن"
                      ]
                    ]
                  },
                  "tip": "خد بالك من الفرق في النطق بين <b>thirteen</b> (١٣) و<b>thirty</b> (٣٠): الأول آخره «ـتين» مشدد، والتاني آخره «ـتي»."
                },
                {
                  "h": "٢) العشرات والمئات",
                  "ar": "العشرات كلها بآخر <b>-ty</b>: twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety. وبعد المية بنقول <b>a hundred</b>، والأرقام المركبة بتتجمع بشرطة: <b>twenty-one</b> (٢١)، <b>forty-five</b> (٤٥).",
                  "en": [
                    {
                      "en": "I am twenty years old.",
                      "ar": "عندي عشرين سنة."
                    },
                    {
                      "en": "The book costs ninety-five pounds.",
                      "ar": "الكتاب بخمسة وتسعين جنيه."
                    },
                    {
                      "en": "There are sixty minutes in an hour.",
                      "ar": "في ستين دقيقة في الساعة."
                    },
                    {
                      "en": "My number is zero one two, three four five.",
                      "ar": "رقمي صفر واحد اتنين، تلاتة أربعة خمسة."
                    }
                  ],
                  "tip": "في أرقام التليفون بنقول كل رقم لوحده، و<b>0</b> بنسميها <b>zero</b> أو <b>oh</b>: «oh one oh…»."
                },
                {
                  "h": "٣) تسأل عن الساعة — What time is it?",
                  "ar": "السؤال الثابت: <b>What time is it?</b> أو <b>What's the time?</b> والرد بيبدأ بـ <b>It's…</b> الساعة بالظبط بنقول <b>It's seven o'clock</b>. والربع والنص والثلث بنستخدم <b>past</b> (بعد الساعة) و<b>to</b> (قبل الساعة الجاية).",
                  "table": {
                    "head": [
                      "الوقت",
                      "بالإنجليزي",
                      "المعنى"
                    ],
                    "rows": [
                      [
                        "7:00",
                        "It's seven o'clock",
                        "الساعة سبعة"
                      ],
                      [
                        "7:15",
                        "It's quarter past seven",
                        "سبعة وربع"
                      ],
                      [
                        "7:30",
                        "It's half past seven",
                        "سبعة ونص"
                      ],
                      [
                        "7:45",
                        "It's quarter to eight",
                        "تلاتة إلا ربع"
                      ],
                      [
                        "7:10",
                        "It's ten past seven",
                        "سبعة وعشرة"
                      ]
                    ]
                  },
                  "tip": "في الإنجليزي بنقول <b>quarter to eight</b> لـ ٧:٤٥ — يعني «ربع قبل التمانية». عكس العربي اللي بيعدّ للورا من الساعة الجاية."
                },
                {
                  "h": "٤) at للوقت و on لليوم",
                  "ar": "قاعدة صغيرة بتفرق كتير: <b>at</b> مع الساعة، <b>on</b> مع اليوم، <b>in</b> مع الجزء من اليوم (الصبح/بالليل) والشهر.",
                  "en": [
                    {
                      "en": "The lesson starts at seven o’clock.",
                      "ar": "الدرس يبدأ الساعة سبعة."
                    },
                    {
                      "en": "I have English on Monday.",
                      "ar": "عندي إنجليزي يوم الاتنين."
                    },
                    {
                      "en": "I study in the morning.",
                      "ar": "بذاكر الصبح."
                    },
                    {
                      "en": "See you at half past six.",
                      "ar": "أشوفك ستة ونص."
                    }
                  ],
                  "tip": "بنقول <b>at night</b> مش <b>in the night</b>، لكن <b>in the morning</b> و<b>in the afternoon</b> و<b>in the evening</b>."
                },
                {
                  "h": "٥) أيام الأسبوع",
                  "ar": "أيام الأسبوع بتبدأ بحرف كابيتال دايمًا في الإنجليزي: <b>Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday</b>. والويك إند = <b>Saturday</b> و<b>Sunday</b>.",
                  "en": [
                    {
                      "en": "Today is Wednesday.",
                      "ar": "النهاردة الأربع."
                    },
                    {
                      "en": "The exam is on Sunday morning.",
                      "ar": "الامتحان يوم الحد الصبح."
                    },
                    {
                      "en": "I am free on Friday.",
                      "ar": "أنا فاضي يوم الجمعة."
                    },
                    {
                      "en": "The week has seven days.",
                      "ar": "الأسبوع فيه سبعة أيام."
                    }
                  ],
                  "tip": "خد بالك من نطق <b>Wednesday</b> — بنقولها «وِنزدي» والـ d الوسطانية مش بتتنطق."
                }
              ],
              "vocab": [
                {
                  "en": "one",
                  "ar": "واحد",
                  "say": "وَن"
                },
                {
                  "en": "two",
                  "ar": "اتنين",
                  "say": "تُو"
                },
                {
                  "en": "three",
                  "ar": "تلاتة",
                  "say": "ثري"
                },
                {
                  "en": "ten",
                  "ar": "عشرة",
                  "say": "تِن"
                },
                {
                  "en": "twenty",
                  "ar": "عشرين",
                  "say": "توِنتي"
                },
                {
                  "en": "hundred",
                  "ar": "مية",
                  "say": "هَندرِد"
                },
                {
                  "en": "hour",
                  "ar": "ساعة (مدة)",
                  "say": "آوَر"
                },
                {
                  "en": "minute",
                  "ar": "دقيقة",
                  "say": "مِنِت"
                },
                {
                  "en": "o'clock",
                  "ar": "بالظبط (مع الساعة)",
                  "say": "أوكلاك"
                },
                {
                  "en": "quarter past",
                  "ar": "وربع",
                  "say": "كوَارتَر باست"
                },
                {
                  "en": "half past",
                  "ar": "ونص",
                  "say": "هاف باست"
                },
                {
                  "en": "quarter to",
                  "ar": "إلا ربع",
                  "say": "كوَارتَر تُو"
                },
                {
                  "en": "What time is it?",
                  "ar": "الساعة كام؟",
                  "say": "وات تايم إز إت"
                },
                {
                  "en": "Monday",
                  "ar": "الاتنين",
                  "say": "مَندي"
                },
                {
                  "en": "Wednesday",
                  "ar": "الأربع",
                  "say": "وِنزدي"
                },
                {
                  "en": "week",
                  "ar": "أسبوع",
                  "say": "وِيك"
                }
              ],
              "exercises": [
                {
                  "a": "mcq",
                  "q": "There are ___ minutes in an hour.",
                  "options": [
                    "sixty",
                    "sixteen",
                    "six"
                  ],
                  "answer": 0,
                  "why": "<b>sixty</b> = ٦٠. <b>sixteen</b> = ١٦، و<b>six</b> = ٦."
                },
                {
                  "a": "mcq",
                  "q": "It's 7:15. It's ___ past seven.",
                  "options": [
                    "half",
                    "quarter",
                    "ten"
                  ],
                  "answer": 1,
                  "why": "الربع = <b>quarter</b>. النص = <b>half</b>."
                },
                {
                  "a": "mcq",
                  "q": "It's 7:30. It's ___ seven.",
                  "options": [
                    "half past",
                    "quarter to",
                    "quarter past"
                  ],
                  "answer": 0,
                  "why": "٧:٣٠ = <b>half past seven</b>."
                },
                {
                  "a": "mcq",
                  "q": "The lesson starts ___ seven o’clock.",
                  "options": [
                    "on",
                    "in",
                    "at"
                  ],
                  "answer": 2,
                  "why": "مع الساعة بنستخدم <b>at</b>."
                },
                {
                  "a": "mcq",
                  "q": "I have English ___ Monday.",
                  "options": [
                    "at",
                    "on",
                    "in"
                  ],
                  "answer": 1,
                  "why": "مع اليوم بنستخدم <b>on</b>: on Monday."
                },
                {
                  "a": "mcq",
                  "q": "Twenty + one = ___",
                  "options": [
                    "twenty-one",
                    "twelve",
                    "twenty-ten"
                  ],
                  "answer": 0,
                  "why": "٢١ = <b>twenty-one</b>، وبنكتبها بشرطة."
                },
                {
                  "a": "gap",
                  "q": "It’s 7:45. It’s quarter ___ eight.",
                  "answer": [
                    "to"
                  ],
                  "hint": "إلا ربع",
                  "why": "٧:٤٥ = <b>quarter to eight</b> — ربع قبل التمانية."
                },
                {
                  "a": "gap",
                  "q": "There are seven days in a ___.",
                  "answer": [
                    "week"
                  ],
                  "hint": "أسبوع",
                  "why": "<b>week</b> = أسبوع."
                },
                {
                  "a": "gap",
                  "q": "I study in the ___ . (الصبح)",
                  "answer": [
                    "morning"
                  ],
                  "hint": "الصبح",
                  "why": "<b>in the morning</b> — الجزء من اليوم بياخد in."
                },
                {
                  "a": "gap",
                  "q": "Ten, eleven, twelve, ___, fourteen.",
                  "answer": [
                    "thirteen"
                  ],
                  "hint": "١٣",
                  "why": "<b>thirteen</b> = ١٣، وآخرها -teen."
                },
                {
                  "a": "gap",
                  "q": "What ___ is it? — It’s six o’clock.",
                  "answer": [
                    "time"
                  ],
                  "hint": "السؤال عن الساعة",
                  "why": "السؤال الثابت: <b>What time is it?</b>"
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «الساعة سبعة بالظبط.»",
                  "words": [
                    "It's",
                    "seven",
                    "o'clock"
                  ],
                  "answer": "It's seven o'clock",
                  "why": "الرد بيبدأ بـ It’s + الرقم + o’clock."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «عندي إنجليزي يوم الاتنين.»",
                  "words": [
                    "I",
                    "have",
                    "English",
                    "on",
                    "Monday"
                  ],
                  "answer": "I have English on Monday",
                  "why": "الفاعل + الفعل + المفعول + on + اليوم."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «الدرس يبدأ الساعة تمانية.»",
                  "words": [
                    "The",
                    "lesson",
                    "starts",
                    "at",
                    "eight"
                  ],
                  "answer": "The lesson starts at eight",
                  "why": "at + الساعة في آخر الجملة."
                },
                {
                  "a": "match",
                  "q": "وصّل كل رقم بالكلمة الصح.",
                  "pairs": [
                    [
                      "30",
                      "thirty"
                    ],
                    [
                      "13",
                      "thirteen"
                    ],
                    [
                      "100",
                      "a hundred"
                    ],
                    [
                      "45",
                      "forty-five"
                    ]
                  ],
                  "why": "العشرات بآخر -ty، والمراهقين (١٣–١٩) بآخر -teen."
                }
              ]
            },
            {
              "slug": "a1-2-food-drink",
              "title": "الأكل والشرب",
              "titleEn": "Food & Drink",
              "code": "A1.2 · الدرس ٢",
              "kind": "درس مسجّل",
              "price": "بالاشتراك",
              "minutes": 22,
              "summary": "تطلب أكل وشرب، تقول بتحب إيه ومبتحبش إيه، وتسأل عن السعر والحساب في مطعم.",
              "video": {
                "status": "pending",
                "url": "",
                "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
              },
              "goals": [
                "تسمّي الأكل والشرب الأساسي وتعرف a / an / some",
                "تطلب في مطعم: I’d like… / Can I have…?",
                "تسأل عن السعر والحساب",
                "تقول بتحب إيه ومبتحبش إيه"
              ],
              "sections": [
                {
                  "h": "١) أكل وشرب أساسي",
                  "ar": "الدرس ده بيبني كلمات بتحتاجها كل يوم. الأكل اللي بيتعدّ (مفرد) بياخد <b>a / an</b>، واللي مبيتعدّش (مية، رز، عيش) بياخد <b>some</b> أو من غيره خالص.",
                  "table": {
                    "head": [
                      "الكلمة",
                      "المعنى",
                      "النطق"
                    ],
                    "rows": [
                      [
                        "bread",
                        "عيش",
                        "برِد"
                      ],
                      [
                        "rice",
                        "رز",
                        "رايس"
                      ],
                      [
                        "chicken",
                        "فراخ",
                        "تشِكِن"
                      ],
                      [
                        "fish",
                        "سمك",
                        "فِش"
                      ],
                      [
                        "water",
                        "ميّة",
                        "ووتَر"
                      ],
                      [
                        "tea",
                        "شاي",
                        "تي"
                      ],
                      [
                        "coffee",
                        "قهوة",
                        "كوفي"
                      ],
                      [
                        "milk",
                        "لبن",
                        "مِلك"
                      ]
                    ]
                  },
                  "tip": "<b>bread</b> و<b>rice</b> و<b>water</b> مش بنعدّهم: بنقول <b>some bread</b>، مش <b>a bread</b>."
                },
                {
                  "h": "٢) أطلب أكل — I’d like / Can I have",
                  "ar": "في المطعم أو الكافيه أسلوب الطلب المهذّب: <b>I’d like…</b> (اختصار I would like) أو <b>Can I have…?</b> بعدهم الطلب مباشرة من غير «أنا عايز» الحرفية.",
                  "en": [
                    {
                      "en": "I’d like a cup of tea, please.",
                      "ar": "عايز كوباية شاي، لو سمحت."
                    },
                    {
                      "en": "Can I have the chicken, please?",
                      "ar": "ممكن الفراخ، لو سمحت؟"
                    },
                    {
                      "en": "I’d like some water.",
                      "ar": "عايز شوية ميّة."
                    },
                    {
                      "en": "A bottle of water, please.",
                      "ar": "إزازة ميّة، لو سمحت."
                    }
                  ],
                  "tip": "كلمة <b>please</b> مش رفاهية في الإنجليزي — من غيرها الطلب بيبان أمر. وحطها في آخر الطلب."
                },
                {
                  "h": "٣) الكمية: a cup of / a glass of / a bottle of",
                  "ar": "عشان تقول كمية محتاجة كلمة الكمية + <b>of</b>: <b>a cup of tea</b> (كوباية شاي)، <b>a glass of water</b> (كوباية ميّة)، <b>a bottle of water</b> (إزازة)، <b>a plate of rice</b> (طبق رز).",
                  "en": [
                    {
                      "en": "Two cups of coffee, please.",
                      "ar": "اتنين قهوة، لو سمحت."
                    },
                    {
                      "en": "A glass of water, please.",
                      "ar": "كوباية ميّة، لو سمحت."
                    },
                    {
                      "en": "I’d like a plate of rice and some fish.",
                      "ar": "عايز طبق رز وشوية سمك."
                    },
                    {
                      "en": "How much is a cup of tea?",
                      "ar": "كوباية الشاي بكام؟"
                    }
                  ],
                  "tip": "<b>cup</b> للشاي والقهوة، و<b>glass</b> للميّة والعصير، و<b>bottle</b> للإزازة المقفولة."
                },
                {
                  "h": "٤) السعر والحساب",
                  "ar": "السؤال عن السعر: <b>How much is it?</b> (بكام؟) أو <b>How much are they?</b> (بكام هما؟). والحساب في الآخر: <b>Can I have the bill, please?</b>",
                  "en": [
                    {
                      "en": "How much is it? — It’s fifty pounds.",
                      "ar": "بكام؟ — بخمسين جنيه."
                    },
                    {
                      "en": "That’s too expensive.",
                      "ar": "ده غالي أوي."
                    },
                    {
                      "en": "Can I have the bill, please?",
                      "ar": "ممكن الحساب، لو سمحت؟"
                    },
                    {
                      "en": "Here you are. — Thank you.",
                      "ar": "اتفضل. — شكراً."
                    }
                  ],
                  "tip": "في إنجلترا وأمريكا الحساب اسمه <b>bill</b> (أو <b>check</b> في أمريكا)، و<b>receipt</b> هي الفاتورة اللي بتاخدها بعد الدفع."
                },
                {
                  "h": "٥) بحب ومبحبش",
                  "ar": "عشان تقول رأيك في أكل: <b>I like…</b> / <b>I don’t like…</b> / <b>I love…</b>. ولو بتسأل حد: <b>Do you like…?</b> والرد <b>Yes, I do</b> أو <b>No, I don’t</b>.",
                  "en": [
                    {
                      "en": "I like tea, but I don’t like coffee.",
                      "ar": "بحب الشاي، بس مببحبش القهوة."
                    },
                    {
                      "en": "Do you like fish? — Yes, I do.",
                      "ar": "بتحب السمك؟ — أيوه."
                    },
                    {
                      "en": "I love chicken with rice.",
                      "ar": "بحب الفراخ بالرز أوي."
                    },
                    {
                      "en": "I don’t eat meat.",
                      "ar": "مبكلش لحمة."
                    }
                  ],
                  "tip": "بعد <b>like / love / don’t like</b> بنحط اسم أو فعل + <b>-ing</b>: <b>I like cooking</b> (بحب الطبخ)."
                }
              ],
              "vocab": [
                {
                  "en": "bread",
                  "ar": "عيش",
                  "say": "برِد"
                },
                {
                  "en": "rice",
                  "ar": "رز",
                  "say": "رايس"
                },
                {
                  "en": "chicken",
                  "ar": "فراخ",
                  "say": "تشِكِن"
                },
                {
                  "en": "fish",
                  "ar": "سمك",
                  "say": "فِش"
                },
                {
                  "en": "water",
                  "ar": "ميّة",
                  "say": "ووتَر"
                },
                {
                  "en": "tea",
                  "ar": "شاي",
                  "say": "تي"
                },
                {
                  "en": "coffee",
                  "ar": "قهوة",
                  "say": "كوفي"
                },
                {
                  "en": "milk",
                  "ar": "لبن",
                  "say": "مِلك"
                },
                {
                  "en": "a cup of",
                  "ar": "كوباية",
                  "say": "أ كَب أوف"
                },
                {
                  "en": "a bottle of",
                  "ar": "إزازة",
                  "say": "أ بوتِل أوف"
                },
                {
                  "en": "I'd like",
                  "ar": "عايز (بأدب)",
                  "say": "آيد لايك"
                },
                {
                  "en": "How much is it?",
                  "ar": "بكام؟",
                  "say": "هاو مَتش إز إت"
                },
                {
                  "en": "the bill",
                  "ar": "الحساب",
                  "say": "ذَ بِل"
                },
                {
                  "en": "breakfast",
                  "ar": "فطار",
                  "say": "بريكفَست"
                },
                {
                  "en": "lunch",
                  "ar": "غدا",
                  "say": "لَنش"
                },
                {
                  "en": "dinner",
                  "ar": "عشا",
                  "say": "دِنَر"
                }
              ],
              "exercises": [
                {
                  "a": "mcq",
                  "q": "I’d like ___ cup of tea, please.",
                  "options": [
                    "a",
                    "some",
                    "an"
                  ],
                  "answer": 0,
                  "why": "<b>cup</b> اسم بيتعدّ ومفرد → <b>a cup of tea</b>."
                },
                {
                  "a": "mcq",
                  "q": "Can I have ___ water, please?",
                  "options": [
                    "a",
                    "an",
                    "some"
                  ],
                  "answer": 2,
                  "why": "<b>water</b> مبيتعدّش → <b>some water</b>."
                },
                {
                  "a": "mcq",
                  "q": "___ much is a glass of juice?",
                  "options": [
                    "How",
                    "What",
                    "Where"
                  ],
                  "answer": 0,
                  "why": "السؤال عن السعر: <b>How much is…?</b>"
                },
                {
                  "a": "mcq",
                  "q": "Can I have the ___, please? (الحساب)",
                  "options": [
                    "bill",
                    "bread",
                    "milk"
                  ],
                  "answer": 0,
                  "why": "الحساب = <b>the bill</b>."
                },
                {
                  "a": "mcq",
                  "q": "I ___ like coffee. (مببحبش)",
                  "options": [
                    "do",
                    "don’t",
                    "not"
                  ],
                  "answer": 1,
                  "why": "النفي: <b>I don’t like coffee</b>."
                },
                {
                  "a": "mcq",
                  "q": "We eat ___ in the morning.",
                  "options": [
                    "dinner",
                    "breakfast",
                    "lunch"
                  ],
                  "answer": 1,
                  "why": "فطار الصبح = <b>breakfast</b>."
                },
                {
                  "a": "mcq",
                  "q": "Two ___ of coffee, please.",
                  "options": [
                    "cup",
                    "cups",
                    "a cup"
                  ],
                  "answer": 1,
                  "why": "بعد الرقم الجمع بياخد s: <b>two cups</b>."
                },
                {
                  "a": "gap",
                  "q": "I’d like a ___ of water. (إزازة)",
                  "answer": [
                    "bottle"
                  ],
                  "hint": "إزازة",
                  "why": "<b>a bottle of water</b>."
                },
                {
                  "a": "gap",
                  "q": "How ___ is it? — It’s thirty pounds.",
                  "answer": [
                    "much"
                  ],
                  "hint": "السؤال عن السعر",
                  "why": "<b>How much</b> للسعر، و<b>how many</b> للعدد."
                },
                {
                  "a": "gap",
                  "q": "I don’t like ___. (قهوة)",
                  "answer": [
                    "coffee"
                  ],
                  "hint": "قهوة",
                  "why": "<b>coffee</b> = قهوة."
                },
                {
                  "a": "gap",
                  "q": "Do you ___ fish? — Yes, I do.",
                  "answer": [
                    "like"
                  ],
                  "hint": "بتحب",
                  "why": "السؤال: <b>Do you like…?</b>"
                },
                {
                  "a": "gap",
                  "q": "We have ___ at eight in the evening. (عشا)",
                  "answer": [
                    "dinner"
                  ],
                  "hint": "عشا",
                  "why": "<b>dinner</b> = عشا."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «عايز كوباية شاي، لو سمحت.»",
                  "words": [
                    "I'd",
                    "like",
                    "a",
                    "cup",
                    "of",
                    "tea",
                    "please"
                  ],
                  "answer": "I'd like a cup of tea please",
                  "why": "I’d like + الكمية + اللي عايزه + please."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «ممكن الحساب، لو سمحت؟»",
                  "words": [
                    "Can",
                    "I",
                    "have",
                    "the",
                    "bill",
                    "please"
                  ],
                  "answer": "Can I have the bill please",
                  "why": "الطلب المهذّب: Can I have + الحاجة + please."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «بحب الشاي، بس مببحبش القهوة.»",
                  "words": [
                    "I",
                    "like",
                    "tea",
                    "but",
                    "I",
                    "don't",
                    "like",
                    "coffee"
                  ],
                  "answer": "I like tea but I don't like coffee",
                  "why": "but بتربط الجملتين، وبعدها النفي بـ don’t."
                },
                {
                  "a": "match",
                  "q": "وصّل كل كلمة بمعناها.",
                  "pairs": [
                    [
                      "breakfast",
                      "فطار"
                    ],
                    [
                      "lunch",
                      "غدا"
                    ],
                    [
                      "dinner",
                      "عشا"
                    ],
                    [
                      "bill",
                      "الحساب"
                    ]
                  ],
                  "why": "تلات وجبات + الحساب — كلهم بيتكرروا في أي مطعم."
                }
              ]
            },
            {
              "slug": "a1-2-daily-routine",
              "title": "الروتين اليومي",
              "titleEn": "Daily Routine",
              "code": "A1.2 · الدرس ٣",
              "kind": "درس مسجّل",
              "price": "بالاشتراك",
              "minutes": 24,
              "summary": "آخر درس في A1.2: تحكي يومك من الصحيان للنوم، وتستخدم المضارع البسيط وظروف التكرار.",
              "video": {
                "status": "pending",
                "url": "",
                "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
              },
              "goals": [
                "تحكي يومك بعشر جمل متصلة",
                "تصرّف المضارع البسيط مع I / you / we / they و he / she / it",
                "تستخدم always / usually / sometimes / never في مكانها الصح",
                "تفرّق بين at / in / on في اليوم"
              ],
              "sections": [
                {
                  "h": "١) أفعال اليوم",
                  "ar": "الروتين اليومي بيتحكي بأفعال قصيرة متكررة. الفعل مع <b>I</b> بييجي زي ما هو، من غير أي إضافة.",
                  "table": {
                    "head": [
                      "الفعل",
                      "المعنى",
                      "النطق"
                    ],
                    "rows": [
                      [
                        "wake up",
                        "أصحى",
                        "وِيك أب"
                      ],
                      [
                        "get up",
                        "أقوم من السرير",
                        "جِت أب"
                      ],
                      [
                        "brush my teeth",
                        "أغسل سناني",
                        "برَش ماي ثيث"
                      ],
                      [
                        "have breakfast",
                        "أفطر",
                        "هاف بريكفَست"
                      ],
                      [
                        "go to work",
                        "أروح الشغل",
                        "جو تُو وِرك"
                      ],
                      [
                        "come home",
                        "أرجع البيت",
                        "كَم هوم"
                      ],
                      [
                        "study",
                        "أذاكر",
                        "ستَدي"
                      ],
                      [
                        "go to bed",
                        "أنام",
                        "جو تُو بِد"
                      ]
                    ]
                  },
                  "tip": "<b>wake up</b> = تصحى (تفتح عينك)، و<b>get up</b> = تقوم من السرير. ممكن تصحى وتفضل نايم تاني!"
                },
                {
                  "h": "٢) المضارع البسيط — he / she / it بياخدوا s",
                  "ar": "أهم قاعدة في الدرس: مع <b>I / you / we / they</b> الفعل زي ما هو، ومع <b>he / she / it</b> بنزوّد <b>s</b> في الآخر. الفعل <b>have</b> بيبقى <b>has</b>.",
                  "table": {
                    "head": [
                      "الضمير",
                      "الفعل",
                      "مثال"
                    ],
                    "rows": [
                      [
                        "I",
                        "wake up",
                        "I wake up at seven."
                      ],
                      [
                        "you / we / they",
                        "wake up",
                        "They wake up early."
                      ],
                      [
                        "he / she / it",
                        "wakes up",
                        "She wakes up at six."
                      ],
                      [
                        "he / she / it",
                        "has",
                        "He has breakfast at eight."
                      ]
                    ]
                  },
                  "tip": "لو الفعل آخره <b>o, s, sh, ch, x</b> بنزوّد <b>es</b>: <b>go → goes</b>، <b>watch → watches</b>."
                },
                {
                  "h": "٣) ظروف التكرار",
                  "ar": "عشان تقول الفعل بيتكرر قد إيه: <b>always</b> (دايمًا)، <b>usually</b> (عادة)، <b>sometimes</b> (أحيانًا)، <b>never</b> (أبدًا). مكانها <b>قبل الفعل</b> الأساسي وبعد فعل to be.",
                  "en": [
                    {
                      "en": "I always have breakfast at eight.",
                      "ar": "أنا دايمًا بفطر الساعة تمانية."
                    },
                    {
                      "en": "She usually studies in the evening.",
                      "ar": "هي عادة بتذاكر بالليل."
                    },
                    {
                      "en": "We sometimes watch TV after dinner.",
                      "ar": "أحيانًا بنتفرج على التليفزيون بعد العشا."
                    },
                    {
                      "en": "I never go to bed late.",
                      "ar": "أنا عمري ما بنام متأخر."
                    }
                  ],
                  "tip": "<b>never</b> بتخلي الجملة منفية لوحدها — متقولش <b>I don’t never</b>."
                },
                {
                  "h": "٤) at / in / on في اليوم",
                  "ar": "الساعة بـ <b>at</b>، والجزء من اليوم بـ <b>in</b>، واليوم بـ <b>on</b>. الجملة النموذجية: <b>I wake up at seven in the morning.</b>",
                  "en": [
                    {
                      "en": "I get up at six thirty.",
                      "ar": "بقوم ستة ونص."
                    },
                    {
                      "en": "I study in the evening.",
                      "ar": "بذاكر بالليل."
                    },
                    {
                      "en": "I don’t work on Friday.",
                      "ar": "مبشتغلش يوم الجمعة."
                    },
                    {
                      "en": "He goes to bed at eleven at night.",
                      "ar": "هو بينام الساعة حداشر بالليل."
                    }
                  ],
                  "tip": "الترتيب في الجملة: الفاعل + ظرف التكرار + الفعل + الوقت + المكان."
                },
                {
                  "h": "٥) نموذج: يومي",
                  "ar": "لو حبيت تحكي يومك، اربط الجمل بأدوات الربط: <b>then</b> (بعدين)، <b>after that</b> (بعد كده)، <b>and</b> (و). متحكيش كل جملة لوحدها — الوصل هو اللي بيخلي الكلام طبيعي.",
                  "en": [
                    {
                      "en": "I wake up at seven. Then I brush my teeth.",
                      "ar": "بصحى سبعة، وبعدين بغسل سناني."
                    },
                    {
                      "en": "I have breakfast and go to work.",
                      "ar": "بفطر وأروح الشغل."
                    },
                    {
                      "en": "After that, I come home and study.",
                      "ar": "بعد كده برجع البيت وأذاكر."
                    },
                    {
                      "en": "I usually go to bed at eleven.",
                      "ar": "عادة بنام الساعة حداشر."
                    }
                  ],
                  "tip": "لو عايز تحكي عن حد تاني (he / she) متنساش الـ s: <b>She wakes up at six. She has breakfast. She goes to work.</b>"
                }
              ],
              "vocab": [
                {
                  "en": "wake up",
                  "ar": "أصحى",
                  "say": "وِيك أب"
                },
                {
                  "en": "get up",
                  "ar": "أقوم من السرير",
                  "say": "جِت أب"
                },
                {
                  "en": "brush my teeth",
                  "ar": "أغسل سناني",
                  "say": "برَش ماي ثيث"
                },
                {
                  "en": "have breakfast",
                  "ar": "أفطر",
                  "say": "هاف بريكفَست"
                },
                {
                  "en": "go to work",
                  "ar": "أروح الشغل",
                  "say": "جو تُو وِرك"
                },
                {
                  "en": "come home",
                  "ar": "أرجع البيت",
                  "say": "كَم هوم"
                },
                {
                  "en": "study",
                  "ar": "أذاكر",
                  "say": "ستَدي"
                },
                {
                  "en": "watch TV",
                  "ar": "أتفرج على التليفزيون",
                  "say": "واتش تيفي"
                },
                {
                  "en": "go to bed",
                  "ar": "أنام",
                  "say": "جو تُو بِد"
                },
                {
                  "en": "always",
                  "ar": "دايمًا",
                  "say": "ألوِيز"
                },
                {
                  "en": "usually",
                  "ar": "عادة",
                  "say": "يوجُوالي"
                },
                {
                  "en": "sometimes",
                  "ar": "أحيانًا",
                  "say": "سَمتايمز"
                },
                {
                  "en": "never",
                  "ar": "أبدًا",
                  "say": "نِفَر"
                },
                {
                  "en": "early",
                  "ar": "مبكر",
                  "say": "إيرلي"
                },
                {
                  "en": "late",
                  "ar": "متأخر",
                  "say": "لِيت"
                },
                {
                  "en": "then",
                  "ar": "بعدين",
                  "say": "ذِن"
                }
              ],
              "exercises": [
                {
                  "a": "mcq",
                  "q": "She ___ up at six every day.",
                  "options": [
                    "wake",
                    "wakes",
                    "waking"
                  ],
                  "answer": 1,
                  "why": "مع <b>she</b> بنزوّد s: <b>she wakes up</b>."
                },
                {
                  "a": "mcq",
                  "q": "He ___ breakfast at eight.",
                  "options": [
                    "have",
                    "has",
                    "haves"
                  ],
                  "answer": 1,
                  "why": "<b>have</b> مع he / she / it بتبقى <b>has</b>."
                },
                {
                  "a": "mcq",
                  "q": "I ___ go to bed late. (أبدًا)",
                  "options": [
                    "always",
                    "never",
                    "sometimes"
                  ],
                  "answer": 1,
                  "why": "<b>never</b> = أبدًا، وبتحل محل النفي."
                },
                {
                  "a": "mcq",
                  "q": "I wake up ___ seven.",
                  "options": [
                    "on",
                    "in",
                    "at"
                  ],
                  "answer": 2,
                  "why": "الساعة بـ <b>at</b>."
                },
                {
                  "a": "mcq",
                  "q": "I study ___ the evening.",
                  "options": [
                    "at",
                    "in",
                    "on"
                  ],
                  "answer": 1,
                  "why": "الجزء من اليوم بـ <b>in</b>: in the evening."
                },
                {
                  "a": "mcq",
                  "q": "They ___ to work by bus.",
                  "options": [
                    "go",
                    "goes",
                    "going"
                  ],
                  "answer": 0,
                  "why": "مع <b>they</b> الفعل من غير s: <b>go</b>."
                },
                {
                  "a": "mcq",
                  "q": "I brush ___ teeth after breakfast.",
                  "options": [
                    "my",
                    "me",
                    "I"
                  ],
                  "answer": 0,
                  "why": "الملكية: <b>my teeth</b>."
                },
                {
                  "a": "gap",
                  "q": "He ___ up at seven. (يصحي)",
                  "answer": [
                    "wakes"
                  ],
                  "hint": "مع he",
                  "why": "مع <b>he</b>: <b>wakes up</b>."
                },
                {
                  "a": "gap",
                  "q": "I ___ have breakfast at eight. (دايمًا)",
                  "answer": [
                    "always"
                  ],
                  "hint": "دايمًا",
                  "why": "<b>always</b> مكانها قبل الفعل الأساسي."
                },
                {
                  "a": "gap",
                  "q": "We come ___ after work. (البيت)",
                  "answer": [
                    "home"
                  ],
                  "hint": "البيت",
                  "why": "<b>come home</b> — من غير to."
                },
                {
                  "a": "gap",
                  "q": "I go to ___ at eleven at night.",
                  "answer": [
                    "bed"
                  ],
                  "hint": "أنام",
                  "why": "<b>go to bed</b> = أنام."
                },
                {
                  "a": "gap",
                  "q": "She ___ TV after dinner. (بتتفرج)",
                  "answer": [
                    "watches"
                  ],
                  "hint": "watch + es",
                  "why": "مع she: <b>watches</b> — بنزوّد es بعد ch."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «بقوم الساعة ستة ونص.»",
                  "words": [
                    "I",
                    "get",
                    "up",
                    "at",
                    "six",
                    "thirty"
                  ],
                  "answer": "I get up at six thirty",
                  "why": "الفاعل + الفعل + at + الوقت."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «هي عادة بتذاكر بالليل.»",
                  "words": [
                    "She",
                    "usually",
                    "studies",
                    "in",
                    "the",
                    "evening"
                  ],
                  "answer": "She usually studies in the evening",
                  "why": "ظرف التكرار بعد الفاعل وقبل الفعل."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «بعد كده برجع البيت وأذاكر.»",
                  "words": [
                    "After",
                    "that",
                    "I",
                    "come",
                    "home",
                    "and",
                    "study"
                  ],
                  "answer": "After that I come home and study",
                  "why": "After that بتربط الجملتين."
                },
                {
                  "a": "match",
                  "q": "وصّل كل فعل بمعناه.",
                  "pairs": [
                    [
                      "wake up",
                      "أصحى"
                    ],
                    [
                      "get up",
                      "أقوم من السرير"
                    ],
                    [
                      "go to bed",
                      "أنام"
                    ],
                    [
                      "come home",
                      "أرجع البيت"
                    ]
                  ],
                  "why": "أربع أفعال أساسية في أي روتين يومي."
                }
              ]
            }
          ]
        }
      ]
    },
    "sublevel": {
      "id": "a1-2",
      "code": "A1.2",
      "name": "الحياة اليومية",
      "summary": "الجزء التاني من A1: الأرقام والوقت، والأكل والشرب، والروتين اليومي.",
      "lessons": [
        {
          "slug": "a1-2-numbers-time",
          "title": "الأرقام والوقت",
          "titleEn": "Numbers & Telling Time",
          "code": "A1.2 · الدرس ١",
          "kind": "درس مسجّل",
          "price": "بالاشتراك",
          "minutes": 22,
          "summary": "أول درس في A1.2: الأرقام من واحد لمية، وتسأل عن الساعة وتقول الوقت، وأيام الأسبوع.",
          "video": {
            "status": "pending",
            "url": "",
            "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
          },
          "goals": [
            "تعدّ من ١ لـ ٢٠ وتفهم العشرات والمئات",
            "تسأل «What time is it?» وتقول الوقت بالساعة والربع والنص",
            "تستخدم at مع الوقت و on مع اليوم",
            "تتكلم عن ميعاد: «عندي درس الساعة ٧»"
          ],
          "sections": [
            {
              "h": "١) الأرقام من ١ لـ ٢٠",
              "ar": "الأرقام أول حاجة محتاجها في أي لغة: السعر، الميعاد، رقم الموبايل. من ١ لـ ١٢ بنحفظهم زي ما هما، ومن ١٣ لـ ١٩ بناخد رقم الوحدات ونضيف <b>-teen</b> في الآخر، ما عدا <b>thirteen</b> و<b>fifteen</b> بنشيل حرف منهم.",
              "table": {
                "head": [
                  "الرقم",
                  "بالإنجليزي",
                  "النطق"
                ],
                "rows": [
                  [
                    "1",
                    "one",
                    "وَن"
                  ],
                  [
                    "2",
                    "two",
                    "تُو"
                  ],
                  [
                    "3",
                    "three",
                    "ثري"
                  ],
                  [
                    "4",
                    "four",
                    "فور"
                  ],
                  [
                    "5",
                    "five",
                    "فايف"
                  ],
                  [
                    "6",
                    "six",
                    "سِكس"
                  ],
                  [
                    "7",
                    "seven",
                    "سِفَن"
                  ],
                  [
                    "8",
                    "eight",
                    "إيت"
                  ],
                  [
                    "9",
                    "nine",
                    "ناين"
                  ],
                  [
                    "10",
                    "ten",
                    "تِن"
                  ]
                ]
              },
              "tip": "خد بالك من الفرق في النطق بين <b>thirteen</b> (١٣) و<b>thirty</b> (٣٠): الأول آخره «ـتين» مشدد، والتاني آخره «ـتي»."
            },
            {
              "h": "٢) العشرات والمئات",
              "ar": "العشرات كلها بآخر <b>-ty</b>: twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety. وبعد المية بنقول <b>a hundred</b>، والأرقام المركبة بتتجمع بشرطة: <b>twenty-one</b> (٢١)، <b>forty-five</b> (٤٥).",
              "en": [
                {
                  "en": "I am twenty years old.",
                  "ar": "عندي عشرين سنة."
                },
                {
                  "en": "The book costs ninety-five pounds.",
                  "ar": "الكتاب بخمسة وتسعين جنيه."
                },
                {
                  "en": "There are sixty minutes in an hour.",
                  "ar": "في ستين دقيقة في الساعة."
                },
                {
                  "en": "My number is zero one two, three four five.",
                  "ar": "رقمي صفر واحد اتنين، تلاتة أربعة خمسة."
                }
              ],
              "tip": "في أرقام التليفون بنقول كل رقم لوحده، و<b>0</b> بنسميها <b>zero</b> أو <b>oh</b>: «oh one oh…»."
            },
            {
              "h": "٣) تسأل عن الساعة — What time is it?",
              "ar": "السؤال الثابت: <b>What time is it?</b> أو <b>What's the time?</b> والرد بيبدأ بـ <b>It's…</b> الساعة بالظبط بنقول <b>It's seven o'clock</b>. والربع والنص والثلث بنستخدم <b>past</b> (بعد الساعة) و<b>to</b> (قبل الساعة الجاية).",
              "table": {
                "head": [
                  "الوقت",
                  "بالإنجليزي",
                  "المعنى"
                ],
                "rows": [
                  [
                    "7:00",
                    "It's seven o'clock",
                    "الساعة سبعة"
                  ],
                  [
                    "7:15",
                    "It's quarter past seven",
                    "سبعة وربع"
                  ],
                  [
                    "7:30",
                    "It's half past seven",
                    "سبعة ونص"
                  ],
                  [
                    "7:45",
                    "It's quarter to eight",
                    "تلاتة إلا ربع"
                  ],
                  [
                    "7:10",
                    "It's ten past seven",
                    "سبعة وعشرة"
                  ]
                ]
              },
              "tip": "في الإنجليزي بنقول <b>quarter to eight</b> لـ ٧:٤٥ — يعني «ربع قبل التمانية». عكس العربي اللي بيعدّ للورا من الساعة الجاية."
            },
            {
              "h": "٤) at للوقت و on لليوم",
              "ar": "قاعدة صغيرة بتفرق كتير: <b>at</b> مع الساعة، <b>on</b> مع اليوم، <b>in</b> مع الجزء من اليوم (الصبح/بالليل) والشهر.",
              "en": [
                {
                  "en": "The lesson starts at seven o’clock.",
                  "ar": "الدرس يبدأ الساعة سبعة."
                },
                {
                  "en": "I have English on Monday.",
                  "ar": "عندي إنجليزي يوم الاتنين."
                },
                {
                  "en": "I study in the morning.",
                  "ar": "بذاكر الصبح."
                },
                {
                  "en": "See you at half past six.",
                  "ar": "أشوفك ستة ونص."
                }
              ],
              "tip": "بنقول <b>at night</b> مش <b>in the night</b>، لكن <b>in the morning</b> و<b>in the afternoon</b> و<b>in the evening</b>."
            },
            {
              "h": "٥) أيام الأسبوع",
              "ar": "أيام الأسبوع بتبدأ بحرف كابيتال دايمًا في الإنجليزي: <b>Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday</b>. والويك إند = <b>Saturday</b> و<b>Sunday</b>.",
              "en": [
                {
                  "en": "Today is Wednesday.",
                  "ar": "النهاردة الأربع."
                },
                {
                  "en": "The exam is on Sunday morning.",
                  "ar": "الامتحان يوم الحد الصبح."
                },
                {
                  "en": "I am free on Friday.",
                  "ar": "أنا فاضي يوم الجمعة."
                },
                {
                  "en": "The week has seven days.",
                  "ar": "الأسبوع فيه سبعة أيام."
                }
              ],
              "tip": "خد بالك من نطق <b>Wednesday</b> — بنقولها «وِنزدي» والـ d الوسطانية مش بتتنطق."
            }
          ],
          "vocab": [
            {
              "en": "one",
              "ar": "واحد",
              "say": "وَن"
            },
            {
              "en": "two",
              "ar": "اتنين",
              "say": "تُو"
            },
            {
              "en": "three",
              "ar": "تلاتة",
              "say": "ثري"
            },
            {
              "en": "ten",
              "ar": "عشرة",
              "say": "تِن"
            },
            {
              "en": "twenty",
              "ar": "عشرين",
              "say": "توِنتي"
            },
            {
              "en": "hundred",
              "ar": "مية",
              "say": "هَندرِد"
            },
            {
              "en": "hour",
              "ar": "ساعة (مدة)",
              "say": "آوَر"
            },
            {
              "en": "minute",
              "ar": "دقيقة",
              "say": "مِنِت"
            },
            {
              "en": "o'clock",
              "ar": "بالظبط (مع الساعة)",
              "say": "أوكلاك"
            },
            {
              "en": "quarter past",
              "ar": "وربع",
              "say": "كوَارتَر باست"
            },
            {
              "en": "half past",
              "ar": "ونص",
              "say": "هاف باست"
            },
            {
              "en": "quarter to",
              "ar": "إلا ربع",
              "say": "كوَارتَر تُو"
            },
            {
              "en": "What time is it?",
              "ar": "الساعة كام؟",
              "say": "وات تايم إز إت"
            },
            {
              "en": "Monday",
              "ar": "الاتنين",
              "say": "مَندي"
            },
            {
              "en": "Wednesday",
              "ar": "الأربع",
              "say": "وِنزدي"
            },
            {
              "en": "week",
              "ar": "أسبوع",
              "say": "وِيك"
            }
          ],
          "exercises": [
            {
              "a": "mcq",
              "q": "There are ___ minutes in an hour.",
              "options": [
                "sixty",
                "sixteen",
                "six"
              ],
              "answer": 0,
              "why": "<b>sixty</b> = ٦٠. <b>sixteen</b> = ١٦، و<b>six</b> = ٦."
            },
            {
              "a": "mcq",
              "q": "It's 7:15. It's ___ past seven.",
              "options": [
                "half",
                "quarter",
                "ten"
              ],
              "answer": 1,
              "why": "الربع = <b>quarter</b>. النص = <b>half</b>."
            },
            {
              "a": "mcq",
              "q": "It's 7:30. It's ___ seven.",
              "options": [
                "half past",
                "quarter to",
                "quarter past"
              ],
              "answer": 0,
              "why": "٧:٣٠ = <b>half past seven</b>."
            },
            {
              "a": "mcq",
              "q": "The lesson starts ___ seven o’clock.",
              "options": [
                "on",
                "in",
                "at"
              ],
              "answer": 2,
              "why": "مع الساعة بنستخدم <b>at</b>."
            },
            {
              "a": "mcq",
              "q": "I have English ___ Monday.",
              "options": [
                "at",
                "on",
                "in"
              ],
              "answer": 1,
              "why": "مع اليوم بنستخدم <b>on</b>: on Monday."
            },
            {
              "a": "mcq",
              "q": "Twenty + one = ___",
              "options": [
                "twenty-one",
                "twelve",
                "twenty-ten"
              ],
              "answer": 0,
              "why": "٢١ = <b>twenty-one</b>، وبنكتبها بشرطة."
            },
            {
              "a": "gap",
              "q": "It’s 7:45. It’s quarter ___ eight.",
              "answer": [
                "to"
              ],
              "hint": "إلا ربع",
              "why": "٧:٤٥ = <b>quarter to eight</b> — ربع قبل التمانية."
            },
            {
              "a": "gap",
              "q": "There are seven days in a ___.",
              "answer": [
                "week"
              ],
              "hint": "أسبوع",
              "why": "<b>week</b> = أسبوع."
            },
            {
              "a": "gap",
              "q": "I study in the ___ . (الصبح)",
              "answer": [
                "morning"
              ],
              "hint": "الصبح",
              "why": "<b>in the morning</b> — الجزء من اليوم بياخد in."
            },
            {
              "a": "gap",
              "q": "Ten, eleven, twelve, ___, fourteen.",
              "answer": [
                "thirteen"
              ],
              "hint": "١٣",
              "why": "<b>thirteen</b> = ١٣، وآخرها -teen."
            },
            {
              "a": "gap",
              "q": "What ___ is it? — It’s six o’clock.",
              "answer": [
                "time"
              ],
              "hint": "السؤال عن الساعة",
              "why": "السؤال الثابت: <b>What time is it?</b>"
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «الساعة سبعة بالظبط.»",
              "words": [
                "It's",
                "seven",
                "o'clock"
              ],
              "answer": "It's seven o'clock",
              "why": "الرد بيبدأ بـ It’s + الرقم + o’clock."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «عندي إنجليزي يوم الاتنين.»",
              "words": [
                "I",
                "have",
                "English",
                "on",
                "Monday"
              ],
              "answer": "I have English on Monday",
              "why": "الفاعل + الفعل + المفعول + on + اليوم."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «الدرس يبدأ الساعة تمانية.»",
              "words": [
                "The",
                "lesson",
                "starts",
                "at",
                "eight"
              ],
              "answer": "The lesson starts at eight",
              "why": "at + الساعة في آخر الجملة."
            },
            {
              "a": "match",
              "q": "وصّل كل رقم بالكلمة الصح.",
              "pairs": [
                [
                  "30",
                  "thirty"
                ],
                [
                  "13",
                  "thirteen"
                ],
                [
                  "100",
                  "a hundred"
                ],
                [
                  "45",
                  "forty-five"
                ]
              ],
              "why": "العشرات بآخر -ty، والمراهقين (١٣–١٩) بآخر -teen."
            }
          ]
        },
        {
          "slug": "a1-2-food-drink",
          "title": "الأكل والشرب",
          "titleEn": "Food & Drink",
          "code": "A1.2 · الدرس ٢",
          "kind": "درس مسجّل",
          "price": "بالاشتراك",
          "minutes": 22,
          "summary": "تطلب أكل وشرب، تقول بتحب إيه ومبتحبش إيه، وتسأل عن السعر والحساب في مطعم.",
          "video": {
            "status": "pending",
            "url": "",
            "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
          },
          "goals": [
            "تسمّي الأكل والشرب الأساسي وتعرف a / an / some",
            "تطلب في مطعم: I’d like… / Can I have…?",
            "تسأل عن السعر والحساب",
            "تقول بتحب إيه ومبتحبش إيه"
          ],
          "sections": [
            {
              "h": "١) أكل وشرب أساسي",
              "ar": "الدرس ده بيبني كلمات بتحتاجها كل يوم. الأكل اللي بيتعدّ (مفرد) بياخد <b>a / an</b>، واللي مبيتعدّش (مية، رز، عيش) بياخد <b>some</b> أو من غيره خالص.",
              "table": {
                "head": [
                  "الكلمة",
                  "المعنى",
                  "النطق"
                ],
                "rows": [
                  [
                    "bread",
                    "عيش",
                    "برِد"
                  ],
                  [
                    "rice",
                    "رز",
                    "رايس"
                  ],
                  [
                    "chicken",
                    "فراخ",
                    "تشِكِن"
                  ],
                  [
                    "fish",
                    "سمك",
                    "فِش"
                  ],
                  [
                    "water",
                    "ميّة",
                    "ووتَر"
                  ],
                  [
                    "tea",
                    "شاي",
                    "تي"
                  ],
                  [
                    "coffee",
                    "قهوة",
                    "كوفي"
                  ],
                  [
                    "milk",
                    "لبن",
                    "مِلك"
                  ]
                ]
              },
              "tip": "<b>bread</b> و<b>rice</b> و<b>water</b> مش بنعدّهم: بنقول <b>some bread</b>، مش <b>a bread</b>."
            },
            {
              "h": "٢) أطلب أكل — I’d like / Can I have",
              "ar": "في المطعم أو الكافيه أسلوب الطلب المهذّب: <b>I’d like…</b> (اختصار I would like) أو <b>Can I have…?</b> بعدهم الطلب مباشرة من غير «أنا عايز» الحرفية.",
              "en": [
                {
                  "en": "I’d like a cup of tea, please.",
                  "ar": "عايز كوباية شاي، لو سمحت."
                },
                {
                  "en": "Can I have the chicken, please?",
                  "ar": "ممكن الفراخ، لو سمحت؟"
                },
                {
                  "en": "I’d like some water.",
                  "ar": "عايز شوية ميّة."
                },
                {
                  "en": "A bottle of water, please.",
                  "ar": "إزازة ميّة، لو سمحت."
                }
              ],
              "tip": "كلمة <b>please</b> مش رفاهية في الإنجليزي — من غيرها الطلب بيبان أمر. وحطها في آخر الطلب."
            },
            {
              "h": "٣) الكمية: a cup of / a glass of / a bottle of",
              "ar": "عشان تقول كمية محتاجة كلمة الكمية + <b>of</b>: <b>a cup of tea</b> (كوباية شاي)، <b>a glass of water</b> (كوباية ميّة)، <b>a bottle of water</b> (إزازة)، <b>a plate of rice</b> (طبق رز).",
              "en": [
                {
                  "en": "Two cups of coffee, please.",
                  "ar": "اتنين قهوة، لو سمحت."
                },
                {
                  "en": "A glass of water, please.",
                  "ar": "كوباية ميّة، لو سمحت."
                },
                {
                  "en": "I’d like a plate of rice and some fish.",
                  "ar": "عايز طبق رز وشوية سمك."
                },
                {
                  "en": "How much is a cup of tea?",
                  "ar": "كوباية الشاي بكام؟"
                }
              ],
              "tip": "<b>cup</b> للشاي والقهوة، و<b>glass</b> للميّة والعصير، و<b>bottle</b> للإزازة المقفولة."
            },
            {
              "h": "٤) السعر والحساب",
              "ar": "السؤال عن السعر: <b>How much is it?</b> (بكام؟) أو <b>How much are they?</b> (بكام هما؟). والحساب في الآخر: <b>Can I have the bill, please?</b>",
              "en": [
                {
                  "en": "How much is it? — It’s fifty pounds.",
                  "ar": "بكام؟ — بخمسين جنيه."
                },
                {
                  "en": "That’s too expensive.",
                  "ar": "ده غالي أوي."
                },
                {
                  "en": "Can I have the bill, please?",
                  "ar": "ممكن الحساب، لو سمحت؟"
                },
                {
                  "en": "Here you are. — Thank you.",
                  "ar": "اتفضل. — شكراً."
                }
              ],
              "tip": "في إنجلترا وأمريكا الحساب اسمه <b>bill</b> (أو <b>check</b> في أمريكا)، و<b>receipt</b> هي الفاتورة اللي بتاخدها بعد الدفع."
            },
            {
              "h": "٥) بحب ومبحبش",
              "ar": "عشان تقول رأيك في أكل: <b>I like…</b> / <b>I don’t like…</b> / <b>I love…</b>. ولو بتسأل حد: <b>Do you like…?</b> والرد <b>Yes, I do</b> أو <b>No, I don’t</b>.",
              "en": [
                {
                  "en": "I like tea, but I don’t like coffee.",
                  "ar": "بحب الشاي، بس مببحبش القهوة."
                },
                {
                  "en": "Do you like fish? — Yes, I do.",
                  "ar": "بتحب السمك؟ — أيوه."
                },
                {
                  "en": "I love chicken with rice.",
                  "ar": "بحب الفراخ بالرز أوي."
                },
                {
                  "en": "I don’t eat meat.",
                  "ar": "مبكلش لحمة."
                }
              ],
              "tip": "بعد <b>like / love / don’t like</b> بنحط اسم أو فعل + <b>-ing</b>: <b>I like cooking</b> (بحب الطبخ)."
            }
          ],
          "vocab": [
            {
              "en": "bread",
              "ar": "عيش",
              "say": "برِد"
            },
            {
              "en": "rice",
              "ar": "رز",
              "say": "رايس"
            },
            {
              "en": "chicken",
              "ar": "فراخ",
              "say": "تشِكِن"
            },
            {
              "en": "fish",
              "ar": "سمك",
              "say": "فِش"
            },
            {
              "en": "water",
              "ar": "ميّة",
              "say": "ووتَر"
            },
            {
              "en": "tea",
              "ar": "شاي",
              "say": "تي"
            },
            {
              "en": "coffee",
              "ar": "قهوة",
              "say": "كوفي"
            },
            {
              "en": "milk",
              "ar": "لبن",
              "say": "مِلك"
            },
            {
              "en": "a cup of",
              "ar": "كوباية",
              "say": "أ كَب أوف"
            },
            {
              "en": "a bottle of",
              "ar": "إزازة",
              "say": "أ بوتِل أوف"
            },
            {
              "en": "I'd like",
              "ar": "عايز (بأدب)",
              "say": "آيد لايك"
            },
            {
              "en": "How much is it?",
              "ar": "بكام؟",
              "say": "هاو مَتش إز إت"
            },
            {
              "en": "the bill",
              "ar": "الحساب",
              "say": "ذَ بِل"
            },
            {
              "en": "breakfast",
              "ar": "فطار",
              "say": "بريكفَست"
            },
            {
              "en": "lunch",
              "ar": "غدا",
              "say": "لَنش"
            },
            {
              "en": "dinner",
              "ar": "عشا",
              "say": "دِنَر"
            }
          ],
          "exercises": [
            {
              "a": "mcq",
              "q": "I’d like ___ cup of tea, please.",
              "options": [
                "a",
                "some",
                "an"
              ],
              "answer": 0,
              "why": "<b>cup</b> اسم بيتعدّ ومفرد → <b>a cup of tea</b>."
            },
            {
              "a": "mcq",
              "q": "Can I have ___ water, please?",
              "options": [
                "a",
                "an",
                "some"
              ],
              "answer": 2,
              "why": "<b>water</b> مبيتعدّش → <b>some water</b>."
            },
            {
              "a": "mcq",
              "q": "___ much is a glass of juice?",
              "options": [
                "How",
                "What",
                "Where"
              ],
              "answer": 0,
              "why": "السؤال عن السعر: <b>How much is…?</b>"
            },
            {
              "a": "mcq",
              "q": "Can I have the ___, please? (الحساب)",
              "options": [
                "bill",
                "bread",
                "milk"
              ],
              "answer": 0,
              "why": "الحساب = <b>the bill</b>."
            },
            {
              "a": "mcq",
              "q": "I ___ like coffee. (مببحبش)",
              "options": [
                "do",
                "don’t",
                "not"
              ],
              "answer": 1,
              "why": "النفي: <b>I don’t like coffee</b>."
            },
            {
              "a": "mcq",
              "q": "We eat ___ in the morning.",
              "options": [
                "dinner",
                "breakfast",
                "lunch"
              ],
              "answer": 1,
              "why": "فطار الصبح = <b>breakfast</b>."
            },
            {
              "a": "mcq",
              "q": "Two ___ of coffee, please.",
              "options": [
                "cup",
                "cups",
                "a cup"
              ],
              "answer": 1,
              "why": "بعد الرقم الجمع بياخد s: <b>two cups</b>."
            },
            {
              "a": "gap",
              "q": "I’d like a ___ of water. (إزازة)",
              "answer": [
                "bottle"
              ],
              "hint": "إزازة",
              "why": "<b>a bottle of water</b>."
            },
            {
              "a": "gap",
              "q": "How ___ is it? — It’s thirty pounds.",
              "answer": [
                "much"
              ],
              "hint": "السؤال عن السعر",
              "why": "<b>How much</b> للسعر، و<b>how many</b> للعدد."
            },
            {
              "a": "gap",
              "q": "I don’t like ___. (قهوة)",
              "answer": [
                "coffee"
              ],
              "hint": "قهوة",
              "why": "<b>coffee</b> = قهوة."
            },
            {
              "a": "gap",
              "q": "Do you ___ fish? — Yes, I do.",
              "answer": [
                "like"
              ],
              "hint": "بتحب",
              "why": "السؤال: <b>Do you like…?</b>"
            },
            {
              "a": "gap",
              "q": "We have ___ at eight in the evening. (عشا)",
              "answer": [
                "dinner"
              ],
              "hint": "عشا",
              "why": "<b>dinner</b> = عشا."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «عايز كوباية شاي، لو سمحت.»",
              "words": [
                "I'd",
                "like",
                "a",
                "cup",
                "of",
                "tea",
                "please"
              ],
              "answer": "I'd like a cup of tea please",
              "why": "I’d like + الكمية + اللي عايزه + please."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «ممكن الحساب، لو سمحت؟»",
              "words": [
                "Can",
                "I",
                "have",
                "the",
                "bill",
                "please"
              ],
              "answer": "Can I have the bill please",
              "why": "الطلب المهذّب: Can I have + الحاجة + please."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «بحب الشاي، بس مببحبش القهوة.»",
              "words": [
                "I",
                "like",
                "tea",
                "but",
                "I",
                "don't",
                "like",
                "coffee"
              ],
              "answer": "I like tea but I don't like coffee",
              "why": "but بتربط الجملتين، وبعدها النفي بـ don’t."
            },
            {
              "a": "match",
              "q": "وصّل كل كلمة بمعناها.",
              "pairs": [
                [
                  "breakfast",
                  "فطار"
                ],
                [
                  "lunch",
                  "غدا"
                ],
                [
                  "dinner",
                  "عشا"
                ],
                [
                  "bill",
                  "الحساب"
                ]
              ],
              "why": "تلات وجبات + الحساب — كلهم بيتكرروا في أي مطعم."
            }
          ]
        },
        {
          "slug": "a1-2-daily-routine",
          "title": "الروتين اليومي",
          "titleEn": "Daily Routine",
          "code": "A1.2 · الدرس ٣",
          "kind": "درس مسجّل",
          "price": "بالاشتراك",
          "minutes": 24,
          "summary": "آخر درس في A1.2: تحكي يومك من الصحيان للنوم، وتستخدم المضارع البسيط وظروف التكرار.",
          "video": {
            "status": "pending",
            "url": "",
            "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
          },
          "goals": [
            "تحكي يومك بعشر جمل متصلة",
            "تصرّف المضارع البسيط مع I / you / we / they و he / she / it",
            "تستخدم always / usually / sometimes / never في مكانها الصح",
            "تفرّق بين at / in / on في اليوم"
          ],
          "sections": [
            {
              "h": "١) أفعال اليوم",
              "ar": "الروتين اليومي بيتحكي بأفعال قصيرة متكررة. الفعل مع <b>I</b> بييجي زي ما هو، من غير أي إضافة.",
              "table": {
                "head": [
                  "الفعل",
                  "المعنى",
                  "النطق"
                ],
                "rows": [
                  [
                    "wake up",
                    "أصحى",
                    "وِيك أب"
                  ],
                  [
                    "get up",
                    "أقوم من السرير",
                    "جِت أب"
                  ],
                  [
                    "brush my teeth",
                    "أغسل سناني",
                    "برَش ماي ثيث"
                  ],
                  [
                    "have breakfast",
                    "أفطر",
                    "هاف بريكفَست"
                  ],
                  [
                    "go to work",
                    "أروح الشغل",
                    "جو تُو وِرك"
                  ],
                  [
                    "come home",
                    "أرجع البيت",
                    "كَم هوم"
                  ],
                  [
                    "study",
                    "أذاكر",
                    "ستَدي"
                  ],
                  [
                    "go to bed",
                    "أنام",
                    "جو تُو بِد"
                  ]
                ]
              },
              "tip": "<b>wake up</b> = تصحى (تفتح عينك)، و<b>get up</b> = تقوم من السرير. ممكن تصحى وتفضل نايم تاني!"
            },
            {
              "h": "٢) المضارع البسيط — he / she / it بياخدوا s",
              "ar": "أهم قاعدة في الدرس: مع <b>I / you / we / they</b> الفعل زي ما هو، ومع <b>he / she / it</b> بنزوّد <b>s</b> في الآخر. الفعل <b>have</b> بيبقى <b>has</b>.",
              "table": {
                "head": [
                  "الضمير",
                  "الفعل",
                  "مثال"
                ],
                "rows": [
                  [
                    "I",
                    "wake up",
                    "I wake up at seven."
                  ],
                  [
                    "you / we / they",
                    "wake up",
                    "They wake up early."
                  ],
                  [
                    "he / she / it",
                    "wakes up",
                    "She wakes up at six."
                  ],
                  [
                    "he / she / it",
                    "has",
                    "He has breakfast at eight."
                  ]
                ]
              },
              "tip": "لو الفعل آخره <b>o, s, sh, ch, x</b> بنزوّد <b>es</b>: <b>go → goes</b>، <b>watch → watches</b>."
            },
            {
              "h": "٣) ظروف التكرار",
              "ar": "عشان تقول الفعل بيتكرر قد إيه: <b>always</b> (دايمًا)، <b>usually</b> (عادة)، <b>sometimes</b> (أحيانًا)، <b>never</b> (أبدًا). مكانها <b>قبل الفعل</b> الأساسي وبعد فعل to be.",
              "en": [
                {
                  "en": "I always have breakfast at eight.",
                  "ar": "أنا دايمًا بفطر الساعة تمانية."
                },
                {
                  "en": "She usually studies in the evening.",
                  "ar": "هي عادة بتذاكر بالليل."
                },
                {
                  "en": "We sometimes watch TV after dinner.",
                  "ar": "أحيانًا بنتفرج على التليفزيون بعد العشا."
                },
                {
                  "en": "I never go to bed late.",
                  "ar": "أنا عمري ما بنام متأخر."
                }
              ],
              "tip": "<b>never</b> بتخلي الجملة منفية لوحدها — متقولش <b>I don’t never</b>."
            },
            {
              "h": "٤) at / in / on في اليوم",
              "ar": "الساعة بـ <b>at</b>، والجزء من اليوم بـ <b>in</b>، واليوم بـ <b>on</b>. الجملة النموذجية: <b>I wake up at seven in the morning.</b>",
              "en": [
                {
                  "en": "I get up at six thirty.",
                  "ar": "بقوم ستة ونص."
                },
                {
                  "en": "I study in the evening.",
                  "ar": "بذاكر بالليل."
                },
                {
                  "en": "I don’t work on Friday.",
                  "ar": "مبشتغلش يوم الجمعة."
                },
                {
                  "en": "He goes to bed at eleven at night.",
                  "ar": "هو بينام الساعة حداشر بالليل."
                }
              ],
              "tip": "الترتيب في الجملة: الفاعل + ظرف التكرار + الفعل + الوقت + المكان."
            },
            {
              "h": "٥) نموذج: يومي",
              "ar": "لو حبيت تحكي يومك، اربط الجمل بأدوات الربط: <b>then</b> (بعدين)، <b>after that</b> (بعد كده)، <b>and</b> (و). متحكيش كل جملة لوحدها — الوصل هو اللي بيخلي الكلام طبيعي.",
              "en": [
                {
                  "en": "I wake up at seven. Then I brush my teeth.",
                  "ar": "بصحى سبعة، وبعدين بغسل سناني."
                },
                {
                  "en": "I have breakfast and go to work.",
                  "ar": "بفطر وأروح الشغل."
                },
                {
                  "en": "After that, I come home and study.",
                  "ar": "بعد كده برجع البيت وأذاكر."
                },
                {
                  "en": "I usually go to bed at eleven.",
                  "ar": "عادة بنام الساعة حداشر."
                }
              ],
              "tip": "لو عايز تحكي عن حد تاني (he / she) متنساش الـ s: <b>She wakes up at six. She has breakfast. She goes to work.</b>"
            }
          ],
          "vocab": [
            {
              "en": "wake up",
              "ar": "أصحى",
              "say": "وِيك أب"
            },
            {
              "en": "get up",
              "ar": "أقوم من السرير",
              "say": "جِت أب"
            },
            {
              "en": "brush my teeth",
              "ar": "أغسل سناني",
              "say": "برَش ماي ثيث"
            },
            {
              "en": "have breakfast",
              "ar": "أفطر",
              "say": "هاف بريكفَست"
            },
            {
              "en": "go to work",
              "ar": "أروح الشغل",
              "say": "جو تُو وِرك"
            },
            {
              "en": "come home",
              "ar": "أرجع البيت",
              "say": "كَم هوم"
            },
            {
              "en": "study",
              "ar": "أذاكر",
              "say": "ستَدي"
            },
            {
              "en": "watch TV",
              "ar": "أتفرج على التليفزيون",
              "say": "واتش تيفي"
            },
            {
              "en": "go to bed",
              "ar": "أنام",
              "say": "جو تُو بِد"
            },
            {
              "en": "always",
              "ar": "دايمًا",
              "say": "ألوِيز"
            },
            {
              "en": "usually",
              "ar": "عادة",
              "say": "يوجُوالي"
            },
            {
              "en": "sometimes",
              "ar": "أحيانًا",
              "say": "سَمتايمز"
            },
            {
              "en": "never",
              "ar": "أبدًا",
              "say": "نِفَر"
            },
            {
              "en": "early",
              "ar": "مبكر",
              "say": "إيرلي"
            },
            {
              "en": "late",
              "ar": "متأخر",
              "say": "لِيت"
            },
            {
              "en": "then",
              "ar": "بعدين",
              "say": "ذِن"
            }
          ],
          "exercises": [
            {
              "a": "mcq",
              "q": "She ___ up at six every day.",
              "options": [
                "wake",
                "wakes",
                "waking"
              ],
              "answer": 1,
              "why": "مع <b>she</b> بنزوّد s: <b>she wakes up</b>."
            },
            {
              "a": "mcq",
              "q": "He ___ breakfast at eight.",
              "options": [
                "have",
                "has",
                "haves"
              ],
              "answer": 1,
              "why": "<b>have</b> مع he / she / it بتبقى <b>has</b>."
            },
            {
              "a": "mcq",
              "q": "I ___ go to bed late. (أبدًا)",
              "options": [
                "always",
                "never",
                "sometimes"
              ],
              "answer": 1,
              "why": "<b>never</b> = أبدًا، وبتحل محل النفي."
            },
            {
              "a": "mcq",
              "q": "I wake up ___ seven.",
              "options": [
                "on",
                "in",
                "at"
              ],
              "answer": 2,
              "why": "الساعة بـ <b>at</b>."
            },
            {
              "a": "mcq",
              "q": "I study ___ the evening.",
              "options": [
                "at",
                "in",
                "on"
              ],
              "answer": 1,
              "why": "الجزء من اليوم بـ <b>in</b>: in the evening."
            },
            {
              "a": "mcq",
              "q": "They ___ to work by bus.",
              "options": [
                "go",
                "goes",
                "going"
              ],
              "answer": 0,
              "why": "مع <b>they</b> الفعل من غير s: <b>go</b>."
            },
            {
              "a": "mcq",
              "q": "I brush ___ teeth after breakfast.",
              "options": [
                "my",
                "me",
                "I"
              ],
              "answer": 0,
              "why": "الملكية: <b>my teeth</b>."
            },
            {
              "a": "gap",
              "q": "He ___ up at seven. (يصحي)",
              "answer": [
                "wakes"
              ],
              "hint": "مع he",
              "why": "مع <b>he</b>: <b>wakes up</b>."
            },
            {
              "a": "gap",
              "q": "I ___ have breakfast at eight. (دايمًا)",
              "answer": [
                "always"
              ],
              "hint": "دايمًا",
              "why": "<b>always</b> مكانها قبل الفعل الأساسي."
            },
            {
              "a": "gap",
              "q": "We come ___ after work. (البيت)",
              "answer": [
                "home"
              ],
              "hint": "البيت",
              "why": "<b>come home</b> — من غير to."
            },
            {
              "a": "gap",
              "q": "I go to ___ at eleven at night.",
              "answer": [
                "bed"
              ],
              "hint": "أنام",
              "why": "<b>go to bed</b> = أنام."
            },
            {
              "a": "gap",
              "q": "She ___ TV after dinner. (بتتفرج)",
              "answer": [
                "watches"
              ],
              "hint": "watch + es",
              "why": "مع she: <b>watches</b> — بنزوّد es بعد ch."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «بقوم الساعة ستة ونص.»",
              "words": [
                "I",
                "get",
                "up",
                "at",
                "six",
                "thirty"
              ],
              "answer": "I get up at six thirty",
              "why": "الفاعل + الفعل + at + الوقت."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «هي عادة بتذاكر بالليل.»",
              "words": [
                "She",
                "usually",
                "studies",
                "in",
                "the",
                "evening"
              ],
              "answer": "She usually studies in the evening",
              "why": "ظرف التكرار بعد الفاعل وقبل الفعل."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «بعد كده برجع البيت وأذاكر.»",
              "words": [
                "After",
                "that",
                "I",
                "come",
                "home",
                "and",
                "study"
              ],
              "answer": "After that I come home and study",
              "why": "After that بتربط الجملتين."
            },
            {
              "a": "match",
              "q": "وصّل كل فعل بمعناه.",
              "pairs": [
                [
                  "wake up",
                  "أصحى"
                ],
                [
                  "get up",
                  "أقوم من السرير"
                ],
                [
                  "go to bed",
                  "أنام"
                ],
                [
                  "come home",
                  "أرجع البيت"
                ]
              ],
              "why": "أربع أفعال أساسية في أي روتين يومي."
            }
          ]
        }
      ]
    },
    "trackShort": "إنجليزي",
    "levelCode": "A1 · A1.2",
    "levelName": "الحياة اليومية — A1.2"
  },
  "a1-2-daily-routine": {
    "slug": "a1-2-daily-routine",
    "title": "الروتين اليومي",
    "titleEn": "Daily Routine",
    "code": "A1.2 · الدرس ٣",
    "kind": "درس مسجّل",
    "price": "بالاشتراك",
    "minutes": 24,
    "summary": "آخر درس في A1.2: تحكي يومك من الصحيان للنوم، وتستخدم المضارع البسيط وظروف التكرار.",
    "video": {
      "status": "pending",
      "url": "",
      "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
    },
    "goals": [
      "تحكي يومك بعشر جمل متصلة",
      "تصرّف المضارع البسيط مع I / you / we / they و he / she / it",
      "تستخدم always / usually / sometimes / never في مكانها الصح",
      "تفرّق بين at / in / on في اليوم"
    ],
    "sections": [
      {
        "h": "١) أفعال اليوم",
        "ar": "الروتين اليومي بيتحكي بأفعال قصيرة متكررة. الفعل مع <b>I</b> بييجي زي ما هو، من غير أي إضافة.",
        "table": {
          "head": [
            "الفعل",
            "المعنى",
            "النطق"
          ],
          "rows": [
            [
              "wake up",
              "أصحى",
              "وِيك أب"
            ],
            [
              "get up",
              "أقوم من السرير",
              "جِت أب"
            ],
            [
              "brush my teeth",
              "أغسل سناني",
              "برَش ماي ثيث"
            ],
            [
              "have breakfast",
              "أفطر",
              "هاف بريكفَست"
            ],
            [
              "go to work",
              "أروح الشغل",
              "جو تُو وِرك"
            ],
            [
              "come home",
              "أرجع البيت",
              "كَم هوم"
            ],
            [
              "study",
              "أذاكر",
              "ستَدي"
            ],
            [
              "go to bed",
              "أنام",
              "جو تُو بِد"
            ]
          ]
        },
        "tip": "<b>wake up</b> = تصحى (تفتح عينك)، و<b>get up</b> = تقوم من السرير. ممكن تصحى وتفضل نايم تاني!"
      },
      {
        "h": "٢) المضارع البسيط — he / she / it بياخدوا s",
        "ar": "أهم قاعدة في الدرس: مع <b>I / you / we / they</b> الفعل زي ما هو، ومع <b>he / she / it</b> بنزوّد <b>s</b> في الآخر. الفعل <b>have</b> بيبقى <b>has</b>.",
        "table": {
          "head": [
            "الضمير",
            "الفعل",
            "مثال"
          ],
          "rows": [
            [
              "I",
              "wake up",
              "I wake up at seven."
            ],
            [
              "you / we / they",
              "wake up",
              "They wake up early."
            ],
            [
              "he / she / it",
              "wakes up",
              "She wakes up at six."
            ],
            [
              "he / she / it",
              "has",
              "He has breakfast at eight."
            ]
          ]
        },
        "tip": "لو الفعل آخره <b>o, s, sh, ch, x</b> بنزوّد <b>es</b>: <b>go → goes</b>، <b>watch → watches</b>."
      },
      {
        "h": "٣) ظروف التكرار",
        "ar": "عشان تقول الفعل بيتكرر قد إيه: <b>always</b> (دايمًا)، <b>usually</b> (عادة)، <b>sometimes</b> (أحيانًا)، <b>never</b> (أبدًا). مكانها <b>قبل الفعل</b> الأساسي وبعد فعل to be.",
        "en": [
          {
            "en": "I always have breakfast at eight.",
            "ar": "أنا دايمًا بفطر الساعة تمانية."
          },
          {
            "en": "She usually studies in the evening.",
            "ar": "هي عادة بتذاكر بالليل."
          },
          {
            "en": "We sometimes watch TV after dinner.",
            "ar": "أحيانًا بنتفرج على التليفزيون بعد العشا."
          },
          {
            "en": "I never go to bed late.",
            "ar": "أنا عمري ما بنام متأخر."
          }
        ],
        "tip": "<b>never</b> بتخلي الجملة منفية لوحدها — متقولش <b>I don’t never</b>."
      },
      {
        "h": "٤) at / in / on في اليوم",
        "ar": "الساعة بـ <b>at</b>، والجزء من اليوم بـ <b>in</b>، واليوم بـ <b>on</b>. الجملة النموذجية: <b>I wake up at seven in the morning.</b>",
        "en": [
          {
            "en": "I get up at six thirty.",
            "ar": "بقوم ستة ونص."
          },
          {
            "en": "I study in the evening.",
            "ar": "بذاكر بالليل."
          },
          {
            "en": "I don’t work on Friday.",
            "ar": "مبشتغلش يوم الجمعة."
          },
          {
            "en": "He goes to bed at eleven at night.",
            "ar": "هو بينام الساعة حداشر بالليل."
          }
        ],
        "tip": "الترتيب في الجملة: الفاعل + ظرف التكرار + الفعل + الوقت + المكان."
      },
      {
        "h": "٥) نموذج: يومي",
        "ar": "لو حبيت تحكي يومك، اربط الجمل بأدوات الربط: <b>then</b> (بعدين)، <b>after that</b> (بعد كده)، <b>and</b> (و). متحكيش كل جملة لوحدها — الوصل هو اللي بيخلي الكلام طبيعي.",
        "en": [
          {
            "en": "I wake up at seven. Then I brush my teeth.",
            "ar": "بصحى سبعة، وبعدين بغسل سناني."
          },
          {
            "en": "I have breakfast and go to work.",
            "ar": "بفطر وأروح الشغل."
          },
          {
            "en": "After that, I come home and study.",
            "ar": "بعد كده برجع البيت وأذاكر."
          },
          {
            "en": "I usually go to bed at eleven.",
            "ar": "عادة بنام الساعة حداشر."
          }
        ],
        "tip": "لو عايز تحكي عن حد تاني (he / she) متنساش الـ s: <b>She wakes up at six. She has breakfast. She goes to work.</b>"
      }
    ],
    "vocab": [
      {
        "en": "wake up",
        "ar": "أصحى",
        "say": "وِيك أب"
      },
      {
        "en": "get up",
        "ar": "أقوم من السرير",
        "say": "جِت أب"
      },
      {
        "en": "brush my teeth",
        "ar": "أغسل سناني",
        "say": "برَش ماي ثيث"
      },
      {
        "en": "have breakfast",
        "ar": "أفطر",
        "say": "هاف بريكفَست"
      },
      {
        "en": "go to work",
        "ar": "أروح الشغل",
        "say": "جو تُو وِرك"
      },
      {
        "en": "come home",
        "ar": "أرجع البيت",
        "say": "كَم هوم"
      },
      {
        "en": "study",
        "ar": "أذاكر",
        "say": "ستَدي"
      },
      {
        "en": "watch TV",
        "ar": "أتفرج على التليفزيون",
        "say": "واتش تيفي"
      },
      {
        "en": "go to bed",
        "ar": "أنام",
        "say": "جو تُو بِد"
      },
      {
        "en": "always",
        "ar": "دايمًا",
        "say": "ألوِيز"
      },
      {
        "en": "usually",
        "ar": "عادة",
        "say": "يوجُوالي"
      },
      {
        "en": "sometimes",
        "ar": "أحيانًا",
        "say": "سَمتايمز"
      },
      {
        "en": "never",
        "ar": "أبدًا",
        "say": "نِفَر"
      },
      {
        "en": "early",
        "ar": "مبكر",
        "say": "إيرلي"
      },
      {
        "en": "late",
        "ar": "متأخر",
        "say": "لِيت"
      },
      {
        "en": "then",
        "ar": "بعدين",
        "say": "ذِن"
      }
    ],
    "exercises": [
      {
        "a": "mcq",
        "q": "She ___ up at six every day.",
        "options": [
          "wake",
          "wakes",
          "waking"
        ],
        "answer": 1,
        "why": "مع <b>she</b> بنزوّد s: <b>she wakes up</b>."
      },
      {
        "a": "mcq",
        "q": "He ___ breakfast at eight.",
        "options": [
          "have",
          "has",
          "haves"
        ],
        "answer": 1,
        "why": "<b>have</b> مع he / she / it بتبقى <b>has</b>."
      },
      {
        "a": "mcq",
        "q": "I ___ go to bed late. (أبدًا)",
        "options": [
          "always",
          "never",
          "sometimes"
        ],
        "answer": 1,
        "why": "<b>never</b> = أبدًا، وبتحل محل النفي."
      },
      {
        "a": "mcq",
        "q": "I wake up ___ seven.",
        "options": [
          "on",
          "in",
          "at"
        ],
        "answer": 2,
        "why": "الساعة بـ <b>at</b>."
      },
      {
        "a": "mcq",
        "q": "I study ___ the evening.",
        "options": [
          "at",
          "in",
          "on"
        ],
        "answer": 1,
        "why": "الجزء من اليوم بـ <b>in</b>: in the evening."
      },
      {
        "a": "mcq",
        "q": "They ___ to work by bus.",
        "options": [
          "go",
          "goes",
          "going"
        ],
        "answer": 0,
        "why": "مع <b>they</b> الفعل من غير s: <b>go</b>."
      },
      {
        "a": "mcq",
        "q": "I brush ___ teeth after breakfast.",
        "options": [
          "my",
          "me",
          "I"
        ],
        "answer": 0,
        "why": "الملكية: <b>my teeth</b>."
      },
      {
        "a": "gap",
        "q": "He ___ up at seven. (يصحي)",
        "answer": [
          "wakes"
        ],
        "hint": "مع he",
        "why": "مع <b>he</b>: <b>wakes up</b>."
      },
      {
        "a": "gap",
        "q": "I ___ have breakfast at eight. (دايمًا)",
        "answer": [
          "always"
        ],
        "hint": "دايمًا",
        "why": "<b>always</b> مكانها قبل الفعل الأساسي."
      },
      {
        "a": "gap",
        "q": "We come ___ after work. (البيت)",
        "answer": [
          "home"
        ],
        "hint": "البيت",
        "why": "<b>come home</b> — من غير to."
      },
      {
        "a": "gap",
        "q": "I go to ___ at eleven at night.",
        "answer": [
          "bed"
        ],
        "hint": "أنام",
        "why": "<b>go to bed</b> = أنام."
      },
      {
        "a": "gap",
        "q": "She ___ TV after dinner. (بتتفرج)",
        "answer": [
          "watches"
        ],
        "hint": "watch + es",
        "why": "مع she: <b>watches</b> — بنزوّد es بعد ch."
      },
      {
        "a": "order",
        "q": "رتّب الكلمات: «بقوم الساعة ستة ونص.»",
        "words": [
          "I",
          "get",
          "up",
          "at",
          "six",
          "thirty"
        ],
        "answer": "I get up at six thirty",
        "why": "الفاعل + الفعل + at + الوقت."
      },
      {
        "a": "order",
        "q": "رتّب الكلمات: «هي عادة بتذاكر بالليل.»",
        "words": [
          "She",
          "usually",
          "studies",
          "in",
          "the",
          "evening"
        ],
        "answer": "She usually studies in the evening",
        "why": "ظرف التكرار بعد الفاعل وقبل الفعل."
      },
      {
        "a": "order",
        "q": "رتّب الكلمات: «بعد كده برجع البيت وأذاكر.»",
        "words": [
          "After",
          "that",
          "I",
          "come",
          "home",
          "and",
          "study"
        ],
        "answer": "After that I come home and study",
        "why": "After that بتربط الجملتين."
      },
      {
        "a": "match",
        "q": "وصّل كل فعل بمعناه.",
        "pairs": [
          [
            "wake up",
            "أصحى"
          ],
          [
            "get up",
            "أقوم من السرير"
          ],
          [
            "go to bed",
            "أنام"
          ],
          [
            "come home",
            "أرجع البيت"
          ]
        ],
        "why": "أربع أفعال أساسية في أي روتين يومي."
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
          "lessons": [
            {
              "slug": "a1-2-numbers-time",
              "title": "الأرقام والوقت",
              "titleEn": "Numbers & Telling Time",
              "code": "A1.2 · الدرس ١",
              "kind": "درس مسجّل",
              "price": "بالاشتراك",
              "minutes": 22,
              "summary": "أول درس في A1.2: الأرقام من واحد لمية، وتسأل عن الساعة وتقول الوقت، وأيام الأسبوع.",
              "video": {
                "status": "pending",
                "url": "",
                "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
              },
              "goals": [
                "تعدّ من ١ لـ ٢٠ وتفهم العشرات والمئات",
                "تسأل «What time is it?» وتقول الوقت بالساعة والربع والنص",
                "تستخدم at مع الوقت و on مع اليوم",
                "تتكلم عن ميعاد: «عندي درس الساعة ٧»"
              ],
              "sections": [
                {
                  "h": "١) الأرقام من ١ لـ ٢٠",
                  "ar": "الأرقام أول حاجة محتاجها في أي لغة: السعر، الميعاد، رقم الموبايل. من ١ لـ ١٢ بنحفظهم زي ما هما، ومن ١٣ لـ ١٩ بناخد رقم الوحدات ونضيف <b>-teen</b> في الآخر، ما عدا <b>thirteen</b> و<b>fifteen</b> بنشيل حرف منهم.",
                  "table": {
                    "head": [
                      "الرقم",
                      "بالإنجليزي",
                      "النطق"
                    ],
                    "rows": [
                      [
                        "1",
                        "one",
                        "وَن"
                      ],
                      [
                        "2",
                        "two",
                        "تُو"
                      ],
                      [
                        "3",
                        "three",
                        "ثري"
                      ],
                      [
                        "4",
                        "four",
                        "فور"
                      ],
                      [
                        "5",
                        "five",
                        "فايف"
                      ],
                      [
                        "6",
                        "six",
                        "سِكس"
                      ],
                      [
                        "7",
                        "seven",
                        "سِفَن"
                      ],
                      [
                        "8",
                        "eight",
                        "إيت"
                      ],
                      [
                        "9",
                        "nine",
                        "ناين"
                      ],
                      [
                        "10",
                        "ten",
                        "تِن"
                      ]
                    ]
                  },
                  "tip": "خد بالك من الفرق في النطق بين <b>thirteen</b> (١٣) و<b>thirty</b> (٣٠): الأول آخره «ـتين» مشدد، والتاني آخره «ـتي»."
                },
                {
                  "h": "٢) العشرات والمئات",
                  "ar": "العشرات كلها بآخر <b>-ty</b>: twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety. وبعد المية بنقول <b>a hundred</b>، والأرقام المركبة بتتجمع بشرطة: <b>twenty-one</b> (٢١)، <b>forty-five</b> (٤٥).",
                  "en": [
                    {
                      "en": "I am twenty years old.",
                      "ar": "عندي عشرين سنة."
                    },
                    {
                      "en": "The book costs ninety-five pounds.",
                      "ar": "الكتاب بخمسة وتسعين جنيه."
                    },
                    {
                      "en": "There are sixty minutes in an hour.",
                      "ar": "في ستين دقيقة في الساعة."
                    },
                    {
                      "en": "My number is zero one two, three four five.",
                      "ar": "رقمي صفر واحد اتنين، تلاتة أربعة خمسة."
                    }
                  ],
                  "tip": "في أرقام التليفون بنقول كل رقم لوحده، و<b>0</b> بنسميها <b>zero</b> أو <b>oh</b>: «oh one oh…»."
                },
                {
                  "h": "٣) تسأل عن الساعة — What time is it?",
                  "ar": "السؤال الثابت: <b>What time is it?</b> أو <b>What's the time?</b> والرد بيبدأ بـ <b>It's…</b> الساعة بالظبط بنقول <b>It's seven o'clock</b>. والربع والنص والثلث بنستخدم <b>past</b> (بعد الساعة) و<b>to</b> (قبل الساعة الجاية).",
                  "table": {
                    "head": [
                      "الوقت",
                      "بالإنجليزي",
                      "المعنى"
                    ],
                    "rows": [
                      [
                        "7:00",
                        "It's seven o'clock",
                        "الساعة سبعة"
                      ],
                      [
                        "7:15",
                        "It's quarter past seven",
                        "سبعة وربع"
                      ],
                      [
                        "7:30",
                        "It's half past seven",
                        "سبعة ونص"
                      ],
                      [
                        "7:45",
                        "It's quarter to eight",
                        "تلاتة إلا ربع"
                      ],
                      [
                        "7:10",
                        "It's ten past seven",
                        "سبعة وعشرة"
                      ]
                    ]
                  },
                  "tip": "في الإنجليزي بنقول <b>quarter to eight</b> لـ ٧:٤٥ — يعني «ربع قبل التمانية». عكس العربي اللي بيعدّ للورا من الساعة الجاية."
                },
                {
                  "h": "٤) at للوقت و on لليوم",
                  "ar": "قاعدة صغيرة بتفرق كتير: <b>at</b> مع الساعة، <b>on</b> مع اليوم، <b>in</b> مع الجزء من اليوم (الصبح/بالليل) والشهر.",
                  "en": [
                    {
                      "en": "The lesson starts at seven o’clock.",
                      "ar": "الدرس يبدأ الساعة سبعة."
                    },
                    {
                      "en": "I have English on Monday.",
                      "ar": "عندي إنجليزي يوم الاتنين."
                    },
                    {
                      "en": "I study in the morning.",
                      "ar": "بذاكر الصبح."
                    },
                    {
                      "en": "See you at half past six.",
                      "ar": "أشوفك ستة ونص."
                    }
                  ],
                  "tip": "بنقول <b>at night</b> مش <b>in the night</b>، لكن <b>in the morning</b> و<b>in the afternoon</b> و<b>in the evening</b>."
                },
                {
                  "h": "٥) أيام الأسبوع",
                  "ar": "أيام الأسبوع بتبدأ بحرف كابيتال دايمًا في الإنجليزي: <b>Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday</b>. والويك إند = <b>Saturday</b> و<b>Sunday</b>.",
                  "en": [
                    {
                      "en": "Today is Wednesday.",
                      "ar": "النهاردة الأربع."
                    },
                    {
                      "en": "The exam is on Sunday morning.",
                      "ar": "الامتحان يوم الحد الصبح."
                    },
                    {
                      "en": "I am free on Friday.",
                      "ar": "أنا فاضي يوم الجمعة."
                    },
                    {
                      "en": "The week has seven days.",
                      "ar": "الأسبوع فيه سبعة أيام."
                    }
                  ],
                  "tip": "خد بالك من نطق <b>Wednesday</b> — بنقولها «وِنزدي» والـ d الوسطانية مش بتتنطق."
                }
              ],
              "vocab": [
                {
                  "en": "one",
                  "ar": "واحد",
                  "say": "وَن"
                },
                {
                  "en": "two",
                  "ar": "اتنين",
                  "say": "تُو"
                },
                {
                  "en": "three",
                  "ar": "تلاتة",
                  "say": "ثري"
                },
                {
                  "en": "ten",
                  "ar": "عشرة",
                  "say": "تِن"
                },
                {
                  "en": "twenty",
                  "ar": "عشرين",
                  "say": "توِنتي"
                },
                {
                  "en": "hundred",
                  "ar": "مية",
                  "say": "هَندرِد"
                },
                {
                  "en": "hour",
                  "ar": "ساعة (مدة)",
                  "say": "آوَر"
                },
                {
                  "en": "minute",
                  "ar": "دقيقة",
                  "say": "مِنِت"
                },
                {
                  "en": "o'clock",
                  "ar": "بالظبط (مع الساعة)",
                  "say": "أوكلاك"
                },
                {
                  "en": "quarter past",
                  "ar": "وربع",
                  "say": "كوَارتَر باست"
                },
                {
                  "en": "half past",
                  "ar": "ونص",
                  "say": "هاف باست"
                },
                {
                  "en": "quarter to",
                  "ar": "إلا ربع",
                  "say": "كوَارتَر تُو"
                },
                {
                  "en": "What time is it?",
                  "ar": "الساعة كام؟",
                  "say": "وات تايم إز إت"
                },
                {
                  "en": "Monday",
                  "ar": "الاتنين",
                  "say": "مَندي"
                },
                {
                  "en": "Wednesday",
                  "ar": "الأربع",
                  "say": "وِنزدي"
                },
                {
                  "en": "week",
                  "ar": "أسبوع",
                  "say": "وِيك"
                }
              ],
              "exercises": [
                {
                  "a": "mcq",
                  "q": "There are ___ minutes in an hour.",
                  "options": [
                    "sixty",
                    "sixteen",
                    "six"
                  ],
                  "answer": 0,
                  "why": "<b>sixty</b> = ٦٠. <b>sixteen</b> = ١٦، و<b>six</b> = ٦."
                },
                {
                  "a": "mcq",
                  "q": "It's 7:15. It's ___ past seven.",
                  "options": [
                    "half",
                    "quarter",
                    "ten"
                  ],
                  "answer": 1,
                  "why": "الربع = <b>quarter</b>. النص = <b>half</b>."
                },
                {
                  "a": "mcq",
                  "q": "It's 7:30. It's ___ seven.",
                  "options": [
                    "half past",
                    "quarter to",
                    "quarter past"
                  ],
                  "answer": 0,
                  "why": "٧:٣٠ = <b>half past seven</b>."
                },
                {
                  "a": "mcq",
                  "q": "The lesson starts ___ seven o’clock.",
                  "options": [
                    "on",
                    "in",
                    "at"
                  ],
                  "answer": 2,
                  "why": "مع الساعة بنستخدم <b>at</b>."
                },
                {
                  "a": "mcq",
                  "q": "I have English ___ Monday.",
                  "options": [
                    "at",
                    "on",
                    "in"
                  ],
                  "answer": 1,
                  "why": "مع اليوم بنستخدم <b>on</b>: on Monday."
                },
                {
                  "a": "mcq",
                  "q": "Twenty + one = ___",
                  "options": [
                    "twenty-one",
                    "twelve",
                    "twenty-ten"
                  ],
                  "answer": 0,
                  "why": "٢١ = <b>twenty-one</b>، وبنكتبها بشرطة."
                },
                {
                  "a": "gap",
                  "q": "It’s 7:45. It’s quarter ___ eight.",
                  "answer": [
                    "to"
                  ],
                  "hint": "إلا ربع",
                  "why": "٧:٤٥ = <b>quarter to eight</b> — ربع قبل التمانية."
                },
                {
                  "a": "gap",
                  "q": "There are seven days in a ___.",
                  "answer": [
                    "week"
                  ],
                  "hint": "أسبوع",
                  "why": "<b>week</b> = أسبوع."
                },
                {
                  "a": "gap",
                  "q": "I study in the ___ . (الصبح)",
                  "answer": [
                    "morning"
                  ],
                  "hint": "الصبح",
                  "why": "<b>in the morning</b> — الجزء من اليوم بياخد in."
                },
                {
                  "a": "gap",
                  "q": "Ten, eleven, twelve, ___, fourteen.",
                  "answer": [
                    "thirteen"
                  ],
                  "hint": "١٣",
                  "why": "<b>thirteen</b> = ١٣، وآخرها -teen."
                },
                {
                  "a": "gap",
                  "q": "What ___ is it? — It’s six o’clock.",
                  "answer": [
                    "time"
                  ],
                  "hint": "السؤال عن الساعة",
                  "why": "السؤال الثابت: <b>What time is it?</b>"
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «الساعة سبعة بالظبط.»",
                  "words": [
                    "It's",
                    "seven",
                    "o'clock"
                  ],
                  "answer": "It's seven o'clock",
                  "why": "الرد بيبدأ بـ It’s + الرقم + o’clock."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «عندي إنجليزي يوم الاتنين.»",
                  "words": [
                    "I",
                    "have",
                    "English",
                    "on",
                    "Monday"
                  ],
                  "answer": "I have English on Monday",
                  "why": "الفاعل + الفعل + المفعول + on + اليوم."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «الدرس يبدأ الساعة تمانية.»",
                  "words": [
                    "The",
                    "lesson",
                    "starts",
                    "at",
                    "eight"
                  ],
                  "answer": "The lesson starts at eight",
                  "why": "at + الساعة في آخر الجملة."
                },
                {
                  "a": "match",
                  "q": "وصّل كل رقم بالكلمة الصح.",
                  "pairs": [
                    [
                      "30",
                      "thirty"
                    ],
                    [
                      "13",
                      "thirteen"
                    ],
                    [
                      "100",
                      "a hundred"
                    ],
                    [
                      "45",
                      "forty-five"
                    ]
                  ],
                  "why": "العشرات بآخر -ty، والمراهقين (١٣–١٩) بآخر -teen."
                }
              ]
            },
            {
              "slug": "a1-2-food-drink",
              "title": "الأكل والشرب",
              "titleEn": "Food & Drink",
              "code": "A1.2 · الدرس ٢",
              "kind": "درس مسجّل",
              "price": "بالاشتراك",
              "minutes": 22,
              "summary": "تطلب أكل وشرب، تقول بتحب إيه ومبتحبش إيه، وتسأل عن السعر والحساب في مطعم.",
              "video": {
                "status": "pending",
                "url": "",
                "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
              },
              "goals": [
                "تسمّي الأكل والشرب الأساسي وتعرف a / an / some",
                "تطلب في مطعم: I’d like… / Can I have…?",
                "تسأل عن السعر والحساب",
                "تقول بتحب إيه ومبتحبش إيه"
              ],
              "sections": [
                {
                  "h": "١) أكل وشرب أساسي",
                  "ar": "الدرس ده بيبني كلمات بتحتاجها كل يوم. الأكل اللي بيتعدّ (مفرد) بياخد <b>a / an</b>، واللي مبيتعدّش (مية، رز، عيش) بياخد <b>some</b> أو من غيره خالص.",
                  "table": {
                    "head": [
                      "الكلمة",
                      "المعنى",
                      "النطق"
                    ],
                    "rows": [
                      [
                        "bread",
                        "عيش",
                        "برِد"
                      ],
                      [
                        "rice",
                        "رز",
                        "رايس"
                      ],
                      [
                        "chicken",
                        "فراخ",
                        "تشِكِن"
                      ],
                      [
                        "fish",
                        "سمك",
                        "فِش"
                      ],
                      [
                        "water",
                        "ميّة",
                        "ووتَر"
                      ],
                      [
                        "tea",
                        "شاي",
                        "تي"
                      ],
                      [
                        "coffee",
                        "قهوة",
                        "كوفي"
                      ],
                      [
                        "milk",
                        "لبن",
                        "مِلك"
                      ]
                    ]
                  },
                  "tip": "<b>bread</b> و<b>rice</b> و<b>water</b> مش بنعدّهم: بنقول <b>some bread</b>، مش <b>a bread</b>."
                },
                {
                  "h": "٢) أطلب أكل — I’d like / Can I have",
                  "ar": "في المطعم أو الكافيه أسلوب الطلب المهذّب: <b>I’d like…</b> (اختصار I would like) أو <b>Can I have…?</b> بعدهم الطلب مباشرة من غير «أنا عايز» الحرفية.",
                  "en": [
                    {
                      "en": "I’d like a cup of tea, please.",
                      "ar": "عايز كوباية شاي، لو سمحت."
                    },
                    {
                      "en": "Can I have the chicken, please?",
                      "ar": "ممكن الفراخ، لو سمحت؟"
                    },
                    {
                      "en": "I’d like some water.",
                      "ar": "عايز شوية ميّة."
                    },
                    {
                      "en": "A bottle of water, please.",
                      "ar": "إزازة ميّة، لو سمحت."
                    }
                  ],
                  "tip": "كلمة <b>please</b> مش رفاهية في الإنجليزي — من غيرها الطلب بيبان أمر. وحطها في آخر الطلب."
                },
                {
                  "h": "٣) الكمية: a cup of / a glass of / a bottle of",
                  "ar": "عشان تقول كمية محتاجة كلمة الكمية + <b>of</b>: <b>a cup of tea</b> (كوباية شاي)، <b>a glass of water</b> (كوباية ميّة)، <b>a bottle of water</b> (إزازة)، <b>a plate of rice</b> (طبق رز).",
                  "en": [
                    {
                      "en": "Two cups of coffee, please.",
                      "ar": "اتنين قهوة، لو سمحت."
                    },
                    {
                      "en": "A glass of water, please.",
                      "ar": "كوباية ميّة، لو سمحت."
                    },
                    {
                      "en": "I’d like a plate of rice and some fish.",
                      "ar": "عايز طبق رز وشوية سمك."
                    },
                    {
                      "en": "How much is a cup of tea?",
                      "ar": "كوباية الشاي بكام؟"
                    }
                  ],
                  "tip": "<b>cup</b> للشاي والقهوة، و<b>glass</b> للميّة والعصير، و<b>bottle</b> للإزازة المقفولة."
                },
                {
                  "h": "٤) السعر والحساب",
                  "ar": "السؤال عن السعر: <b>How much is it?</b> (بكام؟) أو <b>How much are they?</b> (بكام هما؟). والحساب في الآخر: <b>Can I have the bill, please?</b>",
                  "en": [
                    {
                      "en": "How much is it? — It’s fifty pounds.",
                      "ar": "بكام؟ — بخمسين جنيه."
                    },
                    {
                      "en": "That’s too expensive.",
                      "ar": "ده غالي أوي."
                    },
                    {
                      "en": "Can I have the bill, please?",
                      "ar": "ممكن الحساب، لو سمحت؟"
                    },
                    {
                      "en": "Here you are. — Thank you.",
                      "ar": "اتفضل. — شكراً."
                    }
                  ],
                  "tip": "في إنجلترا وأمريكا الحساب اسمه <b>bill</b> (أو <b>check</b> في أمريكا)، و<b>receipt</b> هي الفاتورة اللي بتاخدها بعد الدفع."
                },
                {
                  "h": "٥) بحب ومبحبش",
                  "ar": "عشان تقول رأيك في أكل: <b>I like…</b> / <b>I don’t like…</b> / <b>I love…</b>. ولو بتسأل حد: <b>Do you like…?</b> والرد <b>Yes, I do</b> أو <b>No, I don’t</b>.",
                  "en": [
                    {
                      "en": "I like tea, but I don’t like coffee.",
                      "ar": "بحب الشاي، بس مببحبش القهوة."
                    },
                    {
                      "en": "Do you like fish? — Yes, I do.",
                      "ar": "بتحب السمك؟ — أيوه."
                    },
                    {
                      "en": "I love chicken with rice.",
                      "ar": "بحب الفراخ بالرز أوي."
                    },
                    {
                      "en": "I don’t eat meat.",
                      "ar": "مبكلش لحمة."
                    }
                  ],
                  "tip": "بعد <b>like / love / don’t like</b> بنحط اسم أو فعل + <b>-ing</b>: <b>I like cooking</b> (بحب الطبخ)."
                }
              ],
              "vocab": [
                {
                  "en": "bread",
                  "ar": "عيش",
                  "say": "برِد"
                },
                {
                  "en": "rice",
                  "ar": "رز",
                  "say": "رايس"
                },
                {
                  "en": "chicken",
                  "ar": "فراخ",
                  "say": "تشِكِن"
                },
                {
                  "en": "fish",
                  "ar": "سمك",
                  "say": "فِش"
                },
                {
                  "en": "water",
                  "ar": "ميّة",
                  "say": "ووتَر"
                },
                {
                  "en": "tea",
                  "ar": "شاي",
                  "say": "تي"
                },
                {
                  "en": "coffee",
                  "ar": "قهوة",
                  "say": "كوفي"
                },
                {
                  "en": "milk",
                  "ar": "لبن",
                  "say": "مِلك"
                },
                {
                  "en": "a cup of",
                  "ar": "كوباية",
                  "say": "أ كَب أوف"
                },
                {
                  "en": "a bottle of",
                  "ar": "إزازة",
                  "say": "أ بوتِل أوف"
                },
                {
                  "en": "I'd like",
                  "ar": "عايز (بأدب)",
                  "say": "آيد لايك"
                },
                {
                  "en": "How much is it?",
                  "ar": "بكام؟",
                  "say": "هاو مَتش إز إت"
                },
                {
                  "en": "the bill",
                  "ar": "الحساب",
                  "say": "ذَ بِل"
                },
                {
                  "en": "breakfast",
                  "ar": "فطار",
                  "say": "بريكفَست"
                },
                {
                  "en": "lunch",
                  "ar": "غدا",
                  "say": "لَنش"
                },
                {
                  "en": "dinner",
                  "ar": "عشا",
                  "say": "دِنَر"
                }
              ],
              "exercises": [
                {
                  "a": "mcq",
                  "q": "I’d like ___ cup of tea, please.",
                  "options": [
                    "a",
                    "some",
                    "an"
                  ],
                  "answer": 0,
                  "why": "<b>cup</b> اسم بيتعدّ ومفرد → <b>a cup of tea</b>."
                },
                {
                  "a": "mcq",
                  "q": "Can I have ___ water, please?",
                  "options": [
                    "a",
                    "an",
                    "some"
                  ],
                  "answer": 2,
                  "why": "<b>water</b> مبيتعدّش → <b>some water</b>."
                },
                {
                  "a": "mcq",
                  "q": "___ much is a glass of juice?",
                  "options": [
                    "How",
                    "What",
                    "Where"
                  ],
                  "answer": 0,
                  "why": "السؤال عن السعر: <b>How much is…?</b>"
                },
                {
                  "a": "mcq",
                  "q": "Can I have the ___, please? (الحساب)",
                  "options": [
                    "bill",
                    "bread",
                    "milk"
                  ],
                  "answer": 0,
                  "why": "الحساب = <b>the bill</b>."
                },
                {
                  "a": "mcq",
                  "q": "I ___ like coffee. (مببحبش)",
                  "options": [
                    "do",
                    "don’t",
                    "not"
                  ],
                  "answer": 1,
                  "why": "النفي: <b>I don’t like coffee</b>."
                },
                {
                  "a": "mcq",
                  "q": "We eat ___ in the morning.",
                  "options": [
                    "dinner",
                    "breakfast",
                    "lunch"
                  ],
                  "answer": 1,
                  "why": "فطار الصبح = <b>breakfast</b>."
                },
                {
                  "a": "mcq",
                  "q": "Two ___ of coffee, please.",
                  "options": [
                    "cup",
                    "cups",
                    "a cup"
                  ],
                  "answer": 1,
                  "why": "بعد الرقم الجمع بياخد s: <b>two cups</b>."
                },
                {
                  "a": "gap",
                  "q": "I’d like a ___ of water. (إزازة)",
                  "answer": [
                    "bottle"
                  ],
                  "hint": "إزازة",
                  "why": "<b>a bottle of water</b>."
                },
                {
                  "a": "gap",
                  "q": "How ___ is it? — It’s thirty pounds.",
                  "answer": [
                    "much"
                  ],
                  "hint": "السؤال عن السعر",
                  "why": "<b>How much</b> للسعر، و<b>how many</b> للعدد."
                },
                {
                  "a": "gap",
                  "q": "I don’t like ___. (قهوة)",
                  "answer": [
                    "coffee"
                  ],
                  "hint": "قهوة",
                  "why": "<b>coffee</b> = قهوة."
                },
                {
                  "a": "gap",
                  "q": "Do you ___ fish? — Yes, I do.",
                  "answer": [
                    "like"
                  ],
                  "hint": "بتحب",
                  "why": "السؤال: <b>Do you like…?</b>"
                },
                {
                  "a": "gap",
                  "q": "We have ___ at eight in the evening. (عشا)",
                  "answer": [
                    "dinner"
                  ],
                  "hint": "عشا",
                  "why": "<b>dinner</b> = عشا."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «عايز كوباية شاي، لو سمحت.»",
                  "words": [
                    "I'd",
                    "like",
                    "a",
                    "cup",
                    "of",
                    "tea",
                    "please"
                  ],
                  "answer": "I'd like a cup of tea please",
                  "why": "I’d like + الكمية + اللي عايزه + please."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «ممكن الحساب، لو سمحت؟»",
                  "words": [
                    "Can",
                    "I",
                    "have",
                    "the",
                    "bill",
                    "please"
                  ],
                  "answer": "Can I have the bill please",
                  "why": "الطلب المهذّب: Can I have + الحاجة + please."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «بحب الشاي، بس مببحبش القهوة.»",
                  "words": [
                    "I",
                    "like",
                    "tea",
                    "but",
                    "I",
                    "don't",
                    "like",
                    "coffee"
                  ],
                  "answer": "I like tea but I don't like coffee",
                  "why": "but بتربط الجملتين، وبعدها النفي بـ don’t."
                },
                {
                  "a": "match",
                  "q": "وصّل كل كلمة بمعناها.",
                  "pairs": [
                    [
                      "breakfast",
                      "فطار"
                    ],
                    [
                      "lunch",
                      "غدا"
                    ],
                    [
                      "dinner",
                      "عشا"
                    ],
                    [
                      "bill",
                      "الحساب"
                    ]
                  ],
                  "why": "تلات وجبات + الحساب — كلهم بيتكرروا في أي مطعم."
                }
              ]
            },
            {
              "slug": "a1-2-daily-routine",
              "title": "الروتين اليومي",
              "titleEn": "Daily Routine",
              "code": "A1.2 · الدرس ٣",
              "kind": "درس مسجّل",
              "price": "بالاشتراك",
              "minutes": 24,
              "summary": "آخر درس في A1.2: تحكي يومك من الصحيان للنوم، وتستخدم المضارع البسيط وظروف التكرار.",
              "video": {
                "status": "pending",
                "url": "",
                "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
              },
              "goals": [
                "تحكي يومك بعشر جمل متصلة",
                "تصرّف المضارع البسيط مع I / you / we / they و he / she / it",
                "تستخدم always / usually / sometimes / never في مكانها الصح",
                "تفرّق بين at / in / on في اليوم"
              ],
              "sections": [
                {
                  "h": "١) أفعال اليوم",
                  "ar": "الروتين اليومي بيتحكي بأفعال قصيرة متكررة. الفعل مع <b>I</b> بييجي زي ما هو، من غير أي إضافة.",
                  "table": {
                    "head": [
                      "الفعل",
                      "المعنى",
                      "النطق"
                    ],
                    "rows": [
                      [
                        "wake up",
                        "أصحى",
                        "وِيك أب"
                      ],
                      [
                        "get up",
                        "أقوم من السرير",
                        "جِت أب"
                      ],
                      [
                        "brush my teeth",
                        "أغسل سناني",
                        "برَش ماي ثيث"
                      ],
                      [
                        "have breakfast",
                        "أفطر",
                        "هاف بريكفَست"
                      ],
                      [
                        "go to work",
                        "أروح الشغل",
                        "جو تُو وِرك"
                      ],
                      [
                        "come home",
                        "أرجع البيت",
                        "كَم هوم"
                      ],
                      [
                        "study",
                        "أذاكر",
                        "ستَدي"
                      ],
                      [
                        "go to bed",
                        "أنام",
                        "جو تُو بِد"
                      ]
                    ]
                  },
                  "tip": "<b>wake up</b> = تصحى (تفتح عينك)، و<b>get up</b> = تقوم من السرير. ممكن تصحى وتفضل نايم تاني!"
                },
                {
                  "h": "٢) المضارع البسيط — he / she / it بياخدوا s",
                  "ar": "أهم قاعدة في الدرس: مع <b>I / you / we / they</b> الفعل زي ما هو، ومع <b>he / she / it</b> بنزوّد <b>s</b> في الآخر. الفعل <b>have</b> بيبقى <b>has</b>.",
                  "table": {
                    "head": [
                      "الضمير",
                      "الفعل",
                      "مثال"
                    ],
                    "rows": [
                      [
                        "I",
                        "wake up",
                        "I wake up at seven."
                      ],
                      [
                        "you / we / they",
                        "wake up",
                        "They wake up early."
                      ],
                      [
                        "he / she / it",
                        "wakes up",
                        "She wakes up at six."
                      ],
                      [
                        "he / she / it",
                        "has",
                        "He has breakfast at eight."
                      ]
                    ]
                  },
                  "tip": "لو الفعل آخره <b>o, s, sh, ch, x</b> بنزوّد <b>es</b>: <b>go → goes</b>، <b>watch → watches</b>."
                },
                {
                  "h": "٣) ظروف التكرار",
                  "ar": "عشان تقول الفعل بيتكرر قد إيه: <b>always</b> (دايمًا)، <b>usually</b> (عادة)، <b>sometimes</b> (أحيانًا)، <b>never</b> (أبدًا). مكانها <b>قبل الفعل</b> الأساسي وبعد فعل to be.",
                  "en": [
                    {
                      "en": "I always have breakfast at eight.",
                      "ar": "أنا دايمًا بفطر الساعة تمانية."
                    },
                    {
                      "en": "She usually studies in the evening.",
                      "ar": "هي عادة بتذاكر بالليل."
                    },
                    {
                      "en": "We sometimes watch TV after dinner.",
                      "ar": "أحيانًا بنتفرج على التليفزيون بعد العشا."
                    },
                    {
                      "en": "I never go to bed late.",
                      "ar": "أنا عمري ما بنام متأخر."
                    }
                  ],
                  "tip": "<b>never</b> بتخلي الجملة منفية لوحدها — متقولش <b>I don’t never</b>."
                },
                {
                  "h": "٤) at / in / on في اليوم",
                  "ar": "الساعة بـ <b>at</b>، والجزء من اليوم بـ <b>in</b>، واليوم بـ <b>on</b>. الجملة النموذجية: <b>I wake up at seven in the morning.</b>",
                  "en": [
                    {
                      "en": "I get up at six thirty.",
                      "ar": "بقوم ستة ونص."
                    },
                    {
                      "en": "I study in the evening.",
                      "ar": "بذاكر بالليل."
                    },
                    {
                      "en": "I don’t work on Friday.",
                      "ar": "مبشتغلش يوم الجمعة."
                    },
                    {
                      "en": "He goes to bed at eleven at night.",
                      "ar": "هو بينام الساعة حداشر بالليل."
                    }
                  ],
                  "tip": "الترتيب في الجملة: الفاعل + ظرف التكرار + الفعل + الوقت + المكان."
                },
                {
                  "h": "٥) نموذج: يومي",
                  "ar": "لو حبيت تحكي يومك، اربط الجمل بأدوات الربط: <b>then</b> (بعدين)، <b>after that</b> (بعد كده)، <b>and</b> (و). متحكيش كل جملة لوحدها — الوصل هو اللي بيخلي الكلام طبيعي.",
                  "en": [
                    {
                      "en": "I wake up at seven. Then I brush my teeth.",
                      "ar": "بصحى سبعة، وبعدين بغسل سناني."
                    },
                    {
                      "en": "I have breakfast and go to work.",
                      "ar": "بفطر وأروح الشغل."
                    },
                    {
                      "en": "After that, I come home and study.",
                      "ar": "بعد كده برجع البيت وأذاكر."
                    },
                    {
                      "en": "I usually go to bed at eleven.",
                      "ar": "عادة بنام الساعة حداشر."
                    }
                  ],
                  "tip": "لو عايز تحكي عن حد تاني (he / she) متنساش الـ s: <b>She wakes up at six. She has breakfast. She goes to work.</b>"
                }
              ],
              "vocab": [
                {
                  "en": "wake up",
                  "ar": "أصحى",
                  "say": "وِيك أب"
                },
                {
                  "en": "get up",
                  "ar": "أقوم من السرير",
                  "say": "جِت أب"
                },
                {
                  "en": "brush my teeth",
                  "ar": "أغسل سناني",
                  "say": "برَش ماي ثيث"
                },
                {
                  "en": "have breakfast",
                  "ar": "أفطر",
                  "say": "هاف بريكفَست"
                },
                {
                  "en": "go to work",
                  "ar": "أروح الشغل",
                  "say": "جو تُو وِرك"
                },
                {
                  "en": "come home",
                  "ar": "أرجع البيت",
                  "say": "كَم هوم"
                },
                {
                  "en": "study",
                  "ar": "أذاكر",
                  "say": "ستَدي"
                },
                {
                  "en": "watch TV",
                  "ar": "أتفرج على التليفزيون",
                  "say": "واتش تيفي"
                },
                {
                  "en": "go to bed",
                  "ar": "أنام",
                  "say": "جو تُو بِد"
                },
                {
                  "en": "always",
                  "ar": "دايمًا",
                  "say": "ألوِيز"
                },
                {
                  "en": "usually",
                  "ar": "عادة",
                  "say": "يوجُوالي"
                },
                {
                  "en": "sometimes",
                  "ar": "أحيانًا",
                  "say": "سَمتايمز"
                },
                {
                  "en": "never",
                  "ar": "أبدًا",
                  "say": "نِفَر"
                },
                {
                  "en": "early",
                  "ar": "مبكر",
                  "say": "إيرلي"
                },
                {
                  "en": "late",
                  "ar": "متأخر",
                  "say": "لِيت"
                },
                {
                  "en": "then",
                  "ar": "بعدين",
                  "say": "ذِن"
                }
              ],
              "exercises": [
                {
                  "a": "mcq",
                  "q": "She ___ up at six every day.",
                  "options": [
                    "wake",
                    "wakes",
                    "waking"
                  ],
                  "answer": 1,
                  "why": "مع <b>she</b> بنزوّد s: <b>she wakes up</b>."
                },
                {
                  "a": "mcq",
                  "q": "He ___ breakfast at eight.",
                  "options": [
                    "have",
                    "has",
                    "haves"
                  ],
                  "answer": 1,
                  "why": "<b>have</b> مع he / she / it بتبقى <b>has</b>."
                },
                {
                  "a": "mcq",
                  "q": "I ___ go to bed late. (أبدًا)",
                  "options": [
                    "always",
                    "never",
                    "sometimes"
                  ],
                  "answer": 1,
                  "why": "<b>never</b> = أبدًا، وبتحل محل النفي."
                },
                {
                  "a": "mcq",
                  "q": "I wake up ___ seven.",
                  "options": [
                    "on",
                    "in",
                    "at"
                  ],
                  "answer": 2,
                  "why": "الساعة بـ <b>at</b>."
                },
                {
                  "a": "mcq",
                  "q": "I study ___ the evening.",
                  "options": [
                    "at",
                    "in",
                    "on"
                  ],
                  "answer": 1,
                  "why": "الجزء من اليوم بـ <b>in</b>: in the evening."
                },
                {
                  "a": "mcq",
                  "q": "They ___ to work by bus.",
                  "options": [
                    "go",
                    "goes",
                    "going"
                  ],
                  "answer": 0,
                  "why": "مع <b>they</b> الفعل من غير s: <b>go</b>."
                },
                {
                  "a": "mcq",
                  "q": "I brush ___ teeth after breakfast.",
                  "options": [
                    "my",
                    "me",
                    "I"
                  ],
                  "answer": 0,
                  "why": "الملكية: <b>my teeth</b>."
                },
                {
                  "a": "gap",
                  "q": "He ___ up at seven. (يصحي)",
                  "answer": [
                    "wakes"
                  ],
                  "hint": "مع he",
                  "why": "مع <b>he</b>: <b>wakes up</b>."
                },
                {
                  "a": "gap",
                  "q": "I ___ have breakfast at eight. (دايمًا)",
                  "answer": [
                    "always"
                  ],
                  "hint": "دايمًا",
                  "why": "<b>always</b> مكانها قبل الفعل الأساسي."
                },
                {
                  "a": "gap",
                  "q": "We come ___ after work. (البيت)",
                  "answer": [
                    "home"
                  ],
                  "hint": "البيت",
                  "why": "<b>come home</b> — من غير to."
                },
                {
                  "a": "gap",
                  "q": "I go to ___ at eleven at night.",
                  "answer": [
                    "bed"
                  ],
                  "hint": "أنام",
                  "why": "<b>go to bed</b> = أنام."
                },
                {
                  "a": "gap",
                  "q": "She ___ TV after dinner. (بتتفرج)",
                  "answer": [
                    "watches"
                  ],
                  "hint": "watch + es",
                  "why": "مع she: <b>watches</b> — بنزوّد es بعد ch."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «بقوم الساعة ستة ونص.»",
                  "words": [
                    "I",
                    "get",
                    "up",
                    "at",
                    "six",
                    "thirty"
                  ],
                  "answer": "I get up at six thirty",
                  "why": "الفاعل + الفعل + at + الوقت."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «هي عادة بتذاكر بالليل.»",
                  "words": [
                    "She",
                    "usually",
                    "studies",
                    "in",
                    "the",
                    "evening"
                  ],
                  "answer": "She usually studies in the evening",
                  "why": "ظرف التكرار بعد الفاعل وقبل الفعل."
                },
                {
                  "a": "order",
                  "q": "رتّب الكلمات: «بعد كده برجع البيت وأذاكر.»",
                  "words": [
                    "After",
                    "that",
                    "I",
                    "come",
                    "home",
                    "and",
                    "study"
                  ],
                  "answer": "After that I come home and study",
                  "why": "After that بتربط الجملتين."
                },
                {
                  "a": "match",
                  "q": "وصّل كل فعل بمعناه.",
                  "pairs": [
                    [
                      "wake up",
                      "أصحى"
                    ],
                    [
                      "get up",
                      "أقوم من السرير"
                    ],
                    [
                      "go to bed",
                      "أنام"
                    ],
                    [
                      "come home",
                      "أرجع البيت"
                    ]
                  ],
                  "why": "أربع أفعال أساسية في أي روتين يومي."
                }
              ]
            }
          ]
        }
      ]
    },
    "sublevel": {
      "id": "a1-2",
      "code": "A1.2",
      "name": "الحياة اليومية",
      "summary": "الجزء التاني من A1: الأرقام والوقت، والأكل والشرب، والروتين اليومي.",
      "lessons": [
        {
          "slug": "a1-2-numbers-time",
          "title": "الأرقام والوقت",
          "titleEn": "Numbers & Telling Time",
          "code": "A1.2 · الدرس ١",
          "kind": "درس مسجّل",
          "price": "بالاشتراك",
          "minutes": 22,
          "summary": "أول درس في A1.2: الأرقام من واحد لمية، وتسأل عن الساعة وتقول الوقت، وأيام الأسبوع.",
          "video": {
            "status": "pending",
            "url": "",
            "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
          },
          "goals": [
            "تعدّ من ١ لـ ٢٠ وتفهم العشرات والمئات",
            "تسأل «What time is it?» وتقول الوقت بالساعة والربع والنص",
            "تستخدم at مع الوقت و on مع اليوم",
            "تتكلم عن ميعاد: «عندي درس الساعة ٧»"
          ],
          "sections": [
            {
              "h": "١) الأرقام من ١ لـ ٢٠",
              "ar": "الأرقام أول حاجة محتاجها في أي لغة: السعر، الميعاد، رقم الموبايل. من ١ لـ ١٢ بنحفظهم زي ما هما، ومن ١٣ لـ ١٩ بناخد رقم الوحدات ونضيف <b>-teen</b> في الآخر، ما عدا <b>thirteen</b> و<b>fifteen</b> بنشيل حرف منهم.",
              "table": {
                "head": [
                  "الرقم",
                  "بالإنجليزي",
                  "النطق"
                ],
                "rows": [
                  [
                    "1",
                    "one",
                    "وَن"
                  ],
                  [
                    "2",
                    "two",
                    "تُو"
                  ],
                  [
                    "3",
                    "three",
                    "ثري"
                  ],
                  [
                    "4",
                    "four",
                    "فور"
                  ],
                  [
                    "5",
                    "five",
                    "فايف"
                  ],
                  [
                    "6",
                    "six",
                    "سِكس"
                  ],
                  [
                    "7",
                    "seven",
                    "سِفَن"
                  ],
                  [
                    "8",
                    "eight",
                    "إيت"
                  ],
                  [
                    "9",
                    "nine",
                    "ناين"
                  ],
                  [
                    "10",
                    "ten",
                    "تِن"
                  ]
                ]
              },
              "tip": "خد بالك من الفرق في النطق بين <b>thirteen</b> (١٣) و<b>thirty</b> (٣٠): الأول آخره «ـتين» مشدد، والتاني آخره «ـتي»."
            },
            {
              "h": "٢) العشرات والمئات",
              "ar": "العشرات كلها بآخر <b>-ty</b>: twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety. وبعد المية بنقول <b>a hundred</b>، والأرقام المركبة بتتجمع بشرطة: <b>twenty-one</b> (٢١)، <b>forty-five</b> (٤٥).",
              "en": [
                {
                  "en": "I am twenty years old.",
                  "ar": "عندي عشرين سنة."
                },
                {
                  "en": "The book costs ninety-five pounds.",
                  "ar": "الكتاب بخمسة وتسعين جنيه."
                },
                {
                  "en": "There are sixty minutes in an hour.",
                  "ar": "في ستين دقيقة في الساعة."
                },
                {
                  "en": "My number is zero one two, three four five.",
                  "ar": "رقمي صفر واحد اتنين، تلاتة أربعة خمسة."
                }
              ],
              "tip": "في أرقام التليفون بنقول كل رقم لوحده، و<b>0</b> بنسميها <b>zero</b> أو <b>oh</b>: «oh one oh…»."
            },
            {
              "h": "٣) تسأل عن الساعة — What time is it?",
              "ar": "السؤال الثابت: <b>What time is it?</b> أو <b>What's the time?</b> والرد بيبدأ بـ <b>It's…</b> الساعة بالظبط بنقول <b>It's seven o'clock</b>. والربع والنص والثلث بنستخدم <b>past</b> (بعد الساعة) و<b>to</b> (قبل الساعة الجاية).",
              "table": {
                "head": [
                  "الوقت",
                  "بالإنجليزي",
                  "المعنى"
                ],
                "rows": [
                  [
                    "7:00",
                    "It's seven o'clock",
                    "الساعة سبعة"
                  ],
                  [
                    "7:15",
                    "It's quarter past seven",
                    "سبعة وربع"
                  ],
                  [
                    "7:30",
                    "It's half past seven",
                    "سبعة ونص"
                  ],
                  [
                    "7:45",
                    "It's quarter to eight",
                    "تلاتة إلا ربع"
                  ],
                  [
                    "7:10",
                    "It's ten past seven",
                    "سبعة وعشرة"
                  ]
                ]
              },
              "tip": "في الإنجليزي بنقول <b>quarter to eight</b> لـ ٧:٤٥ — يعني «ربع قبل التمانية». عكس العربي اللي بيعدّ للورا من الساعة الجاية."
            },
            {
              "h": "٤) at للوقت و on لليوم",
              "ar": "قاعدة صغيرة بتفرق كتير: <b>at</b> مع الساعة، <b>on</b> مع اليوم، <b>in</b> مع الجزء من اليوم (الصبح/بالليل) والشهر.",
              "en": [
                {
                  "en": "The lesson starts at seven o’clock.",
                  "ar": "الدرس يبدأ الساعة سبعة."
                },
                {
                  "en": "I have English on Monday.",
                  "ar": "عندي إنجليزي يوم الاتنين."
                },
                {
                  "en": "I study in the morning.",
                  "ar": "بذاكر الصبح."
                },
                {
                  "en": "See you at half past six.",
                  "ar": "أشوفك ستة ونص."
                }
              ],
              "tip": "بنقول <b>at night</b> مش <b>in the night</b>، لكن <b>in the morning</b> و<b>in the afternoon</b> و<b>in the evening</b>."
            },
            {
              "h": "٥) أيام الأسبوع",
              "ar": "أيام الأسبوع بتبدأ بحرف كابيتال دايمًا في الإنجليزي: <b>Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday</b>. والويك إند = <b>Saturday</b> و<b>Sunday</b>.",
              "en": [
                {
                  "en": "Today is Wednesday.",
                  "ar": "النهاردة الأربع."
                },
                {
                  "en": "The exam is on Sunday morning.",
                  "ar": "الامتحان يوم الحد الصبح."
                },
                {
                  "en": "I am free on Friday.",
                  "ar": "أنا فاضي يوم الجمعة."
                },
                {
                  "en": "The week has seven days.",
                  "ar": "الأسبوع فيه سبعة أيام."
                }
              ],
              "tip": "خد بالك من نطق <b>Wednesday</b> — بنقولها «وِنزدي» والـ d الوسطانية مش بتتنطق."
            }
          ],
          "vocab": [
            {
              "en": "one",
              "ar": "واحد",
              "say": "وَن"
            },
            {
              "en": "two",
              "ar": "اتنين",
              "say": "تُو"
            },
            {
              "en": "three",
              "ar": "تلاتة",
              "say": "ثري"
            },
            {
              "en": "ten",
              "ar": "عشرة",
              "say": "تِن"
            },
            {
              "en": "twenty",
              "ar": "عشرين",
              "say": "توِنتي"
            },
            {
              "en": "hundred",
              "ar": "مية",
              "say": "هَندرِد"
            },
            {
              "en": "hour",
              "ar": "ساعة (مدة)",
              "say": "آوَر"
            },
            {
              "en": "minute",
              "ar": "دقيقة",
              "say": "مِنِت"
            },
            {
              "en": "o'clock",
              "ar": "بالظبط (مع الساعة)",
              "say": "أوكلاك"
            },
            {
              "en": "quarter past",
              "ar": "وربع",
              "say": "كوَارتَر باست"
            },
            {
              "en": "half past",
              "ar": "ونص",
              "say": "هاف باست"
            },
            {
              "en": "quarter to",
              "ar": "إلا ربع",
              "say": "كوَارتَر تُو"
            },
            {
              "en": "What time is it?",
              "ar": "الساعة كام؟",
              "say": "وات تايم إز إت"
            },
            {
              "en": "Monday",
              "ar": "الاتنين",
              "say": "مَندي"
            },
            {
              "en": "Wednesday",
              "ar": "الأربع",
              "say": "وِنزدي"
            },
            {
              "en": "week",
              "ar": "أسبوع",
              "say": "وِيك"
            }
          ],
          "exercises": [
            {
              "a": "mcq",
              "q": "There are ___ minutes in an hour.",
              "options": [
                "sixty",
                "sixteen",
                "six"
              ],
              "answer": 0,
              "why": "<b>sixty</b> = ٦٠. <b>sixteen</b> = ١٦، و<b>six</b> = ٦."
            },
            {
              "a": "mcq",
              "q": "It's 7:15. It's ___ past seven.",
              "options": [
                "half",
                "quarter",
                "ten"
              ],
              "answer": 1,
              "why": "الربع = <b>quarter</b>. النص = <b>half</b>."
            },
            {
              "a": "mcq",
              "q": "It's 7:30. It's ___ seven.",
              "options": [
                "half past",
                "quarter to",
                "quarter past"
              ],
              "answer": 0,
              "why": "٧:٣٠ = <b>half past seven</b>."
            },
            {
              "a": "mcq",
              "q": "The lesson starts ___ seven o’clock.",
              "options": [
                "on",
                "in",
                "at"
              ],
              "answer": 2,
              "why": "مع الساعة بنستخدم <b>at</b>."
            },
            {
              "a": "mcq",
              "q": "I have English ___ Monday.",
              "options": [
                "at",
                "on",
                "in"
              ],
              "answer": 1,
              "why": "مع اليوم بنستخدم <b>on</b>: on Monday."
            },
            {
              "a": "mcq",
              "q": "Twenty + one = ___",
              "options": [
                "twenty-one",
                "twelve",
                "twenty-ten"
              ],
              "answer": 0,
              "why": "٢١ = <b>twenty-one</b>، وبنكتبها بشرطة."
            },
            {
              "a": "gap",
              "q": "It’s 7:45. It’s quarter ___ eight.",
              "answer": [
                "to"
              ],
              "hint": "إلا ربع",
              "why": "٧:٤٥ = <b>quarter to eight</b> — ربع قبل التمانية."
            },
            {
              "a": "gap",
              "q": "There are seven days in a ___.",
              "answer": [
                "week"
              ],
              "hint": "أسبوع",
              "why": "<b>week</b> = أسبوع."
            },
            {
              "a": "gap",
              "q": "I study in the ___ . (الصبح)",
              "answer": [
                "morning"
              ],
              "hint": "الصبح",
              "why": "<b>in the morning</b> — الجزء من اليوم بياخد in."
            },
            {
              "a": "gap",
              "q": "Ten, eleven, twelve, ___, fourteen.",
              "answer": [
                "thirteen"
              ],
              "hint": "١٣",
              "why": "<b>thirteen</b> = ١٣، وآخرها -teen."
            },
            {
              "a": "gap",
              "q": "What ___ is it? — It’s six o’clock.",
              "answer": [
                "time"
              ],
              "hint": "السؤال عن الساعة",
              "why": "السؤال الثابت: <b>What time is it?</b>"
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «الساعة سبعة بالظبط.»",
              "words": [
                "It's",
                "seven",
                "o'clock"
              ],
              "answer": "It's seven o'clock",
              "why": "الرد بيبدأ بـ It’s + الرقم + o’clock."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «عندي إنجليزي يوم الاتنين.»",
              "words": [
                "I",
                "have",
                "English",
                "on",
                "Monday"
              ],
              "answer": "I have English on Monday",
              "why": "الفاعل + الفعل + المفعول + on + اليوم."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «الدرس يبدأ الساعة تمانية.»",
              "words": [
                "The",
                "lesson",
                "starts",
                "at",
                "eight"
              ],
              "answer": "The lesson starts at eight",
              "why": "at + الساعة في آخر الجملة."
            },
            {
              "a": "match",
              "q": "وصّل كل رقم بالكلمة الصح.",
              "pairs": [
                [
                  "30",
                  "thirty"
                ],
                [
                  "13",
                  "thirteen"
                ],
                [
                  "100",
                  "a hundred"
                ],
                [
                  "45",
                  "forty-five"
                ]
              ],
              "why": "العشرات بآخر -ty، والمراهقين (١٣–١٩) بآخر -teen."
            }
          ]
        },
        {
          "slug": "a1-2-food-drink",
          "title": "الأكل والشرب",
          "titleEn": "Food & Drink",
          "code": "A1.2 · الدرس ٢",
          "kind": "درس مسجّل",
          "price": "بالاشتراك",
          "minutes": 22,
          "summary": "تطلب أكل وشرب، تقول بتحب إيه ومبتحبش إيه، وتسأل عن السعر والحساب في مطعم.",
          "video": {
            "status": "pending",
            "url": "",
            "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
          },
          "goals": [
            "تسمّي الأكل والشرب الأساسي وتعرف a / an / some",
            "تطلب في مطعم: I’d like… / Can I have…?",
            "تسأل عن السعر والحساب",
            "تقول بتحب إيه ومبتحبش إيه"
          ],
          "sections": [
            {
              "h": "١) أكل وشرب أساسي",
              "ar": "الدرس ده بيبني كلمات بتحتاجها كل يوم. الأكل اللي بيتعدّ (مفرد) بياخد <b>a / an</b>، واللي مبيتعدّش (مية، رز، عيش) بياخد <b>some</b> أو من غيره خالص.",
              "table": {
                "head": [
                  "الكلمة",
                  "المعنى",
                  "النطق"
                ],
                "rows": [
                  [
                    "bread",
                    "عيش",
                    "برِد"
                  ],
                  [
                    "rice",
                    "رز",
                    "رايس"
                  ],
                  [
                    "chicken",
                    "فراخ",
                    "تشِكِن"
                  ],
                  [
                    "fish",
                    "سمك",
                    "فِش"
                  ],
                  [
                    "water",
                    "ميّة",
                    "ووتَر"
                  ],
                  [
                    "tea",
                    "شاي",
                    "تي"
                  ],
                  [
                    "coffee",
                    "قهوة",
                    "كوفي"
                  ],
                  [
                    "milk",
                    "لبن",
                    "مِلك"
                  ]
                ]
              },
              "tip": "<b>bread</b> و<b>rice</b> و<b>water</b> مش بنعدّهم: بنقول <b>some bread</b>، مش <b>a bread</b>."
            },
            {
              "h": "٢) أطلب أكل — I’d like / Can I have",
              "ar": "في المطعم أو الكافيه أسلوب الطلب المهذّب: <b>I’d like…</b> (اختصار I would like) أو <b>Can I have…?</b> بعدهم الطلب مباشرة من غير «أنا عايز» الحرفية.",
              "en": [
                {
                  "en": "I’d like a cup of tea, please.",
                  "ar": "عايز كوباية شاي، لو سمحت."
                },
                {
                  "en": "Can I have the chicken, please?",
                  "ar": "ممكن الفراخ، لو سمحت؟"
                },
                {
                  "en": "I’d like some water.",
                  "ar": "عايز شوية ميّة."
                },
                {
                  "en": "A bottle of water, please.",
                  "ar": "إزازة ميّة، لو سمحت."
                }
              ],
              "tip": "كلمة <b>please</b> مش رفاهية في الإنجليزي — من غيرها الطلب بيبان أمر. وحطها في آخر الطلب."
            },
            {
              "h": "٣) الكمية: a cup of / a glass of / a bottle of",
              "ar": "عشان تقول كمية محتاجة كلمة الكمية + <b>of</b>: <b>a cup of tea</b> (كوباية شاي)، <b>a glass of water</b> (كوباية ميّة)، <b>a bottle of water</b> (إزازة)، <b>a plate of rice</b> (طبق رز).",
              "en": [
                {
                  "en": "Two cups of coffee, please.",
                  "ar": "اتنين قهوة، لو سمحت."
                },
                {
                  "en": "A glass of water, please.",
                  "ar": "كوباية ميّة، لو سمحت."
                },
                {
                  "en": "I’d like a plate of rice and some fish.",
                  "ar": "عايز طبق رز وشوية سمك."
                },
                {
                  "en": "How much is a cup of tea?",
                  "ar": "كوباية الشاي بكام؟"
                }
              ],
              "tip": "<b>cup</b> للشاي والقهوة، و<b>glass</b> للميّة والعصير، و<b>bottle</b> للإزازة المقفولة."
            },
            {
              "h": "٤) السعر والحساب",
              "ar": "السؤال عن السعر: <b>How much is it?</b> (بكام؟) أو <b>How much are they?</b> (بكام هما؟). والحساب في الآخر: <b>Can I have the bill, please?</b>",
              "en": [
                {
                  "en": "How much is it? — It’s fifty pounds.",
                  "ar": "بكام؟ — بخمسين جنيه."
                },
                {
                  "en": "That’s too expensive.",
                  "ar": "ده غالي أوي."
                },
                {
                  "en": "Can I have the bill, please?",
                  "ar": "ممكن الحساب، لو سمحت؟"
                },
                {
                  "en": "Here you are. — Thank you.",
                  "ar": "اتفضل. — شكراً."
                }
              ],
              "tip": "في إنجلترا وأمريكا الحساب اسمه <b>bill</b> (أو <b>check</b> في أمريكا)، و<b>receipt</b> هي الفاتورة اللي بتاخدها بعد الدفع."
            },
            {
              "h": "٥) بحب ومبحبش",
              "ar": "عشان تقول رأيك في أكل: <b>I like…</b> / <b>I don’t like…</b> / <b>I love…</b>. ولو بتسأل حد: <b>Do you like…?</b> والرد <b>Yes, I do</b> أو <b>No, I don’t</b>.",
              "en": [
                {
                  "en": "I like tea, but I don’t like coffee.",
                  "ar": "بحب الشاي، بس مببحبش القهوة."
                },
                {
                  "en": "Do you like fish? — Yes, I do.",
                  "ar": "بتحب السمك؟ — أيوه."
                },
                {
                  "en": "I love chicken with rice.",
                  "ar": "بحب الفراخ بالرز أوي."
                },
                {
                  "en": "I don’t eat meat.",
                  "ar": "مبكلش لحمة."
                }
              ],
              "tip": "بعد <b>like / love / don’t like</b> بنحط اسم أو فعل + <b>-ing</b>: <b>I like cooking</b> (بحب الطبخ)."
            }
          ],
          "vocab": [
            {
              "en": "bread",
              "ar": "عيش",
              "say": "برِد"
            },
            {
              "en": "rice",
              "ar": "رز",
              "say": "رايس"
            },
            {
              "en": "chicken",
              "ar": "فراخ",
              "say": "تشِكِن"
            },
            {
              "en": "fish",
              "ar": "سمك",
              "say": "فِش"
            },
            {
              "en": "water",
              "ar": "ميّة",
              "say": "ووتَر"
            },
            {
              "en": "tea",
              "ar": "شاي",
              "say": "تي"
            },
            {
              "en": "coffee",
              "ar": "قهوة",
              "say": "كوفي"
            },
            {
              "en": "milk",
              "ar": "لبن",
              "say": "مِلك"
            },
            {
              "en": "a cup of",
              "ar": "كوباية",
              "say": "أ كَب أوف"
            },
            {
              "en": "a bottle of",
              "ar": "إزازة",
              "say": "أ بوتِل أوف"
            },
            {
              "en": "I'd like",
              "ar": "عايز (بأدب)",
              "say": "آيد لايك"
            },
            {
              "en": "How much is it?",
              "ar": "بكام؟",
              "say": "هاو مَتش إز إت"
            },
            {
              "en": "the bill",
              "ar": "الحساب",
              "say": "ذَ بِل"
            },
            {
              "en": "breakfast",
              "ar": "فطار",
              "say": "بريكفَست"
            },
            {
              "en": "lunch",
              "ar": "غدا",
              "say": "لَنش"
            },
            {
              "en": "dinner",
              "ar": "عشا",
              "say": "دِنَر"
            }
          ],
          "exercises": [
            {
              "a": "mcq",
              "q": "I’d like ___ cup of tea, please.",
              "options": [
                "a",
                "some",
                "an"
              ],
              "answer": 0,
              "why": "<b>cup</b> اسم بيتعدّ ومفرد → <b>a cup of tea</b>."
            },
            {
              "a": "mcq",
              "q": "Can I have ___ water, please?",
              "options": [
                "a",
                "an",
                "some"
              ],
              "answer": 2,
              "why": "<b>water</b> مبيتعدّش → <b>some water</b>."
            },
            {
              "a": "mcq",
              "q": "___ much is a glass of juice?",
              "options": [
                "How",
                "What",
                "Where"
              ],
              "answer": 0,
              "why": "السؤال عن السعر: <b>How much is…?</b>"
            },
            {
              "a": "mcq",
              "q": "Can I have the ___, please? (الحساب)",
              "options": [
                "bill",
                "bread",
                "milk"
              ],
              "answer": 0,
              "why": "الحساب = <b>the bill</b>."
            },
            {
              "a": "mcq",
              "q": "I ___ like coffee. (مببحبش)",
              "options": [
                "do",
                "don’t",
                "not"
              ],
              "answer": 1,
              "why": "النفي: <b>I don’t like coffee</b>."
            },
            {
              "a": "mcq",
              "q": "We eat ___ in the morning.",
              "options": [
                "dinner",
                "breakfast",
                "lunch"
              ],
              "answer": 1,
              "why": "فطار الصبح = <b>breakfast</b>."
            },
            {
              "a": "mcq",
              "q": "Two ___ of coffee, please.",
              "options": [
                "cup",
                "cups",
                "a cup"
              ],
              "answer": 1,
              "why": "بعد الرقم الجمع بياخد s: <b>two cups</b>."
            },
            {
              "a": "gap",
              "q": "I’d like a ___ of water. (إزازة)",
              "answer": [
                "bottle"
              ],
              "hint": "إزازة",
              "why": "<b>a bottle of water</b>."
            },
            {
              "a": "gap",
              "q": "How ___ is it? — It’s thirty pounds.",
              "answer": [
                "much"
              ],
              "hint": "السؤال عن السعر",
              "why": "<b>How much</b> للسعر، و<b>how many</b> للعدد."
            },
            {
              "a": "gap",
              "q": "I don’t like ___. (قهوة)",
              "answer": [
                "coffee"
              ],
              "hint": "قهوة",
              "why": "<b>coffee</b> = قهوة."
            },
            {
              "a": "gap",
              "q": "Do you ___ fish? — Yes, I do.",
              "answer": [
                "like"
              ],
              "hint": "بتحب",
              "why": "السؤال: <b>Do you like…?</b>"
            },
            {
              "a": "gap",
              "q": "We have ___ at eight in the evening. (عشا)",
              "answer": [
                "dinner"
              ],
              "hint": "عشا",
              "why": "<b>dinner</b> = عشا."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «عايز كوباية شاي، لو سمحت.»",
              "words": [
                "I'd",
                "like",
                "a",
                "cup",
                "of",
                "tea",
                "please"
              ],
              "answer": "I'd like a cup of tea please",
              "why": "I’d like + الكمية + اللي عايزه + please."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «ممكن الحساب، لو سمحت؟»",
              "words": [
                "Can",
                "I",
                "have",
                "the",
                "bill",
                "please"
              ],
              "answer": "Can I have the bill please",
              "why": "الطلب المهذّب: Can I have + الحاجة + please."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «بحب الشاي، بس مببحبش القهوة.»",
              "words": [
                "I",
                "like",
                "tea",
                "but",
                "I",
                "don't",
                "like",
                "coffee"
              ],
              "answer": "I like tea but I don't like coffee",
              "why": "but بتربط الجملتين، وبعدها النفي بـ don’t."
            },
            {
              "a": "match",
              "q": "وصّل كل كلمة بمعناها.",
              "pairs": [
                [
                  "breakfast",
                  "فطار"
                ],
                [
                  "lunch",
                  "غدا"
                ],
                [
                  "dinner",
                  "عشا"
                ],
                [
                  "bill",
                  "الحساب"
                ]
              ],
              "why": "تلات وجبات + الحساب — كلهم بيتكرروا في أي مطعم."
            }
          ]
        },
        {
          "slug": "a1-2-daily-routine",
          "title": "الروتين اليومي",
          "titleEn": "Daily Routine",
          "code": "A1.2 · الدرس ٣",
          "kind": "درس مسجّل",
          "price": "بالاشتراك",
          "minutes": 24,
          "summary": "آخر درس في A1.2: تحكي يومك من الصحيان للنوم، وتستخدم المضارع البسيط وظروف التكرار.",
          "video": {
            "status": "pending",
            "url": "",
            "note": "فيديو شرح الدرس هيتسجّل ويتحط هنا. لحد ساعتها الشرح المكتوب والتمارين تحت شغالين."
          },
          "goals": [
            "تحكي يومك بعشر جمل متصلة",
            "تصرّف المضارع البسيط مع I / you / we / they و he / she / it",
            "تستخدم always / usually / sometimes / never في مكانها الصح",
            "تفرّق بين at / in / on في اليوم"
          ],
          "sections": [
            {
              "h": "١) أفعال اليوم",
              "ar": "الروتين اليومي بيتحكي بأفعال قصيرة متكررة. الفعل مع <b>I</b> بييجي زي ما هو، من غير أي إضافة.",
              "table": {
                "head": [
                  "الفعل",
                  "المعنى",
                  "النطق"
                ],
                "rows": [
                  [
                    "wake up",
                    "أصحى",
                    "وِيك أب"
                  ],
                  [
                    "get up",
                    "أقوم من السرير",
                    "جِت أب"
                  ],
                  [
                    "brush my teeth",
                    "أغسل سناني",
                    "برَش ماي ثيث"
                  ],
                  [
                    "have breakfast",
                    "أفطر",
                    "هاف بريكفَست"
                  ],
                  [
                    "go to work",
                    "أروح الشغل",
                    "جو تُو وِرك"
                  ],
                  [
                    "come home",
                    "أرجع البيت",
                    "كَم هوم"
                  ],
                  [
                    "study",
                    "أذاكر",
                    "ستَدي"
                  ],
                  [
                    "go to bed",
                    "أنام",
                    "جو تُو بِد"
                  ]
                ]
              },
              "tip": "<b>wake up</b> = تصحى (تفتح عينك)، و<b>get up</b> = تقوم من السرير. ممكن تصحى وتفضل نايم تاني!"
            },
            {
              "h": "٢) المضارع البسيط — he / she / it بياخدوا s",
              "ar": "أهم قاعدة في الدرس: مع <b>I / you / we / they</b> الفعل زي ما هو، ومع <b>he / she / it</b> بنزوّد <b>s</b> في الآخر. الفعل <b>have</b> بيبقى <b>has</b>.",
              "table": {
                "head": [
                  "الضمير",
                  "الفعل",
                  "مثال"
                ],
                "rows": [
                  [
                    "I",
                    "wake up",
                    "I wake up at seven."
                  ],
                  [
                    "you / we / they",
                    "wake up",
                    "They wake up early."
                  ],
                  [
                    "he / she / it",
                    "wakes up",
                    "She wakes up at six."
                  ],
                  [
                    "he / she / it",
                    "has",
                    "He has breakfast at eight."
                  ]
                ]
              },
              "tip": "لو الفعل آخره <b>o, s, sh, ch, x</b> بنزوّد <b>es</b>: <b>go → goes</b>، <b>watch → watches</b>."
            },
            {
              "h": "٣) ظروف التكرار",
              "ar": "عشان تقول الفعل بيتكرر قد إيه: <b>always</b> (دايمًا)، <b>usually</b> (عادة)، <b>sometimes</b> (أحيانًا)، <b>never</b> (أبدًا). مكانها <b>قبل الفعل</b> الأساسي وبعد فعل to be.",
              "en": [
                {
                  "en": "I always have breakfast at eight.",
                  "ar": "أنا دايمًا بفطر الساعة تمانية."
                },
                {
                  "en": "She usually studies in the evening.",
                  "ar": "هي عادة بتذاكر بالليل."
                },
                {
                  "en": "We sometimes watch TV after dinner.",
                  "ar": "أحيانًا بنتفرج على التليفزيون بعد العشا."
                },
                {
                  "en": "I never go to bed late.",
                  "ar": "أنا عمري ما بنام متأخر."
                }
              ],
              "tip": "<b>never</b> بتخلي الجملة منفية لوحدها — متقولش <b>I don’t never</b>."
            },
            {
              "h": "٤) at / in / on في اليوم",
              "ar": "الساعة بـ <b>at</b>، والجزء من اليوم بـ <b>in</b>، واليوم بـ <b>on</b>. الجملة النموذجية: <b>I wake up at seven in the morning.</b>",
              "en": [
                {
                  "en": "I get up at six thirty.",
                  "ar": "بقوم ستة ونص."
                },
                {
                  "en": "I study in the evening.",
                  "ar": "بذاكر بالليل."
                },
                {
                  "en": "I don’t work on Friday.",
                  "ar": "مبشتغلش يوم الجمعة."
                },
                {
                  "en": "He goes to bed at eleven at night.",
                  "ar": "هو بينام الساعة حداشر بالليل."
                }
              ],
              "tip": "الترتيب في الجملة: الفاعل + ظرف التكرار + الفعل + الوقت + المكان."
            },
            {
              "h": "٥) نموذج: يومي",
              "ar": "لو حبيت تحكي يومك، اربط الجمل بأدوات الربط: <b>then</b> (بعدين)، <b>after that</b> (بعد كده)، <b>and</b> (و). متحكيش كل جملة لوحدها — الوصل هو اللي بيخلي الكلام طبيعي.",
              "en": [
                {
                  "en": "I wake up at seven. Then I brush my teeth.",
                  "ar": "بصحى سبعة، وبعدين بغسل سناني."
                },
                {
                  "en": "I have breakfast and go to work.",
                  "ar": "بفطر وأروح الشغل."
                },
                {
                  "en": "After that, I come home and study.",
                  "ar": "بعد كده برجع البيت وأذاكر."
                },
                {
                  "en": "I usually go to bed at eleven.",
                  "ar": "عادة بنام الساعة حداشر."
                }
              ],
              "tip": "لو عايز تحكي عن حد تاني (he / she) متنساش الـ s: <b>She wakes up at six. She has breakfast. She goes to work.</b>"
            }
          ],
          "vocab": [
            {
              "en": "wake up",
              "ar": "أصحى",
              "say": "وِيك أب"
            },
            {
              "en": "get up",
              "ar": "أقوم من السرير",
              "say": "جِت أب"
            },
            {
              "en": "brush my teeth",
              "ar": "أغسل سناني",
              "say": "برَش ماي ثيث"
            },
            {
              "en": "have breakfast",
              "ar": "أفطر",
              "say": "هاف بريكفَست"
            },
            {
              "en": "go to work",
              "ar": "أروح الشغل",
              "say": "جو تُو وِرك"
            },
            {
              "en": "come home",
              "ar": "أرجع البيت",
              "say": "كَم هوم"
            },
            {
              "en": "study",
              "ar": "أذاكر",
              "say": "ستَدي"
            },
            {
              "en": "watch TV",
              "ar": "أتفرج على التليفزيون",
              "say": "واتش تيفي"
            },
            {
              "en": "go to bed",
              "ar": "أنام",
              "say": "جو تُو بِد"
            },
            {
              "en": "always",
              "ar": "دايمًا",
              "say": "ألوِيز"
            },
            {
              "en": "usually",
              "ar": "عادة",
              "say": "يوجُوالي"
            },
            {
              "en": "sometimes",
              "ar": "أحيانًا",
              "say": "سَمتايمز"
            },
            {
              "en": "never",
              "ar": "أبدًا",
              "say": "نِفَر"
            },
            {
              "en": "early",
              "ar": "مبكر",
              "say": "إيرلي"
            },
            {
              "en": "late",
              "ar": "متأخر",
              "say": "لِيت"
            },
            {
              "en": "then",
              "ar": "بعدين",
              "say": "ذِن"
            }
          ],
          "exercises": [
            {
              "a": "mcq",
              "q": "She ___ up at six every day.",
              "options": [
                "wake",
                "wakes",
                "waking"
              ],
              "answer": 1,
              "why": "مع <b>she</b> بنزوّد s: <b>she wakes up</b>."
            },
            {
              "a": "mcq",
              "q": "He ___ breakfast at eight.",
              "options": [
                "have",
                "has",
                "haves"
              ],
              "answer": 1,
              "why": "<b>have</b> مع he / she / it بتبقى <b>has</b>."
            },
            {
              "a": "mcq",
              "q": "I ___ go to bed late. (أبدًا)",
              "options": [
                "always",
                "never",
                "sometimes"
              ],
              "answer": 1,
              "why": "<b>never</b> = أبدًا، وبتحل محل النفي."
            },
            {
              "a": "mcq",
              "q": "I wake up ___ seven.",
              "options": [
                "on",
                "in",
                "at"
              ],
              "answer": 2,
              "why": "الساعة بـ <b>at</b>."
            },
            {
              "a": "mcq",
              "q": "I study ___ the evening.",
              "options": [
                "at",
                "in",
                "on"
              ],
              "answer": 1,
              "why": "الجزء من اليوم بـ <b>in</b>: in the evening."
            },
            {
              "a": "mcq",
              "q": "They ___ to work by bus.",
              "options": [
                "go",
                "goes",
                "going"
              ],
              "answer": 0,
              "why": "مع <b>they</b> الفعل من غير s: <b>go</b>."
            },
            {
              "a": "mcq",
              "q": "I brush ___ teeth after breakfast.",
              "options": [
                "my",
                "me",
                "I"
              ],
              "answer": 0,
              "why": "الملكية: <b>my teeth</b>."
            },
            {
              "a": "gap",
              "q": "He ___ up at seven. (يصحي)",
              "answer": [
                "wakes"
              ],
              "hint": "مع he",
              "why": "مع <b>he</b>: <b>wakes up</b>."
            },
            {
              "a": "gap",
              "q": "I ___ have breakfast at eight. (دايمًا)",
              "answer": [
                "always"
              ],
              "hint": "دايمًا",
              "why": "<b>always</b> مكانها قبل الفعل الأساسي."
            },
            {
              "a": "gap",
              "q": "We come ___ after work. (البيت)",
              "answer": [
                "home"
              ],
              "hint": "البيت",
              "why": "<b>come home</b> — من غير to."
            },
            {
              "a": "gap",
              "q": "I go to ___ at eleven at night.",
              "answer": [
                "bed"
              ],
              "hint": "أنام",
              "why": "<b>go to bed</b> = أنام."
            },
            {
              "a": "gap",
              "q": "She ___ TV after dinner. (بتتفرج)",
              "answer": [
                "watches"
              ],
              "hint": "watch + es",
              "why": "مع she: <b>watches</b> — بنزوّد es بعد ch."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «بقوم الساعة ستة ونص.»",
              "words": [
                "I",
                "get",
                "up",
                "at",
                "six",
                "thirty"
              ],
              "answer": "I get up at six thirty",
              "why": "الفاعل + الفعل + at + الوقت."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «هي عادة بتذاكر بالليل.»",
              "words": [
                "She",
                "usually",
                "studies",
                "in",
                "the",
                "evening"
              ],
              "answer": "She usually studies in the evening",
              "why": "ظرف التكرار بعد الفاعل وقبل الفعل."
            },
            {
              "a": "order",
              "q": "رتّب الكلمات: «بعد كده برجع البيت وأذاكر.»",
              "words": [
                "After",
                "that",
                "I",
                "come",
                "home",
                "and",
                "study"
              ],
              "answer": "After that I come home and study",
              "why": "After that بتربط الجملتين."
            },
            {
              "a": "match",
              "q": "وصّل كل فعل بمعناه.",
              "pairs": [
                [
                  "wake up",
                  "أصحى"
                ],
                [
                  "get up",
                  "أقوم من السرير"
                ],
                [
                  "go to bed",
                  "أنام"
                ],
                [
                  "come home",
                  "أرجع البيت"
                ]
              ],
              "why": "أربع أفعال أساسية في أي روتين يومي."
            }
          ]
        }
      ]
    },
    "trackShort": "إنجليزي",
    "levelCode": "A1 · A1.2",
    "levelName": "الحياة اليومية — A1.2"
  }
};
export const curriculum = [
  {
    "id": "english",
    "name": "اللغة الإنجليزية",
    "short": "إنجليزي",
    "levels": [
      {
        "id": "a1",
        "code": "A1",
        "name": "المستوى المبتدئ",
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
                "minutes": 25
              }
            ]
          },
          {
            "id": "a1-2",
            "code": "A1.2",
            "name": "الحياة اليومية",
            "summary": "الجزء التاني من A1: الأرقام والوقت، والأكل والشرب، والروتين اليومي.",
            "lessons": [
              {
                "slug": "a1-2-numbers-time",
                "title": "الأرقام والوقت",
                "minutes": 22
              },
              {
                "slug": "a1-2-food-drink",
                "title": "الأكل والشرب",
                "minutes": 22
              },
              {
                "slug": "a1-2-daily-routine",
                "title": "الروتين اليومي",
                "minutes": 24
              }
            ]
          }
        ]
      }
    ]
  }
];
export const plans = [
  {
    "id": "monthly",
    "name": "شهري",
    "days": 30,
    "amount": 250,
    "hot": false
  },
  {
    "id": "quarter",
    "name": "٣ شهور",
    "days": 90,
    "amount": 650,
    "hot": true
  },
  {
    "id": "half",
    "name": "٦ شهور",
    "days": 180,
    "amount": 1200,
    "hot": false
  }
];
export const pay = {
  "method": "vodafone_cash",
  "methodLabel": "فودافون كاش",
  "vodafoneCash": "01093629700",
  "vodafoneCashDisplay": "0109 362 9700",
  "instructions": "حوّل المبلغ على الرقم اللي فوق من فودافون كاش، وبعد التحويل كمّل الطلب واكتب رقم العملية."
};
