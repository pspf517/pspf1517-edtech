import { BookOpen, Users, Compass, Sparkles } from 'lucide-react';
import Reveal from './Reveal';
import { SectionHeading } from './ui';

const reasons = [
  {
    icon: BookOpen,
    title: 'Главная экспертиза и доверие аудитории',
    text: 'У тебя есть опыт, и ты делишься им в канале. Образовательный продукт помогает систематизировать эти знания в понятную программу. Осталось проверить, какой продукт может быть востребован. Спрос проверяется исследованием на первом этапе.',
  },
  {
    icon: Users,
    title: 'Более глубокие результаты',
    text: 'Подписчики получают не посты, а навык, пошаговое обучение, разборы и практику.',
  },
  {
    icon: Compass,
    title: 'Дополнительное направление',
    text: 'Продукт может стать дополнительным источником дохода.',
  },
  {
    icon: Sparkles,
    title: 'Более тесный контакт',
    text: 'Обучение усиливает связь с самой вовлечённой частью аудитории — теми, кому действительно интересно твоё поле.',
  },
];

export default function WhyInteresting() {
  return (
    <section id="why" className="relative scroll-mt-20 bg-night-2 py-20 sm:py-28">
      <div aria-hidden="true" className="starfield pointer-events-none absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading kicker="Почему это может быть интересно" title="У тебя уже есть главное — экспертиза и доверие аудитории">
            Осталось проверить, какой продукт может быть востребован. Спрос проверяется
            исследованием на первом этапе.
          </SectionHeading>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.title} delay={i * 100}>
                <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:border-sky/40 hover:bg-white/[0.05]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky/10 transition-colors group-hover:bg-sky/20">
                    <Icon className="h-5 w-5 text-sky" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-medium leading-snug text-ink">{reason.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-soft">{reason.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={200}>
          <p className="mt-8 rounded-xl border border-gold/20 bg-gold/5 px-5 py-4 text-base leading-relaxed text-gold/90">
            Это не подходит каждому каналу. Прежде чем что-то создавать, я проверю спрос в твоём
            канале: что интересно аудитории, чему она хочет у тебя научиться и за что готова
            платить.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
