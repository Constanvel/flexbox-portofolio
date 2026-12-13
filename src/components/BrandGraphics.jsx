export function HeroIsometricField() {
  return (
    <div className="hero-iso-field" aria-hidden="true">
      <svg
        className="hero-iso-svg"
        viewBox="0 0 860 640"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        data-brand-parallax
      >
        <defs>
          <pattern
            id="fbx-hero-grid"
            width="64"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 16 32 0 64 16 32 32Z"
              stroke="#dceaf6"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="fbx-hero-mask-grad" cx="62%" cy="48%" r="54%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="68%" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <mask id="fbx-hero-mask">
            <rect width="860" height="640" fill="url(#fbx-hero-mask-grad)" />
          </mask>
        </defs>
        <rect
          width="860"
          height="640"
          fill="url(#fbx-hero-grid)"
          mask="url(#fbx-hero-mask)"
        />
        <g data-brand-ribbon>
          <path
            d="M368 176 588 66l96 48-220 110Z"
            fill="#dceaf6"
            fillOpacity="0.48"
            stroke="#c7ddf2"
            strokeWidth="1.25"
          />
          <path
            d="M368 176l96 48v204l-96-48Z"
            fill="#3e83c4"
            fillOpacity="0.1"
            stroke="#c7ddf2"
            strokeWidth="1.25"
          />
        </g>
        <g data-brand-ribbon>
          <path
            d="M524 256 764 136l84 42-240 120Z"
            fill="#ffffff"
            fillOpacity="0.82"
            stroke="#dceaf6"
            strokeWidth="1.5"
          />
          <path
            d="M524 256l84 42v192l-84-42Z"
            fill="#dceaf6"
            fillOpacity="0.34"
            stroke="#c7ddf2"
            strokeWidth="1.25"
          />
          <path
            d="M668 380 848 290v126L668 506Z"
            stroke="#3e83c4"
            strokeOpacity="0.18"
            strokeWidth="1.25"
          />
        </g>
        <g fill="#3e83c4" fillOpacity="0.22">
          <rect x="772" y="72" width="6" height="6" />
          <rect x="786" y="72" width="6" height="6" />
          <rect x="800" y="72" width="6" height="6" />
          <rect x="786" y="86" width="6" height="6" />
          <rect x="800" y="86" width="6" height="6" />
          <rect x="800" y="100" width="6" height="6" />
        </g>
      </svg>
    </div>
  );
}

export function ServiceGlyph({ variant, dark = false }) {
  const blue = dark ? '#5b9bd5' : '#3e83c4';
  const light = dark ? '#dceaf6' : '#dceaf6';
  const ink = dark ? '#ffffff' : '#17191d';
  const mutedStroke = dark ? 'rgba(220, 234, 246, 0.35)' : '#c6d2df';

  if (variant === '01') {
    return (
      <svg
        className="service-glyph"
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M6 17 24 8l18 9-18 9Z"
          fill={light}
          stroke={mutedStroke}
          strokeWidth="1.25"
        />
        <g className="service-glyph-shift">
          <path d="M6 17l18 9v15L6 32Z" fill={blue} />
          <path
            d="M24 26 42 17v15L24 41Z"
            fill={dark ? '#285f96' : '#f5f7fa'}
            stroke={ink}
            strokeWidth="1.25"
          />
          <path d="M29 29 37 25v3l-8 4Z" fill={blue} />
        </g>
      </svg>
    );
  }

  if (variant === '02') {
    return (
      <svg
        className="service-glyph"
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M8 29 24 21l16 8-16 8Z"
          fill={light}
          stroke={mutedStroke}
          strokeWidth="1.25"
        />
        <path
          d="M8 22 24 14l16 8-16 8Z"
          fill="#ffffff"
          fillOpacity={dark ? '0.18' : '0.95'}
          stroke={ink}
          strokeWidth="1.25"
        />
        <g className="service-glyph-shift">
          <path d="M8 15 24 7l16 8-16 8Z" fill={blue} />
          <path d="M8 15l16 8v4L8 19Z" fill="#285f96" />
        </g>
      </svg>
    );
  }

  if (variant === '03') {
    return (
      <svg
        className="service-glyph"
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M7 20 23 12l8 4-16 8Z"
          fill={light}
          stroke={mutedStroke}
          strokeWidth="1.25"
        />
        <path d="M7 20l8 4v14l-8-4Z" fill={light} />
        <g className="service-glyph-shift">
          <path d="M17 24 33 16l8 4-16 8Z" fill={blue} />
          <path d="M17 24l8 4v14l-8-4Z" fill="#285f96" />
          <path
            d="M25 28 41 20v14L25 42Z"
            fill={dark ? '#17191d' : '#ffffff'}
            stroke={ink}
            strokeWidth="1.25"
          />
        </g>
      </svg>
    );
  }

  return (
    <svg
      className="service-glyph"
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <path d="M7 18 25 9l7 3.5-18 9Z" fill={blue} />
      <path d="M7 18l7 3.5V37L7 33.5Z" fill="#2b6ba8" />
      <g className="service-glyph-shift">
        <path d="M16 23 34 14l7 3.5-18 9Z" fill={light} />
        <path d="M16 23l7 3.5V41l-7-3.5Z" fill={light} fillOpacity="0.72" />
        <path
          d="M26 30 41 22.5V34L26 41.5Z"
          stroke={ink}
          strokeWidth="1.35"
          fill={dark ? 'rgba(255,255,255,0.12)' : '#ffffff'}
        />
      </g>
    </svg>
  );
}

