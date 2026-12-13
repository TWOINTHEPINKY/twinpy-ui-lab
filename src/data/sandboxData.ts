export type ThemeMode = 'dark' | 'light';
export type FontMode = 'jura-only' | 'jura-manrope';
export type DemoLocale = 'ru' | 'en';

export interface ColorSwatchItem {
  id: string;
  token: string;
  nameRu: string;
  roleRu: string;
  value: string;
  copyValue: string;
  previewType: 'solid' | 'border' | 'glow';
  textOnSwatch: 'light' | 'dark';
}

export function getThemeSwatches(theme: ThemeMode, glowPercent: number): ColorSwatchItem[] {
  const glowAlpha = ((glowPercent / 100) * 0.36667).toFixed(2);
  const glowCss = `0 0 24px rgba(232, 107, 168, ${glowAlpha})`;

  if (theme === 'dark') {
    return [
      {
        id: 'bg-main',
        token: '--bg-main',
        nameRu: 'Основной фон',
        roleRu: 'Глубокий мягкий тёмно-фиолетовый холст страницы',
        value: '#120E1A',
        copyValue: '#120E1A',
        previewType: 'solid',
        textOnSwatch: 'light',
      },
      {
        id: 'bg-surface',
        token: '--bg-surface',
        nameRu: 'Поверхность блоков',
        roleRu: 'Карточки, панели и верхняя консоль',
        value: '#1C1528',
        copyValue: '#1C1528',
        previewType: 'solid',
        textOnSwatch: 'light',
      },
      {
        id: 'text-primary',
        token: '--text-primary',
        nameRu: 'Основной текст',
        roleRu: 'Мягкий пудрово-розовый белый без резкого контраста',
        value: '#F2E4EE',
        copyValue: '#F2E4EE',
        previewType: 'solid',
        textOnSwatch: 'dark',
      },
      {
        id: 'text-muted',
        token: '--text-muted',
        nameRu: 'Второстепенный текст',
        roleRu: 'Дымчато-лиловый для метаданных и пояснений',
        value: '#A58CA8',
        copyValue: '#A58CA8',
        previewType: 'solid',
        textOnSwatch: 'dark',
      },
      {
        id: 'accent',
        token: '--accent',
        nameRu: 'Неоновый акцент',
        roleRu: 'Тёплый мягкий розовый для ключевых смысловых точек',
        value: '#E86BA8',
        copyValue: '#E86BA8',
        previewType: 'solid',
        textOnSwatch: 'dark',
      },
      {
        id: 'border',
        token: '--border',
        nameRu: 'Тонкие границы',
        roleRu: 'Деликатное обрамление поверхностей',
        value: 'rgba(232, 107, 168, 0.14)',
        copyValue: 'rgba(232, 107, 168, 0.14)',
        previewType: 'border',
        textOnSwatch: 'light',
      },
      {
        id: 'glow',
        token: '--glow',
        nameRu: 'Мягкое свечение',
        roleRu: `Динамический ореол при ${glowPercent}% интенсивности`,
        value: glowCss,
        copyValue: glowCss,
        previewType: 'glow',
        textOnSwatch: 'light',
      },
    ];
  }

  return [
    {
      id: 'bg-main-light',
      token: '--bg-main',
      nameRu: 'Светлый холст',
      roleRu: 'Мягкий белый с лёгким лиловым оттенком',
      value: '#F6F4F9',
      copyValue: '#F6F4F9',
      previewType: 'solid',
      textOnSwatch: 'dark',
    },
    {
      id: 'text-on-light',
      token: '--text-on-light',
      nameRu: 'Текст на светлом фоне',
      roleRu: 'Глубокий тёмно-фиолетовый напрямую на белом',
      value: '#1C1528',
      copyValue: '#1C1528',
      previewType: 'solid',
      textOnSwatch: 'light',
    },
    {
      id: 'bg-surface-light',
      token: '--bg-surface',
      nameRu: 'Тёмные блоки на светлом',
      roleRu: 'Поверхность карточек сохраняет глубину #1C1528',
      value: '#1C1528',
      copyValue: '#1C1528',
      previewType: 'solid',
      textOnSwatch: 'light',
    },
    {
      id: 'text-primary-light',
      token: '--text-primary',
      nameRu: 'Текст внутри блоков',
      roleRu: 'Неизменный пудрово-розовый белый внутри карточек',
      value: '#F2E4EE',
      copyValue: '#F2E4EE',
      previewType: 'solid',
      textOnSwatch: 'dark',
    },
    {
      id: 'text-muted-light',
      token: '--text-muted',
      nameRu: 'Приглушённый внутри блоков',
      roleRu: 'Неизменный дымчато-лиловый для второстепенных строк',
      value: '#A58CA8',
      copyValue: '#A58CA8',
      previewType: 'solid',
      textOnSwatch: 'dark',
    },
    {
      id: 'accent-light',
      token: '--accent',
      nameRu: 'Акцент без искажений',
      roleRu: 'Тёплый розовый #E86BA8 сохраняется в обеих темах',
      value: '#E86BA8',
      copyValue: '#E86BA8',
      previewType: 'solid',
      textOnSwatch: 'dark',
    },
    {
      id: 'glow-light',
      token: '--glow',
      nameRu: 'Розовый ореол блоков',
      roleRu: `Мягкое свечение вокруг карточек (${glowPercent}%)`,
      value: glowCss,
      copyValue: glowCss,
      previewType: 'glow',
      textOnSwatch: 'light',
    },
  ];
}

