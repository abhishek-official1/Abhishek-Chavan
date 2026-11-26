export function StaticHelix() {
  return (
    <svg
      className="h-full w-full"
      viewBox="0 0 520 520"
      role="img"
      aria-label="Stylized DNA double helix"
    >
      <defs>
        <linearGradient id="helix-a" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#69e2c4" />
          <stop offset="1" stopColor="#73c5ff" />
        </linearGradient>
        <linearGradient id="helix-b" x1="1" x2="0" y1="0" y2="1">
          <stop stopColor="#b8a5ff" />
          <stop offset="1" stopColor="#73c5ff" />
        </linearGradient>
        <filter id="helix-glow">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g fill="none" strokeLinecap="round" filter="url(#helix-glow)" opacity="0.9">
        <path d="M165 55C410 145 105 215 355 300S115 420 360 475" stroke="url(#helix-a)" strokeWidth="7" />
        <path d="M355 55C110 145 415 215 165 300S405 420 160 475" stroke="url(#helix-b)" strokeWidth="7" />
        {[
          [183, 79, 336, 79],
          [145, 126, 375, 126],
          [170, 176, 350, 176],
          [231, 226, 289, 226],
          [195, 278, 325, 278],
          [153, 328, 367, 328],
          [164, 380, 356, 380],
          [213, 430, 307, 430],
        ].map(([x1, y1, x2, y2]) => (
          <path
            key={`${y1}`}
            d={`M${x1} ${y1}L${x2} ${y2}`}
            stroke="#87b9c4"
            strokeWidth="3"
            opacity="0.62"
          />
        ))}
      </g>
    </svg>
  );
}
