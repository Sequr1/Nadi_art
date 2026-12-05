import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const nav = [
  { to: '/works', label: 'Работы' },
  { to: '/about', label: 'О художнике' },
  { to: '/journal', label: 'Дневник' },
  { to: '/contact', label: 'Контакты' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-bg/80 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-7xl px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <Link
          to="/"
          className="font-serif text-2xl md:text-3xl tracking-wide text-text hover:text-accent transition-colors"
          onClick={() => setOpen(false)}
        >
          Nadi
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm tracking-[0.12em] uppercase transition-colors ${
                  isActive ? 'text-accent' : 'text-muted hover:text-text'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="md:hidden text-muted hover:text-text transition-colors"
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block w-6 h-px bg-current mb-1.5" />
          <span className="block w-6 h-px bg-current mb-1.5" />
          <span className="block w-4 h-px bg-current ml-auto" />
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-border bg-bg px-6 py-8 flex flex-col gap-6">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `font-serif text-2xl transition-colors ${
                  isActive ? 'text-accent' : 'text-text'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
