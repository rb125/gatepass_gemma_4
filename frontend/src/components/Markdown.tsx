"use client";

import ReactMarkdown from "react-markdown";

export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose-custom">
      <ReactMarkdown>{children}</ReactMarkdown>
      <style jsx global>{`
        .prose-custom { font-size: 14px; line-height: 1.7; color: var(--text); }
        .prose-custom h1, .prose-custom h2, .prose-custom h3 { color: var(--text); font-weight: 600; margin-top: 1em; margin-bottom: 0.5em; }
        .prose-custom h1 { font-size: 1.25em; }
        .prose-custom h2 { font-size: 1.1em; }
        .prose-custom h3 { font-size: 1em; }
        .prose-custom p { margin-bottom: 0.75em; }
        .prose-custom ul, .prose-custom ol { padding-left: 1.5em; margin-bottom: 0.75em; }
        .prose-custom li { margin-bottom: 0.25em; }
        .prose-custom code { background: var(--bg); padding: 2px 6px; border-radius: 4px; font-size: 0.9em; font-family: "JetBrains Mono", monospace; }
        .prose-custom pre { background: var(--bg); padding: 12px; border-radius: 6px; overflow-x: auto; margin-bottom: 0.75em; }
        .prose-custom pre code { background: none; padding: 0; }
        .prose-custom strong { color: var(--text); font-weight: 600; }
        .prose-custom table { width: 100%; border-collapse: collapse; margin-bottom: 0.75em; font-size: 13px; }
        .prose-custom th { text-align: left; padding: 6px 10px; border-bottom: 1px solid var(--border); color: var(--text-dim); font-weight: 500; }
        .prose-custom td { padding: 6px 10px; border-bottom: 1px solid var(--border); }
        .prose-custom blockquote { border-left: 3px solid var(--accent); padding-left: 12px; color: var(--text-dim); margin: 0.75em 0; }
        .prose-custom a { color: var(--accent); text-decoration: underline; }
      `}</style>
    </div>
  );
}
