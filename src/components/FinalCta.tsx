import { Send } from 'lucide-react';
import Reveal from './Reveal';
import { TelegramLink } from './ui';

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-night-4 py-24 sm:py-32">
      <div aria-hidden="true" className="starfield pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lilac/15 blur-[140px]"
      />

      {/* Distant planet */}
      <div aria-hidden="true" className="planet animate-float-slow absolute left-1/2 top-10 h-24 w-24 -translate-x-1/2 opacity-70" />

      <div className="relative mx-auto max-w-2xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold leading-snug text-ink sm:text-4xl">
            Возможно, следующая большая идея твоего канала уже где-то рядом
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-soft">
            Давай сначала разберёмся, что может быть интересно твоей аудитории, и посмотрим, есть
            ли идея для образовательного продукта. Без обязательств и обещаний космических
            заработков — сначала исследуем потенциал.
          </p>
          <TelegramLink className="mt-9">
            <Send className="h-5 w-5" />
            Обсудить идею в Telegram
          </TelegramLink>
          <p className="mt-6 text-sm text-soft/60">@pspf1517 — Марина</p>
        </Reveal>
      </div>
    </section>
  );
}
