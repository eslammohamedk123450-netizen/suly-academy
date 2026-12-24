// ============================================================
//  مِداد أكاديمي — كل المحتوى في مكان واحد
//  عشان تفتح مسار جديد: علّم visible: true في مصفوفة tracks.
//  مفيش حاجة مكتوبة بالإيد في الصفحات.
// ============================================================

import { greetingsLesson } from './lessons/a1-1-greetings.mjs';
import { numbersLesson } from './lessons/a1-2-numbers-time.mjs';
import { foodLesson } from './lessons/a1-2-food-drink.mjs';
import { routineLesson } from './lessons/a1-2-daily-routine.mjs';

export const site = {
  name: 'مِداد أكاديمي',
  nameEn: 'Midad Academy',
  parent: 'Suly Technologies',
  email: 'info@suly.cloud',
  url: 'https://midad.academy.suly.cloud',
  // بيتغيّر مع كل نشر عشان الكاش
  version: '20261227a',
  // القائمة الرئيسية: الترتيب هنا هو الترتيب في الهيدر والفوتر
  nav: [
    { path: '/tracks', label: 'المسارات' },
    { path: '/learn', label: 'مساري' },
    { path: '/lessons', label: 'الحصص' },
    { path: '/instructors', label: 'المدربين' },
    { path: '/subscriptions', label: 'الاشتراكات' },
    { path: '/contact', label: 'تواصل' },
  ],
};

// درس لسه بيتجهّز: بيظهر في الترتيب بس من غير محتوى
const soon = (o) => ({ placeholder: true, minutes: 20, ...o });

// ============================================================
//  المسارات — visible:false = مخفي تمامًا من الموقع
//  المسار فيه مستويات، والمستوى فيه مستويات فرعية (A1.1 / A1.2)،
//  والدروس جوه المستويات الفرعية.
// ============================================================
// ============================================================
//  الاشتراكات والدفع — كل الأرقام في المكان ده بس
//  ⚠️ الأسعار دي مؤقتة: غيّرها من هنا (سطر واحد لكل باقة)
//  ⚠️ رقم فودافون كاش كمان من هنا
// ============================================================
export const pay = {
  method: 'vodafone_cash',
  methodLabel: 'فودافون كاش',
  // ⚠️ غيّر الرقم هنا لو رقم التحويل مختلف
  vodafoneCash: '01093629700',
  vodafoneCashDisplay: '0109 362 9700',
  instructions: 'حوّل المبلغ على الرقم اللي فوق من فودافون كاش، وبعد التحويل كمّل الطلب واكتب رقم العملية.',
};

// ⚠️ الأسعار مؤقتة — عدّلها من هنا
export const plans = [
  // ⚠️ الأسعار: مش محددة من سولي لسه.
  // حط رقم في amount (مثال: 250) والسعر يظهر على طول في الكروت وفي الطلب.
  // لو amount = null الموقع بيعرض «السعر على واتساب» من غير أي رقم مخترع.
  { id: 'monthly', name: 'شهري', days: 30, amount: null },
  { id: 'quarter', name: '٣ شهور', days: 90, amount: null },
  { id: 'half', name: '٦ شهور', days: 180, amount: null },
];

export const planById = (id) => plans.find((p) => p.id === id) || null;