export interface FilmShowcaseContent {
  title: string;
  originalTitle: string;
  year: string;
  director: string;
  cinematography: string;
  runtime: string;
  country: string;
  rating: string;
  passportLabel: string;
  passportTags: string[];
  reviewTitle: string;
  reviewBody: string;
  imageAlt: string;
}

export const BLADE_RUNNER_CONTENT: Record<DemoLocale, FilmShowcaseContent> = {
  ru: {
    title: 'Бегущий по лезвию 2049',
    originalTitle: 'Blade Runner 2049',
    year: '2017',
    director: 'Дени Вильнёв',
    cinematography: 'Роджер Дикинс',
    runtime: '164 мин',
    country: 'США, Великобритания, Канада',
    rating: '4.78',
    passportLabel: 'Паспорт «Отдушины»',
    passportTags: ['для дождливой ночи', 'чтобы помолчать'],
    reviewTitle: 'Редакционная заметка',
    reviewBody:
      'Медленная, дышащая туманом и влажным бетоном поэма о праве на собственную память. Здесь нет суеты обычной фантастики: каждый кадр строится как тихая комната, где розовый отсвет голограмм ложится на мокрый асфальт, а музыка Бенджамина Уоллфиша гудит где-то под рёбрами. Кино, которое хочется проживать в полумраке — не спеша, прислушиваясь к паузам между репликами.',
    imageAlt: 'Кинокадр с одиноким силуэтом под дождём в мягком розовом неоне',
  },
  en: {
    title: 'Blade Runner 2049',
    originalTitle: 'Denis Villeneuve · 2017',
    year: '2017',
    director: 'Denis Villeneuve',
    cinematography: 'Roger Deakins',
    runtime: '164 min',
    country: 'USA, UK, Canada',
    rating: '4.78',
    passportLabel: 'Solace Passport',
    passportTags: ['for a rainy night', 'to sit in silence'],
    reviewTitle: 'Editorial Note',
    reviewBody:
      'A unhurried poem breathing fog and rain-slicked concrete, asking what makes an inner memory genuinely ours. Rather than chasing spectacle, each frame opens like a quiet room where dusty rose hologram light settles over wet asphalt and the score hums gently beneath the ribs. A film meant for late hours—slowly savored in the stillness between spoken lines.',
    imageAlt: 'Atmospheric sci-fi film still of a lone silhouette standing in soft pink neon rain',
  },
};

export interface CriterionConfig {
  id: string;
  weight: number; // fraction summing to 1.0
  defaultScore: number;
  label: Record<DemoLocale, string>;
  hint: Record<DemoLocale, string>;
}

export const INTERSTELLAR_CRITERIA: CriterionConfig[] = [
  {
    id: 'concept',
    weight: 0.10,
    defaultScore: 4.85,
    label: { ru: 'Идея', en: 'Concept' },
    hint: { ru: 'Глубина замысла и смелость', en: 'Depth of premise & ambition' },
  },
  {
    id: 'story',
    weight: 0.18,
    defaultScore: 4.55,
    label: { ru: 'Сюжет', en: 'Story' },
    hint: { ru: 'Драматургия и ритм', en: 'Narrative arc & pacing' },
  },
  {
    id: 'acting',
    weight: 0.15,
    defaultScore: 4.70,
    label: { ru: 'Актёры', en: 'Acting' },
    hint: { ru: 'Точность и уязвимость', en: 'Presence & vulnerability' },
  },
  {
    id: 'chemistry',
    weight: 0.12,
    defaultScore: 4.65,
    label: { ru: 'Химия', en: 'Chemistry' },
    hint: { ru: 'Связь героев в кадре', en: 'Emotional bond on screen' },
  },
  {
    id: 'atmosphere',
    weight: 0.14,
    defaultScore: 4.95,
    label: { ru: 'Атмосфера', en: 'Atmosphere' },
    hint: { ru: 'Свет, масштаб и фактура', en: 'Light, scale & texture' },
  },
  {
    id: 'soundtrack',
    weight: 0.08,
    defaultScore: 5.00,
    label: { ru: 'Саундтрек', en: 'Soundtrack' },
    hint: { ru: 'Орган и пульс космоса', en: 'Organ pulse & silence' },
  },
  {
    id: 'emotion',
    weight: 0.15,
    defaultScore: 4.85,
    label: { ru: 'Эмоции', en: 'Emotion' },
    hint: { ru: 'Личный отклик после титров', en: 'Afterglow beyond credits' },
  },
  {
    id: 'rewatch',
    weight: 0.08,
    defaultScore: 4.75,
    label: { ru: 'Пересмотр', en: 'Rewatch' },
    hint: { ru: 'Желание вернуться снова', en: 'Desire to return again' },
  },
];

export const INTERSTELLAR_META: Record<
  DemoLocale,
  {
    title: string;
    subtitle: string;
    year: string;
    director: string;
    runtime: string;
    passportTags: string[];
    imageAlt: string;
  }
> = {
  ru: {
    title: 'Интерстеллар',
    subtitle: 'Interstellar · Кристофер Нолан',
    year: '2014',
    director: 'Кристофер Нолан',
    runtime: '169 мин',
    passportTags: ['под ночной горизонт', 'чтобы почувствовать масштаб'],
    imageAlt: 'Космический горизонт со светящимся кольцом в мягких розово-лиловых тонах',
  },
  en: {
    title: 'Interstellar',
    subtitle: 'Christopher Nolan · 2014',
    year: '2014',
    director: 'Christopher Nolan',
    runtime: '169 min',
    passportTags: ['for a midnight horizon', 'to feel the scale of time'],
    imageAlt: 'Luminous cosmic accretion ring in muted dusty rose and deep twilight plum',
  },
};
