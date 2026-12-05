import { useState, type FormEvent } from 'react';

interface ContactFormProps {
  email?: string;
  prefillArtwork?: string;
  className?: string;
}

export default function ContactForm({
  email = 'nadi-2010-73@mail.ru',
  prefillArtwork,
  className = '',
}: ContactFormProps) {
  const [name, setName] = useState('');
  const [fromEmail, setFromEmail] = useState('');
  const [message, setMessage] = useState(
    prefillArtwork
      ? `Здравствуйте! Интересует работа «${prefillArtwork}». `
      : ''
  );
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = prefillArtwork
      ? encodeURIComponent(`Запрос: ${prefillArtwork}`)
      : encodeURIComponent('Сообщение с сайта Nadi');
    const body = encodeURIComponent(
      `Имя: ${name}\nEmail: ${fromEmail}\n\n${message}`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  if (sent) {
    return (
      <p className="font-serif text-2xl text-text">
        Открылось письмо в вашей почте. Если нет — напишите напрямую на{' '}
        <a href={`mailto:${email}`} className="text-accent">
          {email}
        </a>
        .
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-6 ${className}`}>
      {prefillArtwork && (
        <p className="text-sm text-muted">
          Запрос по работе:{' '}
          <span className="text-text">«{prefillArtwork}»</span>
        </p>
      )}

      <div>
        <label htmlFor="name" className="block text-xs uppercase tracking-[0.14em] text-muted mb-2">
          Имя
        </label>
        <input
          id="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-surface border border-border px-4 py-3 text-text outline-none focus:border-accent transition-colors"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-xs uppercase tracking-[0.14em] text-muted mb-2">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          value={fromEmail}
          onChange={(e) => setFromEmail(e.target.value)}
          className="w-full bg-surface border border-border px-4 py-3 text-text outline-none focus:border-accent transition-colors"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-xs uppercase tracking-[0.14em] text-muted mb-2">
          Сообщение
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full bg-surface border border-border px-4 py-3 text-text outline-none focus:border-accent transition-colors resize-y"
        />
      </div>

      <button type="submit" className="btn-accent">
        Отправить
      </button>
    </form>
  );
}
