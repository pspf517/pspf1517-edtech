# Project memory

## Product intent & audience

- Interactive single-page offer website for Telegram channel authors (Russian-speaking, «автор»), built on Vite + React.
- Goal: engage authors, show monetization potential of their expertise via Telegram channels, drive them to a Telegram discussion (https://t.me/pspf1517 — the only external contact link, used in header, hero, and footer/final CTA; must never be removed or changed).
- Service includes a 5-stage process route («от первого сигнала до новой звезды») and a self-service calculator («Исследование галактики возможностей») where the author enters their own numbers and sees three scenarios (Осторожный / Умеренный / Оптимистичный).
- «Marina» is the process organizer; roles split shown in «Кто за что отвечает?» block — this block is approved and frozen (no changes).
- All calculations run client-side only; no server, database, or data transmission.

## Brand personality & voice

- Space/cosmos metaphor: Moon, orbits, planets, scanning a galaxy, «сигнал → новая звезда».
- Honest, transparent tone: visible assumptions, explicit disclaimers that calculations are not promises or forecasts. Percentages must always state their base (e.g. «7% от заинтересовавшихся»), never bare numbers.
- Russian-language copy; exact user-provided phrasings are authoritative (many stage/card texts approved verbatim).

## Visual design & UX direction

- Typography: Unbounded (display) + Manrope (body). Palette: dark background with blue and lilac accents.
- Aesthetic: glowing lines, nebula backdrops, accent-colored numbers; volumetric modern 3D-style cosmic illustrations (no flat icons/childish graphics; no plain rockets that break style).
- Section flow: hero → «Почему это может быть интересно?» → interactive 5-stage constellation route → roles split → calculator with planet-scanning animation → potential block («Какой потенциал может быть у твоего канала?», orbit cards «Малая/Средняя/Большая орбита») → FAQ → final CTA.
- Card/copy style: compact, no detailed arithmetic breakdowns or formula strings — only labeled percentages, counts, and final conditional revenue.

## Decisions, constraints & rationale

- No personal case studies: no photos of Marina or others, no endorsements, no PDF downloads — only illustrative assumption-based calculations.
- Stage 3 illustration replaced with an energy-portal/ring image matching the cosmic 3D style; other stage illustrations approved as-is.
- Demand framing (approved copy): after «У тебя уже есть главное — экспертиза и доверие аудитории» follows «Осталось проверить, какой продукт может быть востребован. Спрос проверяется исследованием на первом этапе».
- Calculator results cards: compact only — scenario name, interest % and count, buyer % and count, conditional revenue, product price.
- Potential orbit cards: source metrics (user-approved) — Малая орбита: 1 000 подписчиков / 150 просмотров; Средняя: 15 000 / 500; Большая: 30 000 / 1 000. Existing conversion formulas preserved; dependent numbers derived from these sources; buyers floored.
- Price logic (updated): price from calculator's «Предполагаемая стоимость продукта» field feeds revenue in all three orbit cards live. If the field is empty, fallback price of 15 000 ₽ is applied automatically — cards must never show empty/missing revenue. Revenue caption distinguishes source: «цена из калькулятора» vs «условная цена 15 000 ₽» so the fallback isn't read as a recommendation. 15 000 ₽ is a fallback default only, not a fixed price; entering a price recalculates all three cards instantly.
- Potential block intro text (approved, with line breaks): «Три условных канала каждого размера, одна и та же логика: просмотры → заинтересовались → купили → условная выручка. Выбери сценарий — он подсветится во всех трёх карточках. Расчёт ведётся по цене с калькулятора».
- Point edits only: overall structure, design, palette, animations, and existing functionality must not be redone; publication requires explicit user confirmation each time.
- Stack constraints from `.bolt/prompt` (JSX, Tailwind, lucide-react, `@/` alias) apply.

## Open questions & assumptions

- Concept/mockup stage; awaiting final desktop/mobile review approval from user before any publication (user must self-verify preview — no live screen access).
- Fallback block title «Во что может вырасти твоя экспертность» may still be adjusted by user.
- Scenario assumption percentages elsewhere (e.g. calculator presets) remain illustrative and user-adjustable.