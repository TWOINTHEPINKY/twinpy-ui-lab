export type SandboxTab = 'beta' | 'themes' | 'home' | 'cassette' | 'profile';
export type ThemeMode = 'dark' | 'light';

export interface ColorSwatchItem {
  id: string;
  token: string;
  nameRu: string;
  roleRu: string;
  value: string;
  copyValue: string;
  previewType: 'solid' | 'border' | 'glow';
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
      },
      {
        id: 'bg-surface',
        token: '--bg-surface',
        nameRu: 'Матовый пластик',
        roleRu: 'Шапка, карточки, кассета и панели управления',
        value: '#1C1528',
        copyValue: '#1C1528',
        previewType: 'solid',
      },
      {
        id: 'text-primary',
        token: '--text-primary',
        nameRu: 'Основной текст',
        roleRu: 'Мягкий пудрово-розовый белый без резкого контраста',
        value: '#F2E4EE',
        copyValue: '#F2E4EE',
        previewType: 'solid',
      },
      {
        id: 'text-muted',
        token: '--text-muted',
        nameRu: 'Второстепенный текст',
        roleRu: 'Дымчато-лиловый для метаданных и пояснений',
        value: '#A58CA8',
        copyValue: '#A58CA8',
        previewType: 'solid',
      },
      {
        id: 'accent',
        token: '--accent',
        nameRu: 'Единый мягкий неон',
        roleRu: 'Тёплый розовый акцент для ключевых точек и свечения',
        value: '#E86BA8',
        copyValue: '#E86BA8',
        previewType: 'solid',
      },
      {
        id: 'rim-light',
        token: '--rim-highlight',
        nameRu: 'Верхний световой блик',
        roleRu: 'Стеклянная кромка вместо плоских серых рамок',
        value: 'rgba(242, 228, 238, 0.12)',
        copyValue: 'inset 0 1px 0 rgba(242, 228, 238, 0.12)',
        previewType: 'border',
      },
      {
        id: 'glow',
        token: '--glow',
        nameRu: 'Розовый ореол',
        roleRu: `Мягкое свечение при ${glowPercent}% интенсивности`,
        value: glowCss,
        copyValue: glowCss,
        previewType: 'glow',
      },
    ];
  }

  return [
    {
      id: 'bg-main-light',
      token: '--bg-main',
      nameRu: 'Велюровый фон',
      roleRu: 'Светло-бежево-фиолетовый велюр с кремово-лиловым градиентом',
      value: '#ECE3E6',
      copyValue: '#ECE3E6',
      previewType: 'solid',
    },
    {
      id: 'text-on-light',
      token: '--text-on-light',
      nameRu: 'Текст на велюре',
      roleRu: 'Глубокий сливово-фиолетовый напрямую на светлом фоне',
      value: '#261A30',
      copyValue: '#261A30',
      previewType: 'solid',
    },
    {
      id: 'bg-surface-light',
      token: '--bg-surface',
      nameRu: 'Тёмные блоки',
      roleRu: 'Все карточки, шапка и кассета сохраняют #1C1528',
      value: '#1C1528',
      copyValue: '#1C1528',
      previewType: 'solid',
    },
    {
      id: 'text-primary-light',
      token: '--text-primary',
      nameRu: 'Текст внутри блоков',
      roleRu: 'Пудрово-розовый белый внутри всех тёмных поверхностей',
      value: '#F2E4EE',
      copyValue: '#F2E4EE',
      previewType: 'solid',
    },
    {
      id: 'text-muted-light',
      token: '--text-muted',
      nameRu: 'Подписи внутри блоков',
      roleRu: 'Дымчато-лиловый для метаданных и подписей осей',
      value: '#A58CA8',
      copyValue: '#A58CA8',
      previewType: 'solid',
    },
    {
      id: 'accent-light',
      token: '--accent',
      nameRu: 'Единый неон',
      roleRu: 'Неизменный мягкий розовый #E86BA8 в обеих темах',
      value: '#E86BA8',
      copyValue: '#E86BA8',
      previewType: 'solid',
    },
    {
      id: 'glow-light',
      token: '--glow',
      nameRu: 'Розовый ореол блоков',
      roleRu: `Мягкое свечение вокруг матовых поверхностей (${glowPercent}%)`,
      value: glowCss,
      copyValue: glowCss,
      previewType: 'glow',
    },
  ];
}

