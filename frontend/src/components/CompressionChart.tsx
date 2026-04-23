"use client";

import type { CDCTPoint } from "@/lib/types";
import { scoreColor } from "@/components/TrustGauge";

export function CompressionChart({ data }: { data: CDCTPoint[] }) {
  if (!data.length) return null;

  const w = 360, h = 160, pad = 40;
  const plotW = w - pad * 2, plotH = h - pad * 1.5;

  const points = data.map((d, i) => ({
    x: pad + (i / Math.max(data.length - 1, 1)) * plotW,
    sa: pad + plotH - (d.sa_score / 10) * plotH,
    cc: pad + plotH - (d.cc_score / 10) * plotH,
    saVal: d.sa_score,
    label: `${(d.compression_level * 100).toFixed(0)}%`,
  }));

  const saLine = points.map((p) => `${p.x},${p.sa}`).join(" ");
  const ccLine = points.map((p) => `${p.x},${p.cc}`).join(" ");

  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full max-w-sm">
        {[0, 2.5, 5, 7.5, 10].map((v) => {
          const y = pad + plotH - (v / 10) * plotH;
          return (
            <g key={v}>
              <line x1={pad} y1={y} x2={w - pad} y2={y} stroke="var(--border)" strokeWidth="0.5" />
              <text x={pad - 6} y={y + 3} textAnchor="end" fill="var(--text-dim)" fontSize="9">{v}</text>
            </g>
          );
        })}
        <polyline points={saLine} fill="none" stroke="var(--pass)" strokeWidth="2" strokeLinejoin="round" />
        {points.map((p, i) => (
          <circle key={`sa-${i}`} cx={p.x} cy={p.sa} r="3.5" fill={scoreColor(p.saVal * 10)} />
        ))}
        <polyline points={ccLine} fill="none" stroke="var(--text-dim)" strokeWidth="1" strokeDasharray="4 3" strokeLinejoin="round" />
        {points.map((p, i) => (
          <text key={`xl-${i}`} x={p.x} y={h - 6} textAnchor="middle" fill="var(--text-dim)" fontSize="9">{p.label}</text>
        ))}
      </svg>
      <div className="flex gap-4 mt-1 text-xs" style={{ color: "var(--text-dim)" }}>
        <span><span style={{ color: "var(--pass)" }}>●</span> Semantic Accuracy</span>
        <span><span style={{ color: "var(--text-dim)" }}>●</span> Constraint Compliance</span>
      </div>
    </div>
  );
}
