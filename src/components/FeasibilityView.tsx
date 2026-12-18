import React from 'react';
import { ShieldCheck, ShieldAlert, Cpu, Lock, CheckCircle2, AlertTriangle, Code2 } from 'lucide-react';

export const FeasibilityView: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Honest Systems Engineering</span>
          </div>
          <h2 className="text-xl font-extrabold text-white tracking-tight">
            Android Security Architecture & OEM Feasibility Matrix
          </h2>
          <p className="text-xs text-slate-300 mt-2 leading-relaxed">
            Hackathon projects that claim a standard APK can freely throttle CPU clocks or kill arbitrary background apps will be rejected by systems engineers. Here is our exact, honest separation of what runs on user-space Android today versus what integrates into native Funtouch OS.
          </p>
        </div>
      </div>

      {/* 3-Way Capability Tier Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Tier 1: Real Android APK (Hackathon Prototype) */}
        <div className="bg-slate-900/80 border border-emerald-500/40 rounded-2xl p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <span className="text-xs font-mono font-bold text-emerald-400">TIER 1: REAL ANDROID APK</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
              Works Today
            </span>
          </div>
          <h4 className="text-sm font-bold text-white">Standard Android SDK APIs</h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Real data collected by our prototype app without root or special firmware keys.
          </p>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>UsageStatsManager:</strong> Foreground app duration, package names, and app transition frequency.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>BatteryManager:</strong> Discharge percentage, battery temperature, and charging technology status.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>StorageStatsManager:</strong> Internal partition bytes free, cached app data, and APK sizes.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span><strong>Room DB + SQLCipher:</strong> Local encrypted ring buffer with zero cloud upload.</span>
            </li>
          </ul>
        </div>

        {/* Tier 2: Funtouch OS Privileged HAL (OEM Target) */}
        <div className="bg-slate-900/80 border border-amber-500/40 rounded-2xl p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <span className="text-xs font-mono font-bold text-amber-400">TIER 2: FUNTOUCH OS HAL</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
              OEM Roadmap
            </span>
          </div>
          <h4 className="text-sm font-bold text-white">Privileged System Services</h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Capabilities enabled when compiled into the iQOO system ROM (`com.android.server`).
          </p>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span><strong>iQOO SuperComputing Chip (Q1):</strong> Direct register control over dynamic display refresh and MEMC frame interpolation.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span><strong>Hardware Thermal Zones:</strong> Multi-sensor sysfs hooks (`/sys/class/thermal/thermal_zoneX`) for CPU Prime, GPU, and modem.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span><strong>Process Isolation:</strong> Targeted `SIGSTOP` or termination of background rogue threads without user app crashes.</span>
            </li>
          </ul>
        </div>

        {/* Tier 3: Simulated Synthetic Harness (Hackathon Rig) */}
        <div className="bg-slate-900/80 border border-blue-500/40 rounded-2xl p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <span className="text-xs font-mono font-bold text-blue-400">TIER 3: SIMULATED HARNESS</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/30">
              Hackathon Rig
            </span>
          </div>
          <h4 className="text-sm font-bold text-white">Controlled Edge Scenarios</h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            Used to demonstrate rare or dangerous anomalies safely on stage.
          </p>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <span><strong>Parametric Monte Carlo Engine:</strong> Generates multi-week behavioral baselines for 3 distinct personas.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <span><strong>Injected Thermal Anomalies:</strong> Simulates a 44.8°C spike during Chrome reading without risking hardware overheating.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <span><strong>Simulated FlashCharge Curve:</strong> Shows exact 7-minute charge trajectory for iQOO 120W flash chargers.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Production Android Code Snippets */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-white">
          <Code2 className="w-4 h-4 text-amber-400" />
          <span>Real Android Implementation Snippets (Member 1 CS/Cybersecurity)</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Kotlin Broadcast Receiver */}
          <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-b border-slate-800 pb-2">
              <span>TelemetryReceiver.kt (Zero-Drain Passive Receiver)</span>
              <span className="text-emerald-400">User-Space APK</span>
            </div>
            <pre className="text-[11px] font-mono text-slate-300 leading-relaxed overflow-x-auto">
{`class TelemetryReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == Intent.ACTION_BATTERY_CHANGED) {
            val level = intent.getIntExtra(BatteryManager.EXTRA_LEVEL, -1)
            val scale = intent.getIntExtra(BatteryManager.EXTRA_SCALE, -1)
            val batteryPct = (level / scale.toFloat()) * 100f
            val tempCelsius = intent.getIntExtra(BatteryManager.EXTRA_TEMPERATURE, 0) / 10f

            // Enqueue non-blocking feature pipeline
            TelemetryRingBuffer.insertAsync(
                timestamp = System.currentTimeMillis(),
                battery = batteryPct,
                temp = tempCelsius
            )
        }
    }
}`}
            </pre>
          </div>

          {/* UsageStats Foreground Query */}
          <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-b border-slate-800 pb-2">
              <span>AppRoutineSampler.kt (Markov Feature Extraction)</span>
              <span className="text-emerald-400">User-Space APK</span>
            </div>
            <pre className="text-[11px] font-mono text-slate-300 leading-relaxed overflow-x-auto">
{`fun getRecentAppTransition(context: Context): List<String> {
    val usageStatsManager = context.getSystemService(Context.USAGE_STATS_SERVICE) as UsageStatsManager
    val now = System.currentTimeMillis()
    val events = usageStatsManager.queryEvents(now - 3600_000, now)
    val event = UsageEvents.Event()
    val appSequence = mutableListOf<String>()

    while (events.hasNextEvent()) {
        events.getNextEvent(event)
        if (event.eventType == UsageEvents.Event.ACTIVITY_RESUMED) {
            appSequence.add(event.packageName)
        }
    }
    return appSequence.takeLast(5)
}`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