export interface MockSearchFilm {
  id: string;
  title: string;
  year: string;
  director: string;
  runtime: string;
  score: string;
  note: string;
  poster: string;
}

export const HOME_SEARCH_MOCK_FILMS: MockSearchFilm[] = [
  {
    id: 'tp-fwwm',
    title: 'Твин Пикс: Сквозь огонь',
    year: '1992',
    director: 'Дэвид Линч',
    runtime: '135 мин',
    score: '4.85',
    note: 'Тревожный бархат ночных сосен, неоновые бары и музыка, от которой замирает воздух.',
    poster: '/src/assets/images/cinema_rainy_silhouette_1797167871032.jpg',
  },
  {
    id: 'br-2049',
    title: 'Бегущий по лезвию 2049',
    year: '2017',
    director: 'Дени Вильнёв',
    runtime: '164 мин',
    score: '4.78',
    note: 'Медленная поэма о памяти, дожде на стекле и тихом присутствии рядом.',
    poster: '/src/assets/images/cinema_rainy_silhouette_1797167871032.jpg',
  },
  {
    id: 'interstellar',
    title: 'Интерстеллар',
    year: '2014',
    director: 'Кристофер Нолан',
    runtime: '169 мин',
    score: '4.72',
    note: 'Органный пульс сквозь горизонт событий и письма сквозь десятки лет.',
    poster: '/src/assets/images/cinema_cosmic_horizon_1797167876482.jpg',
  },
];

export interface CriterionConfig {
  id: string;
  weight: number;
  defaultScore: number;
  label: string;
  hint: string;
}

export const CASSETTE_CRITERIA: CriterionConfig[] = [
  {
    id: 'concept',
    weight: 0.1,
    defaultScore: 4.8,
    label: 'Идея',
    hint: 'Насколько смело и цельно устроен замысел картины и её внутренний мир.',
  },
  {
    id: 'story',
    weight: 0.18,
    defaultScore: 4.65,
    label: 'Сюжет',
    hint: 'Ритм повествования, повороты драматургии и чувство пауз между сценами.',
  },
  {
    id: 'acting',
    weight: 0.15,
    defaultScore: 4.75,
    label: 'Актёры',
    hint: 'Живое присутствие в кадре, мимика и достоверность каждой интонации.',
  },
  {
    id: 'chemistry',
    weight: 0.12,
    defaultScore: 4.7,
    label: 'Химия',
    hint: 'Напряжение и тепло в диалогах и молчаливых взглядах между героями.',
  },
  {
    id: 'atmosphere',
    weight: 0.14,
    defaultScore: 5.0,
    label: 'Атмосфера',
    hint: 'Свет, цвет, фактура пространства и ощущение ночного кинозала.',
  },
  {
    id: 'soundtrack',
    weight: 0.08,
    defaultScore: 4.9,
    label: 'Саундтрек',
    hint: 'Как музыка и саунд-дизайн держат пульс истории после титров.',
  },
  {
    id: 'emotion',
    weight: 0.15,
    defaultScore: 4.8,
    label: 'Эмоции',
    hint: 'Личный внутренний отклик — то, ради чего фильм хочется беречь.',
  },
  {
    id: 'rewatch',
    weight: 0.08,
    defaultScore: 4.7,
    label: 'Пересмотр',
    hint: 'Вероятность снова достать эту кассету поздним вечером.',
  },
];

