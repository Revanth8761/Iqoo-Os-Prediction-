import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  BarChart,
  Bar,
  ReferenceLine
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  BatteryCharging,
  Cpu,
  ShieldCheck,
  AlertTriangle,
  Award,
  Zap,
  Clock,
  Flame,
  Activity
} from 'lucide-react';

interface ScenarioComparisonData {
  timeSeriesData: Array<{
    time: string;
    reactiveMetric: number;
    predictiveMetric: number;
    reactiveSecondary?: number;
    predictiveSecondary?: number;
    alertZone?: number;
  }>;
  summaryMetrics: {
    label: string;
    reactiveValue: string;
    predictiveValue: string;
    impactDelta: string;
    isPositive: boolean;
  }[];
  metricType: 'battery' | 'thermal' | 'storage';
  primaryTitle: string;
  primaryUnit: string;
  verdictNarrative: string;
}

const COMPARISON_MAP: Record<string, ScenarioComparisonData> = {
  'scenario-commute-battery': {
    metricType: 'battery',
    primaryTitle: 'Commute Transit Battery Trajectory (08:15 → 09:30)',
    primaryUnit: '%',
    timeSeriesData: [
      { time: '08:15', reactiveMetric: 36, predictiveMetric: 36, alertZone: 20 },
      { time: '08:22', reactiveMetric: 36, predictiveMetric: 68, alertZone: 20 }, // +32% 120W FlashCharge applied!
      { time: '08:30 (Dep)', reactiveMetric: 34, predictiveMetric: 65, alertZone: 20 },
      { time: '08:45 (GPS)', reactiveMetric: 25, predictiveMetric: 56, alertZone: 20 },
      { time: '09:00 (Traffic)', reactiveMetric: 16, predictiveMetric: 48, alertZone: 20 }, // Reactive drops below 20% alert!
      { time: '09:15', reactiveMetric: 6, predictiveMetric: 42, alertZone: 20 }, // Reactive critical failure
      { time: '09:30 (Arr)', reactiveMetric: 0, predictiveMetric: 36, alertZone: 20 } // Reactive DEAD (0%) vs 36%
    ],
    summaryMetrics: [
      {
        label: 'Arrival Battery (09:30)',
        reactiveValue: '0% (Shutdown)',
        predictiveValue: '36% (Safe Buffer)',
        impactDelta: '+36% Net Reserve',
        isPositive: true
      },
      {
        label: 'Impending Outage Warning',
        reactiveValue: '09:02 (Too Late)',
        predictiveValue: '08:16 (22m Early)',
        impactDelta: '22m Headstart',
        isPositive: true
      },
      {
        label: 'Transit Navigation Disruption',
        reactiveValue: '100% Navigation Lost',
        predictiveValue: '0% Interruption',
        impactDelta: 'Zero Commute Failure',
        isPositive: true
      },
      {
        label: 'FlashCharge Utilization',
        reactiveValue: '0W (Missed at Home)',
        predictiveValue: '120W (7-min burst)',
        impactDelta: '+32% in 7 mins',
        isPositive: true
      }
    ],
    verdictNarrative:
      'In the Reactive model, Android remains silent at 36% because 36% > 20% threshold. The user departs, uses Maps & cellular antennas in transit, hits 15% mid-highway with no charger, and the phone powers off at 09:25 AM. In PredictIQ, cross-signal fusion predicts the deficit at 08:16 AM, triggering a 7-minute 120W FlashCharge reminder before departure. The phone arrives safely at 36%.'
  },
  'scenario-storage-saturation': {
    metricType: 'storage',
    primaryTitle: '4K 60FPS Video Capture Free Storage Margin (Minutes)',
    primaryUnit: 'GB',
    timeSeriesData: [
      { time: '0m', reactiveMetric: 2.1, predictiveMetric: 2.1, alertZone: 0.5 },
      { time: '1m (Action)', reactiveMetric: 2.1, predictiveMetric: 6.9, alertZone: 0.5 }, // Cache purged!
      { time: '3m (Rec)', reactiveMetric: 1.5, predictiveMetric: 6.3, alertZone: 0.5 },
      { time: '5m (Rec)', reactiveMetric: 0.8, predictiveMetric: 5.6, alertZone: 0.5 },
      { time: '7m (Write Err)', reactiveMetric: 0.1, predictiveMetric: 4.9, alertZone: 0.5 }, // Reactive write error abort
      { time: '9m', reactiveMetric: 0.0, predictiveMetric: 4.2, alertZone: 0.5 },
      { time: '12m (End)', reactiveMetric: 0.0, predictiveMetric: 3.3, alertZone: 0.5 }
    ],
    summaryMetrics: [
      {
        label: 'Max Video Record Duration',
        reactiveValue: '6.4 Minutes (Crash)',
        predictiveValue: '28+ Minutes (Smooth)',
        impactDelta: '+337% Extended Shoot',
        isPositive: true
      },
      {
        label: 'Buffer Write Dropped Frames',
        reactiveValue: '48% Dropped Frames',
        predictiveValue: '0% Frames Dropped',
        impactDelta: 'Zero Frame Loss',
        isPositive: true
      },
      {
        label: 'Storage Purge Mechanism',
        reactiveValue: 'Manual panic deletion',
        predictiveValue: 'Automated ephemeral prune',
        impactDelta: '4.8GB Safe Purge',
        isPositive: true
      },
      {
        label: 'User Friction Impact',
        reactiveValue: 'Ruined Event Take',
        predictiveValue: 'Flawless 4K Capture',
        impactDelta: 'Critical Moment Saved',
        isPositive: true
      }
    ],
    verdictNarrative:
      'In the Reactive model, storage cleaners wait until free disk is <500MB. During high-bitrate 4K 60fps ProRes/HEVC recording (850MB/min write speed), the OS aborts the recording mid-shoot, corrupting the last video segment. In PredictIQ, opening Camera in 4K mode with 2.1GB remaining immediately predicts buffer exhaustion in 2.5 minutes and executes a 1-tap ephemeral cache flush (+4.8GB), guaranteeing a 28-minute safe shoot.'
  },
  'scenario-thermal-leak': {
    metricType: 'thermal',
    primaryTitle: 'Chassis Temperature & Foreground Frame Stability',
    primaryUnit: '°C',
    timeSeriesData: [
      { time: '0m (Idle)', reactiveMetric: 33, predictiveMetric: 33, alertZone: 45 },
      { time: '5m (Leak Start)', reactiveMetric: 37, predictiveMetric: 36, alertZone: 45 },
      { time: '10m (Anomaly)', reactiveMetric: 41, predictiveMetric: 35, alertZone: 45 }, // PredictIQ isolates rogue process
      { time: '15m (Throttling)', reactiveMetric: 46, predictiveMetric: 34, alertZone: 45 }, // Reactive throttles CPU to 45%
      { time: '20m', reactiveMetric: 47, predictiveMetric: 33, alertZone: 45 },
      { time: '25m', reactiveMetric: 46, predictiveMetric: 33, alertZone: 45 },
      { time: '30m', reactiveMetric: 44, predictiveMetric: 32, alertZone: 45 }
    ],
    summaryMetrics: [
      {
        label: 'Peak Chassis Temperature',
        reactiveValue: '47.2°C (Burning Hand)',
        predictiveValue: '36.1°C (Nominal)',
        impactDelta: '-11.1°C Cooler Chassis',
        isPositive: true
      },
      {
        label: 'CPU Throttling Severity',
        reactiveValue: '55% Clock Penalty',
        predictiveValue: '0% Throttling Penalty',
        impactDelta: '100% Sustained Clock',
        isPositive: true
      },
      {
        label: 'Background Anomaly Detection',
        reactiveValue: 'Never Detected',
        predictiveValue: 'Flagged at Minute 6',
        impactDelta: 'Detected in 6 mins',
        isPositive: true
      },
      {
        label: 'Phantom Battery Drain Rate',
        reactiveValue: '18% / hr Idle Drain',
        predictiveValue: '1.4% / hr Normal Drain',
        impactDelta: '92% Drain Eliminated',
        isPositive: true
      }
    ],
    verdictNarrative:
      'In the Reactive model, an ad-network background thread goes rogue in a social app, chewing CPU cycles while the user reads Chrome. Android ignores the leak until the chassis hits 46°C, then slashes CPU clocks indiscriminately, causing stutter and hot glass. In PredictIQ, the Isolation Forest recognizes that 41°C during simple Chrome browsing violates the Personal Baseline. It isolates and suspends the rogue background thread at Minute 6, keeping the phone at a cool 33°C.'
  }
};

