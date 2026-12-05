export type StoryChapter = {
  id: string;
  kind: 'artwork' | 'artist';
  title: string;
  eyebrow?: string;
  image: string;
  fullImage?: string;
  alt: string;
  meta?: string;
  lead?: string;
  body: string[];
  points?: string[];
  closing?: string;
  pending?: boolean;
};

export const heroIntro = {
  brand: 'Nadi',
  headline: 'Картины,\nкоторые хочется\nтрогать взглядом',
  support:
    'Надежда Частухина — свободный художник из Иванова. Фактурный акрил, смелый цвет и работы, которые по-разному живут при разном свете.',
  cta: 'Смотреть работы',
  ctaSecondary: 'О художнике',
  image: '/hero/red-blue-sea.jpg',
  imageAlt: 'Красное синее море — фактурная живопись',
};

export const heroChapters: StoryChapter[] = [
  {
    id: 'red-blue-sea',
    kind: 'artwork',
    title: 'Красное синее море',
    eyebrow: 'Фактурная живопись · 2026',
    image: '/hero/red-blue-sea.jpg',
    fullImage: '/hero/red-blue-sea-full.jpg',
    alt: 'Красное синее море — красные и золотые рыбы в синей глубине',
    meta: '40 × 50 · холст на подрамнике, текстурная паста, акрил',
    lead:
      'Новая серия в любимом направлении — фактурная живопись. Работа, в которую хочется нырнуть: где нет суеты, а среди холодного синего вспыхивают искры жизни.',
    points: [
      'Это древняя техника. Ещё в античности художники использовали воск и гипс, чтобы создать рельеф.',
      'Материалы имеют значение. Для объёма нужна густая краска: акрил, масло или текстурная паста.',
      'Инструменты — не только кисти. Мастихин, шпатель, губка, зубная щётка, даже пальцы. Чем неожиданнее инструмент, тем живее фактура.',
      'Свет — соавтор. Объёмная картина по-разному дышит утром и вечером: рельеф рисует тени и добавляет глубину.',
      'Это медитация. Физическое ощущение густой краски — сильный способ снять стресс. Недаром арт-терапия так любит фактурные техники.',
    ],
    body: [
      'Красные и золотые рыбы — яркие эмоции, которые прорываются сквозь холодную толщу воды. Белая медуза в уголке — хранительница тишины и покоя.',
      'Фактура создана для того, чтобы картину хотелось рассматривать и трогать взглядом.',
    ],
  },
  {
    id: 'restless-sea',
    kind: 'artwork',
    title: 'Беспокойное море',
    image: '/hero/restless-sea.jpg',
    fullImage: '/hero/restless-sea-full.jpg',
    alt: 'Фактурный морской пейзаж с волнами и лиловым небом',
    body: [],
    pending: true,
  },
  {
    id: 'tower-flowers',
    kind: 'artwork',
    title: 'Башня в цвету',
    image: '/hero/tower-flowers.jpg',
    fullImage: '/hero/tower-flowers-full.jpg',
    alt: 'Фактурная картина с полевыми цветами и каменной башней',
    body: [],
    pending: true,
  },
  {
    id: 'peonies',
    kind: 'artwork',
    title: 'Пионы',
    image: '/hero/peonies.jpg',
    fullImage: '/hero/peonies-full.jpg',
    alt: 'Фактурные пионы мастихином на тёплом фоне',
    body: [],
    pending: true,
  },
  {
    id: 'purple-horizon',
    kind: 'artwork',
    title: 'Лиловый горизонт',
    image: '/hero/purple-horizon.jpg',
    fullImage: '/hero/purple-horizon-full.jpg',
    alt: 'Морской пейзаж с лиловым небом и фактурной пеной',
    body: [],
    pending: true,
  },
  {
    id: 'primal-form',
    kind: 'artwork',
    title: 'Древний жест',
    image: '/hero/primal-form.jpg',
    fullImage: '/hero/primal-form-full.jpg',
    alt: 'Абстрактная фактурная работа с чёрным контуром и оранжевым светом',
    body: [],
    pending: true,
  },
  {
    id: 'radial-burst',
    kind: 'artwork',
    title: 'Вспышка',
    image: '/hero/radial-burst.jpg',
    fullImage: '/hero/radial-burst-full.jpg',
    alt: 'Абстрактная радиальная фактурная композиция с неоновыми акцентами',
    body: [],
    pending: true,
  },
];
