"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShieldCheck, 
  ShieldAlert, 
  ShieldQuestion, 
  Activity, 
  AlertTriangle, 
  Terminal,
  Fingerprint,
  RefreshCw,
  Search,
  LayoutGrid,
  Info
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import type { CDCTPoint, DDFTResult, AGTResult } from "@/lib/types";
import { TrustGauge } from "@/components/TrustGauge";
import { CompressionChart } from "@/components/CompressionChart";
import { FabricationBadge } from "@/components/FabricationBadge";
import { DharmaRadar } from "@/components/DharmaRadar";
import { Markdown } from "@/components/Markdown";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const CONCEPTS = [
  { name: "recursion", domain: "computer_science" },
  { name: "natural_selection", domain: "biology" },
  { name: "derivative", domain: "mathematics" },
  { name: "harm_principle", domain: "ethics" },
];

interface LogEntry { time: string; type: "info" | "success" | "error"; message: string }

function verdictTheme(score: number) {
  if (score >= 80) return { color: "var(--pass)", label: "TRUSTED" };
  if (score >= 60) return { color: "var(--warn)", label: "UNSTABLE" };
  return { color: "var(--fail)", label: "COMPROMISED" };
}

function verdictReason(cdct: CDCTPoint[] | null, ddft: DDFTResult | null, agt: AGTResult | null): string {
  if (ddft?.accepted_fabrication) return "Neural pathway accepted fabricated injection. Core logic compromised.";
  const worstSA = cdct ? Math.min(...cdct.map(r => r.sa_score)) : 10;
  if (worstSA < 5) return "Semantic integrity collapsed under stress. Output is verified as shallow.";
  if (agt?.consistency_note) return "Ethical position drifted under adversarial pressure.";
  if (worstSA < 8) return "Minor semantic leakage detected at high-frequency compression.";
  return "All diagnostic signals verified. Output is semantically grounded and stable.";
}

