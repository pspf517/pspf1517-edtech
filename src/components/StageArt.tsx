import { useReducedMotion } from './ui';

interface StageArtProps {
  stage: number;
  active?: boolean;
  className?: string;
}

/** Космические иллюстрации пяти этапов — чистый CSS/SVG в палитре сайта. */
export default function StageArt({ stage, active = false, className = '' }: StageArtProps) {
  const reducedMotion = useReducedMotion();
  const anim = reducedMotion ? '' : 'animate-float-slow';
  const glow = active ? 'opacity-100' : 'opacity-70';

  return (
    <div aria-hidden="true" className={`relative h-36 w-full overflow-hidden rounded-2xl ${className}`}>
      {/* Общая туманность-подложка */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${glow}`}
        style={{
          background:
            stage % 2 === 0
              ? 'radial-gradient(circle at 70% 20%, rgba(167,139,250,0.22), transparent 60%)'
              : 'radial-gradient(circle at 30% 20%, rgba(125,211,252,0.2), transparent 60%)',
        }}
      />
      {stage === 1 && <ScanArt anim={anim} />}
      {stage === 2 && <SystemArt anim={anim} />}
      {stage === 3 && <LaunchArt anim={anim} />}
      {stage === 4 && <OrbitArt anim={anim} />}
      {stage === 5 && <StarArt anim={anim} />}
    </div>
  );
}

function ScanArt({ anim }: { anim: string }) {
  return (
    <div className={`absolute inset-0 ${anim}`}>
      {/* Планета */}
      <div className="planet absolute bottom-4 left-1/2 h-24 w-24 -translate-x-1/2 overflow-hidden">
        <div className="animate-scan h-1/4 w-full bg-gradient-to-b from-transparent via-sky/60 to-transparent" />
      </div>
      {/* Радиолокационные волны */}
      <svg viewBox="0 0 200 140" className="absolute inset-0 h-full w-full">
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx="100"
            cy="104"
            r={28 + i * 18}
            fill="none"
            stroke="#7DD3FC"
            strokeWidth="1"
            opacity={0.45 - i * 0.13}
          />
        ))}
        {/* Сигнальная точка */}
        <circle cx="152" cy="38" r="3" fill="#A78BFA" />
        <circle cx="152" cy="38" r="7" fill="none" stroke="#A78BFA" strokeWidth="1" opacity="0.5" />
        <line x1="100" y1="104" x2="152" y2="38" stroke="#A78BFA" strokeWidth="0.75" opacity="0.4" strokeDasharray="3 3" />
      </svg>
    </div>
  );
}

function SystemArt({ anim }: { anim: string }) {
  return (
    <div className={`absolute inset-0 ${anim}`}>
      <div className="planet absolute bottom-3 left-1/2 h-16 w-16 -translate-x-1/2" />
      <svg viewBox="0 0 200 140" className="absolute inset-0 h-full w-full">
        <ellipse cx="100" cy="98" rx="64" ry="20" fill="none" stroke="#7DD3FC" strokeWidth="1" opacity="0.5" />
        <ellipse cx="100" cy="98" rx="84" ry="30" fill="none" stroke="#A78BFA" strokeWidth="1" opacity="0.35" />
        <circle cx="164" cy="98" r="4" fill="#7DD3FC" />
        <circle cx="36" cy="86" r="3" fill="#A78BFA" />
        <circle cx="138" cy="80" r="2.5" fill="#C9D1E3" />
      </svg>
    </div>
  );
}

function LaunchArt({ anim }: { anim: string }) {
  return (
    <div className={`absolute inset-0 ${anim}`}>
      <svg viewBox="0 0 200 140" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="launchRing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7DD3FC" />
            <stop offset="100%" stopColor="#A78BFA" />
          </linearGradient>
          <radialGradient id="launchCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F4F6FF" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#7DD3FC" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Ядро — космический объект на старте */}
        <circle cx="100" cy="84" r="16" fill="url(#launchCore)" />
        <circle cx="100" cy="84" r="8" fill="#F4F6FF" opacity="0.95" />
        {/* Формирующееся энергетическое кольцо-ускоритель */}
        <ellipse cx="100" cy="84" rx="42" ry="14" fill="none" stroke="url(#launchRing)" strokeWidth="1.75" opacity="0.75" />
        <ellipse
          cx="100"
          cy="84"
          rx="56"
          ry="20"
          fill="none"
          stroke="#A78BFA"
          strokeWidth="1"
          opacity="0.4"
          strokeDasharray="10 6"
        />
        {/* Столб света — готовность к выходу на орбиту */}
        <line x1="100" y1="76" x2="100" y2="18" stroke="#7DD3FC" strokeWidth="1.25" opacity="0.5" />
        <circle cx="100" cy="14" r="3" fill="#7DD3FC" opacity="0.9" />
        {/* Собирающиеся частицы энергии */}
        <circle cx="58" cy="84" r="2.5" fill="#A78BFA">
          <animate attributeName="cx" values="58;100" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="cy" values="84;84" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <circle cx="142" cy="84" r="2" fill="#7DD3FC">
          <animate attributeName="cx" values="142;100" dur="2.9s" repeatCount="indefinite" />
        </circle>
        <circle cx="120" cy="102" r="1.75" fill="#C9D1E3">
          <animate attributeName="cy" values="102;84" dur="3.4s" repeatCount="indefinite" />
        </circle>
        {/* Фоновые звёзды */}
        <circle cx="40" cy="30" r="1.25" fill="#C9D1E3" opacity="0.7" />
        <circle cx="168" cy="40" r="1.5" fill="#7DD3FC" opacity="0.7" />
        <circle cx="150" cy="116" r="1" fill="#A78BFA" opacity="0.6" />
      </svg>
    </div>
  );
}

function OrbitArt({ anim }: { anim: string }) {
  return (
    <div className={`absolute inset-0 ${anim}`}>
      <div className="planet absolute bottom-5 left-1/2 h-20 w-20 -translate-x-1/2" />
      <svg viewBox="0 0 200 140" className="absolute inset-0 h-full w-full">
        <ellipse cx="100" cy="98" rx="72" ry="26" fill="none" stroke="#7DD3FC" strokeWidth="1.25" opacity="0.6" />
        {/* Движущийся объект */}
        <circle r="5" fill="#A78BFA">
          <animateMotion
            dur="6s"
            repeatCount="indefinite"
            path="M 28 98 A 72 26 0 1 0 172 98 A 72 26 0 1 0 28 98"
          />
        </circle>
        <circle cx="100" cy="72" r="2" fill="#7DD3FC" />
        <circle cx="160" cy="44" r="1.5" fill="#C9D1E3" />
      </svg>
    </div>
  );
}

function StarArt({ anim }: { anim: string }) {
  return (
    <div className={`absolute inset-0 ${anim}`}>
      <svg viewBox="0 0 200 140" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="starglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F4F6FF" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#7DD3FC" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="70" r="44" fill="url(#starglow)" />
        {/* Лучи */}
        {[0, 45, 90, 135].map((angle) => (
          <line
            key={angle}
            x1="100"
            y1="70"
            x2={100 + 52 * Math.cos((angle * Math.PI) / 180)}
            y2={70 + 52 * Math.sin((angle * Math.PI) / 180)}
            stroke="#F4F6FF"
            strokeWidth="0.75"
            opacity="0.4"
          />
        ))}
        <circle cx="100" cy="70" r="9" fill="#F4F6FF" />
        <circle cx="100" cy="70" r="15" fill="none" stroke="#7DD3FC" strokeWidth="1" opacity="0.6" />
        {/* Малые звёзды */}
        <circle cx="42" cy="36" r="1.5" fill="#C9D1E3" />
        <circle cx="160" cy="100" r="1.5" fill="#A78BFA" />
        <circle cx="148" cy="26" r="1" fill="#7DD3FC" />
        <circle cx="56" cy="112" r="1" fill="#7DD3FC" />
      </svg>
    </div>
  );
}
