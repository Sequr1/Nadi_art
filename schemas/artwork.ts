// Схема: Картина (artwork)
export default {
  name: 'artwork',
  title: 'Картины',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Название',
      type: 'string',
      description: 'Название картины, как оно будет на сайте',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Ссылка (URL)',
      type: 'slug',
      description: 'Нажмите «Generate» — ссылка создастся из названия',
      options: { source: 'title' },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'mainImage',
      title: 'Главное фото',
      type: 'image',
      description:
        'Загружать строго обрезанным по краям холста, без рамки и стен',
      options: { hotspot: true },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'detailImages',
      title: 'Макро-фото и интерьер',
      type: 'array',
      description:
        'Крупные планы мазков/фактуры и фото картины в интерьере. Первые — макро, дальше можно добавить интерьер',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'caption',
              title: 'Подпись',
              type: 'string',
              description: 'Например: «Фактура» или «В интерьере»',
            },
            {
              name: 'kind',
              title: 'Тип фото',
              type: 'string',
              description: 'Макро-фрагмент или фото в пространстве',
              options: {
                list: [
                  { title: 'Макро / фактура', value: 'detail' },
                  { title: 'В интерьере', value: 'interior' },
                ],
                layout: 'radio',
              },
              initialValue: 'detail',
            },
          ],
        },
      ],
    },
    {
      name: 'year',
      title: 'Год',
      type: 'number',
      description: 'Год создания работы',
      validation: (Rule: any) => Rule.min(1900).max(2100),
    },
    {
      name: 'series',
      title: 'Серия',
      type: 'reference',
      description: 'К какой серии относится картина (для фильтра на сайте)',
      to: [{ type: 'series' }],
    },
    {
      name: 'medium',
      title: 'Материалы / техника',
      type: 'string',
      description: 'Например: холст, акрил, флуоресцентный акрил',
    },
    {
      name: 'dimensions',
      title: 'Размеры (см)',
      type: 'object',
      description: 'Точные размеры в сантиметрах: высота × ширина × глубина',
      fields: [
        {
          name: 'height',
          title: 'Высота (В)',
          type: 'number',
          description: 'Высота в см',
        },
        {
          name: 'width',
          title: 'Ширина (Ш)',
          type: 'number',
          description: 'Ширина в см',
        },
        {
          name: 'depth',
          title: 'Глубина (Г)',
          type: 'number',
          description: 'Глубина в см (если важно)',
        },
      ],
    },
    {
      name: 'description',
      title: 'История работы',
      type: 'text',
      rows: 5,
      description: 'Личный текст о картине — зачем и как она появилась',
    },
    {
      name: 'status',
      title: 'Статус',
      type: 'string',
      description: 'Доступность работы для покупки / выставки',
      options: {
        list: [
          { title: 'Доступна', value: 'available' },
          { title: 'Продана / в частной коллекции', value: 'sold' },
          { title: 'На выставке', value: 'exhibition' },
          { title: 'Зарезервирована', value: 'reserved' },
        ],
        layout: 'radio',
      },
      initialValue: 'available',
    },
    {
      name: 'price',
      title: 'Цена (₽)',
      type: 'number',
      description:
        'Цена в рублях. Если не указать — на сайте будет кнопка «Узнать стоимость»',
    },
    {
      name: 'exhibitions',
      title: 'Где выставлялась',
      type: 'array',
      description: 'Опционально: список выставок, где была эта работа',
      of: [{ type: 'string' }],
    },
    {
      name: 'featured',
      title: 'Показывать на главной',
      type: 'boolean',
      description: 'Отметьте, если это одна из сильных работ для Hero / избранного',
      initialValue: false,
    },
    {
      name: 'order',
      title: 'Порядок в списке',
      type: 'number',
      description: 'Меньшее число — выше в каталоге',
    },
  ],
  preview: {
    select: {
      title: 'title',
      media: 'mainImage',
      year: 'year',
      status: 'status',
    },
    prepare({ title, media, year, status }: any) {
      const statusLabel: Record<string, string> = {
        available: 'Доступна',
        sold: 'Продана',
        exhibition: 'На выставке',
        reserved: 'Резерв',
      }
      return {
        title,
        subtitle: [year, statusLabel[status]].filter(Boolean).join(' · '),
        media,
      }
    },
  },
}
