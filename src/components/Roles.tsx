import Reveal from './Reveal';
import { SectionHeading } from './ui';

const authorPoints = [
  'Делится экспертизой и опытом — это основа продукта',
  'Помогает определить, какие знания самые важные и востребованные',
  'Участвует в разработке программы и материалов',
  'Проводит обучение, общается с учениками',
  'Участвует в коммуникации со своей аудиторией',
];

const marinaPoints = [
  'Помогает исследовать аудиторию и выявить востребованные темы',
  'Организует разработку продукта от идеи до готовой программы',
  'Помогает структурировать программу и материалы',
  'Занимается упаковкой и предложением',
  'Готовит контент-стратегию и организует прогрев',
  'Помогает организовать продажи и сопровождение участников',
];

export default function Roles() {
  return (
    <section id="roles" className="relative scroll-mt-20 bg-night-2 py-20 sm:py-28">
      <div aria-hidden="true" className="starfield pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading kicker="Роли" title="Кто за что отвечает">
            Автору не нужно в одиночку разбираться в организации и маркетинге. При этом автор
            остаётся носителем экспертизы и непосредственным участником проекта — участие
            требуется на каждом этапе, а не только «в кадре».
          </SectionHeading>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-sky/25 bg-gradient-to-b from-sky/[0.07] to-transparent p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-sky/15 font-display text-lg text-sky"
                >
                  ✦
                </span>
                <h3 className="font-display text-xl font-medium text-ink">Автор</h3>
              </div>
              <p className="mt-3 text-base text-soft/80">
                Главный носитель экспертности и лицо продукта.
              </p>
              <ul className="mt-6 space-y-3">
                {authorPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-base leading-relaxed text-soft">
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-full rounded-2xl border border-lilac/25 bg-gradient-to-b from-lilac/[0.07] to-transparent p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-lilac/15 font-display text-lg text-lilac"
                >
                  ✦
                </span>
                <h3 className="font-display text-xl font-medium text-ink">Марина</h3>
              </div>
              <p className="mt-3 text-base text-soft/80">
                Партнёр по разработке и запуску образовательного продукта.
              </p>
              <ul className="mt-6 space-y-3">
                {marinaPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-base leading-relaxed text-soft">
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lilac" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