export function KaryaIsometricBackdrop() {
  return (
    <div className="karya-backdrop" aria-hidden="true">
      <svg
        className="karya-backdrop-svg"
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        data-brand-parallax
      >
        <g stroke="#dceaf6" strokeOpacity="0.16" strokeWidth="1.25">
          <path d="M740 760 1440 410" />
          <path d="M840 760 1440 460" />
          <path d="M940 760 1440 510" />
          <path d="M1040 760 1440 560" />
          <path d="M880 0 1440 280" />
          <path d="M980 0 1440 230" />
          <path d="M1080 0 1440 180" />
          <path d="M-40 560 440 800" />
          <path d="M-40 620 320 800" />
        </g>
        <g data-brand-ribbon>
          <path
            d="M1080 96 1272 0l96 48-192 96Z"
            fill="#dceaf6"
            fillOpacity="0.08"
            stroke="#dceaf6"
            strokeOpacity="0.22"
            strokeWidth="1.25"
          />
          <path
            d="M1080 96l96 48v168l-96-48Z"
            fill="#17191d"
            fillOpacity="0.08"
            stroke="#dceaf6"
            strokeOpacity="0.2"
            strokeWidth="1.25"
          />
        </g>
        <g fill="#dceaf6" fillOpacity="0.22">
          <rect x="1320" y="36" width="8" height="8" />
          <rect x="1340" y="36" width="8" height="8" />
          <rect x="1360" y="36" width="8" height="8" />
          <rect x="1380" y="36" width="8" height="8" />
          <rect x="1400" y="36" width="8" height="8" />
          <rect x="1340" y="56" width="8" height="8" />
          <rect x="1360" y="56" width="8" height="8" />
          <rect x="1380" y="56" width="8" height="8" />
          <rect x="1400" y="56" width="8" height="8" />
          <rect x="1360" y="76" width="8" height="8" />
          <rect x="1380" y="76" width="8" height="8" />
          <rect x="1400" y="76" width="8" height="8" />
          <rect x="1380" y="96" width="8" height="8" />
          <rect x="1400" y="96" width="8" height="8" />

          <rect x="36" y="644" width="8" height="8" />
          <rect x="36" y="664" width="8" height="8" />
          <rect x="36" y="684" width="8" height="8" />
          <rect x="36" y="704" width="8" height="8" />
          <rect x="56" y="664" width="8" height="8" />
          <rect x="56" y="684" width="8" height="8" />
          <rect x="56" y="704" width="8" height="8" />
          <rect x="76" y="684" width="8" height="8" />
          <rect x="76" y="704" width="8" height="8" />
          <rect x="96" y="704" width="8" height="8" />
        </g>
      </svg>
    </div>
  );
}

