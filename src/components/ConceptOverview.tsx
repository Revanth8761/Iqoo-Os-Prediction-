import React from 'react';
import {
  Layers,
  ArrowRight,
  Sparkles,
  AlertCircle,
  HelpCircle,
  Clock,
  Battery,
  HardDrive,
  Cpu,
  Wifi,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Zap
} from 'lucide-react';

export const ConceptOverview: React.FC = () => {
  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* 1. Official Definition & Stage Paradigm Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/40 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 text-xs font-mono font-bold tracking-wider uppercase">
            Official Project Definition
          </div>

          {/* Paradigm Evolution Pill */}
          <div className="flex items-center gap-2 text-xs font-mono bg-slate-950/80 px-3.5 py-1.5 rounded-full border border-slate-800">
            <span className="text-slate-400">Reactive</span>
            <span className="text-slate-600">→</span>
            <span className="text-slate-300">Adaptive</span>
            <span className="text-amber-400">→</span>
            <span className="text-amber-400 font-extrabold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Predictive
            </span>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
          iQOO Predictive OS
        </h1>
        <p className="text-sm sm:text-base text-amber-200/90 font-medium mt-2 leading-relaxed max-w-4xl italic border-l-2 border-amber-500 pl-4 py-1">
          &ldquo;iQOO Predictive OS is a personalized intelligence layer that learns how each user and device normally behave, connects real-time and historical signals, predicts upcoming user or device friction, and proactively recommends or prepares an action before the problem occurs.&rdquo;
        </p>

        <p className="text-xs sm:text-sm text-slate-300 mt-4 leading-relaxed max-w-4xl">
          The goal is <strong>not to replace the operating system</strong>, but to demonstrate how proactive, cross-signal behavioral intelligence could become a flagship capability within future <strong>iQOO / Funtouch OS</strong> releases.
        </p>
      </div>

      {/* 2. The Core Problem: Siloed Signals vs Cross-Signal Reasoning */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-red-400 font-mono text-xs font-bold uppercase tracking-wider mb-2">
            <AlertCircle className="w-4 h-4" /> The Fundamental Flaw Today
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Smartphones Have Massive Telemetry, but Zero Cross-Signal Reasoning
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
            Every smartphone already collects battery level, app usage, storage growth, network transitions, and time of day. <strong>The fatal limitation is that these signals are trapped in isolated system silos.</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Siloed Reality */}
          <div className="bg-slate-950/80 border border-red-500/30 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="text-xs font-mono font-bold text-red-400">TODAY: SIGNALS IN SILOS</span>
              <span className="text-[10px] text-slate-400">Independent Heuristics</span>
            </div>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <span className="flex items-center gap-2"><Battery className="w-4 h-4 text-slate-400" /> Battery Subsystem:</span>
                <span className="text-slate-400 font-mono">&ldquo;Only knows level is 36%&rdquo;</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <span className="flex items-center gap-2"><Smartphone className="w-4 h-4 text-slate-400" /> App Usage Subsystem:</span>
                <span className="text-slate-400 font-mono">&ldquo;Only logs Maps & Spotify opened&rdquo;</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <span className="flex items-center gap-2"><HardDrive className="w-4 h-4 text-slate-400" /> Storage Subsystem:</span>
                <span className="text-slate-400 font-mono">&ldquo;Only checks free bytes &lt; 1GB&rdquo;</span>
              </div>
            </div>
            <div className="text-[11px] text-red-300/80 bg-red-950/30 p-2.5 rounded-xl border border-red-500/20 italic">
              Result: The phone never connects these signals together. It cannot anticipate that leaving home with 36% battery for an 08:30 AM commute guarantees a dead phone at 09:10 AM.
            </div>
          </div>

          {/* iQOO Predictive OS Cross-Signal Reasoning */}
          <div className="bg-slate-950/80 border border-amber-500/40 rounded-2xl p-5 space-y-3 ring-1 ring-amber-500/20">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="text-xs font-mono font-bold text-amber-400">iQOO PREDICTIVE OS: CROSS-SIGNAL FUSION</span>
              <span className="text-[10px] text-amber-300 font-mono">Connected Context</span>
            </div>
            <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2">
              <div className="text-xs text-white font-bold">
                The System Reasons Across Signals:
              </div>
              <p className="text-xs text-amber-200/90 leading-relaxed italic">
                &ldquo;This particular user normally leaves home at 8:30, uses Maps + Music + WhatsApp for 45 minutes, consumes approximately 20% battery during that period, and today&apos;s battery level is unusually low for that routine.&rdquo;
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono pt-1">
              <div className="p-2 bg-slate-900 rounded-lg border border-slate-800">
                <span className="text-amber-400 block font-bold">1. Cross-Signal</span>
                <span className="text-slate-400">Fuses 6 streams</span>
              </div>
              <div className="p-2 bg-slate-900 rounded-lg border border-slate-800">
                <span className="text-amber-400 block font-bold">2. Personalized</span>
                <span className="text-slate-400">Learns your baseline</span>
              </div>
              <div className="p-2 bg-slate-900 rounded-lg border border-slate-800">
                <span className="text-amber-400 block font-bold">3. Predictive</span>
                <span className="text-slate-400">Acts before friction</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. The Killer Comparison: Today vs iQOO Predictive OS */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <div>
          <div className="inline-flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider mb-2">
            <Zap className="w-4 h-4" /> The Stage-Winning Contrast
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            The Flow of Friction: Today vs iQOO Predictive OS
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Compare the user experience step-by-step when a problem arises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Today Flow */}
          <div className="bg-slate-950/90 border border-red-500/20 rounded-2xl p-6 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center gap-2 text-red-400 font-bold text-sm mb-4">
                <XCircle className="w-5 h-5" />
                <span>TODAY (Reactive Friction)</span>
              </div>
              <div className="space-y-3">
                {[
                  { step: '1', title: 'Problem happens', desc: 'Battery drops to critical 15% mid-commute in traffic.' },
                  { step: '2', title: 'Phone detects it', desc: 'Android battery daemon triggers generic low-power mode.' },
                  { step: '3', title: 'User notices it', desc: 'Screen dims abruptly; navigation and music stutter.' },
                  { step: '4', title: 'User reacts', desc: 'User panics, manually searches for a power bank or charger.' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-red-950/20 border border-red-500/20 p-3 rounded-xl">
                    <span className="w-6 h-6 rounded-full bg-red-500/20 text-red-400 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <div className="text-xs font-bold text-slate-200">{item.title}</div>
                      <div className="text-[11px] text-slate-400">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-red-950/40 border border-red-500/30 text-center text-xs font-bold text-red-300">
              Outcome: User experienced friction & inconvenience.
            </div>
          </div>

          {/* iQOO Predictive OS Flow */}
          <div className="bg-slate-950/90 border border-emerald-500/30 rounded-2xl p-6 flex flex-col justify-between space-y-4 ring-1 ring-emerald-500/20">
            <div>
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm mb-4">
                <CheckCircle2 className="w-5 h-5" />
                <span>iQOO PREDICTIVE OS (Proactive Intelligence)</span>
              </div>
              <div className="space-y-2">
                {[
                  { step: '1', title: 'Phone observes', desc: 'Passively logs battery level and pre-departure routines.' },
                  { step: '2', title: 'Phone learns', desc: 'Maintains 28-day personal normal commute energy baseline.' },
                  { step: '3', title: 'Phone understands', desc: 'Recognizes weekday 08:30 AM transit pattern has 42% deficit.' },
                  { step: '4', title: 'Phone predicts', desc: 'Calculates battery will drop to 14% shutoff at 09:10 AM.' },
                  { step: '5', title: 'Phone explains', desc: 'Displays clear SHAP evidence card 18 mins before departure.' },
                  { step: '6', title: 'Phone prepares', desc: 'Recommends exact 7-min FlashCharge or Smart Commute Profile.' },
                  { step: '7', title: 'User decides', desc: 'User approves with 1 tap or dismisses without penalty.' },
                  { step: '8', title: 'Phone learns', desc: 'Updates Bayesian confidence weights for future routines.' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 bg-emerald-950/20 border border-emerald-500/20 p-2 rounded-xl">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <div className="text-xs font-bold text-slate-200">{item.title}</div>
                      <div className="text-[10px] text-slate-400">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-center text-xs font-bold text-emerald-300">
              Outcome: Potential friction completely avoided.
            </div>
          </div>
        </div>
      </div>

      {/* 4. The 3-Way Differentiation Table (The Ultimate Comparison) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-5">
        <div>
          <div className="inline-flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider mb-2">
            <Layers className="w-4 h-4" /> Market Positioning
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            How iQOO Predictive OS Differs from Traditional OS & Typical AI Apps
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Why this is not a chatbot, not a generic battery cleaner, and not standard Android.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-mono text-[11px] uppercase">
                <th className="py-3 px-4 bg-slate-950/60 rounded-tl-xl">Dimension</th>
                <th className="py-3 px-4 bg-slate-950/60 text-red-400">Traditional Smartphone</th>
                <th className="py-3 px-4 bg-slate-950/60 text-blue-400">Typical AI App / Chatbot</th>
                <th className="py-3 px-4 bg-amber-500/10 text-amber-300 font-bold border-l border-amber-500/30 rounded-tr-xl">
                  iQOO Predictive OS
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans text-slate-300">
              <tr className="bg-amber-500/5 font-semibold text-white">
                <td className="py-3 px-4 font-mono text-amber-400">The Core Question</td>
                <td className="py-3 px-4 text-slate-400">&ldquo;What is happening?&rdquo;</td>
                <td className="py-3 px-4 text-slate-400">&ldquo;What should I do?&rdquo;</td>
                <td className="py-3 px-4 text-amber-300 font-bold border-l border-amber-500/30 bg-amber-500/10">
                  &ldquo;What is likely to happen next?&rdquo;
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono text-slate-400">Core Trigger</td>
                <td className="py-3 px-4">Reacts to events after the fact</td>
                <td className="py-3 px-4">Responds only to manual user prompts</td>
                <td className="py-3 px-4 font-bold text-amber-300 border-l border-amber-500/30 bg-amber-500/5">
                  Predicts upcoming user & device friction
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono text-slate-400">System Policy</td>
                <td className="py-3 px-4">Fixed, static global thresholds (20%)</td>
                <td className="py-3 px-4">Generic canned responses</td>
                <td className="py-3 px-4 font-bold text-amber-300 border-l border-amber-500/30 bg-amber-500/5">
                  Personalized behavioral model (Device Twin)
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono text-slate-400">Timing of Action</td>
                <td className="py-3 px-4">Primarily reacts after friction occurs</td>
                <td className="py-3 px-4">Waits for user to open app & ask</td>
                <td className="py-3 px-4 font-bold text-amber-300 border-l border-amber-500/30 bg-amber-500/5">
                  Acts & prepares before friction occurs
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono text-slate-400">Signal Handling</td>
                <td className="py-3 px-4">Signals handled separately in silos</td>
                <td className="py-3 px-4">Limited app-level prompt context</td>
                <td className="py-3 px-4 font-bold text-amber-300 border-l border-amber-500/30 bg-amber-500/5">
                  Connects multiple device + usage signals together
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono text-slate-400">User Scope</td>
                <td className="py-3 px-4">Same rigid rules for all users</td>
                <td className="py-3 px-4">Same AI model weights for all users</td>
                <td className="py-3 px-4 font-bold text-amber-300 border-l border-amber-500/30 bg-amber-500/5">
                  Learns individual user habits & normal bounds
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono text-slate-400">Output Nature</td>
                <td className="py-3 px-4">Shows current status (e.g. 36%)</td>
                <td className="py-3 px-4">Answers questions with text</td>
                <td className="py-3 px-4 font-bold text-amber-300 border-l border-amber-500/30 bg-amber-500/5">
                  Forecasts future state with confidence & evidence
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono text-slate-400">Agency</td>
                <td className="py-3 px-4">User must initiate manual remedy</td>
                <td className="py-3 px-4">User must ask for assistance</td>
                <td className="py-3 px-4 font-bold text-amber-300 border-l border-amber-500/30 bg-amber-500/5">
                  System proactively recommends 1-tap preparation
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-mono text-slate-400">Continuous Learning</td>
                <td className="py-3 px-4">Zero learning from user dismissals</td>
                <td className="py-3 px-4">Chat conversation window only</td>
                <td className="py-3 px-4 font-bold text-amber-300 border-l border-amber-500/30 bg-amber-500/5">
                  Learns from user decisions & calibrates thresholds
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