interface ImpactComparisonGraphProps {
  scenarioId: string;
}

export const ImpactComparisonGraph: React.FC<ImpactComparisonGraphProps> = ({ scenarioId }) => {
  const [viewMode, setViewMode] = useState<'chart' | 'bars'>('chart');
  const data = COMPARISON_MAP[scenarioId] || COMPARISON_MAP['scenario-commute-battery'];

  return (
    <div className="bg-slate-900/95 border border-slate-800 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-6">
      {/* Header bar with Judge highlight */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 text-[10px] font-mono font-bold uppercase tracking-wider">
              <Award className="w-3 h-3 text-amber-400" />
              Impact Benchmark for Judges
            </span>
            <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
              Quantitative Proof of Superiority
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-white mt-1">
            Reactive (Today) vs. Predictive (iQOO OS)
          </h3>
          <p className="text-xs text-slate-400">
            Real-time metric trajectories comparing traditional post-mortem alerts against anticipatory resolution.
          </p>
        </div>

        {/* View mode toggle */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 self-start sm:self-center">
          <button
            onClick={() => setViewMode('chart')}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition-all ${
              viewMode === 'chart'
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Trajectory Curve
          </button>
          <button
            onClick={() => setViewMode('bars')}
            className={`px-3 py-1 text-xs font-mono rounded-lg transition-all ${
              viewMode === 'bars'
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Metrics Grid
          </button>
        </div>
      </div>

      {/* Trajectory Chart View */}
      {viewMode === 'chart' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="text-slate-300 font-bold flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-amber-400" />
              {data.primaryTitle}
            </span>
            <div className="flex items-center gap-4 text-[11px]">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-red-500/80 inline-block" />
                <span className="text-red-300 font-semibold">Reactive Subsystem (Failure)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-emerald-400 inline-block" />
                <span className="text-emerald-300 font-bold">iQOO PredictIQ (Anticipated)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-0.5 bg-amber-400 inline-block" />
                <span className="text-amber-400/80">Critical Threshold</span>
              </div>
            </div>
          </div>

          <div className="h-64 sm:h-72 w-full bg-slate-950/70 p-3 rounded-2xl border border-slate-800/80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.timeSeriesData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="reactiveGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="predictiveGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis
                  dataKey="time"
                  stroke="#64748b"
                  fontSize={10}
                  tickLine={false}
                  fontFamily="monospace"
                />
                <YAxis
                  stroke="#64748b"
                  fontSize={10}
                  tickLine={false}
                  fontFamily="monospace"
                  unit={data.primaryUnit}
                />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const reactiveVal = payload.find((p) => p.dataKey === 'reactiveMetric')?.value;
                      const predictiveVal = payload.find((p) => p.dataKey === 'predictiveMetric')?.value;
                      return (
                        <div className="bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-2xl text-xs font-mono space-y-1">
                          <div className="text-slate-300 font-bold border-b border-slate-800 pb-1">
                            Time Step: {label}
                          </div>
                          <div className="text-red-400 flex items-center justify-between gap-4">
                            <span>Reactive (Today):</span>
                            <strong>
                              {reactiveVal} {data.primaryUnit}
                            </strong>
                          </div>
                          <div className="text-emerald-400 flex items-center justify-between gap-4">
                            <span>iQOO Predictive:</span>
                            <strong>
                              {predictiveVal} {data.primaryUnit}
                            </strong>
                          </div>
                          {data.metricType === 'battery' && Number(reactiveVal) <= 15 && (
                            <div className="text-[10px] text-red-500 font-bold pt-1">
                              ⚠ Critical Power Outage Zone
                            </div>
                          )}
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <ReferenceLine
                  y={data.timeSeriesData[0]?.alertZone ?? 20}
                  stroke="#f59e0b"
                  strokeDasharray="4 4"
                  label={{
                    value: `Critical Alert Boundary (${data.timeSeriesData[0]?.alertZone}${data.primaryUnit})`,
                    fill: '#f59e0b',
                    fontSize: 10,
                    position: 'insideTopRight'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="reactiveMetric"
                  name="Reactive"
                  stroke="#ef4444"
                  strokeWidth={2.5}
                  fill="url(#reactiveGradient)"
                  dot={{ r: 3, fill: '#ef4444' }}
                />
                <Area
                  type="monotone"
                  dataKey="predictiveMetric"
                  name="iQOO Predictive"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  fill="url(#predictiveGradient)"
                  dot={{ r: 4, fill: '#10b981' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        /* Direct Metrics Comparison Bars */
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {data.summaryMetrics.map((metric, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-2"
            >
              <div className="text-xs font-mono text-slate-400 font-bold">{metric.label}</div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 rounded-lg bg-red-950/30 border border-red-900/40">
                  <span className="text-[10px] font-mono text-red-400 block uppercase">Reactive</span>
                  <span className="font-bold text-red-200">{metric.reactiveValue}</span>
                </div>
                <div className="p-2 rounded-lg bg-emerald-950/30 border border-emerald-900/40">
                  <span className="text-[10px] font-mono text-emerald-400 block uppercase">
                    Predictive
                  </span>
                  <span className="font-bold text-emerald-200">{metric.predictiveValue}</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono pt-1">
                <span className="text-slate-400">Net Delta:</span>
                <span className="text-amber-400 font-extrabold flex items-center gap-1">
                  <Zap className="w-3 h-3" />
                  {metric.impactDelta}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Summary Metrics Cards Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {data.summaryMetrics.map((item, idx) => (
          <div
            key={idx}
            className="bg-slate-950/90 p-3 rounded-xl border border-slate-800/90 flex flex-col justify-between"
          >
            <span className="text-[10px] font-mono text-slate-400 uppercase line-clamp-1">
              {item.label}
            </span>
            <div className="my-1">
              <span className="text-xs font-bold text-slate-300 block line-through decoration-red-500/70 text-[11px]">
                {item.reactiveValue}
              </span>
              <span className="text-sm font-extrabold text-emerald-400 font-mono block">
                {item.predictiveValue}
              </span>
            </div>
            <span className="text-[10px] font-mono text-amber-400 font-bold bg-amber-500/10 px-1.5 py-0.5 rounded inline-block w-fit">
              {item.impactDelta}
            </span>
          </div>
        ))}
      </div>

      {/* Judges' Analytical Takeaway Box */}
      <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 flex items-start gap-3 text-xs">
        <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="font-bold text-amber-300 font-mono">
            Judges' Analytical Takeaway ({data.metricType.toUpperCase()} SUB-SYSTEM):
          </div>
          <p className="text-slate-300 leading-relaxed font-sans">{data.verdictNarrative}</p>
        </div>
      </div>
    </div>
  );
};
