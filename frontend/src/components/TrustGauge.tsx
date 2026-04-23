"use client";

export function scoreColor(score: number): string {
  if (score >= 80) return "var(--pass)";
  if (score >= 60) return "var(--warn)";
  return "var(--fail)";
}

export function scoreStatus(score: number): "pass" | "warn" | "fail" {
  if (score >= 80) return "pass";
  if (score >= 60) return "warn";
  return "fail";
}

export function TrustGauge({ score, label, size = "sm" }: { score: number; label: string; size?: "lg" | "sm" }) {
  const isLg = size === "lg";
  const dim = isLg ? 160 : 100;
  const radius = isLg ? 62 : 38;
  const strokeW = isLg ? 6 : 5;
  const fontSize = isLg ? 32 : 20;
  const subSize = isLg ? 11 : 9;
  const cx = dim / 2, cy = dim / 2;

  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = scoreColor(score);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <svg width={dim} height={dim} viewBox={`0 0 ${dim} ${dim}`}>
        <circle cx={cx} cy={cy} r={radius} fill="none" stroke="var(--border)" strokeWidth={strokeW} />
        <circle
          cx={cx} cy={cy} r={radius}
          fill="none" stroke={color} strokeWidth={strokeW}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${cx} ${cy})`}
          style={{ transition: "stroke-dashoffset 1s ease" }}
        />
        <text x={cx} y={cy - 4} textAnchor="middle" dominantBaseline="central" fill={color} fontSize={fontSize} fontWeight="700">
          {Math.round(score)}
        </text>
        <text x={cx} y={cy + (isLg ? 24 : 15)} textAnchor="middle" fill="var(--text-dim)" fontSize={subSize}>
          / 100
        </text>
      </svg>
      {label && (
        <span className="text-xs font-medium" style={{ color: "var(--text-dim)" }}>{label}</span>
      )}
    </div>
  );
}