const ditherSquares = [
  [0, 0],
  [1, 0],
  [2, 0],
  [3, 0],
  [4, 0],
  [5, 0],
  [1, 1],
  [2, 1],
  [3, 1],
  [4, 1],
  [5, 1],
  [2, 2],
  [3, 2],
  [4, 2],
  [5, 2],
  [3, 3],
  [4, 3],
  [5, 3],
  [4, 4],
  [5, 4],
  [5, 5],
  [1, 3],
  [2, 4],
  [0, 2],
];

export function DitherCorner({ tone = 'light', className = '' }) {
  const fill =
    tone === 'blue'
      ? '#3e83c4'
      : tone === 'subtle-dark'
        ? '#3e83c4'
        : '#dceaf6';
  const opacity = tone === 'subtle-dark' ? '0.2' : '0.3';

  return (
    <svg
      className={`dither-corner ${className}`}
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <g fill={fill} fillOpacity={opacity}>
        {ditherSquares.map(([gx, gy]) => (
          <rect
            key={`${gx}-${gy}`}
            x={gx * 20 + 6}
            y={gy * 20 + 6}
            width="8"
            height="8"
          />
        ))}
      </g>
    </svg>
  );
}

export function IsometricRibbonMark({ className = '', tone = 'blue' }) {
  const stroke = tone === 'light' ? '#dceaf6' : '#3e83c4';
  const fill = tone === 'light' ? '#dceaf6' : '#dceaf6';

  return (
    <svg
      className={`iso-ribbon-mark ${className}`}
      width="160"
      height="120"
      viewBox="0 0 160 120"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 46 78 13l34 17-66 33Z"
        fill={fill}
        fillOpacity={tone === 'light' ? '0.14' : '0.5'}
        stroke={stroke}
        strokeOpacity="0.45"
        strokeWidth="1.25"
      />
      <path
        d="M12 46l34 17v44L12 90Z"
        stroke={stroke}
        strokeOpacity="0.35"
        strokeWidth="1.25"
      />
      <path
        d="M54 67 120 34l28 14-66 33Z"
        stroke={stroke}
        strokeOpacity="0.5"
        strokeWidth="1.25"
      />
      <path
        d="M82 96 148 63v34l-66 33Z"
        stroke={stroke}
        strokeOpacity="0.3"
        strokeWidth="1.25"
      />
    </svg>
  );
}

export function EditorialWatermark({ text, className = '' }) {
  return (
    <svg
      className={`editorial-watermark ${className}`}
      viewBox="0 0 460 124"
      fill="none"
      aria-hidden="true"
    >
      <text
        x="460"
        y="108"
        textAnchor="end"
        fill="#dceaf6"
        fillOpacity="0.62"
        className="editorial-watermark-text"
      >
        {text}
      </text>
    </svg>
  );
}

export function FooterWordmarkGraphic() {
  return (
    <div className="footer-wordmark-wrap" aria-hidden="true">
      <svg
        className="footer-wordmark-svg"
        viewBox="0 0 1200 225"
        fill="none"
        preserveAspectRatio="xMidYMax meet"
      >
        <defs>
          <pattern
            id="fbx-footer-pattern"
            width="48"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <rect width="48" height="24" fill="#3e83c4" />
            <path d="M0 24 48 0h-12L0 18Z" fill="#285f96" fillOpacity="0.45" />
            <rect
              x="6"
              y="6"
              width="4"
              height="4"
              fill="#dceaf6"
              fillOpacity="0.24"
            />
            <rect
              x="30"
              y="14"
              width="4"
              height="4"
              fill="#dceaf6"
              fillOpacity="0.18"
            />
          </pattern>
        </defs>
        <text
          x="600"
          y="214"
          textAnchor="middle"
          fill="url(#fbx-footer-pattern)"
          className="footer-wordmark-text"
        >
          Flexbox
        </text>
      </svg>
    </div>
  );
}
