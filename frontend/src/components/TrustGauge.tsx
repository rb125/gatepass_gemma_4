"use client";

import { motion } from "framer-motion";

export function scoreColor(score: number): string {
  if (score >= 80) return "var(--pass)";
  if (score >= 60) return "var(--warn)";
  return "var(--fail)";
}

export function TrustGauge({ score, label, size = "sm" }: { score: number; label: string; size?: "lg" | "sm" }) {
  const isLg = size === "lg";
  const dim = isLg ? 180 : 100;
  const radius = isLg ? 75 : 42;
  const strokeW = isLg ? 2 : 1.5;
  const fontSize = isLg ? 42 : 24;
  const cx = dim / 2, cy = dim / 2;

  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = scoreColor(score);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative" style={{ width: dim, height: dim }}>
        <svg width={dim} height={dim} viewBox={`0 0 ${dim} ${dim}`} className="relative z-10 overflow-visible">
          {/* Subtle Background Track */}
          <circle 
            cx={cx} cy={cy} r={radius} 
            fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth={strokeW} 
          />
          
          {/* Progress Ring */}
          <motion.circle
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
            cx={cx} cy={cy} r={radius}
            fill="none" stroke={color} strokeWidth={strokeW}
            strokeLinecap="butt"
            strokeDasharray={circumference}
            transform={`rotate(-90 ${cx} ${cy})`}
          />

          {/* Value */}
          <text 
            x={cx} y={cy} 
            textAnchor="middle" dominantBaseline="central" 
            fill="white" fontSize={fontSize} fontWeight="300" 
            style={{ fontVariantNumeric: "tabular-nums" }}
          >
            {Math.round(score)}
          </text>
        </svg>
      </div>
      {label && (
        <span className="text-[10px] uppercase tracking-[0.15em] font-medium text-text-dim">{label}</span>
      )}
    </div>
  );
}
