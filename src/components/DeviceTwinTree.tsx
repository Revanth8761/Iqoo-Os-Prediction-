import React, { useState } from 'react';
import { USER_PROFILES } from '../data/profiles';
import { UserProfile } from '../types';
import {
  FolderTree,
  Battery,
  Clock,
  Smartphone,
  HardDrive,
  Cpu,
  User,
  CheckCircle2,
  HelpCircle,
  ShieldCheck,
  Zap,
  ArrowRight
} from 'lucide-react';

export const DeviceTwinTree: React.FC = () => {
  const [selectedProfileId, setSelectedProfileId] = useState<string>('profile-sneha');
  const activeProfile: UserProfile =
    USER_PROFILES.find((p) => p.id === selectedProfileId) || USER_PROFILES[0];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider mb-2">
            <FolderTree className="w-4 h-4" /> The Centerpiece Concept
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            The Personal Device Twin: Continuous Behavioral Modeling
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
            A <strong>Personal Device Twin</strong> is not a literal 3D model or digital copy of the hardware. Instead, it is a <strong>continuously updated statistical and behavioral graph</strong> representing how an individual interacts with their specific phone over time.
          </p>
        </div>
      </div>

      {/* User Archetype Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {USER_PROFILES.map((p) => {
          const isSelected = p.id === selectedProfileId;
          return (
            <button
              key={p.id}
              onClick={() => setSelectedProfileId(p.id)}
              className={`p-4 rounded-2xl border text-left transition-all ${
                isSelected
                  ? 'bg-amber-500/10 border-amber-500/60 ring-2 ring-amber-500/20 shadow-lg'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-mono font-bold text-amber-400 uppercase">
                  {p.archetype}
                </span>
                <span className="text-[10px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded-full border border-slate-800">
                  {p.deviceModel}
                </span>
              </div>
              <div className="text-sm font-bold text-white">{p.name}</div>
              <div className="text-xs text-slate-400 mt-0.5 line-clamp-1">{p.tagline}</div>
            </button>
          );
        })}
      </div>

      {/* The Core Question Shift Callout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-red-500/30">
          <div className="text-[11px] font-mono uppercase text-red-400 font-bold mb-1">
            Traditional Smartphone Question (Rigid Heuristic)
          </div>
          <div className="text-sm text-slate-300 font-mono">
            &ldquo;Is battery level &lt; 30% right now?&rdquo;
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            Evaluates raw state in isolation. Fails whenever context requires higher capacity.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950/80 border border-amber-500/40 ring-1 ring-amber-500/20">
          <div className="text-[11px] font-mono uppercase text-amber-400 font-bold mb-1">
            Personal Device Twin Question (Contextual Prediction)
          </div>
          <div className="text-sm text-amber-200 font-mono font-bold">
            &ldquo;Given {activeProfile.name}&apos;s normal behavior and current context, is the battery likely to become insufficient?&rdquo;
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            Cross-references routine transit demand, current charge, and time to destination.
          </p>
        </div>
      </div>

      {/* The Behavioral Tree Visualization */}
      <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-amber-400 tracking-wider">
              PERSONAL DEVICE TWIN TREE &bull; {activeProfile.name.toUpperCase()}
            </span>
          </div>
          <div className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> 100% On-Device &bull; Zero Cloud Leak
          </div>
        </div>

        {/* 5 Tree Branches Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* Branch 1: Usage */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 border-b border-slate-800 pb-1.5">
              <Clock className="w-3.5 h-3.5" /> <span>Usage</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-300 font-mono">
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Morning routine</span>
                <span className="text-slate-200 font-bold">07:45 - 08:30 AM</span>
              </li>
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Work / Campus routine</span>
                <span className="text-slate-200 font-bold">09:00 AM - 05:30 PM</span>
              </li>
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Evening routine</span>
                <span className="text-slate-200 font-bold">06:00 - 09:30 PM</span>
              </li>
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Night routine</span>
                <span className="text-slate-200 font-bold">11:15 PM Bedtime</span>
              </li>
            </ul>
          </div>

          {/* Branch 2: Battery */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 border-b border-slate-800 pb-1.5">
              <Battery className="w-3.5 h-3.5" /> <span>Battery</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-300 font-mono">
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Typical morning level</span>
                <span className="text-amber-400 font-bold">{activeProfile.batteryBaseline.typicalMorningLevelPct}%</span>
              </li>
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Consumption patterns</span>
                <span className="text-slate-200 font-bold">{activeProfile.batteryBaseline.avgDailyDrainPctPerHour}% / hr</span>
              </li>
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Charging behavior</span>
                <span className="text-emerald-400 font-bold">{activeProfile.batteryBaseline.chargingWindows[0]}</span>
              </li>
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Commute drain burn</span>
                <span className="text-slate-200 font-bold">~{activeProfile.batteryBaseline.typicalCommuteDrainPct}%</span>
              </li>
            </ul>
          </div>

          {/* Branch 3: Apps */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 border-b border-slate-800 pb-1.5">
              <Smartphone className="w-3.5 h-3.5" /> <span>Apps</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-300 font-mono">
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Frequently used</span>
                <span className="text-slate-200 font-bold truncate block">
                  {activeProfile.appRoutineBaseline.topAppDailyHours[0]?.app || 'Apps'}
                </span>
              </li>
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Time-based usage</span>
                <span className="text-slate-200 font-bold truncate block">
                  {activeProfile.appRoutineBaseline.commuteApps.join(', ')}
                </span>
              </li>
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Context-based usage</span>
                <span className="text-slate-200 font-bold truncate block">
                  {activeProfile.appRoutineBaseline.nightApps.join(', ')}
                </span>
              </li>
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Transition pattern</span>
                <span className="text-emerald-400 font-bold">Markov Order 1</span>
              </li>
            </ul>
          </div>

          {/* Branch 4: Storage */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 border-b border-slate-800 pb-1.5">
              <HardDrive className="w-3.5 h-3.5" /> <span>Storage</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-300 font-mono">
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Growth rate</span>
                <span className="text-slate-200 font-bold">{activeProfile.storageBaseline.avgDailyGrowthMb} MB / day</span>
              </li>
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Media patterns</span>
                <span className="text-slate-200 font-bold">{activeProfile.storageBaseline.primaryGrowthCategory}</span>
              </li>
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Large-file behavior</span>
                <span className="text-amber-400 font-bold">
                  {activeProfile.storageBaseline.currentUsedGb} / {activeProfile.storageBaseline.totalCapacityGb} GB
                </span>
              </li>
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Predicted threshold</span>
                <span className="text-red-400 font-bold">
                  {activeProfile.storageBaseline.predictedDaysUntilCritical} days until 95%
                </span>
              </li>
            </ul>
          </div>

          {/* Branch 5: Device */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 border-b border-slate-800 pb-1.5">
              <Cpu className="w-3.5 h-3.5" /> <span>Device</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-300 font-mono">
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Resource usage</span>
                <span className="text-slate-200 font-bold">{activeProfile.thermalBaseline.idleTempC}°C Idle Temp</span>
              </li>
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Network patterns</span>
                <span className="text-slate-200 font-bold">Home WiFi → 5G Bus</span>
              </li>
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Performance baseline</span>
                <span className="text-emerald-400 font-bold">{activeProfile.thermalBaseline.gamingTempC}°C Max Load</span>
              </li>
              <li className="p-2 rounded-lg bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Thermal envelope</span>
                <span className="text-slate-200 font-bold">+{activeProfile.thermalBaseline.maxSafeAmbientSlope}°C / min</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
