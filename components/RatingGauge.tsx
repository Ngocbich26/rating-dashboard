"use client";

export default function RatingGauge({ value }: { value: number }) {
  const clamped = Math.min(5, Math.max(1, value || 1));
  const pct = (clamped - 1) / 4;
  const startAngle = -120;
  const endAngle = 120;
  const angle = startAngle + pct * (endAngle - startAngle);

  const radius = 46;
  const cx = 56;
  const cy = 56;

  const polarToCartesian = (deg: number) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  };

  const start = polarToCartesian(startAngle);
  const end = polarToCartesian(endAngle);
  const needleTip = polarToCartesian(angle);

  const largeArc = endAngle - startAngle > 180 ? 1 : 0;

  return (
    <svg viewBox="0 0 112 92" className="w-24 h-20 shrink-0" aria-hidden="true">
      <path
        d={`M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y}`}
        fill="none"
        stroke="#DCE1E6"
        strokeWidth="7"
        strokeLinecap="round"
      />
      {[1, 2, 3, 4, 5].map((n) => {
        const a = startAngle + ((n - 1) / 4) * (endAngle - startAngle);
        const outer = polarToCartesian(a);
        const rad = ((a - 90) * Math.PI) / 180;
        const inner = {
          x: cx + (radius - 10) * Math.cos(rad),
          y: cy + (radius - 10) * Math.sin(rad),
        };
        return (
          <line
            key={n}
            x1={inner.x}
            y1={inner.y}
            x2={outer.x}
            y2={outer.y}
            stroke="#C3CBD3"
            strokeWidth="1.5"
          />
        );
      })}
      <path
        d={`M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 1 ${needleTip.x} ${needleTip.y}`}
        fill="none"
        stroke="#E8A33D"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx={cx} cy={cy} r="3.5" fill="#1E3A5F" />
      <line
        x1={cx}
        y1={cy}
        x2={needleTip.x}
        y2={needleTip.y}
        stroke="#1E3A5F"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
