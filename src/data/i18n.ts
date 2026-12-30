import { Language, LikertOption } from '../types/quiz';

export const TWITTER_HANDLE = 'qxul7_';
export const TWITTER_URL = 'https://x.com/qxul7_';

export const LIKERT_OPTIONS: LikertOption[] = [
  {
    id: 'strongly-agree',
    label: { ar: 'أتفق بشدة', en: 'Strongly Agree' },
    multiplier: 2,
  },
  {
    id: 'agree',
    label: { ar: 'أتفق', en: 'Agree' },
    multiplier: 1,
  },
  {
    id: 'maybe',
    label: { ar: 'من الممكن', en: 'Maybe' },
    multiplier: 0,
  },
  {
    id: 'unlikely',
    label: { ar: 'لا أظن ذلك', en: 'Not Really' },
    multiplier: -1,
  },
  {
    id: 'disagree',
    label: { ar: 'لا أتفق', en: 'Disagree' },
    multiplier: -2,
  },
];

export const UI_COPY = {
  brandTitle: 'What is your house?',
  navRealms: {
    ar: 'العوالم',
    en: 'Realms',
  },
  navHistory: {
    ar: 'سجلي',
    en: 'Chronicles',
  },
  switchLangLabel: {
    ar: 'English',
    en: 'العربية',
  },
  switchLangAria: {
    ar: 'Switch language to English',
    en: 'تبديل اللغة إلى العربية',
  },
  heroKicker: {
    ar: 'ثلاثة عوالم · اختبار شخصية متكامل',
    en: 'Three Realms · In-Depth Personality Assessment',
  },
  heroSubtitle: {
    ar: 'اختر العالم الذي يناديك، قيّم كل عبارة بصدق من «أتفق بشدة» إلى «لا أتفق»، واكتشف البيت أو العائلة أو المملكة الأقرب لشخصيتك.',
    en: 'Choose a realm, respond honestly to each statement from Strongly Agree to Disagree, and discover the house, dynasty, or kindred that matches your character.',
  },
  startQuiz: {
    ar: 'ابدأ الاختبار',
    en: 'Begin Quiz',
  },
  realmHousesMeta: {
    'harry-potter': { ar: '٤ بيوت في هوغوورتس · ١٦ سؤالًا', en: '4 Hogwarts Houses · 16 questions' },
    'game-of-thrones': { ar: '١٢ عائلة حاكمة · ٢٤ سؤالًا', en: '12 Great Houses · 24 questions' },
    'lord-of-the-rings': { ar: '٦ أصناف في الأرض الوسطى · ١٨ سؤالًا', en: '6 Middle-earth Peoples · 18 questions' },
  },
  backToRealms: {
    ar: 'العودة إلى العوالم',
    en: 'Back to Realms',
  },
  previousQuestion: {
    ar: 'السؤال السابق',
    en: 'Previous',
  },
  questionProgress: (current: number, total: number, lang: Language) =>
    lang === 'ar' ? `السؤال ${current} من ${total}` : `Question ${current} of ${total}`,
  keyboardHint: {
    ar: 'يمكنك استخدام الأرقام ١–٥ للاختيار السريع',
    en: 'Press keys 1–5 for quick selection',
  },
  resultAffinityTitle: {
    ar: 'نسبة توافق شخصيتك مع كل بيت',
    en: 'Your Personality Match Across This Realm',
  },
  resultSeatLabel: {
    ar: 'الموطن / العنصر',
    en: 'Seat / Element',
  },
  resultTraitsLabel: {
    ar: 'أبرز السمات',
    en: 'Defining Traits',
  },
  matchLabel: (pct: number, lang: Language) =>
    lang === 'ar' ? `توافق ${pct}٪` : `${pct}% match`,
  retakeQuiz: {
    ar: 'إعادة الاختبار',
    en: 'Retake Quiz',
  },
  chooseAnotherRealm: {
    ar: 'استكشاف عالم آخر',
    en: 'Explore Another Realm',
  },
  shareOnX: {
    ar: 'مشاركة النتيجة على X',
    en: 'Share on X',
  },
  copyResult: {
    ar: 'نسخ النتيجة',
    en: 'Copy Result',
  },
  copiedResult: {
    ar: 'تم النسخ',
    en: 'Copied',
  },
  savedStripTitle: {
    ar: 'نتائجك السابقة',
    en: 'Your Discovered Houses',
  },
  historyDrawerTitle: {
    ar: 'سجل اكتشافاتك',
    en: 'Your Chronicles',
  },
  historyEmpty: {
    ar: 'لم تكمل أي اختبار بعد. اختر أحد العوالم الثلاثة لتكتشف بيتك الأول.',
    en: 'You have not completed a quiz yet. Step into one of the three realms to uncover your first house.',
  },
  clearHistory: {
    ar: 'مسح السجل',
    en: 'Clear History',
  },
  closeDrawer: {
    ar: 'إغلاق',
    en: 'Close',
  },
  footerCreditPrefix: {
    ar: 'تم التصميم والإعداد بواسطة',
    en: 'Curated by',
  },
  footerSubtitle: {
    ar: 'اختبار شخصية تفاعلي · ٥ مستويات للإجابة',
    en: 'Interactive personality assessment · 5-point scale',
  },
  calculatingResult: {
    ar: 'يتم تحليل إجاباتك وتحديد انتمائك…',
    en: 'Analyzing your responses…',
  },
  revisitRealm: {
    ar: 'إعادة الزيارة',
    en: 'Revisit',
  },
};
