import { SlideData } from '../types';

export const PITCH_SLIDES: SlideData[] = [
  {
    number: 1,
    durationSec: 15,
    title: 'iQOO Predictive OS',
    tagline: 'From Reactive → Adaptive → Predictive',
    keyPoints: [
      'Official Definition: A personalized intelligence layer that learns how each user and device normally behave, connects real-time and historical signals, predicts upcoming user or device friction, and proactively recommends or prepares an action before the problem occurs.',
      'Not replacing Funtouch OS: Demonstrating how predictive intelligence becomes a native capability.',
      'Team Synergy: 1 CS/Cybersecurity Lead + 2 AI/ML Engineers.',
    ],
    visualPrompt: 'iQOO flagship silhouette showing the paradigm shift: Reactive (Past) → Adaptive (Context) → Predictive (iQOO OS).',
    speakerScript:
      '"Good morning judges. Today\'s smartphone operating systems are primarily reactive — they respond only after a problem occurs or after you manually fiddle with settings. Today, we introduce iQOO Predictive OS: from reactive to adaptive to predictive. Our system learns the relationship between you and your device, connects multiple signals, and predicts upcoming user or device friction before you ever feel it."',
    qAndAPrep: 'Deliver the official one-liner with confidence: "A personalized intelligence layer that learns normal behavior, connects cross-signals, and predicts upcoming user or device friction before the problem occurs."',
  },
  {
    number: 2,
    durationSec: 15,
    title: 'The Real Problem: Signals Trapped in Silos',
    tagline: 'Smartphones Have Massive Telemetry, but Zero Cross-Signal Reasoning',
    keyPoints: [
      'Battery knows level (36%), App usage knows apps (Maps), Storage knows bytes remaining.',
      'The phone never connects them: "This user leaves at 8:30, uses Maps for 45 mins, burns 20% battery, and today\'s level is unusually low."',
      'KILLER COMPARISON: Today: Problem happens → Phone detects it → User notices it → User reacts (Friction).',
      'iQOO PREDICTIVE OS: Phone observes → learns → understands → predicts → explains → prepares → user decides → phone learns (Problem avoided).',
    ],
    visualPrompt: 'Split timeline comparing TODAY (5 reactive friction steps) vs iQOO PREDICTIVE OS (8 proactive learning steps).',
    speakerScript:
      '"Current smartphones have access to a huge amount of information: app usage, battery, storage, time, and routines. But these signals are treated in silos. Battery knows the level; App usage knows the foreground app. But the phone does not reason across them: that Sneha is about to commute, will burn 20%, and will be stranded at 9:15 AM. We bridge this gap by connecting multiple signals into predictive foresight."',
    qAndAPrep: 'Emphasize the contrast: "What is happening?" vs "What should I do?" vs "What is likely to happen next?"',
  },
  {
    number: 3,
    durationSec: 15,
    title: 'What Makes iQOO Predictive OS Different?',
    tagline: 'Traditional Smartphone vs Typical AI App vs iQOO Predictive OS',
    keyPoints: [
      'Traditional OS: "What is happening?" | Typical AI App: "What should I do?" | iQOO Predictive OS: "What is likely to happen next?"',
      'Cross-Signal: Connects Battery + Apps + Routine + Network + History.',
      'Personalized: Builds your personal baseline rather than generic global thresholds.',
      'Targeted: Specifically predicts upcoming USER FRICTION (commute battery deficit) and DEVICE FRICTION (thermal/storage runaway).',
    ],
    visualPrompt: 'The 3-way comparative matrix highlighting the killer question row in bold gold.',
    speakerScript:
      '"Here is how we differentiate: Traditional smartphones ask \'What is happening?\'. Typical AI chatbots ask \'What should I do?\'. iQOO Predictive OS asks \'What is likely to happen next?\'. We are not building a chatbot. We are building an ambient, cross-signal prediction engine that targets user friction and device friction before it occurs."',
    qAndAPrep: 'If asked why this isn\'t a chatbot: Chatbots wait for user prompts and lack OS signal context; we operate silently, passively, and ambiently on-device.',
  },
  {
    number: 4,
    durationSec: 20,
    title: 'The Core Intelligence Loop',
    tagline: 'OBSERVE → LEARN → UNDERSTAND → PREDICT → EXPLAIN → RECOMMEND → USER → FEEDBACK → UPDATE ↺',
    keyPoints: [
      'Observe: Passively collect device signals with zero CPU drain.',
      'Learn: Build the Personal Device Twin across Usage, Battery, Apps, Storage, and Device.',
      'Understand & Predict: Recognize context (Commute) and forecast future state (14% shutoff).',
      'Explain & Prepare: Show SHAP evidence card and suggest 7-minute 120W FlashCharge.',
      'User Decides & Closes Loop: User taps [Optimize] or [Not Now]; Bayesian priors recalibrate.',
    ],
    visualPrompt: 'Circular 9-stage Intelligence Loop diagram showing the closed feedback arrow returning to update the personal model.',
    speakerScript:
      '"This is our central architecture: The Core Intelligence Loop. We Observe raw signals, Learn a personal baseline, Understand active context, and Predict what happens next. We Explain with confidence scores, Recommend a 1-tap remedy, let the User decide, and take their Feedback to update the personal model. It is a closed, self-correcting loop."',
    qAndAPrep: 'Highlight that user dismissals ("Not Now") are actively used to raise confidence gating and eliminate notification fatigue.',
  },
  {
    number: 5,
    durationSec: 20,
    title: 'MVP Scenario 1: Routine Commute Battery Deficit',
    tagline: 'Anticipating Daily Travel Energy Demand Before You Step Out',
    keyPoints: [
      'Context: Sneha leaves for campus at 08:30 AM every weekday (Routine confidence: 94%).',
      'Signal: At 08:12 AM, battery is 36% (Normal pre-commute baseline is 78%).',
      'Predictive Output: Commute burn (18.5%) + tower handoffs = 14% critical state at 09:08 AM.',
      'Proactive Action: Alert at 08:12 AM: "Plug in for 7 minutes with 120W FlashCharge to add +32% margin, or tap Smart Commute Profile."',
    ],
    visualPrompt: 'Live app mockup showing the intelligent lockscreen card with battery trajectory line chart and 7-min FlashCharge prompt.',
    speakerScript:
      '"Let’s look at Scenario 1: Sneha leaves for college at 8:30 AM. Her routine consistently burns 19% battery on Maps and Spotify. Today at 8:12 AM, her battery is sitting at 36% because she forgot to charge overnight. Traditional Android says nothing. iQOO Predictive OS calculates a 42% deficit against her baseline and predicts a dead phone at 9:08 AM mid-commute. It proactively alerts her 18 minutes before departure: \'7 minutes on your iQOO FlashCharger will guarantee a safe arrival.\'"',
    qAndAPrep: 'What if Sneha’s routine changes on Saturday? The Markov chain conditions on Day-of-Week and recognizes weekend state transitions.',
  },
  {
    number: 6,
    durationSec: 15,
    title: 'MVP Scenario 2: Storage Runaway Saturation',
    tagline: 'Predicting UFS Write Lockouts 4 Days in Advance',
    keyPoints: [
      'Context: Vikram captures 4K 60fps video projects on his iQOO 11 Pro.',
      'Signal: Rolling storage derivative (dStorage/dt) surges to +3.45 GB/day due to temp proxy caches.',
      'Predictive Output: UFS buffer will hit 98% saturation in 4.2 days, risking write failure during his Friday shoot.',
      'Proactive Action: 1-click purge of 18.4GB ephemeral render cache & duplicate forward clips without touching camera roll.',
    ],
    visualPrompt: 'Storage trajectory slope chart crossing the critical threshold line, paired with categorized surgical reclaim breakdown.',
    speakerScript:
      '"Scenario 2 addresses storage. Modern creators face catastrophic write lockouts when filming in 4K. Rather than warning Vikram when his storage hits 99% during a live shoot, our Theil-Sen drift estimator tracks his storage acceleration derivative. It warns him on Tuesday: at this rate, storage locks up Friday morning. With one tap, it safely isolates 18GB of temporary proxy video files, preserving his raw camera footage completely intact."',
    qAndAPrep: 'How do you know what is safe to delete? We filter by Android cache flags and MIME types, never touching user media directory DCIM.',
  },
  {
    number: 7,
    durationSec: 15,
    title: 'MVP Scenario 3: Contextual Thermal Anomaly Detection',
    tagline: 'Distinguishing Normal Gaming Heat from Rogue Background Drains',
    keyPoints: [
      'Context: Aryan is reading Chrome at 15:40 PM. Chassis temp spikes to 44.8°C at +2.8°C/min.',
      'Personal Baseline: In BGMI gaming, 44°C is normal. In Chrome web browsing, 33°C is the baseline ceiling.',
      'Predictive Output: Anomaly score: 4.1σ. Rogue ad-webview thread detected consuming 98% of Prime Core.',
      'Proactive Action: Isolate and freeze the leaked background worker PID before Funtouch OS thermal throttles display and UI.',
    ],
    visualPrompt: 'Dynamic thermal scatter plot: Chrome cluster (cool) vs BGMI cluster (hot) vs Current Anomaly Outlier.',
    speakerScript:
      '"Scenario 3 is our pride: Contextual Anomaly Detection. Aryan’s phone is running at 44 degrees Celsius. If he were playing BGMI in Monster Mode, that’s normal. But the foreground app is Chrome! Our Isolation Forest detects a 4-sigma contextual outlier: an ad-service background thread in a utility app is stuck in an infinite loop. We freeze the offending worker before the SoC reaches thermal throttling threshold, keeping the phone cool and fluid."',
    qAndAPrep: 'Can third party apps kill background threads? In prototype, simulated or accessible app process; in native Funtouch OS, hooked into ProcessCpuTracker.',
  },
  {
    number: 8,
    durationSec: 15,
    title: 'Human-in-the-Loop & Online Model Learning',
    tagline: 'Building Trust Through Calibrated Probabilities and Real Feedback',
    keyPoints: [
      'No silent rogue actions: System recommends, explains evidence, and requests confirmation.',
      'SHAP-style Transparent Evidence: "Why did we predict this?" shown with exact delta metrics.',
      'Feedback Adaptation: If user clicks "Not Now / False Alarm", model updates Bayesian false-positive penalty weight in real time.',
      'Dynamic Confidence Threshold: Increases trigger bar for low-accuracy routine days.',
    ],
    visualPrompt: 'Diagram showing user action -> Bayesian weight adjustment -> Live threshold bar shifting on the confidence gauge.',
    speakerScript:
      '"Crucially, we do not let AI make destructive changes blindly. Trust is built through transparency and control. Every prediction surfaces calibrated confidence and clear evidence — exactly why it made the decision. When the user taps \'Optimize\' or \'Not Now\', our online Bayesian adapter updates its false-positive penalty in real time. The system gets smarter every single day."',
    qAndAPrep: 'What prevents recommendation fatigue? Frequency capping: max 1 proactive prompt per 4-hour window unless critical.',
  },
  {
    number: 9,
    durationSec: 15,
    title: 'Technical Feasibility & Prototype vs OEM Roadmap',
    tagline: 'Clear, Honest Engineering: What Works Today vs Native OS Integration',
    keyPoints: [
      'Real Android APK Capabilities (Our Hackathon Prototype): BatteryManager, UsageStatsManager, StorageStatsManager, NetworkCapabilities, JobScheduler.',
      'Simulated Layer for Demo: Fine-grained thermal zone HAL and privileged UID process freeze.',
      'Native Funtouch OS Integration Roadmap: Direct kernel sysfs hooks, Qualcomm PowerHAL, and iQOO SuperComputing Q1 chip register access.',
    ],
    visualPrompt: 'Feasibility split table: User-space Android APK vs Privileged Funtouch OS HAL.',
    speakerScript:
      '"We believe in rigorous engineering honesty. Today’s prototype leverages real Android SDK APIs: UsageStatsManager for app transitions, BatteryManager for discharge curves, and StorageStatsManager for storage growth. Privileged hardware controls — such as iQOO Q1 chip registers and kernel thermal zones — are demonstrated through our verified simulation harness, paving a direct roadmap for official Funtouch OS adoption."',
    qAndAPrep: 'Does this drain battery? No, sampling runs on WorkManager triggers with opportunistic wake-ups, consuming <0.4% battery per 24 hours.',
  },
  {
    number: 10,
    durationSec: 15,
    title: 'Benchmarking & Measurable ML Evaluation',
    tagline: 'Rigorous Math Over Buzzwords',
    keyPoints: [
      'Battery Shortfall Classifier: Precision 91.2%, Recall 88.5%, AUC-ROC 0.94.',
      'Storage Saturation Forecaster: MAE = 0.38 days, RMSE = 0.52 days (Theil-Sen Estimator).',
      'Contextual Thermal Anomaly: False Positive Rate < 2.3% on 30-day baseline test set.',
      'Device Overhead: 3.8ms inference latency, 2.1MB RAM consumption, 0.35% daily battery tax.',
    ],
    visualPrompt: 'Metrics dashboard with ROC curve, confusion matrix summary, and resource footprint bars.',
    speakerScript:
      '"We didn’t just build a concept; we benchmarked it. Our battery shortfall model achieves 91.2% precision and 88.5% recall. Our storage slope estimator predicts saturation within 9 hours of error over a 5-day horizon. And on-device latency is just 3.8 milliseconds using quantized TFLite with less than 0.4% daily battery overhead."',
    qAndAPrep: 'How did you validate without 30 days of real data? We collected 7 days of real Android telemetry and augmented it with Monte Carlo synthetic routine drift.',
  },
  {
    number: 11,
    durationSec: 10,
    title: 'Team Roles & Execution Velocity',
    tagline: 'Bridging Systems Cybersecurity and Applied AI',
    keyPoints: [
      'Member 1 (CS/Cybersecurity): Android telemetry ingestion, local Room DB encryption, API bridges, UI simulator.',
      'Member 2 (AI/ML): Time-series forecasting, Quantile LightGBM, feature engineering pipeline, TFLite quantization.',
      'Member 3 (AI/ML): Personal device twin modeling, Isolation Forest anomaly engine, Bayesian feedback loop.',
    ],
    visualPrompt: '3-pillar team execution diagram mapping skills directly to delivered modules.',
    speakerScript:
      '"Our team brought together the exact technical synergy required for this challenge: systems and security engineering to protect telemetry and ensure zero privacy leak, combined with two AI/ML specialists engineering real predictive algorithms and personal baselines."',
    qAndAPrep: 'How did you work together? Git workflow with modular separation of data collection, ML pipelines, and UI integration.',
  },
  {
    number: 12,
    durationSec: 10,
    title: 'The Vision: The True Predictive Smartphone',
    tagline: 'iQOO: From High-Performance Flagship to Intelligent Companion',
    keyPoints: [
      'iQOO is already celebrated for raw hardware speed, 120W charging, and esports performance.',
      'Predictive OS gives iQOO the software soul to match its elite hardware.',
      'Anticipating, preparing, and optimizing the smartphone experience before friction occurs.',
    ],
    visualPrompt: 'iQOO branding with tagline: "iQOO Predictive OS — Anticipate Speed. Eliminate Friction."',
    speakerScript:
      '"iQOO smartphones are already undisputed beasts of hardware performance and charging speed. With iQOO Predictive OS, we give that hardware a proactive mind. We transform smartphones from passive, reactive slabs into intelligent companions that prepare your day before friction ever begins. Thank you, and we are now ready for your questions!"',
    qAndAPrep: 'Have the live interactive prototype open on screen ready to trigger any scenario the judges want to inspect.',
  },
];
