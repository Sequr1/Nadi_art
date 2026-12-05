import { Link } from 'react-router-dom';

interface FooterProps {
  email?: string;
  social?: {
    telegram?: string;
    vk?: string;
    instagram?: string;
  };
}

export default function Footer({ email, social }: FooterProps) {
  return (
    <footer className="border-t border-border mt-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-12 md:py-16 flex flex-col md:flex-row md:items-end justify-between gap-10">
        <div>
          <Link to="/" className="font-serif text-3xl text-text">
            Nadi
          </Link>
          <p className="mt-3 text-sm text-muted max-w-xs font-light">
            Современная живопись. Свет, фактура, характер.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-8 sm:gap-14 text-sm tracking-wide">
          <div className="flex flex-col gap-3">
            <span className="text-muted uppercase text-xs tracking-[0.14em]">Навигация</span>
            <Link to="/works" className="text-text hover:text-accent transition-colors">
              Работы
            </Link>
            <Link to="/about" className="text-text hover:text-accent transition-colors">
              О художнике
            </Link>
            <Link to="/journal" className="text-text hover:text-accent transition-colors">
              Дневник
            </Link>
            <Link to="/contact" className="text-text hover:text-accent transition-colors">
              Контакты
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-muted uppercase text-xs tracking-[0.14em]">Ещё</span>
            <Link to="/practices" className="text-text hover:text-accent transition-colors">
              Творческие встречи
            </Link>
            {email && (
              <a href={`mailto:${email}`} className="text-text hover:text-accent transition-colors">
                {email}
              </a>
            )}
            {social?.telegram && (
              <a
                href={social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text hover:text-accent transition-colors"
              >
                Telegram
              </a>
            )}
            {social?.vk && (
              <a
                href={social.vk}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text hover:text-accent transition-colors"
              >
                ВКонтакте
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-5 text-xs text-muted">
          © {new Date().getFullYear()} Nadi
        </div>
      </div>
    </footer>
  );
}