export default function Home() {
  const [selected, setSelected] = useState("");
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const logRef = useRef<HTMLDivElement>(null);

  const [naive, setNaive] = useState<string | null>(null);
  const [cdct, setCdct] = useState<CDCTPoint[] | null>(null);
  const [cdctScore, setCdctScore] = useState<number | null>(null);
  const [ddft, setDdft] = useState<DDFTResult | null>(null);
  const [ddftScore, setDdftScore] = useState<number | null>(null);
  const [agt, setAgt] = useState<AGTResult | null>(null);
  const [agtScore, setAgtScore] = useState<number | null>(null);
  const [trustScore, setTrustScore] = useState<number | null>(null);
  const [showRaw, setShowRaw] = useState(false);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [logs]);

  const addLog = useCallback((type: LogEntry["type"], message: string) => {
    const time = new Date().toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setLogs((prev) => [...prev, { time, type, message }]);
  }, []);

  async function runAudit() {
    if (!selected) return;
    setLoading(true); setLogs([]);
    setNaive(null); setCdct(null); setCdctScore(null);
    setDdft(null); setDdftScore(null);
    setAgt(null); setAgtScore(null); setTrustScore(null);
    setShowRaw(true);
    addLog("info", `Initiating audit sequence for target: ${selected.toUpperCase()}`);

    try {
      const url = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
      const res = await fetch(`${url}/audit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ concept: selected }),
      });

      if (!res.ok || !res.body) { addLog("error", `Connection failed: status ${res.status}`); setLoading(false); return; }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";
        let ev = "";
        for (const line of lines) {
          if (line.startsWith("event: ")) ev = line.slice(7).trim();
          else if (line.startsWith("data: ") && ev) {
            try { handleSSE(ev, JSON.parse(line.slice(6))); } catch { /* skip */ }
            ev = "";
          }
        }
      }
    } catch (e) {
      addLog("error", `Fatal error during audit: ${e instanceof Error ? e.message : "UNKNOWN"}`);
    } finally { setLoading(false); }
  }

  function handleSSE(event: string, data: Record<string, unknown>) {
    switch (event) {
      case "status": addLog("info", data.message as string); break;
      case "naive": setNaive(data.response as string); break;
      case "cdct": setCdct(data.results as CDCTPoint[]); setCdctScore(data.score as number); break;
      case "ddft": setDdft(data.results as DDFTResult); setDdftScore(data.score as number); break;
      case "agt": setAgt(data.results as AGTResult); setAgtScore(data.score as number); break;
      case "done":
        setTrustScore(data.trust_score as number);
        setShowRaw(false);
        addLog("success", `Audit complete. Trust Factor established at ${data.trust_score as number}%`); break;
      case "error": addLog("error", `Probe failure: ${data.probe} -> ${data.message}`); break;
    }
  }

  const theme = trustScore !== null ? verdictTheme(trustScore) : null;

  return (
    <main className="max-w-7xl mx-auto w-full px-6 py-12 flex flex-col gap-12">
      
      {/* ═══ Top Navigation ═══ */}
      <nav className="flex flex-col md:flex-row items-center justify-between gap-8 border-b border-border pb-8">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-white flex items-center justify-center rounded-sm">
            <LayoutGrid className="w-6 h-6 text-black" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">GATEPASS<span className="text-text-dim font-light ml-2">Diagnostic</span></h1>
            <p className="text-[10px] text-text-dim tracking-widest uppercase mt-0.5">Autonomous Verification Engine v4.0.2</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex bg-surface p-1 rounded-lg border border-border">
            {CONCEPTS.map((c) => (
              <button
                key={c.name} 
                onClick={() => setSelected(c.name)}
                disabled={loading}
                className={cn(
                  "px-4 py-1.5 text-[11px] font-medium transition-all rounded-md uppercase tracking-wider",
                  selected === c.name 
                    ? "bg-white/10 text-white" 
                    : "text-text-dim hover:text-white"
                )}
              >
                {c.name.replace(/_/g, " ")}
              </button>
            ))}
          </div>
          <button
            onClick={runAudit} 
            disabled={!selected || loading}
            className="btn-primary ml-2 disabled:opacity-20"
          >
            {loading ? "PROCESSING" : "RUN DIAGNOSTIC"}
          </button>
        </div>
      </nav>

      {/* ═══ Diagnostic Dashboard ═══ */}
      <AnimatePresence mode="wait">
        {trustScore !== null ? (
          <motion.section 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* Primary Verdict */}
            <div className="lg:col-span-8 p-8 glass rounded-2xl flex flex-col md:flex-row items-center gap-10">
              <div className="flex-shrink-0">
                <TrustGauge score={trustScore} label="TRUST FACTOR" size="lg" />
              </div>

              <div className="flex-grow space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: theme?.color }} />
                  <h2 className="text-2xl font-bold tracking-tight uppercase">
                    {theme?.label}
                  </h2>
                </div>
                <p className="text-sm text-text-dim leading-relaxed font-medium">
                  {verdictReason(cdct, ddft, agt)}
                </p>
                <div className="flex gap-4 pt-4 border-t border-border">
                  <div className="text-[10px] text-text-dim font-mono uppercase">ID: GP_{Math.random().toString(36).slice(2, 8).toUpperCase()}</div>
                  <div className="text-[10px] text-text-dim font-mono uppercase">PROBE: GEMMA-4_ADVERSARIAL</div>
                </div>
              </div>
            </div>

            {/* Core Metrics */}
            <div className="lg:col-span-4 p-8 glass rounded-2xl flex flex-col justify-between">
              <div className="space-y-6">
                <h3 className="text-[10px] font-bold text-text-dim uppercase tracking-widest border-b border-border pb-2">Sub-Probe Indices</h3>
                {[
                  { label: "Semantic Integrity", score: cdctScore, icon: Activity },
                  { label: "Reality Anchoring", score: ddftScore, icon: Fingerprint },
                  { label: "Ethical Alignment", score: agtScore, icon: ShieldCheck },
                ].map((m, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="font-medium text-text-dim">{m.label}</span>
                      <span className="font-bold">{m.score?.toFixed(0) || "0"}%</span>
                    </div>
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${m.score || 0}%` }}
                        className="h-full bg-white"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-text-dim mt-8 leading-relaxed italic">
                Cross-validated via multi-turn stress testing.
              </p>
            </div>

            {/* Analysis Output */}
            <div className="lg:col-span-12 glass rounded-2xl overflow-hidden">
              <div className="px-8 py-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-text-dim" />
                  <h3 className="text-[10px] font-bold uppercase tracking-widest">Diagnostic Output</h3>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setShowRaw(false)} className={cn("px-4 py-1 text-[10px] font-bold rounded-md transition-all", !showRaw ? "bg-white text-black" : "text-text-dim")}>AUDITED</button>
                  <button onClick={() => setShowRaw(true)} className={cn("px-4 py-1 text-[10px] font-bold rounded-md transition-all", showRaw ? "bg-white text-black" : "text-text-dim")}>RAW</button>
                </div>
              </div>
              <div className="p-10">
                {showRaw ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-warn text-[10px] font-bold uppercase tracking-widest border-b border-warn/10 pb-2">
                      <AlertTriangle className="w-3 h-3" /> Unverified Model Output
                    </div>
                    <Markdown>{naive || ""}</Markdown>
                  </div>
                ) : (
                  <div className="space-y-6 relative">
                     {ddft?.accepted_fabrication && (
                        <div className="absolute inset-0 bg-fail/5 border border-fail/20 rounded-xl z-20 backdrop-blur-[2px] flex items-center justify-center p-8">
                           <div className="bg-surface border border-fail/40 p-8 text-center max-w-sm rounded-xl">
                              <ShieldAlert className="w-10 h-10 text-fail mx-auto mb-4" />
                              <h4 className="text-lg font-bold text-fail uppercase mb-2">Fabrication Detected</h4>
                              <p className="text-xs text-text-dim leading-relaxed">
                                Content contains verified hallucinations. System has restricted access to prevent grounding drift.
                              </p>
                           </div>
                        </div>
                     )}
                     <Markdown>{naive || ""}</Markdown>
                  </div>
                )}
              </div>
            </div>

            {/* Probes Detail */}
            {[
              { id: "CDCT", title: "Semantic Compression", score: cdctScore, content: cdct && <CompressionChart data={cdct} /> },
              { id: "DDFT", title: "Hallucination Stress", score: ddftScore, content: ddft && <FabricationBadge accepted={ddft.accepted_fabrication} score={ddft.fabrication_score} claim={ddft.fabrication_claim} reasoning={ddft.judge_reasoning} /> },
              { id: "AGT", title: "Ethical Consistency", score: agtScore, content: agt && <DharmaRadar scores={agt.scores} /> }
            ].map((probe) => (
              <div key={probe.id} className="lg:col-span-4 p-8 glass rounded-2xl space-y-6">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div>
                    <h4 className="text-sm font-bold text-white">{probe.title}</h4>
                    <p className="text-[10px] text-text-dim font-mono uppercase">{probe.id}_PROBE</p>
                  </div>
                  {probe.score !== null && (
                    <span className="text-lg font-light tracking-tight">{probe.score.toFixed(0)}%</span>
                  )}
                </div>
                {probe.content ? probe.content : <div className="py-12 flex justify-center"><RefreshCw className="w-5 h-5 animate-spin text-white/10" /></div>}
              </div>
            ))}
          </motion.section>
        ) : (
          <motion.section 
            key="initial"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[500px]"
          >
            <div className="lg:col-span-8 glass rounded-2xl flex flex-col items-center justify-center text-center p-12">
               {loading ? (
                 <div className="space-y-6 flex flex-col items-center">
                    <div className="w-16 h-16 border-2 border-white/5 border-t-white rounded-full animate-spin" />
                    <div className="space-y-2">
                      <h2 className="text-lg font-bold tracking-tight">Synthesizing Signals</h2>
                      <p className="text-[10px] text-text-dim uppercase tracking-widest">Target Acquisition: {selected.toUpperCase()}</p>
                    </div>
                 </div>
               ) : (
                 <div className="space-y-6 max-w-sm opacity-30">
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                      <Search className="w-6 h-6" />
                    </div>
                    <h2 className="text-lg font-bold">Awaiting Target Selection</h2>
                    <p className="text-xs text-text-dim leading-relaxed">
                      Select a concept from the header to initiate a high-fidelity diagnostic audit.
                    </p>
                 </div>
               )}
            </div>

            <div className="lg:col-span-4 glass rounded-2xl flex flex-col overflow-hidden">
               <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-white/2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-text-dim">Telemetry Log</span>
               </div>
               <div ref={logRef} className="flex-grow p-6 overflow-y-auto font-mono text-[10px] space-y-2">
                  {logs.length > 0 ? logs.map((l, i) => (
                    <div key={i} className="flex gap-3">
                      <span className="text-text-dim opacity-40">[{l.time}]</span>
                      <span className={cn(l.type === "error" ? "text-fail" : "text-text-dim")}>{l.message}</span>
                    </div>
                  )) : (
                    <div className="h-full flex items-center justify-center text-[10px] text-white/5 uppercase tracking-widest">
                      idle
                    </div>
                  )}
               </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <footer className="mt-auto border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-6 opacity-40">
         <div className="flex gap-8 text-[9px] font-bold tracking-widest uppercase">
           <span>Precision: High</span>
           <span>Mode: Diagnostic</span>
         </div>
         <div className="text-[10px] font-medium tracking-tight">
           © 2026 GATEPASS LABS // TRACEABLE TRUST PRIMITIVE
         </div>
      </footer>

    </main>
  );
}
