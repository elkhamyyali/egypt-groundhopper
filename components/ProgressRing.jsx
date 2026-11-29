'use client';

export default function ProgressRing({ value, total, size = 78, stroke = 7 }) {
  const pct = total > 0 ? Math.min(1, value / total) : 0;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${value} of ${total} grounds visited`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#1d2a45" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#2ee66b"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${c * pct} ${c}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: 'stroke-dasharray 420ms ease' }}
      />
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#e9effc"
        fontSize={size * 0.27}
        fontWeight="700"
        fontFamily="inherit"
      >
        {value}
      </text>
    </svg>
  );
}
