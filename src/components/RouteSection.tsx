import { useState } from 'react';
import Reveal from './Reveal';
import { SectionHeading } from './ui';
import StageArt from './StageArt';

interface Stage {
  id: number;
  name: string;
  what: string;
  author: string;
  marina: string;
}

const stages: Stage[] = [
  {
    id: 1,
    name: 'Сканирование сигнала',
    what: 'Исследование аудитории: анкеты, кастдевы, интервью. Выясняем интересы, сложности и темы, которым подписчики хотели бы научиться.',
    author: 'Рассказывает о своей аудитории.',
    marina: 'Готовлю анкету, провожу кастдевы, анализирую ответы, собираю боли аудитории и продумываю карту смыслов.',
  },
  {
    id: 2,
    name: 'Создание новой системы',
    what: 'Разработка продукта, идея, результат обучения, формат, программа, содержание.',
    author: 'Даёт знания и участвует в создании продукта.',
    marina: 'Организую процесс и помогаю собрать продукт в систему — от концепции до итоговой программы.',
  },
  {
    id: 3,
    name: 'Подготовка к запуску',
    what: 'Упаковка: контент-стратегия, предложение, ценность и результат. При необходимости — сбор реальных кейсов и подтверждение экспертности.',
    author: 'Делится фактами, опытом и кейсами, согласовывает тексты от своего имени.',
    marina: 'Формулирую контент-стратегию, готовлю посты прогрева.',
  },
  {
    id: 4,
    name: 'Выход на орбиту',
    what: 'Прогрев и продажи, коммуникация с аудиторией, рассказ о продукте, ответы на вопросы, закрытие возражений — без давления и манипуляций.',
    author: 'Живым голосом рассказывает о продукте в канале, отвечает на вопросы подписчиков.',
    marina: 'Организую прогрев и помогаю выстроить продажи в комфортной тональности.',
  },
  {
    id: 5,
    name: 'Новая звезда',
    what: 'Обучение и сопровождение: организация обучения, коммуникация, поддержка участников и сбор обратной связи.',
    author: 'Ведёт обучение и делится экспертизой, общается с участниками на своей площадке.',
    marina: 'Помогаю организовать процесс обучения и собрать обратную связь от учеников.',
  },
];

export default function RouteSection() {
  const [active, setActive] = useState<number>(1);

  return (
    <section id="route" className="relative scroll-mt-20 overflow-hidden bg-night py-20 sm:py-28">
      <div aria-hidden="true" className="starfield pointer-events-none absolute inset-0 opacity-40" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-lilac/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading kicker="Путь" title="Пять этапов: от первого сигнала до новой звезды">
            Нажми на этап — раскроются подробности и роли.
          </SectionHeading>
        </Reveal>

        <div className="relative mt-4 grid grid-cols-1 gap-3 lg:grid-cols-5 lg:gap-2">
          {stages.map((stage) => {
            const isActive = active === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActive(stage.id)}
                aria-expanded={isActive}
                className={`focusable group relative flex flex-col overflow-hidden rounded-2xl border text-left transition-all duration-300 ${
                  isActive
                    ? 'border-sky/60 bg-sky/10 shadow-[0_0_30px_rgba(125,211,252,0.15)]'
                    : 'border-white/10 bg-white/[0.03] hover:border-lilac/40 hover:bg-white/[0.05]'
                }`}
              >
                <StageArt stage={stage.id} active={isActive} />
                <div className="flex items-start gap-3 p-5 lg:flex-col lg:items-center lg:gap-2 lg:text-center">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? 'bg-sky text-night shadow-[0_0_20px_rgba(125,211,252,0.6)]'
                        : 'bg-white/10 text-soft group-hover:bg-lilac/20 group-hover:text-lilac'
                    }`}
                  >
                    {stage.id}
                  </span>
                  <span className={`font-display text-sm font-medium leading-snug ${isActive ? 'text-ink' : 'text-soft'}`}>
                    {stage.name}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active stage details */}
        <Reveal className="mt-8" key={active}>
          {(() => {
            const stage = stages.find((s) => s.id === active);
            if (!stage) return null;
            return (
              <div className="rounded-2xl border border-white/10 bg-night-3/80 p-6 sm:p-8">
                <h3 className="font-display text-xl font-medium text-ink sm:text-2xl">{stage.name}</h3>
                <p className="mt-3 text-base leading-relaxed text-soft sm:text-lg">{stage.what}</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-sky/20 bg-sky/5 p-5">
                    <p className="text-sm font-semibold uppercase tracking-widest text-sky">Что делает автор</p>
                    <p className="mt-2 text-base leading-relaxed text-soft">{stage.author}</p>
                  </div>
                  <div className="rounded-xl border border-lilac/20 bg-lilac/5 p-5">
                    <p className="text-sm font-semibold uppercase tracking-widest text-lilac">Что делаю я</p>
                    <p className="mt-2 text-base leading-relaxed text-soft">{stage.marina}</p>
                  </div>
                </div>
              </div>
            );
          })()}
        </Reveal>
      </div>
    </section>
  );
}
