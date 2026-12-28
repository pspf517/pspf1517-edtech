import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Reveal from './Reveal';
import { SectionHeading } from './ui';

const faqs = [
  {
    q: 'А если я ещё никогда не запускал обучение?',
    a: 'Это нормально — большинство авторов начинают именно так. Первым шагом всё равно будет исследование аудитории: без затрат времени на продукт мы проверяем, есть ли интерес. А организационную часть — программу, упаковку, запуск — беру на себя, с твоим участием как эксперта.',
  },
  {
    q: 'А если я не знаю, чему именно учить аудиторию?',
    a: 'Для этого и нужно «сканирование сигнала». Опросы и интервью показывают, какие темы для подписчиков действительно живые, какие сложности у них есть и чему они хотят научиться. Тему выбираем не на глазок, а по данным исследования.',
  },
  {
    q: 'А если у меня небольшая аудитория?',
    a: 'Размер аудитории сам по себе не определяет потенциал. Важнее охват публикаций, доверие аудитории и наличие спроса на тему. Небольшой, но вовлечённый канал иногда даёт более высокий интерес, чем крупный «фоновый». Всё это проверяется на первом этапе.',
  },
  {
    q: 'Мне придётся самостоятельно заниматься упаковкой и продажами?',
    a: 'Нет. Упаковку, предложение, контент-стратегию, прогрев и организацию продаж готовлю я. От тебя — экспертиза: знания, участие в создании программы, живая коммуникация со своей аудиторией. Это партнёрство, а не «передал материалы и жди».',
  },
  {
    q: 'Сколько времени занимает путь от идеи до запуска?',
    a: 'Полный путь обычно занимает около двух месяцев. Срок зависит от сложности продукта, готовности материалов и скорости согласований — эти факторы мы честно согласовываем заранее и фиксируем план на старте.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-20 bg-night py-20 sm:py-28">
      <div aria-hidden="true" className="starfield pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading kicker="Вопросы" title="Частые вопросы" />
        </Reveal>

        <div className="mt-10 space-y-3">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 60}>
                <div
                  className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    isOpen ? 'border-sky/40 bg-white/[0.05]' : 'border-white/10 bg-white/[0.03]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="focusable flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-base font-semibold text-ink sm:text-lg">{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-sky transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-base leading-relaxed text-soft">{item.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
