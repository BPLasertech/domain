const sparks = [
  [150, -62], [190, -38], [230, -84], [120, -96], [245, -20], [170, -130], [205, 6], [90, -58],
  [-120, -40], [-90, -76], [-160, -18], [-70, -30],
];

export default function LaserHead() {
  return (
    <svg viewBox="0 0 800 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="steel">
          <stop offset="0" stopColor="#2b2c2f" />
          <stop offset=".18" stopColor="#c9ccd0" />
          <stop offset=".34" stopColor="#6c6f74" />
          <stop offset=".55" stopColor="#f4f5f6" />
          <stop offset=".75" stopColor="#74777c" />
          <stop offset="1" stopColor="#1d1e20" />
        </linearGradient>
        <linearGradient id="sheet" x2="0" y2="1">
          <stop offset="0" stopColor="#55585d" />
          <stop offset="1" stopColor="#1b1c1f" />
        </linearGradient>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".12" stopColor="#ffd9a0" />
          <stop offset=".35" stopColor="#ff4a1c" stopOpacity=".7" />
          <stop offset="1" stopColor="#cc0010" stopOpacity="0" />
        </radialGradient>
      </defs>

      <path d="M0 470 800 400v240H0z" fill="url(#sheet)" />
      <g fill="#08090a" stroke="#8b8e93" strokeWidth="2">
        <path d="m250 500 90-34 70 26-92 38z" />
        <path d="m600 470 84-28 78 22-86 32z" />
        <path d="m420 590 104-42 92 32-106 46z" />
        <path d="m90 596 100-40 84 32-104 42z" />
      </g>

      <g fill="url(#steel)">
        <path d="M385 0h230v120H385z" />
        <path d="M400 126h200v64H400z" />
        <path d="M428 196h144v66l-18 14H446l-18-14z" />
        <path d="M460 282h80v44h-80z" />
        <path d="m466 332h68l-24 84h-20z" />
      </g>
      <g fill="#0c0d0e" opacity=".6">
        <path d="M385 100h230v5H385zM400 168h200v4H400zM460 304h80v4h-80z" />
      </g>

      <path d="M497 416h6v52h-6z" fill="#fff" />
      <circle className="glow" cx="500" cy="468" r="150" fill="url(#glow)" />
      <g className="sparks" stroke="#ffb066" strokeWidth="3" strokeLinecap="round">
        {sparks.map(([x, y]) => (
          <path key={`${x},${y}`} d={`M${500 + x * 0.45} ${468 + y * 0.45} ${500 + x} ${468 + y}`} />
        ))}
      </g>
    </svg>
  );
}
