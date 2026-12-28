import { useEffect, useState } from 'react';
import { Menu, X, Send } from 'lucide-react';

const links = [
  { href: '#why', label: 'Зачем' },
  { href: '#route', label: 'Путь' },
  { href: '#roles', label: 'Роли' },
  { href: '#calculator', label: 'Калькулятор' },
  { href: '#potential', label: 'Потенциал' },
  { href: '#faq', label: 'Вопросы' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-night/85 shadow-lg backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="focusable font-display text-sm font-semibold text-ink">
          <span className="text-sky">✦</span> Следующий уровень
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Основная навигация">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focusable text-base text-soft transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://t.me/pspf1517"
            target="_blank"
            rel="noopener noreferrer"
            className="focusable hidden items-center gap-2 rounded-full bg-sky px-5 py-2.5 text-base font-semibold text-night transition-colors hover:bg-[#a5e3ff] sm:inline-flex"
          >
            <Send className="h-4 w-4" />
            Обсудить идею
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            className="focusable rounded-lg border border-white/10 p-2 text-ink md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Мобильная навигация"
          className="border-t border-white/10 bg-night/95 backdrop-blur-md md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="focusable rounded-lg px-3 py-2.5 text-base text-soft transition-colors hover:bg-white/5 hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://t.me/pspf1517"
              target="_blank"
              rel="noopener noreferrer"
              className="focusable mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-sky px-4 py-2.5 text-base font-semibold text-night"
            >
              <Send className="h-4 w-4" />
              Обсудить идею в Telegram
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
