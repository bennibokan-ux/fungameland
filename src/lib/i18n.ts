// Languages of the site. English is the default (no prefix): /  ->  /ru/  ->  /he/
export const locales = ['en', 'ru', 'he'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'en';
export const otherLangs: Lang[] = ['ru', 'he'];

export const langNames: Record<Lang, string> = { en: 'English', ru: 'Русский', he: 'עברית' };
export const ogLocale: Record<Lang, string> = { en: 'en_US', ru: 'ru_RU', he: 'he_IL' };
export const dirOf = (l: Lang) => (l === 'he' ? 'rtl' : 'ltr');
export const prefix = (l: Lang) => (l === 'en' ? '' : `/${l}`);
/** Link to a page in a language. path always starts and ends with "/", e.g. "/games/car/" */
export const href = (l: Lang, path: string) => `${prefix(l)}${path}`;
// Covers have baked-in titles; sky-hopper's has no lettering, so it needs no translated copy.
export const cover = (slug: string, l: Lang) => `/games/${slug}/cover${l === 'en' || slug === 'sky-hopper' ? '' : '.' + l}.svg`;
export const isLang = (s: string): s is Lang => (locales as readonly string[]).includes(s);

/** "5 games" / "5 игр" / "5 משחקים" */
export function gamesCount(l: Lang, n: number): string {
  if (l === 'ru') {
    const m10 = n % 10, m100 = n % 100;
    const w = m10 === 1 && m100 !== 11 ? 'игра' : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? 'игры' : 'игр';
    return `${n} ${w}`;
  }
  if (l === 'he') return n === 1 ? 'משחק אחד' : `${n} משחקים`;
  return `${n} ${n === 1 ? 'game' : 'games'}`;
}

export interface UI {
  skip: string; homeAria: string; navAll: string; navCategories: string; navAbout: string; navMain: string; navFooter: string; langLabel: string;
  footer: string; privacy: string; terms: string; accessibility: string; back: string; backArrow: string;
  homeTitle: string; homeDesc: string; homeH1: string; play: (t: string) => string; watchBenny: string; categoriesH: string;
  demoTitle: (t: string) => string; featuredVideo: string; playVideo: (t: string) => string;
  catsTitle: string; catsDesc: string; catsH1: string; catsIntro: string; soon: string;
  catTitle: (n: string) => string; catDesc: (n: string, blurb: string) => string; catH1: (e: string, n: string) => string; coverAlt: (t: string) => string; chipsAria: string;
  gameTitle: (t: string) => string; fullscreen: string; kbdHint: string; watchH: (t: string) => string; videoPlayAria: (t: string) => string;
  videoNote: string; openYT: string; aboutH: (t: string) => string; howH: string; goalH: string; controlsH: string; controlsCaption: string; colKey: string; colAction: string; moreH: string;
  videoTitle: string; notFoundTitle: string; notFoundDesc: string; notFoundH: string; notFoundLink: string;
}

export const ui: Record<Lang, UI> = {
  en: {
    skip: 'Skip to main content', homeAria: 'Benny Boss Games - home', navAll: 'All games', navCategories: 'Categories', navAbout: 'About', navMain: 'Main', navFooter: 'Footer', langLabel: 'Language',
    footer: 'Free Browser Games', privacy: 'Privacy Policy', terms: 'Terms of Use', accessibility: 'Accessibility', back: 'All games', backArrow: '←',
    homeTitle: 'Benny Boss Games - Free Online Games',
    homeDesc: 'Play free browser games. No downloads, no sign-up: just open a game and play on your computer, tablet or phone.',
    homeH1: 'Free Fun Games', play: (t) => `Play ${t}`, watchBenny: 'Watch Benny play', categoriesH: 'Categories',
    demoTitle: (t) => `${t} preview: the game plays by itself`, featuredVideo: 'Featured video', playVideo: (t) => `Play video: ${t}`,
    catsTitle: 'Game Categories', catsDesc: 'Browse free browser games by category: arcade, action, puzzle, racing, space, sports and more.',
    catsH1: 'Game categories', catsIntro: 'Pick a category. New games are added all the time.', soon: 'Coming soon',
    catTitle: (n) => `Free ${n} Games - Play Online`,
    catDesc: (n, b) => `${b} Play free ${n.toLowerCase()} games online in your browser: no download, no sign-up.`,
    catH1: (e, n) => `${e} ${n} games`, coverAlt: (t) => `${t} cover`, chipsAria: 'Game categories',
    gameTitle: (t) => `${t} - Play Free Online`, fullscreen: 'Fullscreen',
    kbdHint: 'Keyboard: use <kbd>Tab</kbd> to reach the game, then the keys listed under "Controls" below. Press <kbd>Esc</kbd> to leave fullscreen.',
    watchH: (t) => `Watch Benny play ${t}`, videoPlayAria: (t) => `Play video: Benny plays ${t}`,
    videoNote: 'The video loads from YouTube only after you press play.', openYT: 'Open on YouTube',
    aboutH: (t) => `About ${t}`, howH: 'How to play', goalH: 'Goal', controlsH: 'Controls', controlsCaption: 'Game controls', colKey: 'Key', colAction: 'Action', moreH: 'More games',
    videoTitle: 'Video: Benny plays this game', notFoundTitle: 'Page not found', notFoundDesc: 'This page does not exist.', notFoundH: 'Oops, page not found', notFoundLink: 'Go back to the games →',
  },
  ru: {
    skip: 'Перейти к основному содержимому', homeAria: 'Benny Boss Games - на главную', navAll: 'Все игры', navCategories: 'Категории', navAbout: 'О сайте', navMain: 'Основное меню', navFooter: 'Нижнее меню', langLabel: 'Язык',
    footer: 'Бесплатные игры в браузере', privacy: 'Политика конфиденциальности', terms: 'Условия использования', accessibility: 'Доступность', back: 'Все игры', backArrow: '←',
    homeTitle: 'Benny Boss Games - бесплатные онлайн-игры',
    homeDesc: 'Играйте в бесплатные браузерные игры. Ничего не нужно скачивать и регистрироваться: просто откройте игру и играйте на компьютере, планшете или телефоне.',
    homeH1: 'Бесплатные весёлые игры', play: (t) => `Играть: ${t}`, watchBenny: 'Смотри, как играет Бенни', categoriesH: 'Категории',
    demoTitle: (t) => `${t}: превью, игра играет сама`, featuredVideo: 'Видео', playVideo: (t) => `Смотреть видео: ${t}`,
    catsTitle: 'Категории игр', catsDesc: 'Бесплатные браузерные игры по категориям: аркады, экшен, головоломки, гонки, космос, спорт и другие.',
    catsH1: 'Категории игр', catsIntro: 'Выберите категорию. Новые игры появляются всё время.', soon: 'Скоро',
    catTitle: (n) => `Бесплатные игры: ${n} - играть онлайн`,
    catDesc: (n, b) => `${b} Играйте онлайн в бесплатные игры (${n.toLowerCase()}) прямо в браузере: без скачивания и регистрации.`,
    catH1: (e, n) => `${e} ${n}`, coverAlt: (t) => `Обложка игры ${t}`, chipsAria: 'Категории игр',
    gameTitle: (t) => `${t} - играть бесплатно онлайн`, fullscreen: 'На весь экран',
    kbdHint: 'Клавиатура: нажмите <kbd>Tab</kbd>, чтобы перейти к игре, затем используйте клавиши из раздела «Управление» ниже. Нажмите <kbd>Esc</kbd>, чтобы выйти из полноэкранного режима.',
    watchH: (t) => `Смотри, как Бенни играет: ${t}`, videoPlayAria: (t) => `Смотреть видео: Бенни играет в ${t}`,
    videoNote: 'Видео загружается с YouTube только после нажатия на кнопку запуска.', openYT: 'Открыть на YouTube',
    aboutH: (t) => `Об игре «${t}»`, howH: 'Как играть', goalH: 'Цель', controlsH: 'Управление', controlsCaption: 'Управление в игре', colKey: 'Клавиша', colAction: 'Действие', moreH: 'Другие игры',
    videoTitle: 'Видео: Бенни играет в эту игру', notFoundTitle: 'Страница не найдена', notFoundDesc: 'Такой страницы нет.', notFoundH: 'Ой, страница не найдена', notFoundLink: 'Вернуться к играм →',
  },
  he: {
    skip: 'דלגו לתוכן הראשי', homeAria: 'Benny Boss Games - לדף הבית', navAll: 'כל המשחקים', navCategories: 'קטגוריות', navAbout: 'אודות', navMain: 'ראשי', navFooter: 'תחתית האתר', langLabel: 'שפה',
    footer: 'משחקי דפדפן חינמיים', privacy: 'מדיניות פרטיות', terms: 'תנאי שימוש', accessibility: 'נגישות', back: 'כל המשחקים', backArrow: '→',
    homeTitle: 'Benny Boss Games - משחקים חינמיים אונליין',
    homeDesc: 'שחקו במשחקי דפדפן חינמיים. בלי הורדות ובלי הרשמה: פשוט פותחים משחק ושחקים במחשב, בטאבלט או בטלפון.',
    homeH1: 'משחקים חינמיים ומהנים', play: (t) => `לשחק: ${t}`, watchBenny: 'צפו איך בני משחק', categoriesH: 'קטגוריות',
    demoTitle: (t) => `${t}: תצוגה מקדימה, המשחק משחק לבד`, featuredVideo: 'סרטון', playVideo: (t) => `הפעלת סרטון: ${t}`,
    catsTitle: 'קטגוריות משחקים', catsDesc: 'משחקי דפדפן חינמיים לפי קטגוריות: ארקייד, אקשן, פאזלים, מירוצים, חלל, ספורט ועוד.',
    catsH1: 'קטגוריות משחקים', catsIntro: 'בחרו קטגוריה. משחקים חדשים מתווספים כל הזמן.', soon: 'בקרוב',
    catTitle: (n) => `משחקי ${n} חינמיים - לשחק אונליין`,
    catDesc: (n, b) => `${b} שחקו אונליין במשחקי ${n} חינמיים ישירות בדפדפן: בלי הורדה ובלי הרשמה.`,
    catH1: (e, n) => `${e} ${n}`, coverAlt: (t) => `עטיפת המשחק ${t}`, chipsAria: 'קטגוריות משחקים',
    gameTitle: (t) => `${t} - לשחק בחינם אונליין`, fullscreen: 'מסך מלא',
    kbdHint: 'מקלדת: לחצו <kbd>Tab</kbd> כדי להגיע למשחק, ואז השתמשו במקשים שמופיעים למטה תחת "בקרים". לחצו <kbd>Esc</kbd> כדי לצאת ממסך מלא.',
    watchH: (t) => `צפו איך בני משחק ב-${t}`, videoPlayAria: (t) => `הפעלת סרטון: בני משחק ב-${t}`,
    videoNote: 'הסרטון נטען מ-YouTube רק אחרי שלוחצים על הפעלה.', openYT: 'פתיחה ב-YouTube',
    aboutH: (t) => `על המשחק ${t}`, howH: 'איך משחקים', goalH: 'המטרה', controlsH: 'בקרים', controlsCaption: 'בקרי המשחק', colKey: 'מקש', colAction: 'פעולה', moreH: 'עוד משחקים',
    videoTitle: 'סרטון: בני משחק במשחק הזה', notFoundTitle: 'הדף לא נמצא', notFoundDesc: 'הדף הזה לא קיים.', notFoundH: 'אופס, הדף לא נמצא', notFoundLink: 'חזרה למשחקים →',
  },
};

// Categories (slug -> name + blurb per language). English lives in categories.ts.
export const catText: Record<string, Record<'ru' | 'he', { name: string; blurb: string }>> = {
  arcade: {
    ru: { name: 'Аркады', blurb: 'Классические аркадные игры: простые правила, быстрое действие и рекорды, которые хочется побить.' },
    he: { name: 'ארקייד', blurb: 'משחקי ארקייד קלאסיים: חוקים פשוטים, פעולה מהירה ושיאים שרוצים לשבור.' },
  },
  action: {
    ru: { name: 'Экшен', blurb: 'Быстрые и захватывающие игры, которые проверяют вашу скорость и выдержку.' },
    he: { name: 'אקשן', blurb: 'משחקי אקשן מהירים ומרגשים שבודקים את המהירות והעצבים שלכם.' },
  },
  adventure: {
    ru: { name: 'Приключения', blurb: 'Исследуйте миры, ищите сокровища и отправляйтесь навстречу приключениям.' },
    he: { name: 'הרפתקאות', blurb: 'חקרו עולמות, מצאו אוצרות ויצאו להרפתקאות.' },
  },
  platformer: {
    ru: { name: 'Платформеры', blurb: 'Прыгайте, лазайте и бегайте по платформам в классических платформерах.' },
    he: { name: 'פלטפורמות', blurb: 'קפצו, טפסו ורצו על פלטפורמות במשחקי פלטפורמה קלאסיים.' },
  },
  puzzle: {
    ru: { name: 'Головоломки', blurb: 'Игры, которые тренируют мозг: думайте, собирайте и решайте.' },
    he: { name: 'פאזלים', blurb: 'משחקי חשיבה שמאתגרים את המוח: חושבים, מתאימים ופותרים.' },
  },
  racing: {
    ru: { name: 'Гонки', blurb: 'Гоняйте на машинах и байках, бейте время и выходите вперёд.' },
    he: { name: 'מירוצים', blurb: 'מרוצים במכוניות ובאופנועים, מנצחים את השעון ועוקפים לראש.' },
  },
  shooter: {
    ru: { name: 'Стрелялки', blurb: 'Цельтесь и стреляйте в весёлых аркадных играх, безопасных для детей.' },
    he: { name: 'יריות', blurb: 'מכוונים ויורים במשחקי ארקייד מהנים שמתאימים לילדים.' },
  },
  sports: {
    ru: { name: 'Спорт', blurb: 'Футбол, баскетбол и другие спортивные игры, в которые можно играть прямо сейчас.' },
    he: { name: 'ספורט', blurb: 'כדורגל, כדורסל ועוד משחקי ספורט שאפשר לשחק ממש עכשיו.' },
  },
  space: {
    ru: { name: 'Космос', blurb: 'Летайте в космосе, уворачивайтесь от астероидов и собирайте звёзды.' },
    he: { name: 'חלל', blurb: 'טסים בחלל, מתחמקים מאסטרואידים ואוספים כוכבים.' },
  },
  runner: {
    ru: { name: 'Бегалки', blurb: 'Бесконечный бег: уворачивайтесь, прыгайте и узнайте, как далеко вы сможете добежать.' },
    he: { name: 'ריצה אינסופית', blurb: 'ריצה בלי סוף: מתחמקים, קופצים ובודקים עד כמה רחוק אפשר להגיע.' },
  },
  skill: {
    ru: { name: 'Ловкость и реакция', blurb: 'Быстрая реакция и чёткий фокус: как долго вы продержитесь?' },
    he: { name: 'מיומנות ותגובה', blurb: 'תגובה מהירה וריכוז חד: כמה זמן תחזיקו מעמד?' },
  },
  strategy: {
    ru: { name: 'Стратегии', blurb: 'Планируйте наперёд, стройте и перехитрите игру.' },
    he: { name: 'אסטרטגיה', blurb: 'מתכננים מראש, בונים ומנצחים את המשחק בתבונה.' },
  },
  animals: {
    ru: { name: 'Животные', blurb: 'Милые игры про животных для всех.' },
    he: { name: 'חיות', blurb: 'משחקי חיות חמודים לכולם.' },
  },
  kids: {
    ru: { name: 'Для малышей', blurb: 'Простые и дружелюбные игры, отлично подходящие самым маленьким игрокам.' },
    he: { name: 'ילדים', blurb: 'משחקים קלים וידידותיים שמושלמים לשחקנים צעירים.' },
  },
};

// Tags shown on game pages.
export const tagText: Record<string, Record<'ru' | 'he', string>> = {
  Racing: { ru: 'Гонки', he: 'מירוצים' },
  Bike: { ru: 'Байк', he: 'אופנוע' },
  Stunts: { ru: 'Трюки', he: 'פעלולים' },
  Skins: { ru: 'Скины', he: 'סקינים' },
  Singleplayer: { ru: 'Один игрок', he: 'שחקן יחיד' },
  Neon: { ru: 'Неон', he: 'ניאון' },
  Cars: { ru: 'Машины', he: 'מכוניות' },
  Jumping: { ru: 'Прыжки', he: 'קפיצות' },
  Endless: { ru: 'Бесконечная', he: 'אינסופי' },
  Collect: { ru: 'Сбор наград', he: 'איסוף' },
  Arcade: { ru: 'Аркада', he: 'ארקייד' },
  Space: { ru: 'Космос', he: 'חלל' },
  Dodge: { ru: 'Уворачивание', he: 'התחמקות' },
  Platformer: { ru: 'Платформер', he: 'פלטפורמה' },
  Shooter: { ru: 'Стрелялка', he: 'יריות' },
  Coins: { ru: 'Монеты', he: 'מטבעות' },
  'Boss fights': { ru: 'Битвы с боссами', he: 'קרבות בוסים' },
};
