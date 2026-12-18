import React, { useState } from 'react';
import {
  Eye,
  Brain,
  Search,
  TrendingUp,
  HelpCircle,
  Zap,
  User,
  RotateCcw,
  Sparkles,
  ChevronRight,
  Code2,
  CheckCircle2,
  ArrowDown
} from 'lucide-react';

interface LoopStep {
  id: string;
  stepNumber: number;
  label: string;
  sublabel: string;
  question: string;
  details: string;
  inputs: string[];
  outputs: string[];
  codeSnippet: string;
}

export const IntelligenceLoop: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const steps: LoopStep[] = [
    {
      id: 'step-observe',
      stepNumber: 1,
      label: 'OBSERVE',
      sublabel: 'Collect device signals',
      question: 'What is the device currently doing?',
      details:
        'Continuously ingests non-intrusive, low-overhead OS signals via passive event receivers: battery level, app transitions, screen state, storage growth, and network connection.',
      inputs: ['BatteryManager (level, temp)', 'UsageStatsManager (foreground apps)', 'StorageStatsManager', 'NetworkCapabilities (WiFi/5G)'],
      outputs: ['Normalized Raw Telemetry Vector', 'Ring Buffer SQL Record'],
      codeSnippet: `// Passive BroadcastReceiver — Zero CPU polling
override fun onReceive(context: Context, intent: Intent) {
    val level = intent.getIntExtra(BatteryManager.EXTRA_LEVEL, -1)
    val temp = intent.getIntExtra(BatteryManager.EXTRA_TEMPERATURE, 0) / 10f
    TelemetryRingBuffer.insertAsync(level, temp, System.currentTimeMillis())
}`,
    },
    {
      id: 'step-learn',
      stepNumber: 2,
      label: 'LEARN',
      sublabel: 'Build personal baseline',
      question: 'What is normal for THIS specific user and device?',
      details:
        'Computes the Personal Device Twin—a rolling 28-day statistical baseline (EWMA mean, standard deviation envelope, and cyclical time-of-day matrices).',
      inputs: ['Historical telemetry buffer', '28-day time-stamped logs', 'App usage duration histograms'],
      outputs: ['Personal Normal Operating Envelope (μ, σ)', 'App Markov Transition Matrix'],
      codeSnippet: `// Rolling Exponentially Weighted Moving Baseline
fun updatePersonalBaseline(signal: Float, alpha: Float = 0.05f) {
    rollingMean = (alpha * signal) + ((1f - alpha) * rollingMean)
    val variance = (signal - rollingMean).pow(2)
    rollingStd = sqrt((alpha * variance) + ((1f - alpha) * rollingStd.pow(2)))
}`,
    },
    {
      id: 'step-understand',
      stepNumber: 3,
      label: 'UNDERSTAND',
      sublabel: 'Recognize context/pattern',
      question: 'What routine or state is currently active?',
      details:
        'Recognizes whether the user is preparing for a weekday commute, engaging in competitive gaming, or reading an article, distinguishing intentional load from runaway leaks.',
      inputs: ['Current time (Mon 08:12 AM)', 'Foreground app state (Chrome / Maps)', 'Recent app switch sequence'],
      outputs: ['Classified Context: "Weekday Commute Routine"', 'Context Adherence Score: 94%'],
      codeSnippet: `// Contextual Transition Matcher
val pCommute = markovChain.getTransitionProbability(
    currentState = "MorningPrep",
    targetState = "CommuteNavigation",
    temporalBin = "Mon_0830"
) // Returns 0.94 probability of impending transit routine`,
    },
    {
      id: 'step-predict',
      stepNumber: 4,
      label: 'PREDICT',
      sublabel: 'What happens next?',
      question: 'Is upcoming user or device friction likely?',
      details:
        'Instead of waiting for battery to hit 20% or storage to hit zero, the engine forecasts future resource state 30–90 minutes (or 3–5 days) into the future.',
      inputs: ['Current state (36% battery)', 'Context burn rate (18.5% for commute)', 'Personal baseline deficit (-42%)'],
      outputs: ['Predicted Arrival State: 14% (Critical Throttle)', 'Predicted Horizon: 56 minutes to friction'],
      codeSnippet: `// Quantile Asymmetric Discharge Forecaster (LightGBM)
val predictedLevelAtArrival = quantileModel.predictPessimistic(
    currentBattery = 36f,
    expectedRoutineBurn = 18.5f,
    cellularHandoffPenalty = 3.2f
) // Output: 14.3% (Below 15% system emergency throttle threshold)`,
    },
    {
      id: 'step-explain',
      stepNumber: 5,
      label: 'EXPLAIN + CONFIDENCE',
      sublabel: 'Calculate confidence & evidence',
      question: 'Why did the system make this prediction?',
      details:
        'Computes mathematical feature attribution (SHAP-style) and calibrated confidence to ensure zero black-box confusion. The user sees exactly why the alert triggered.',
      inputs: ['Model leaf contributions', 'Delta vs Personal Baseline (-42%)', 'Historical commute frequency'],
      outputs: ['Calibrated Confidence: 89.4%', 'Evidence Card: "Battery 42% below morning baseline"'],
      codeSnippet: `val evidence = EvidenceReport(
    confidence = 0.894f,
    primaryDriver = "Pre-Commute Deficit (-42% vs 78% baseline)",
    secondaryDriver = "High Routine Adherence (P=0.94)",
    timeToFriction = 56 /* minutes */
)`,
    },
    {
      id: 'step-recommend',
      stepNumber: 6,
      label: 'RECOMMEND / PREPARE',
      sublabel: 'Suggest action or safe preparation',
      question: 'How can the impending friction be avoided?',
      details:
        'Formulates a concrete, zero-friction remedy tailored to iQOO hardware (e.g. 7-minute 120W FlashCharge prompt or 1-tap Commute Isolation Profile).',
      inputs: ['Available charging tech (iQOO 120W)', 'Predicted energy deficit (+32% needed)', 'Non-vital background sync candidates'],
      outputs: ['Primary Action: 7-Min FlashCharge', 'Secondary Action: Smart Commute Eco Profile'],
      codeSnippet: `val proactivePrompt = ActionPrompt(
    headline = "Battery Deficit Predicted for 08:30 AM Transit",
    recommendation = "Plug in for 7 minutes on 120W FlashCharge for +32% buffer",
    oneTapRemedy = "Activate Commute Isolation Profile"
)`,
    },
    {
      id: 'step-user',
      stepNumber: 7,
      label: 'USER DECIDES',
      sublabel: 'Human-in-the-loop control',
      question: 'Does the user approve, modify, or ignore?',
      details:
        'The OS never performs destructive or unexpected changes in secret. The user retains complete autonomy via clear, 1-tap interaction pills.',
      inputs: ['User touch interaction', 'Choices: [FlashCharge / Optimize] | [Customise] | [Not Now]'],
      outputs: ['Decision Event: ADOPTED | DISMISSED | TUNED', 'User Latency (response time)'],
      codeSnippet: `fun onUserDecision(decision: DecisionType) {
    when(decision) {
        DecisionType.OPTIMIZE -> executePreparation()
        DecisionType.NOT_NOW -> deferWithoutPenalty()
        DecisionType.CUSTOMIZE -> openParametersSheet()
    }
}`,
    },
    {
      id: 'step-feedback',
      stepNumber: 8,
      label: 'FEEDBACK',
      sublabel: 'Capture learning signal',
      question: 'Was this prediction useful and accurate?',
      details:
        'Converts user behavior into a mathematical learning signal. If the user dismissed, a false-positive penalty is queued; if adopted, positive reinforcement is logged.',
      inputs: ['Decision outcome', 'Actual device state at arrival (ground truth)', 'Time elapsed'],
      outputs: ['Reward Metric: +1.0 (Accepted) / -0.5 (Dismissed)', 'Error Delta (Predicted vs Actual)'],
      codeSnippet: `val feedbackSignal = FeedbackRecord(
    scenario = "CommuteDeficit",
    accepted = userAccepted,
    predictionError = abs(actualArrivalBattery - predictedArrivalBattery),
    timestamp = System.currentTimeMillis()
)`,
    },
    {
      id: 'step-update',
      stepNumber: 9,
      label: 'UPDATE PERSONAL MODEL ↺',
      sublabel: 'Continuous model improvement',
      question: 'How does the model get smarter tomorrow?',
      details:
        'Updates Bayesian prior weights and adjusts the routine trigger bar. If the user clicked "Not Now", the confidence threshold rises to prevent future alert fatigue. The loop returns to OBSERVE.',
      inputs: ['Feedback record', 'Current confidence threshold (85%)', 'Updated routine sample'],
      outputs: ['Calibrated Confidence Gating (88%)', 'Reinforced Personal Device Twin'],
      codeSnippet: `// Online Bayesian Prior & Threshold Adjustment
fun recalibrateThresholds(feedback: FeedbackRecord) {
    if (!feedback.accepted) {
        // Raise trigger bar for this routine window to eliminate nagging
        routineConfidenceGate = min(0.95f, routineConfidenceGate + 0.03f)
    } else {
        reinforcePriorWeights(feedback.scenario)
    }
    // Loop closes and returns to OBSERVE
}`,
    },
  ];

  const currentStep = steps[activeStepIndex];

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider mb-2">
            <RotateCcw className="w-4 h-4" /> The Central Architecture Concept
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            The Core Intelligence Loop: From Observation to Self-Correction
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
            Unlike static battery managers or prompt-based chatbots, iQOO Predictive OS operates as a <strong>continuous closed loop</strong>. Click any node in the loop below to trace the exact execution lifecycle.
          </p>
        </div>
      </div>

      {/* Interactive 9-Step Circular Horizontal Stepper */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-xl">
        <div className="flex items-center justify-between overflow-x-auto pb-4 gap-2">
          {steps.map((step, idx) => {
            const isSelected = idx === activeStepIndex;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStepIndex(idx)}
                className={`flex flex-col items-center min-w-[105px] p-3 rounded-2xl border transition-all text-center relative ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-lg shadow-amber-500/25 ring-2 ring-amber-400/40'
                    : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-[11px] font-bold mb-1.5 ${
                    isSelected ? 'bg-slate-950 text-amber-400' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {step.stepNumber}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider block font-mono leading-tight">
                  {step.label}
                </span>
                <span className={`text-[9px] truncate max-w-[90px] mt-0.5 ${isSelected ? 'text-slate-900' : 'text-slate-500'}`}>
                  {step.sublabel}
                </span>

                {/* Connecting arrow for all but last */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 text-slate-700">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Step Inspector Card */}
        <div className="mt-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-inner space-y-5">
          {/* Header of Active Step */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-2">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-mono font-bold text-sm">
                #{currentStep.stepNumber}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-white font-mono tracking-wide">
                    {currentStep.label}
                  </h3>
                  <span className="text-xs text-amber-400 font-mono">
                    &bull; {currentStep.sublabel}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-serif italic">
                  Key Question: &ldquo;{currentStep.question}&rdquo;
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                disabled={activeStepIndex === 0}
                onClick={() => setActiveStepIndex(prev => prev - 1)}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-xs font-mono text-slate-300"
              >
                Previous Step
              </button>
              <button
                disabled={activeStepIndex === steps.length - 1}
                onClick={() => setActiveStepIndex(prev => prev + 1)}
                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-30 text-xs font-mono text-slate-950 font-bold"
              >
                Next Step
              </button>
            </div>
          </div>

          {/* Description & Data Contracts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-4">
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono mb-1.5">
                  Execution Description:
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {currentStep.details}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="text-[10px] font-mono uppercase text-slate-400 font-bold mb-1.5 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span> Ingested Signals / Inputs:
                  </div>
                  <ul className="space-y-1 text-[11px] text-slate-300 font-mono">
                    {currentStep.inputs.map((inp, i) => (
                      <li key={i} className="truncate">&bull; {inp}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="text-[10px] font-mono uppercase text-slate-400 font-bold mb-1.5 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Produced Artifacts / Outputs:
                  </div>
                  <ul className="space-y-1 text-[11px] text-slate-300 font-mono">
                    {currentStep.outputs.map((out, i) => (
                      <li key={i} className="truncate">&bull; {out}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Code Implementation Snippet */}
            <div className="lg:col-span-5 bg-slate-950 rounded-xl p-3.5 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 border-b border-slate-800 pb-1.5">
                <span className="flex items-center gap-1">
                  <Code2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>On-Device Engine Implementation</span>
                </span>
                <span className="text-amber-400 font-semibold">Kotlin / TFLite</span>
              </div>
              <pre className="text-[10px] font-mono text-slate-300 overflow-x-auto leading-snug p-1">
                {currentStep.codeSnippet}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
