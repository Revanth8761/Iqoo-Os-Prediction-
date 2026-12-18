import React, { useState } from 'react';
import { USER_PROFILES } from '../data/profiles';
import { UserProfile } from '../types';
import {
  Battery,
  Flame,
  HardDrive,
  Clock,
  ShieldAlert,
  CheckCircle,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';

export const BaselineView: React.FC = () => {
  const [selectedProfileId, setSelectedProfileId] = useState<string>('user-aryan');
  const profile: UserProfile =
    USER_PROFILES.find((p) => p.id === selectedProfileId) || USER_PROFILES[0];

  return (
    <div className="space-y-6">
      {/* Introduction Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 text-xs font-mono font-semibold mb-2">
            The Core Technical Differentiator
          </div>
          <h2 className="text-xl font-extrabold text-white tracking-tight">
            The Personal Device Twin: Why Global Heuristics Fail
          </h2>
          <p className="text-sm text-slate-300 mt-2 leading-relaxed">
            Two individuals using the identical iQOO hardware have completely divergent operational envelopes.
            Standard Android applies generic, static thresholds to everyone. iQOO Predictive OS normalizes all live telemetry against a rolling 28-day <strong>Personal Behavioral Baseline</strong>.
          </p>
        </div>
      </div>

      {/* User Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {USER_PROFILES.map((p) => {
          const isSelected = p.id === selectedProfileId;
          return (
            <div
              key={p.id}
              onClick={() => setSelectedProfileId(p.id)}
              className={`cursor-pointer rounded-2xl p-5 border transition-all ${
                isSelected
                  ? 'bg-slate-900/95 border-amber-500 shadow-xl ring-1 ring-amber-500/40'
                  : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/40'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-slate-950 flex items-center justify-center font-extrabold text-sm shadow-md">
                    {p.name[0]}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{p.name}</h4>
                    <p className="text-[10px] text-amber-400 font-mono">{p.deviceModel}</p>
                  </div>
                </div>
                {isSelected && (
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Inspecting
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-300 mb-4">{p.tagline}</p>

              {/* Core Behavioral Signatures */}
              <div className="space-y-2 text-[11px] font-mono border-t border-slate-800/80 pt-3 text-slate-400">
                <div className="flex justify-between">
                  <span>Avg Drain / Hour:</span>
                  <span className="text-slate-200 font-bold">{p.batteryBaseline.avgDailyDrainPctPerHour}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Normal Gaming Temp:</span>
                  <span className="text-slate-200 font-bold">{p.thermalBaseline.gamingTempC}°C</span>
                </div>
                <div className="flex justify-between">
                  <span>Daily Storage Delta:</span>
                  <span className="text-slate-200 font-bold">+{p.storageBaseline.avgDailyGrowthMb} MB/day</span>
                </div>
                <div className="flex justify-between">
                  <span>Routine Stability:</span>
                  <span className="text-emerald-400 font-bold">{p.confidenceScores.routineStability}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* The Crucial Reality Check: Side-by-Side Signal Interpretation */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-amber-400" />
          <span>The Ground Truth Test: How One Signal Means Opposite Things</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Signal: 43°C Chassis Temperature */}
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <span className="text-xs font-mono font-bold text-amber-400">TELEMETRY: Chassis = 43.5°C</span>
              <span className="text-[10px] text-slate-400 font-mono">Snapdragon 8 Gen 3</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/30">
                <div className="flex items-center gap-1.5 text-emerald-400 font-bold mb-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>For Aryan (Esports Gamer): NORMAL (Z-Score: +0.2σ)</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Aryan is playing BGMI in Monster Mode. His 45-day baseline normalizes 43.5°C as expected vapor-chamber dissipation. System remains silent and keeps 120 FPS unlocked.
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-red-950/30 border border-red-500/30">
                <div className="flex items-center gap-1.5 text-red-400 font-bold mb-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>For Sneha (Student Commuter): CRITICAL ANOMALY (Z-Score: +4.1σ)</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Sneha is reading a PDF lecture. Her baseline thermal ceiling for document reading is 32.5°C. 43.5°C triggers immediate isolation of a leaked background ad worker thread before throttling occurs.
                </p>
              </div>
            </div>
          </div>

          {/* Signal: 38% Battery at 08:15 AM */}
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <span className="text-xs font-mono font-bold text-amber-400">TELEMETRY: Battery = 38% at 08:15 AM</span>
              <span className="text-[10px] text-slate-400 font-mono">Discharge Monitor</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-lg bg-red-950/30 border border-red-500/30">
                <div className="flex items-center gap-1.5 text-red-400 font-bold mb-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>For Sneha: PREDICTIVE WARNING (-40% Deficit)</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Sneha departs for campus at 08:30 AM every weekday. Her commute burns 18.5%. With 38%, she is guaranteed to hit critical 14% mid-transit. Triggers 7-minute 120W FlashCharge alert.
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/30">
                <div className="flex items-center gap-1.5 text-emerald-400 font-bold mb-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>For Aryan: NORMAL IDLE WINDOW</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Aryan does not commute in the morning. His routine charging window is 16:30 PM with 120W FlashCharge. The system does not dispatch unnecessary nagging alerts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Deep Dive Details */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
        <h3 className="text-base font-bold text-white flex items-center justify-between">
          <span>Active Baseline Parameters: {profile.name}</span>
          <span className="text-xs font-mono text-amber-400">
            {profile.confidenceScores.totalTelemetrySessions} Sessions Analyzed
          </span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold mb-2">
              <Battery className="w-4 h-4" />
              <span>Battery Dynamics</span>
            </div>
            <div className="text-xs text-slate-300 space-y-1">
              <div>Drain Rate: <strong className="text-white">{profile.batteryBaseline.avgDailyDrainPctPerHour}%/hr</strong></div>
              <div>Commute Burn: <strong className="text-white">{profile.batteryBaseline.typicalCommuteDrainPct}%</strong></div>
              <div className="text-[10px] text-slate-400">Window: {profile.batteryBaseline.chargingWindows[0]}</div>
            </div>
          </div>

          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
            <div className="flex items-center gap-2 text-orange-400 text-xs font-bold mb-2">
              <Flame className="w-4 h-4" />
              <span>Thermal Bounds</span>
            </div>
            <div className="text-xs text-slate-300 space-y-1">
              <div>Idle Mean: <strong className="text-white">{profile.thermalBaseline.idleTempC}°C</strong></div>
              <div>Gaming Peak: <strong className="text-white">{profile.thermalBaseline.gamingTempC}°C</strong></div>
              <div>Max Ambient dT/dt: <strong className="text-white">+{profile.thermalBaseline.maxSafeAmbientSlope}°C/min</strong></div>
            </div>
          </div>

          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
            <div className="flex items-center gap-2 text-blue-400 text-xs font-bold mb-2">
              <HardDrive className="w-4 h-4" />
              <span>Storage Horizon</span>
            </div>
            <div className="text-xs text-slate-300 space-y-1">
              <div>Current Used: <strong className="text-white">{profile.storageBaseline.currentUsedGb} / {profile.storageBaseline.totalCapacityGb} GB</strong></div>
              <div>Growth Rate: <strong className="text-white">+{profile.storageBaseline.avgDailyGrowthMb} MB/day</strong></div>
              <div className="text-red-400 font-bold">Lockout in: {profile.storageBaseline.predictedDaysUntilCritical} Days</div>
            </div>
          </div>

          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold mb-2">
              <Clock className="w-4 h-4" />
              <span>Routine Confidence</span>
            </div>
            <div className="text-xs text-slate-300 space-y-1">
              <div>Stability Index: <strong className="text-emerald-400">{profile.confidenceScores.routineStability}%</strong></div>
              <div>Window Length: <strong className="text-white">{profile.confidenceScores.dataFreshnessDays} Days</strong></div>
              <div className="text-[10px] text-slate-400">Cold-start complete</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
