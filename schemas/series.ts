// Схема: Серия работ
export default {
  name: 'series',
  title: 'Серии',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Название серии',
      type: 'string',
      description: 'Например: «Свет и тень», «Арки»',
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
      name: 'description',
      title: 'Краткое описание',
      type: 'text',
      rows: 3,
      description: '1–2 предложения о направлении серии (для главной и фильтра)',
    },
    {
      name: 'coverImage',
      title: 'Обложка серии',
      type: 'image',
      description: 'Фото для блока «Избранные серии» на главной',
      options: { hotspot: true },
    },
    {
      name: 'featured',
      title: 'Показывать на главной',
      type: 'boolean',
      description: 'Отметьте 2–3 ключевые серии для блока Selected Series',
      initialValue: false,
    },
    {
      name: 'order',
      title: 'Порядок',
      type: 'number',
      description: 'Меньшее число — выше в списке',
    },
  ],
  preview: {
    select: {
      title: 'title',
      media: 'coverImage',
    },
  },
}
