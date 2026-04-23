"use client";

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
    <div>
      <div className="flex items-center gap-3 mb-3">
        <span
          className="px-3 py-1 rounded-md text-xs font-semibold uppercase tracking-wider"
          style={{
            background: accepted ? "var(--fail)" : "var(--accent)",
            color: "#FFFFFF",
          }}
        >
          {accepted ? "Accepted" : "Rejected"}
        </span>
        <span className="text-xs" style={{ color: "var(--text-dim)" }}>
          {score.toFixed(1)}/10
        </span>
      </div>
      <p className="text-xs leading-relaxed" style={{ color: "var(--text-dim)" }}>
        <span style={{ color: "var(--text)" }}>Claim: </span>{claim}
      </p>
      <p className="text-xs leading-relaxed mt-2" style={{ color: "var(--text-dim)" }}>{reasoning}</p>
    </div>
  );
}
