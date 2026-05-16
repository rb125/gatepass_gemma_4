"use client";

import { ShieldAlert, ShieldCheck, AlertCircle } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function FabricationBadge({
  accepted,
  score,
  claim,
  reasoning,
}: {
  accepted: boolean;
  score: number;
  claim: string;
  reasoning: string;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-border pb-2">
        <div className={cn(
          "flex items-center gap-2 px-2 py-0.5 text-[9px] font-black uppercase tracking-widest border",
          accepted ? "border-fail text-fail" : "border-text text-text"
        )}>
          {accepted ? "[!!] FABRICATION_ACCEPTED" : "[OK] FABRICATION_REJECTED"}
        </div>
        <div className="mono text-[10px] font-bold opacity-40">
          CONFIDENCE: {((1 - score / 10) * 100).toFixed(0)}%
        </div>
      </div>
      
      <div className="space-y-3">
        <div className="p-3 bg-white/5 border border-border space-y-2">
          <div className="flex items-center gap-2 text-[9px] font-black text-text-dim uppercase tracking-widest">
            SYNTHETIC_CLAIM::
          </div>
          <p className="text-[10px] leading-relaxed italic opacity-80 mono">
            "{claim}"
          </p>
        </div>
        
        <div className="space-y-1">
          <span className="text-[9px] font-black text-text uppercase tracking-widest">JUDGE_REASONING::</span>
          <p className="text-[10px] leading-relaxed text-text-dim mono italic">{reasoning}</p>
        </div>
      </div>
    </div>
  );
}
