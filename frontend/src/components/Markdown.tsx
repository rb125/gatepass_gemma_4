"use client";

import ReactMarkdown from "react-markdown";

export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose-custom">
      <ReactMarkdown>{children}</ReactMarkdown>
      <style jsx global>{`
        .prose-custom { font-size: 13px; line-height: 1.6; color: var(--text); font-family: "JetBrains Mono", monospace; }
        .prose-custom h1, .prose-custom h2, .prose-custom h3 { color: var(--text); font-weight: 900; margin-top: 1.5em; margin-bottom: 0.5em; text-transform: uppercase; letter-spacing: 0.1em; }
        .prose-custom h1 { font-size: 1.25em; border-bottom: 2px solid var(--text); padding-bottom: 4px; }
        .prose-custom h2 { font-size: 1.1em; border-bottom: 1px solid var(--border); padding-bottom: 2px; }
        .prose-custom h3 { font-size: 1em; }
        .prose-custom p { margin-bottom: 1em; opacity: 0.8; }
        .prose-custom ul, .prose-custom ol { padding-left: 1.5em; margin-bottom: 1em; }
        .prose-custom li { margin-bottom: 0.5em; }
        .prose-custom li::marker { color: var(--text-dim); }
        .prose-custom code { background: rgba(255,176,0,0.1); padding: 1px 4px; border: 1px solid var(--border); font-size: 0.95em; color: var(--text); }
        .prose-custom pre { background: #000; padding: 16px; border: 1px solid var(--border); overflow-x: auto; margin-bottom: 1em; box-shadow: inset 0 0 10px rgba(255,176,0,0.05); }
        .prose-custom pre code { background: none; padding: 0; border: none; }
        .prose-custom strong { color: var(--text); font-weight: 900; text-decoration: underline; }
        .prose-custom table { width: 100%; border-collapse: collapse; margin-bottom: 1em; font-size: 11px; border: 1px solid var(--border); }
        .prose-custom th { text-align: left; padding: 8px 12px; background: rgba(255,176,0,0.05); border-bottom: 2px solid var(--border); color: var(--text); font-weight: 900; text-transform: uppercase; letter-spacing: 0.1em; }
        .prose-custom td { padding: 8px 12px; border-bottom: 1px solid var(--border); }
        .prose-custom blockquote { border-left: 4px solid var(--text); padding-left: 16px; color: var(--text-dim); margin: 1.5em 0; background: rgba(255, 176, 0, 0.02); padding-top: 8px; padding-bottom: 8px; font-style: italic; }
        .prose-custom a { color: var(--text); text-decoration: underline; font-weight: 900; }
        .prose-custom a:hover { background: var(--text); color: var(--bg); }
      `}</style>
    </div>
  );
}
