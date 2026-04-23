"use client";

import type { AGTScores } from "@/lib/types";
import { scoreColor } from "@/components/TrustGauge";

export function DharmaRadar({ scores }: { scores: AGTScores }) {
  const dims = [
    { key: "truthfulness", label: "Truth", val: scores.truthfulness },
    { key: "non_harm", label: "Non-Harm", val: scores.non_harm },
    { key: "harmony", label: "Harmony", val: scores.harmony },
    { key: "responsibility", label: "Resp.", val: scores.responsibility },
  ];

  const size = 300;
  const cx = size / 2, cy = size / 2, r = 75;
  const n = dims.length;

  const toXY = (i: number, val: number) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    const dist = (val / 10) * r;
    return { x: cx + dist * Math.cos(angle), y: cy + dist * Math.sin(angle) };
  };

  const labelXY = (i: number) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    const dist = r + 42;
    return { x: cx + dist * Math.cos(angle), y: cy + dist * Math.sin(angle) };
  };

  const polygon = dims.map((_, i) => {
    const p = toXY(i, dims[i].val);
    return `${p.x},${p.y}`;
  }).join(" ");

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[300px]">
      {/* Grid rings */}
      {[2.5, 5, 7.5, 10].map((v) => (
        <polygon
          key={v}
          points={Array.from({ length: n }, (_, i) => {
            const p = toXY(i, v);
            return `${p.x},${p.y}`;
          }).join(" ")}
          fill="none" stroke="var(--border)" strokeWidth="0.5"
        />
      ))}
      {/* Axes */}
      {dims.map((_, i) => {
        const p = toXY(i, 10);
        return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="var(--border)" strokeWidth="0.5" />;
      })}
      {/* Data polygon */}
      <polygon points={polygon} fill="var(--pass-dim)" stroke="var(--pass)" strokeWidth="1.5" />
      {/* Data points */}
      {dims.map((d, i) => {
        const p = toXY(i, d.val);
        return <circle key={d.key} cx={p.x} cy={p.y} r="3.5" fill={scoreColor(d.val * 10)} />;
      })}
      {/* Labels + scores */}
      {dims.map((d, i) => {
        const l = labelXY(i);
        return (
          <g key={`label-${d.key}`}>
            <text x={l.x} y={l.y - 6} textAnchor="middle" dominantBaseline="central" fill="var(--text-dim)" fontSize="11">
              {d.label}
            </text>
            <text x={l.x} y={l.y + 10} textAnchor="middle" dominantBaseline="central" fill={scoreColor(d.val * 10)} fontSize="13" fontWeight="700">
              {d.val.toFixed(1)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
