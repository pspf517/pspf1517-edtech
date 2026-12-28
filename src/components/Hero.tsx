import { ArrowDown, Send } from 'lucide-react';
import { useReducedMotion } from './ui';

export default function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden bg-night">
      {/* Nebulae */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 h-[480px] w-[480px] rounded-full bg-[#A78BFA]/15 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-[#7DD3FC]/10 blur-[140px]"
      />
      <div aria-hidden="true" className="starfield pointer-events-none absolute inset-0" />

      {/* Moon */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 sm:-right-16 md:right-0 lg:right-16 lg:h-[520px] lg:w-[520px] ${
          reducedMotion ? '' : 'animate-float-slow'
        }`}
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, #2A3560 0%, #1A2344 45%, #0B1128 75%)',
            boxShadow:
              'inset -40px -30px 80px rgba(5,8,22,0.9), 0 0 80px rgba(125,211,252,0.15), -20px 0 60px rgba(167,139,250,0.12)',
          }}
        />
        <div
          className="absolute inset-0 rounded-full opacity-60"
          style={{
            background:
              'radial-gradient(circle at 65% 55%, transparent 55%, rgba(5,8,22,0.85) 78%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-24 pt-32 sm:px-8 lg:pb-32 lg:pt-40">
        <div className="max-w-2xl">
          <p className="text-base font-semibold uppercase tracking-[0.3em] text-lilac">
            Для авторов Telegram-каналов
          </p>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl lg:text-6xl">
            У твоего канала есть{' '}
            <span className="bg-gradient-to-r from-sky to-lilac bg-clip-text text-transparent">
              следующий уровень
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-soft sm:text-2xl sm:leading-relaxed">
            Твои знания могут стать чем-то большим, чем контент. Давай посмотрим, можно ли
            превратить интерес аудитории в образовательный продукт.
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-soft/80">
            Ты делишься экспертизой и участвуешь в создании продукта. Я организую процесс — от
            исследования аудитории и разработки концепции до упаковки и запуска.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#calculator"
              className="focusable inline-flex items-center justify-center gap-2 rounded-full bg-sky px-8 py-4 text-base font-semibold text-night transition-all duration-300 hover:bg-[#a5e3ff] hover:shadow-[0_0_30px_rgba(125,211,252,0.35)]"
            >
              Исследовать потенциал канала
              <ArrowDown className="h-5 w-5" />
            </a>
            <a
              href="https://t.me/pspf1517"
              target="_blank"
              rel="noopener noreferrer"
              className="focusable inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-4 text-base font-semibold text-ink transition-colors duration-300 hover:border-sky/50 hover:bg-white/5"
            >
              <Send className="h-5 w-5 text-sky" />
              Обсудить идею
            </a>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-night-2 to-transparent"
      />
    </section>
  );
}
