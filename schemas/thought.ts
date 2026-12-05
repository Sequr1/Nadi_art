// Схема: Мысли художника (Journal)
export default {
  name: 'thought',
  title: 'Дневник / Мысли',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Заголовок',
      type: 'string',
      description: 'Необязательно. Если пусто — запись без заголовка',
    },
    {
      name: 'publishedAt',
      title: 'Дата',
      type: 'datetime',
      description: 'Дата публикации мысли',
      validation: (Rule: any) => Rule.required(),
      initialValue: () => new Date().toISOString(),
    },
    {
      name: 'body',
      title: 'Текст мысли',
      type: 'array',
      description: 'Основной текст размышления',
      of: [{ type: 'block' }],
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'relatedArtwork',
      title: 'Связанная картина',
      type: 'reference',
      description:
        'Опционально: картина, которая родилась из этой мысли — создаёт связку для кураторов',
      to: [{ type: 'artwork' }],
    },
    {
      name: 'pinned',
      title: 'Закрепить на главной',
      type: 'boolean',
      description: 'Если отмечено — эта мысль попадёт во фрагмент на главной странице',
      initialValue: false,
    },
  ],
  orderings: [
    {
      title: 'По дате (новые сверху)',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      publishedAt: 'publishedAt',
      body: 'body',
    },
    prepare({ title, publishedAt, body }: any) {
      const date = publishedAt
        ? new Date(publishedAt).toLocaleDateString('ru-RU')
        : ''
      const fallback =
        body?.[0]?.children?.map((c: any) => c.text).join('')?.slice(0, 60) ||
        'Без текста'
      return {
        title: title || fallback,
        subtitle: date,
      }
    },
  },
}
