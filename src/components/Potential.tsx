import { useState } from 'react';
import Reveal from './Reveal';
import { SectionHeading } from './ui';
import { calcScenario, scenarios } from '../lib/scenarios';

const orbits = [
  {
    name: 'Малая орбита',
    subscribers: 1000,
    views: 150,
    product: 'Мини-курс или подробный гайд',
  },
  {
    name: 'Средняя орбита',
    subscribers: 15000,
    views: 500,
    product: 'Базовый обучающий курс',
  },
  {
    name: 'Большая орбита',
    subscribers: 30000,
    views: 1000,
    product: 'Программа с сопровождением',
  },
];

type ScenarioId = 'careful' | 'moderate' | 'optimistic';

const fmtInt = (n: number) => n.toLocaleString('ru-RU');

const DEFAULT_PRICE = 15000;

interface PotentialProps {
  price: string;
}

export default function Potential({ price }: PotentialProps) {
  const [scenario, setScenario] = useState<ScenarioId>('careful');

  const parsed = price.trim() === '' ? null : Math.max(0, Math.floor(Number(price)));
  const hasCustomPrice = parsed !== null && parsed > 0;
  const priceNum = hasCustomPrice ? parsed : DEFAULT_PRICE;

  return (
    <section id="potential" className="relative scroll-mt-20 overflow-hidden bg-night-2 py-20 sm:py-28">
      <div aria-hidden="true" className="starfield pointer-events-none absolute inset-0 opacity-40" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-[340px] w-[340px] rounded-full bg-lilac/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading kicker="Потенциал" title="Какой потенциал может быть у твоего канала?">
            Три условных канала каждого размера, одна и та же логика:
            <br />
            просмотры → заинтересовались → купили → условная выручка.
            <br />
            Выбери сценарий — он подсветится во всех трёх карточках. Расчёт ведётся по цене с
            калькулятора.
            {hasCustomPrice
              ? ` Расчёт ведётся по цене из калькулятора — ${fmtInt(priceNum)} ₽.`
              : ` Цена не указана — в расчёте используется условные ${fmtInt(DEFAULT_PRICE)} ₽.`}
          </SectionHeading>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-8 flex flex-wrap items-center gap-2" role="group" aria-label="Сценарий расчёта">
            {scenarios.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setScenario(s.id)}
                aria-pressed={scenario === s.id}
                className={`focusable rounded-full border px-6 py-2.5 text-base font-semibold transition-all duration-300 ${
                  scenario === s.id
                    ? 'border-sky bg-sky text-night'
                    : 'border-white/15 bg-white/[0.03] text-soft hover:border-sky/40 hover:text-ink'
                }`}
              >
                {s.label}
              </button>
            ))}
            <span className="ml-1 text-sm text-soft/70">условные допущения для демонстрации механики расчёта</span>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {orbits.map((orbit, i) => {
            const s = scenarios.find((sc) => sc.id === scenario);
            const r = calcScenario(orbit.views, priceNum, s!);
            const pct = (v: number) => `${Math.round(v * 100)}%`;
            return (
              <Reveal key={orbit.name} delay={i * 100}>
                <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-sky/30">
                  <div className="flex items-center gap-3">
                    <div
                      aria-hidden="true"
                      className={`planet shrink-0 ${i === 0 ? 'h-10 w-10' : i === 1 ? 'h-12 w-12' : 'h-16 w-16'}`}
                    />
                    <div>
                      <h3 className="font-display text-lg font-medium text-ink">{orbit.name}</h3>
                      <p className="text-sm text-soft">
                        ~{fmtInt(orbit.subscribers)} подписчиков · ~{fmtInt(orbit.views)} просмотров
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 rounded-lg bg-night/60 px-3 py-2.5 text-sm text-soft">
                    Пример продукта: <span className="text-ink">{orbit.product}</span>
                  </p>

                  <div className="relative mt-5 flex-1 space-y-4 border-l border-sky/25 pl-5">
                    <ChainRow
                      label="Заинтересовались"
                      value={r.interested}
                      note={`${pct(r.assumptions.interestedShare)} от просмотров`}
                    />
                    <ChainRow
                      label="Покупатели"
                      value={r.buyers}
                      note={`${pct(r.assumptions.buyShare)} от заинтересовавшихся`}
                    />
                  </div>

                  <div className="mt-5 rounded-xl border border-sky/20 bg-sky/5 p-4">
                    <p className="text-sm text-soft">
                      {hasCustomPrice
                        ? `Условная выручка (цена из калькулятора — ${fmtInt(priceNum)} ₽)`
                        : `Условная выручка (условная цена ${fmtInt(DEFAULT_PRICE)} ₽)`}
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold text-sky">{fmtInt(r.revenue)} ₽</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={200}>
          <p className="mt-8 rounded-xl border border-gold/20 bg-gold/5 px-5 py-4 text-sm leading-relaxed text-soft">
            Это иллюстративные расчёты на основе явно указанных допущений, а не анализ канала и не
            прогноз. Реальный потенциал определяется после анализа аудитории и проверки спроса.
            Расчёты не являются обещанием заработка или гарантией дохода.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function ChainRow({ label, value, note }: { label: string; value: number; note: string }) {
  return (
    <div className="relative">
      <span aria-hidden="true" className="absolute -left-[26px] top-2 h-2 w-2 rounded-full bg-sky/70" />
      <p className="text-sm text-soft">
        {label} — <span className="text-soft/70">{note}</span>
      </p>
      <p className="font-display text-xl font-semibold text-ink">{fmtInt(value)} чел.</p>
    </div>
  );
}
