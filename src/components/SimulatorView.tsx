import React, { useState } from 'react';
import { UserProfile, PredictionScenario, FeedbackLog } from '../types';
import { USER_PROFILES } from '../data/profiles';
import { PREDICTION_SCENARIOS } from '../data/scenarios';
import {
  Zap,
  HardDrive,
  Flame,
  CheckCircle2,
  XCircle,
  Sliders,
  TrendingDown,
  Info,
  ChevronRight,
  Sparkles,
  Wifi,
  Battery,
  ShieldAlert,
  ArrowRight,
  RotateCcw
} from 'lucide-react';

export const SimulatorView: React.FC = () => {
  const [selectedProfileId, setSelectedProfileId] = useState<string>('user-sneha');
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>('scenario-commute-battery');
  const [feedbackLogs, setFeedbackLogs] = useState<FeedbackLog[]>([]);
  const [actionState, setActionState] = useState<'PENDING' | 'OPTIMIZED' | 'DISMISSED' | 'CUSTOMIZED'>('PENDING');
  const [activeTabSub, setActiveTabSub] = useState<'TELEMETRY' | 'EVIDENCE' | 'CONTRAST' | 'FEEDBACK'>('TELEMETRY');

  const currentProfile: UserProfile =
    USER_PROFILES.find((p) => p.id === selectedProfileId) || USER_PROFILES[0];

  const currentScenario: PredictionScenario =
    PREDICTION_SCENARIOS.find((s) => s.id === selectedScenarioId) || PREDICTION_SCENARIOS[0];

  // When switching profile, also switch to their associated scenario if applicable
  const handleProfileChange = (profileId: string) => {
    setSelectedProfileId(profileId);
    const relatedScenario = PREDICTION_SCENARIOS.find((s) => s.userProfileId === profileId);
    if (relatedScenario) {
      setSelectedScenarioId(relatedScenario.id);
    }
    setActionState('PENDING');
  };

  const handleScenarioChange = (scenarioId: string) => {
    setSelectedScenarioId(scenarioId);
    const scenario = PREDICTION_SCENARIOS.find((s) => s.id === scenarioId);
    if (scenario) {
      setSelectedProfileId(scenario.userProfileId);
    }
    setActionState('PENDING');
  };

  const handleFeedback = (action: 'OPTIMIZE' | 'SECONDARY' | 'DISMISS' | 'CUSTOMIZE') => {
    const prior = 0.85;
    const adjustment = action === 'OPTIMIZE' ? 0.05 : action === 'DISMISS' ? -0.08 : 0.02;
    const newLog: FeedbackLog = {
      id: `log-${Date.now()}`,
      scenarioId: currentScenario.id,
      actionTaken: action,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      note:
        action === 'OPTIMIZE'
          ? 'User adopted primary proactive recommendation. Model positive reward reinforced.'
          : action === 'DISMISS'
          ? 'User selected Not Now. False-positive penalty applied; routine confidence threshold raised.'
          : 'User modified optimization parameters. Routine sensitivity tuned.',
      priorWeight: prior,
      updatedWeight: Math.min(0.99, Math.max(0.6, prior + adjustment)),
    };
    setFeedbackLogs([newLog, ...feedbackLogs]);
    if (action === 'OPTIMIZE' || action === 'SECONDARY') {
      setActionState('OPTIMIZED');
    } else if (action === 'DISMISS') {
      setActionState('DISMISSED');
    } else {
      setActionState('CUSTOMIZED');
    }
  };

  const resetState = () => {
    setActionState('PENDING');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: Scenario & Profile Selector */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* User Profile Selector */}
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-2 font-semibold">
              1. Active User Behavioral Twin (Personal Baseline):
            </span>
            <div className="flex flex-wrap gap-2">
              {USER_PROFILES.map((profile) => {
                const isSelected = profile.id === selectedProfileId;
                return (
                  <button
                    key={profile.id}
                    id={`btn-profile-${profile.id}`}
                    onClick={() => handleProfileChange(profile.id)}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-left border transition-all ${
                      isSelected
                        ? 'bg-amber-500/10 border-amber-500/60 text-white shadow-sm ring-1 ring-amber-500/30'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                        isSelected ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {profile.name[0]}
                    </div>
                    <div>
                      <div className="text-xs font-bold leading-tight">{profile.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono truncate max-w-[150px]">
                        {profile.archetype.split('&')[0]}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* MVP Prediction Scenarios */}
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-2 font-semibold">
              2. Inject Hackathon Prediction Scenario:
            </span>
            <div className="flex flex-wrap gap-2">
              {PREDICTION_SCENARIOS.map((scenario) => {
                const isSelected = scenario.id === selectedScenarioId;
                const Icon =
                  scenario.category === 'BATTERY_DEFICIT'
                    ? Zap
                    : scenario.category === 'STORAGE_PRESSURE'
                    ? HardDrive
                    : Flame;
                return (
                  <button
                    key={scenario.id}
                    id={`btn-scenario-${scenario.id}`}
                    onClick={() => handleScenarioChange(scenario.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                      isSelected
                        ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20'
                        : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{scenario.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Stage: Virtual iQOO Device (Left) + Intelligence Command Telemetry (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: iQOO Smartphone Virtual Display (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full max-w-[360px] bg-slate-950 rounded-[42px] p-3 border-[6px] border-slate-800 shadow-2xl relative shadow-amber-500/5">
            {/* Phone Screen Outer Frame */}
            <div className="w-full h-[620px] bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 rounded-[34px] overflow-hidden flex flex-col justify-between border border-slate-800/80 relative text-slate-100">
              {/* Wallpaper Ambient Glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(245,158,11,0.08),transparent_70%)] pointer-events-none" />

              {/* Status Bar */}
              <div className="relative z-10 px-5 pt-3 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>08:12</span>
                {/* Punch Hole Camera */}
                <div className="w-4 h-4 rounded-full bg-black border border-slate-800 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-900" />
                </div>
                <div className="flex items-center gap-1.5">
                  <Wifi className="w-3 h-3 text-slate-300" />
                  <span className="text-[10px]">5G</span>
                  <div className="flex items-center gap-0.5 font-bold text-amber-400">
                    <Battery className="w-3.5 h-3.5" />
                    <span>36%</span>
                  </div>
                </div>
              </div>

              {/* Funtouch OS Lockscreen Clock & Date */}
              <div className="relative z-10 px-6 pt-4 text-center">
                <div className="text-[44px] font-extrabold tracking-tight leading-none text-white font-mono">
                  {currentScenario.category === 'BATTERY_DEFICIT'
                    ? '08:12'
                    : currentScenario.category === 'STORAGE_PRESSURE'
                    ? '14:25'
                    : '15:42'}
                </div>
                <p className="text-xs text-slate-400 mt-1 font-medium">Monday, September 22 &bull; 26°C Sunny</p>
                <div className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-800/80 border border-slate-700/60 text-[10px] text-amber-300 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                  <span>iQOO SuperComputing Engine Active</span>
                </div>
              </div>

              {/* Centered Predictive Notification Card (The Core OS Innovation) */}
              <div className="relative z-20 px-3.5 my-auto">
                <div className="bg-slate-900/95 backdrop-blur-xl border border-amber-500/40 rounded-2xl p-4 shadow-2xl shadow-black/80 ring-1 ring-amber-500/20">
                  {/* Card Header */}
                  <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-slate-800/80">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
                        <Sparkles className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="text-[11px] font-extrabold tracking-wide uppercase text-amber-400 font-mono">
                          iQOO Predictive Intelligence
                        </div>
                        <div className="text-[9px] text-slate-400">Contextual Routine Advisory</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/30">
                      {currentScenario.confidenceScore}% Conf.
                    </span>
                  </div>

                  {/* Card Headline & Body */}
                  <h4 className="text-xs font-bold text-white leading-snug mb-1.5">
                    {currentScenario.headline}
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed mb-3">
                    {currentScenario.leadExplanation}
                  </p>

                  {/* Evidence Pill Preview */}
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-2 mb-3 text-[10px] text-slate-300 space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Current Battery:</span>
                      <span className="font-mono text-amber-400 font-bold">36% (vs 78% baseline)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Commute Energy Need:</span>
                      <span className="font-mono text-slate-200">~18.5% (Maps + Audio)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Predicted Arrival State:</span>
                      <span className="font-mono text-red-400 font-bold">14% (Critical Throttle)</span>
                    </div>
                  </div>

                  {/* Human In The Loop Action States */}
                  {actionState === 'PENDING' ? (
                    <div className="space-y-1.5">
                      <button
                        id="btn-primary-action"
                        onClick={() => handleFeedback('OPTIMIZE')}
                        className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/30 transition-all cursor-pointer"
                      >
                        <Zap className="w-3.5 h-3.5 fill-slate-950" />
                        <span>{currentScenario.recommendations.primaryAction.label}</span>
                      </button>

                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          id="btn-secondary-action"
                          onClick={() => handleFeedback('SECONDARY')}
                          className="py-1.5 px-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-[11px] text-slate-200 font-medium transition-all text-center"
                        >
                          {currentScenario.recommendations.secondaryAction.label.split(' ')[0]} Profile
                        </button>
                        <button
                          id="btn-dismiss-action"
                          onClick={() => handleFeedback('DISMISS')}
                          className="py-1.5 px-2 rounded-xl bg-slate-950/60 hover:bg-slate-800/60 border border-slate-800 text-[11px] text-slate-400 hover:text-slate-200 transition-all text-center"
                        >
                          Not Now
                        </button>
                      </div>
                    </div>
                  ) : actionState === 'OPTIMIZED' ? (
                    <div className="bg-emerald-950/50 border border-emerald-500/40 rounded-xl p-2.5 text-center">
                      <div className="flex items-center justify-center gap-1.5 text-emerald-400 font-bold text-xs mb-1">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Proactive Plan Active</span>
                      </div>
                      <p className="text-[10px] text-slate-300">
                        {currentScenario.recommendations.primaryAction.systemExecution}
                      </p>
                      <button
                        onClick={resetState}
                        className="mt-2 text-[10px] text-slate-400 underline hover:text-white flex items-center justify-center gap-1 mx-auto"
                      >
                        <RotateCcw className="w-3 h-3" /> Re-trigger notification
                      </button>
                    </div>
                  ) : (
                    <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-2.5 text-center">
                      <div className="flex items-center justify-center gap-1.5 text-slate-400 font-bold text-xs mb-1">
                        <XCircle className="w-4 h-4" />
                        <span>Dismissed &bull; Feedback Logged</span>
                      </div>
                      <p className="text-[10px] text-slate-400">
                        Threshold updated (+3% penalty) to prevent alert fatigue.
                      </p>
                      <button
                        onClick={resetState}
                        className="mt-2 text-[10px] text-amber-400 underline hover:text-amber-300 flex items-center justify-center gap-1 mx-auto"
                      >
                        <RotateCcw className="w-3 h-3" /> Re-test
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Phone Bottom Gesture Bar */}
              <div className="relative z-10 pb-2 flex justify-center">
                <div className="w-28 h-1 bg-slate-600 rounded-full" />
              </div>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 mt-3 text-center font-mono">
            Simulated on {currentProfile.deviceModel} &bull; Funtouch OS 15 Preview
          </p>
        </div>

        {/* Right: Technical Inspector & ML Evidence Studio (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Sub Navigation Bar */}
          <div className="flex items-center justify-between bg-slate-900/90 border border-slate-800 p-1.5 rounded-xl">
            <div className="flex gap-1">
              <button
                onClick={() => setActiveTabSub('TELEMETRY')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTabSub === 'TELEMETRY'
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Telemetry vs Baseline
              </button>
              <button
                onClick={() => setActiveTabSub('EVIDENCE')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTabSub === 'EVIDENCE'
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                SHAP Feature Attribution
              </button>
              <button
                onClick={() => setActiveTabSub('CONTRAST')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTabSub === 'CONTRAST'
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Reactive vs Predictive
              </button>
              <button
                onClick={() => setActiveTabSub('FEEDBACK')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTabSub === 'FEEDBACK'
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Online Learning Log ({feedbackLogs.length})
              </button>
            </div>
            <div className="text-[10px] font-mono text-amber-400/80 px-2 py-1 bg-amber-500/10 rounded-md border border-amber-500/20 hidden sm:block">
              Inference: {currentScenario.mlMetrics.inferenceLatencyMs}ms
            </div>
          </div>

          {/* Subtab 1: Telemetry Stream vs Personal Baseline Curve */}
          {activeTabSub === 'TELEMETRY' && (
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <span>Trajectory Forecast: Observed Signal vs Personal Normal Envelope</span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    Comparing current device telemetry against {currentProfile.name}&apos;s 28-day baseline.
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-amber-400 rounded-full"></span>
                    <span className="text-slate-300">Live Reading</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-slate-500 border-b border-dashed border-slate-400"></span>
                    <span className="text-slate-400">Personal Baseline</span>
                  </div>
                </div>
              </div>

              {/* Custom High Precision SVG Chart */}
              <div className="h-56 w-full bg-slate-950 rounded-xl p-3 border border-slate-800/80 relative">
                <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.0" />
                    </linearGradient>
                    <linearGradient id="baselineGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#64748b" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#64748b" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Grid Lines */}
                  <line x1="40" y1="20" x2="480" y2="20" stroke="#1e293b" strokeDasharray="3 3" />
                  <line x1="40" y1="60" x2="480" y2="60" stroke="#1e293b" strokeDasharray="3 3" />
                  <line x1="40" y1="100" x2="480" y2="100" stroke="#1e293b" strokeDasharray="3 3" />
                  <line x1="40" y1="140" x2="480" y2="140" stroke="#1e293b" strokeDasharray="3 3" />
                  <line x1="40" y1="180" x2="480" y2="180" stroke="#334155" />

                  {/* Y Axis Labels */}
                  <text x="10" y="24" fill="#64748b" fontSize="10" fontFamily="monospace">100%</text>
                  <text x="15" y="64" fill="#64748b" fontSize="10" fontFamily="monospace">75%</text>
                  <text x="15" y="104" fill="#64748b" fontSize="10" fontFamily="monospace">50%</text>
                  <text x="15" y="144" fill="#64748b" fontSize="10" fontFamily="monospace">25%</text>
                  <text x="20" y="184" fill="#64748b" fontSize="10" fontFamily="monospace">0%</text>

                  {/* Shaded Normal Baseline Area */}
                  <path
                    d="M 50 40 L 120 48 L 190 60 L 260 68 L 330 72 L 400 95 L 470 102 L 470 180 L 50 180 Z"
                    fill="url(#baselineGradient)"
                  />
                  {/* Baseline Curve */}
                  <path
                    d="M 50 40 L 120 48 L 190 60 L 260 68 L 330 72 L 400 95 L 470 102"
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />

                  {/* Live Telemetry Shaded Curve */}
                  <path
                    d="M 50 118 L 120 122 L 190 126 L 260 128 L 330 130 L 400 156 L 470 172 L 470 180 L 50 180 Z"
                    fill="url(#areaGradient)"
                  />
                  {/* Live Telemetry Curve */}
                  <path
                    d="M 50 118 L 120 122 L 190 126 L 260 128 L 330 130 L 400 156 L 470 172"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3"
                  />

                  {/* Trigger Point Circle at 08:12 AM */}
                  <circle cx="260" cy="128" r="5" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
                  <line x1="260" y1="20" x2="260" y2="180" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="2 2" />
                  <text x="265" y="45" fill="#ef4444" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    08:12 AM TRIGGER
                  </text>
                  <text x="265" y="58" fill="#fca5a5" fontSize="9" fontFamily="monospace">
                    Δ = -42% Deficit Detected
                  </text>

                  {/* Projected Critical State Point */}
                  <circle cx="470" cy="172" r="4" fill="#dc2626" />
                  <text x="395" y="194" fill="#f87171" fontSize="9" fontFamily="monospace">
                    09:15 AM (14% Shutoff)
                  </text>
                </svg>
              </div>

              {/* Telemetry Stream Data Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
                <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-2.5">
                  <div className="text-[10px] text-slate-400 font-mono uppercase">Pre-Commute Delta</div>
                  <div className="text-sm font-bold text-red-400 font-mono">-42% Below Norm</div>
                  <div className="text-[10px] text-slate-400">Personal norm: 78%</div>
                </div>
                <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-2.5">
                  <div className="text-[10px] text-slate-400 font-mono uppercase">Commute Energy</div>
                  <div className="text-sm font-bold text-amber-300 font-mono">18.5% ± 2.1%</div>
                  <div className="text-[10px] text-slate-400">Maps + Audio + 5G</div>
                </div>
                <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-2.5">
                  <div className="text-[10px] text-slate-400 font-mono uppercase">Markov Routine Conf.</div>
                  <div className="text-sm font-bold text-emerald-400 font-mono">94.2% Stability</div>
                  <div className="text-[10px] text-slate-400">Mon 08:30 transit</div>
                </div>
                <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-2.5">
                  <div className="text-[10px] text-slate-400 font-mono uppercase">Model Architecture</div>
                  <div className="text-sm font-bold text-slate-200 font-mono">Quantile GBDT</div>
                  <div className="text-[10px] text-slate-400">Asymmetric 10th percentile</div>
                </div>
              </div>
            </div>
          )}

          {/* Subtab 2: SHAP Feature Attribution Drawer */}
          {activeTabSub === 'EVIDENCE' && (
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-amber-400" />
                  <span>Explainable AI: Feature Attribution (Why Was This Triggered?)</span>
                </h3>
                <p className="text-xs text-slate-400">
                  SHAP-inspired weights highlighting the exact mathematical drivers behind the model&apos;s output.
                </p>
              </div>

              <div className="space-y-3">
                {currentScenario.evidenceList.map((item, idx) => (
                  <div key={idx} className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-3.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{item.feature}</span>
                        {item.isPrimaryDriver && (
                          <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-red-500/10 text-red-300 border border-red-500/30">
                            Primary Driver
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-mono font-bold text-amber-400">
                        Impact: +{item.impactScore}%
                      </span>
                    </div>

                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"
                        style={{ width: `${item.impactScore}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono pt-1 text-slate-400">
                      <span>Observed: <strong className="text-slate-200">{item.currentValue}</strong></span>
                      <span>Baseline: <strong className="text-slate-300">{item.baselineValue}</strong></span>
                      <span className="text-amber-300">{item.deviation}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-200/90 leading-relaxed">
                  <strong>Zero Black-Box Guarantees:</strong> In Funtouch OS, users can always tap &quot;Why?&quot; on any notification to verify that no opaque cloud tracker or arbitrary heuristic is modifying their system state.
                </p>
              </div>
            </div>
          )}

          {/* Subtab 3: Reactive vs Predictive Contrast */}
          {activeTabSub === 'CONTRAST' && (
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <TrendingDown className="w-4 h-4 text-amber-400" />
                  <span>The Reactive Friction Trap vs iQOO Predictive OS</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Direct side-by-side comparison of standard Android heuristics vs our proactive engine.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Traditional Reactive Card */}
                <div className="bg-red-950/20 border border-red-500/30 rounded-xl p-4 space-y-2.5">
                  <div className="flex items-center gap-2 text-red-400 font-bold text-xs">
                    <XCircle className="w-4 h-4" />
                    <span>Traditional Reactive Smartphone</span>
                  </div>
                  <div className="text-xs text-slate-300 leading-relaxed">
                    <strong>Heuristic Behavior:</strong> {currentScenario.reactiveVsPredictive.reactiveBehavior}
                  </div>
                  <div className="text-xs text-red-300/90 bg-red-950/40 p-2.5 rounded-lg border border-red-500/20">
                    <strong>User Friction:</strong> {currentScenario.reactiveVsPredictive.reactiveConsequence}
                  </div>
                </div>

                {/* iQOO Predictive Card */}
                <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-4 space-y-2.5">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>iQOO Predictive OS</span>
                  </div>
                  <div className="text-xs text-slate-300 leading-relaxed">
                    <strong>Proactive Action:</strong> {currentScenario.reactiveVsPredictive.predictiveAction}
                  </div>
                  <div className="text-xs text-emerald-300/90 bg-emerald-950/40 p-2.5 rounded-lg border border-emerald-500/20">
                    <strong>User Benefit:</strong> {currentScenario.reactiveVsPredictive.predictiveBenefit}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Subtab 4: Online Learning & Bayesian Adaptation */}
          {activeTabSub === 'FEEDBACK' && (
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Online Bayesian Model Adaptation Monitor</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Demonstrates how human interactions update local confidence weights in real-time.
                </p>
              </div>

              {feedbackLogs.length === 0 ? (
                <div className="text-center py-8 bg-slate-950/50 rounded-xl border border-dashed border-slate-800 text-slate-400 text-xs">
                  Interact with the phone card on the left ([FlashCharge], [Profile], or [Not Now]) to record live adaptation events.
                </div>
              ) : (
                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {feedbackLogs.map((log) => (
                    <div
                      key={log.id}
                      className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-3 flex items-start justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-mono text-[10px] px-2 py-0.5 rounded-md font-bold ${
                              log.actionTaken === 'OPTIMIZE'
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : log.actionTaken === 'DISMISS'
                                ? 'bg-red-500/20 text-red-300'
                                : 'bg-amber-500/20 text-amber-300'
                            }`}
                          >
                            {log.actionTaken}
                          </span>
                          <span className="text-slate-400 text-[10px] font-mono">{log.timestamp}</span>
                        </div>
                        <p className="text-slate-300 text-[11px] mt-1">{log.note}</p>
                      </div>
                      <div className="text-right shrink-0 font-mono text-[11px]">
                        <span className="text-slate-400">Weight: </span>
                        <span className="text-slate-300">{log.priorWeight.toFixed(2)}</span>
                        <ArrowRight className="inline w-3 h-3 mx-1 text-amber-400" />
                        <span className="text-amber-400 font-bold">{log.updatedWeight.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
                <span>Current Routine Sensitivity Gating:</span>
                <span className="text-emerald-400 font-bold">88.2% Calibrated Precision</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
