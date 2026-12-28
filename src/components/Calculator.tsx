import { useMemo, useState } from 'react';
import { Scan, Info } from 'lucide-react';
import Reveal from './Reveal';
import { SectionHeading } from './ui';
import { calcScenario, scenarios } from '../lib/scenarios';

type Phase = 'idle' | 'scanning' | 'done';

const fmtInt = (n: number) => n.toLocaleString('ru-RU');

interface CalculatorProps {
  price: string;
  onChangePrice: (value: string) => void;
}

export default function Calculator({ price, onChangePrice }: CalculatorProps) {
  const [subscribers, setSubscribers] = useState('');
  const [views, setViews] = useState('');
  const [phase, setPhase] = useState<Phase>('idle');

  const viewsNum = views.trim() === '' ? null : Math.max(0, Math.floor(Number(views)));
  const priceNum = price.trim() === '' ? null : Math.max(0, Math.floor(Number(price)));
  const effectivePrice = priceNum ?? 15000;

  const results = useMemo(() => {
    if (!viewsNum) return null;
    return scenarios.map((s) => calcScenario(viewsNum, effectivePrice, s));
  }, [viewsNum, effectivePrice]);

  const startScan = () => {
    if (!viewsNum) return;
    setPhase('scanning');
    window.setTimeout(() => setPhase('done'), 1800);
  };

  return (
    <section id="calculator" className="relative scroll-mt-20 overflow-hidden bg-night-3 py-20 sm:py-28">
      <div aria-hidden="true" className="starfield pointer-events-none absolute inset-0 opacity-40" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-[380px] w-[380px] rounded-full bg-sky/10 blur-[130px]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading kicker="Калькулятор" title="Исследование галактики возможностей">
            Введи свои данные и запусти сканирование. Это предварительная модель для размышления,
            а не анализ канала и не прогноз продаж.
          </SectionHeading>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[440px_1fr]">
          {/* Form */}
          <Reveal>
            <form
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
              onSubmit={(e) => {
                e.preventDefault();
                startScan();
              }}
            >
              <div className="space-y-5">
                <Field
                  id="subscribers"
                  label="Количество подписчиков"
                  value={subscribers}
                  onChange={setSubscribers}
                  placeholder="например, 8000"
                />
                <Field
                  id="views"
                  label="Средние просмотры публикации"
                  value={views}
                  onChange={setViews}
                  placeholder="например, 2500"
                  required
                />
                <Field
                  id="price"
                  label="Предполагаемая стоимость продукта, ₽ (необязательно)"
                  value={price}
                  onChange={onChangePrice}
                  placeholder="например, 20000"
                />
                {priceNum === null && (
                  <p className="flex items-start gap-2 text-sm leading-relaxed text-gold/90">
                    <Info className="mt-1 h-4 w-4 shrink-0" />
                    Цена не указана — в расчёте используется условная 15 000 ₽ (пример для расчёта).
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={!viewsNum}
                className="focusable mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-sky px-6 py-4 text-base font-semibold text-night transition-all duration-300 enabled:hover:bg-[#a5e3ff] enabled:hover:shadow-[0_0_30px_rgba(125,211,252,0.35)] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Scan className="h-5 w-5" />
                Просканировать потенциал
              </button>
            </form>
          </Reveal>

          {/* Planet / results */}
          <Reveal delay={120}>
            <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
              {!viewsNum && (
                <div className="flex flex-1 flex-col items-center justify-center text-center">
                  <div className="planet h-44 w-44" />
                  <p className="mt-7 max-w-md text-base leading-relaxed text-soft">
                    Введи свои данные и запусти сканирование. Если не знаешь точный охват, посмотри
                    статистику последних 10 постов и возьми среднее.
                  </p>
                </div>
              )}

              {viewsNum && phase !== 'done' && (
                <div className="flex flex-1 flex-col items-center justify-center text-center">
                  <div className="planet h-44 w-44 overflow-hidden">
                    <div className="animate-scan h-1/5 w-full bg-gradient-to-b from-transparent via-sky/50 to-transparent" />
                  </div>
                  <p className="mt-7 font-display text-base text-sky">
                    {phase === 'scanning' ? 'Сканирую сигнал…' : 'Готово к сканированию'}
                  </p>
                </div>
              )}

              {viewsNum && phase === 'done' && results && (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="planet h-16 w-16 shrink-0" />
                    <div>
                      <p className="font-display text-base text-sky">Сканирование завершено</p>
                      <p className="mt-1 text-sm text-soft">
                        База расчёта: {fmtInt(viewsNum)} средних просмотров
                        {priceNum === null && ' · цена-пример 15 000 ₽'}
                      </p>
                    </div>
                  </div>

                  {results.map((r) => (
                    <div key={r.id} className="rounded-xl border border-white/10 bg-night/60 p-5">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-base font-medium text-ink">{r.label} сценарий</h3>
                        <p className="font-display text-xl font-semibold text-sky">
                          {fmtInt(r.revenue)} ₽
                        </p>
                      </div>
                      <ul className="mt-2.5 space-y-1 text-sm leading-relaxed text-soft">
                        <li>
                          {Math.round(r.assumptions.interestedShare * 100)}% просмотров заинтересовались —{' '}
                          {fmtInt(r.interested)} чел.
                        </li>
                        <li>
                          {Math.round(r.assumptions.buyShare * 100)}% заинтересовавшихся купили —{' '}
                          {fmtInt(r.buyers)} чел.
                        </li>
                        <li>
                          условная выручка — {fmtInt(r.revenue)} ₽ (цена {fmtInt(effectivePrice)} ₽)
                        </li>
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <div className="mt-10">
            <AssumptionsBlock />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function AssumptionsBlock() {
  const pct = (v: number) => `${Math.round(v * 100)}%`;
  return (
    <div className="rounded-2xl border border-gold/20 bg-gold/5 p-6 sm:p-7">
      <h3 className="font-display text-base font-medium text-gold">Допущения модели</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {scenarios.map((s) => (
          <div key={s.id} className="rounded-xl bg-night/60 p-4">
            <p className="text-sm font-semibold text-ink">{s.label}</p>
            <ul className="mt-2 space-y-1 text-sm leading-relaxed text-soft">
              <li>{pct(s.assumptions.interestedShare)} просмотров заинтересуются темой</li>
              <li>из них {pct(s.assumptions.buyShare)} станут покупателями</li>
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm leading-relaxed text-soft/80">
        Расчёт идёт от средних просмотров публикации. Эти проценты — условные допущения для
        демонстрации механики расчёта, а не средние показатели по рынку и не данные твоего канала.
      </p>
      <p className="mt-3 text-sm leading-relaxed text-soft">
        Это предварительная математическая модель на основе введённых данных и условных допущений,
        а не анализ канала и не прогноз продаж. Реальные результаты зависят от тематики, доверия
        аудитории, спроса, продукта, цены, качества коммуникации и других факторов. Расчёт не
        гарантирует доход.
      </p>
    </div>
  );
}

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  required?: boolean;
}

function Field({ id, label, value, onChange, placeholder, required }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="text-base font-medium text-soft">
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={0}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="focusable mt-2 w-full rounded-xl border border-white/15 bg-night px-4 py-3.5 text-base text-ink placeholder:text-soft/40"
      />
    </div>
  );
}
