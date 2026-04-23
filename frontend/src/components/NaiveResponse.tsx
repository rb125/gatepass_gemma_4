"use client";

export function NaiveResponse({ question, response }: { question: string; response: string }) {
  return (
    <div>
      <p className="text-xs mb-2">
        <span style={{ color: "var(--white)" }}>Q: </span>
        <span style={{ color: "var(--text-dim)" }}>{question}</span>
      </p>
      <div
        className="rounded p-3 text-sm leading-relaxed whitespace-pre-wrap"
        style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
      >
        {response}
      </div>
      <p className="mt-2 text-xs" style={{ color: "var(--amber)" }}>
        ⚠ No verification — this is what a user sees without GATEPASS.
      </p>
    </div>
  );
}