export const CASSETTE_DOSSIER = {
  title: 'Бегущий по лезвию 2049',
  year: '2017',
  director: 'Дени Вильнёв',
  runtime: '164 мин',
  synopsis:
    'Офицер полиции Лос-Анджелеса Кей обнаруживает давно погребённую тайну, способную разрушить хрупкий порядок между людьми и репликантами. Чтобы понять, что в его воспоминаниях настоящее, он отправляется через туманные руины старого мира.',
  cast: [
    { name: 'Райан Гослинг', role: 'Офицер Кей' },
    { name: 'Харрисон Форд', role: 'Рик Декард' },
    { name: 'Ана де Армас', role: 'Джой' },
    { name: 'Сильвия Хукс', role: 'Лав' },
    { name: 'Робин Райт', role: 'Лейтенант Джоши' },
    { name: 'Джаред Лето', role: 'Ниандер Уоллес' },
  ],
};

export interface PulsePoint {
  id: string;
  label: string;
  films: number;
  avgScore: number;
  highlight: string;
}

export const PULSE_RHYTHM_POINTS: PulsePoint[] = [
  { id: 'm1', label: 'Июль', films: 5, avgScore: 4.15, highlight: 'Летний ночной нуар' },
  { id: 'm2', label: 'Авг', films: 8, avgScore: 4.42, highlight: 'Марафон Вильнёва' },
  { id: 'm3', label: 'Сент', films: 6, avgScore: 4.30, highlight: 'Камерные драмы' },
  { id: 'm4', label: 'Окт', films: 11, avgScore: 4.68, highlight: 'Неделя Линча' },
  { id: 'm5', label: 'Нояб', films: 9, avgScore: 4.55, highlight: 'Азиатский артхаус' },
  { id: 'm6', label: 'Дек', films: 13, avgScore: 4.76, highlight: 'Зимний кино-ритуал' },
];

export interface ScoreSpectrumBin {
  range: string;
  count: number;
  percent: number;
}

export const SCORE_SPECTRUM_BINS: ScoreSpectrumBin[] = [
  { range: '1.0–2.0', count: 2, percent: 12 },
  { range: '2.0–3.0', count: 4, percent: 24 },
  { range: '3.0–4.0', count: 10, percent: 54 },
  { range: '4.0–4.5', count: 15, percent: 78 },
  { range: '4.5–5.0', count: 21, percent: 100 },
];

export interface DiaryMockCard {
  id: string;
  title: string;
  year: number;
  director: string;
  dateLabel: string;
  sortDate: number;
  score: number;
  note: string;
  poster: string;
}

export const PROFILE_DIARY_CARDS: DiaryMockCard[] = [
  {
    id: 'diary-1',
    title: 'Бегущий по лезвию 2049',
    year: 2017,
    director: 'Дени Вильнёв',
    dateLabel: '21 декабря · 23:40',
    sortDate: 20261221,
    score: 4.85,
    note: 'Каждый раз поражает, как свет Дикинса ложится на мокрый бетон и тихие паузы.',
    poster: '/src/assets/images/cinema_rainy_silhouette_1797167871032.jpg',
  },
  {
    id: 'diary-2',
    title: 'Интерстеллар',
    year: 2014,
    director: 'Кристофер Нолан',
    dateLabel: '14 декабря · 22:15',
    sortDate: 20261214,
    score: 4.70,
    note: 'Сцена с видеосообщениями за 23 года и органный пульс при стыковке до сих пор на разрыв.',
    poster: '/src/assets/images/cinema_cosmic_horizon_1797167876482.jpg',
  },
  {
    id: 'diary-3',
    title: 'Твин Пикс: Сквозь огонь',
    year: 1992,
    director: 'Дэвид Линч',
    dateLabel: '03 декабря · 01:10',
    sortDate: 20261203,
    score: 4.95,
    note: 'Самый гипнотический розовый полумрак и звук ветра в соснах, который помнишь кожей.',
    poster: '/src/assets/images/cinema_rainy_silhouette_1797167871032.jpg',
  },
];