export const tracks = [
  {
    id: 'english',
    visible: true,
    name: 'اللغة الإنجليزية',
    short: 'إنجليزي',
    tagline: 'من الصفر لحد المحادثة',
    letter: 'E',
    iconTone: 'b',
    status: 'ضمن خطة المسار',
    bullets: ['قواعد الأساس', 'محادثة يومية', 'تدريب على الاستماع'],
    levels: [
      {
        id: 'a1',
        code: 'A1',
        name: 'المستوى المبتدئ',
        en: 'Beginner',
        summary: 'أول مستوى في المسار: الأساسيات اللي بيتبني عليها كل حاجة بعد كده — التحيات، التعريف بالنفس، والأزمنة البسيطة.',
        sublevels: [
          {
            id: 'a1-1',
            code: 'A1.1',
            name: 'البدايات',
            summary: 'أول خطوة: تتسلّم، تعرّف بنفسك، وتستخدم am / is / are صح.',
            lessons: [greetingsLesson],
          },
          {
            id: 'a1-2',
            code: 'A1.2',
            name: 'الحياة اليومية',
            summary: 'الجزء التاني من A1: الأرقام والوقت، والأكل والشرب، والروتين اليومي.',
            lessons: [numbersLesson, foodLesson, routineLesson],
          },
        ],
      },
    ],
    instructors: [
      { name: 'مدرّس اللغة الإنجليزية', role: 'المسار الإنجليزي', note: 'هيتعلن مع فتح المسار', letter: 'E', tone: 'blue' },
    ],
  },
  {
    id: 'qaidah',
    visible: false,
    name: 'القاعدة النورانية',
    short: 'نورانية',
    tagline: 'تأسيس القراءة والقرآن',
    letter: 'ن',
    iconTone: 'g',
    status: 'ضمن خطة المسار',
    bullets: ['الحروف والحركات', 'قراءة الكلمات والآيات', 'تصحيح فردي'],
    courses: [
      soon({ title: 'الحروف المفردة ومخارجها', slug: 'qaidah-huruf', level: 'مبتدئ', kind: 'درس مسجّل', price: 'ضمن المسار', thumb: 'b', letter: 'ن' }),
      soon({ title: 'المدود والتنوين في المصحف', slug: 'qaidah-mudud', level: 'مبتدئ', kind: 'درس مسجّل', price: 'ضمن المسار', thumb: 'b', letter: 'ن' }),
    ],
    instructors: [
      { name: 'مدرّسة القاعدة النورانية', role: 'مسار النورانية', note: 'هيتعلن مع فتح المسار', letter: 'ن', tone: 'gold' },
    ],
  },
  {
    id: 'is',
    visible: false,
    name: 'نظم المعلومات',
    short: 'نظم المعلومات',
    tagline: 'أساسيات النظم وقواعد البيانات',
    letter: '⌘',
    iconTone: 'n',
    status: 'ضمن خطة المسار',
    bullets: ['دورة حياة المعلومات', 'تصميم قاعدة بيانات', 'مشروع تطبيقي'],
    courses: [
      soon({ title: 'قواعد البيانات والعلاقات', slug: 'is-databases', level: 'مبتدئ', kind: 'درس مسجّل', price: 'ضمن المسار', thumb: 'c', letter: '⌘' }),
      soon({ title: 'أمن المعلومات: السرية والسلامة', slug: 'is-security', level: 'متوسط', kind: 'درس مسجّل', price: 'ضمن المسار', thumb: 'c', letter: '⌘' }),
    ],
    instructors: [
      { name: 'مدرّس نظم المعلومات', role: 'مسار نظم المعلومات', note: 'هيتعلن مع فتح المسار', letter: '⌘', tone: 'navy' },
    ],
  },
];

export const visibleTracks = () => tracks.filter((t) => t.visible);

// كل الدروس في مسار، سواء كان مرتّب بمستويات أو بقائمة مسطّحة
export const trackLessons = (t) =>
  t.levels
    ? t.levels.flatMap((lv) =>
        lv.sublevels.flatMap((sl) => sl.lessons.map((l) => ({ ...l, track: t, level: lv, sublevel: sl })))
      )
    : (t.courses || []).map((c) => ({ ...c, track: t }));

export const visibleCourses = () => visibleTracks().flatMap(trackLessons);
export const visibleInstructors = () => visibleTracks().flatMap((t) => t.instructors.map((i) => ({ ...i, track: t })));

// خريطة المنهج اللي بيستخدمها نظام التعلّم (المسار → المستوى → الجزء → الدروس)
export const curriculumIndex = () =>
  visibleTracks().map((t) => ({
    id: t.id,
    name: t.name,
    short: t.short,
    levels: (t.levels || []).map((lv) => ({
      id: lv.id,
      code: lv.code,
      name: lv.name,
      sublevels: (lv.sublevels || []).map((sl) => ({
        id: sl.id,
        code: sl.code,
        name: sl.name,
        summary: sl.summary || '',
        lessons: (sl.lessons || [])
          .filter((l) => !l.placeholder)
          .map((l) => ({ slug: l.slug, title: l.title, minutes: l.minutes || 20 })),
      })),
    })),
  }));

// فهرس الدروس بالـ slug — بيستخدمه build.mjs عشان يولّد نسخة للـ Functions
export const lessonIndex = () => {
  const out = {};
  for (const t of visibleTracks()) {
    for (const l of trackLessons(t)) {
      out[l.slug] = {
        ...l,
        track: t.name,
        trackShort: t.short,
        levelCode: l.sublevel ? `${l.level.code} · ${l.sublevel.code}` : l.level || '',
        levelName: l.sublevel ? `${l.sublevel.name} — ${l.sublevel.code}` : '',
      };
    }
  }
  return out;
};
