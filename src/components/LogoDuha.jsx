export function LogoDuha({ size = 'md' }) {
  const dimensions = size === 'sm' ? 'w-11 h-11' : 'w-12 h-12';

  return (
    <div
      className={`${dimensions} rounded-full border border-duha-dourado/50 bg-duha-chocolate/50 flex items-center justify-center shrink-0 overflow-hidden shadow-inner`}
    >
      <svg
        viewBox="0 0 100 85"
        className="w-9 h-9 text-duha-dourado"
        fill="none"
        xmlns="http://w3.org"
        role="img"
        aria-label="Emblema Café Duha"
      >
        <defs>
          {/* Máscara para esconder o sol abaixo da linha das montanhas */}
          <clipPath id="duha-horizon-clip">
            <rect x="0" y="0" width="100" height="58" />
          </clipPath>
        </defs>

        {/* Grupo do Sol + Raios nascendo em loop */}
        <g clipPath="url(#duha-horizon-clip)">
          {/* Raios do Sol */}
          <g
            className="animate-duha-rays"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <line x1="50" y1="14" x2="50" y2="23" />
            <line x1="35" y1="17" x2="39" y2="25" />
            <line x1="65" y1="17" x2="61" y2="25" />
            <line x1="22" y1="26" x2="29" y2="32" />
            <line x1="78" y1="26" x2="71" y2="32" />
            <line x1="14" y1="39" x2="22" y2="42" />
            <line x1="86" y1="39" x2="78" y2="42" />
          </g>

          {/* Arco do Sol Nascente */}
          <circle
            cx="50"
            cy="55"
            r="19"
            stroke="currentColor"
            strokeWidth="2.8"
            className="animate-duha-sun"
          />
        </g>

        {/* Montanhas em camadas (iguais às da embalagem) */}
        <path
          d="M12 60 Q 34 45, 58 59"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M36 62 Q 62 47, 88 61"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Três Grãos de Café estilizados à direita */}
        <g fill="currentColor">
          <ellipse cx="76" cy="48" rx="4.2" ry="2.7" transform="rotate(-25 76 48)" />
          <ellipse cx="84" cy="52" rx="4.2" ry="2.7" transform="rotate(15 84 52)" />
          <ellipse cx="77" cy="56" rx="4.2" ry="2.7" transform="rotate(35 77 56)" />
        </g>
      </svg>
    </div>
  );
}
