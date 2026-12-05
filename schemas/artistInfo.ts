// Синглтон: О художнике
export default {
  name: 'artistInfo',
  title: 'О художнике',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Имя на сайте',
      type: 'string',
      description: 'Например: Nadi или Надежда Частухина',
      initialValue: 'Nadi',
    },
    {
      name: 'heroQuote',
      title: 'Текст для главной (Hero)',
      type: 'text',
      rows: 4,
      description:
        'Короткая цепляющая выжимка из душевного био — 3–4 строки крупным шрифтом на главной',
    },
    {
      name: 'portrait',
      title: 'Портрет',
      type: 'image',
      description:
        'Желательно атмосферное фото: в мастерской или с контровым светом',
      options: { hotspot: true },
    },
    {
      name: 'statement',
      title: 'Artist Statement («От души»)',
      type: 'array',
      description: 'Эмоциональный текст о том, зачем и как вы пишете',
      of: [{ type: 'block' }],
    },
    {
      name: 'cv',
      title: 'CV / Резюме',
      type: 'array',
      description:
        'Сухое резюме: образование, выставки, резиденции, награды. Слева год, справа событие',
      of: [
        {
          type: 'object',
          name: 'cvItem',
          title: 'Пункт CV',
          fields: [
            {
              name: 'year',
              title: 'Год / период',
              type: 'string',
              description: 'Например: 2024 или 2021–2025',
              validation: (Rule: any) => Rule.required(),
            },
            {
              name: 'event',
              title: 'Событие',
              type: 'text',
              rows: 2,
              description: 'Например: Персональная выставка «ПроСтранствие», г. Иваново',
              validation: (Rule: any) => Rule.required(),
            },
          ],
          preview: {
            select: { title: 'year', subtitle: 'event' },
          },
        },
      ],
    },
    {
      name: 'cvPdf',
      title: 'PDF портфолио / CV',
      type: 'file',
      description: 'Готовый PDF для кураторов (скачивается с сайта)',
      options: { accept: '.pdf' },
    },
    {
      name: 'contactEmail',
      title: 'Email для связи',
      type: 'string',
      description: 'Почта, на которую будут уходить запросы с формы',
    },
    {
      name: 'socialLinks',
      title: 'Соцсети',
      type: 'object',
      description: 'Ссылки на Telegram, VK и другие сети',
      fields: [
        {
          name: 'telegram',
          title: 'Telegram',
          type: 'url',
          description: 'Ссылка на Telegram (https://t.me/...)',
        },
        {
          name: 'vk',
          title: 'ВКонтакте',
          type: 'url',
          description: 'Ссылка на профиль VK',
        },
        {
          name: 'instagram',
          title: 'Instagram',
          type: 'url',
          description: 'Ссылка на Instagram (если есть)',
        },
      ],
    },
  ],
  preview: {
    prepare() {
      return { title: 'О художнике' }
    },
  },
}
