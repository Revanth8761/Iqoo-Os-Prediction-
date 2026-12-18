import { PredictionScenario } from '../types';

export const PREDICTION_SCENARIOS: PredictionScenario[] = [
  {
    id: 'scenario-commute-battery',
    title: 'Routine Commute Battery Deficit',
    category: 'BATTERY_DEFICIT',
    userProfileId: 'user-sneha',
    triggerTime: '08:12 AM (18 mins before 08:30 transit)',
    urgency: 'HIGH',
    headline: 'Battery Deficit Predicted for 08:30 AM Transit Routine',
    leadExplanation:
      'Current battery is 36%, which is 42% lower than your 28-day weekday baseline (78%). Your typical 45-min commute uses Maps, Spotify, and cellular tower switching, consuming ~19% energy.',
    predictedOutcome:
      'Battery will drop below 15% (entering emergency throttle mode) at 09:08 AM while navigating near Central Campus.',
    confidenceScore: 89.4,
    technicalAlgorithm: 'Quantile Gradient Boosted Regression (LightGBM) + 1st-Order Markov Routine Chain',
    modelType: 'Hybrid Contextual Time-Series + State Machine',
    mlMetrics: {
      precision: 91.2,
      recall: 88.5,
      inferenceLatencyMs: 3.8,
      modelSizeBytes: '1.4 MB (TFLite quantized int8)',
    },
    reactiveVsPredictive: {
      reactiveBehavior:
        'Standard Android does nothing until battery hits 15% or 20% in the middle of travel, triggering generic screen dimming and killing background GPS navigation.',
      reactiveConsequence:
        'User gets stranded mid-commute, navigation stutters, Spotify stops, panic search for a power bank.',
      predictiveAction:
        'Notifies user 18 minutes BEFORE leaving home with an exact 7-minute FlashCharge recommendation or 1-tap Commute Isolation Profile.',
      predictiveBenefit:
        'Arrives at college with >40% buffer; zero commute anxiety; zero surprise shutdowns.',
    },
    evidenceList: [
      {
        feature: 'Pre-Commute Battery Level',
        currentValue: '36%',
        baselineValue: '78% (±6%)',
        deviation: '-42% Deficit',
        impactScore: 68,
        isPrimaryDriver: true,
      },
      {
        feature: 'Historical Commute Energy Burn',
        currentValue: '18.5% expected',
        baselineValue: '19.1% avg',
        deviation: 'Normal burn rate',
        impactScore: 18,
        isPrimaryDriver: false,
      },
      {
        feature: 'Weekday Routine Confidence (Markov State)',
        currentValue: 'P(Commute | Mon 08:30) = 0.94',
        baselineValue: '0.92',
        deviation: 'High routine adherence',
        impactScore: 14,
        isPrimaryDriver: false,
      },
    ],
    telemetryStream: [
      { timestamp: '06:00', timeHour: 6, batteryPct: 41, expectedBatteryPct: 92, tempCelsius: 29.1, expectedTempCelsius: 29.0, storageUsedGb: 198, currentApp: 'Idle', cpuLoadPct: 3, isAnomaly: false },
      { timestamp: '07:00', timeHour: 7, batteryPct: 39, expectedBatteryPct: 88, tempCelsius: 30.2, expectedTempCelsius: 30.0, storageUsedGb: 198, currentApp: 'WhatsApp', cpuLoadPct: 12, isAnomaly: false },
      { timestamp: '08:00', timeHour: 8, batteryPct: 37, expectedBatteryPct: 82, tempCelsius: 31.0, expectedTempCelsius: 31.0, storageUsedGb: 198, currentApp: 'Instagram', cpuLoadPct: 18, isAnomaly: false },
      { timestamp: '08:12', timeHour: 8.2, batteryPct: 36, expectedBatteryPct: 78, tempCelsius: 31.5, expectedTempCelsius: 31.2, storageUsedGb: 198, currentApp: 'System Trigger', cpuLoadPct: 9, isAnomaly: true },
      { timestamp: '08:30', timeHour: 8.5, batteryPct: 35, expectedBatteryPct: 76, tempCelsius: 33.0, expectedTempCelsius: 32.5, storageUsedGb: 198, currentApp: 'Maps + Spotify', cpuLoadPct: 35, isAnomaly: false },
      { timestamp: '09:00', timeHour: 9, batteryPct: 22, expectedBatteryPct: 62, tempCelsius: 34.2, expectedTempCelsius: 33.0, storageUsedGb: 198, currentApp: 'Maps + Spotify', cpuLoadPct: 34, isAnomaly: false },
      { timestamp: '09:15', timeHour: 9.25, batteryPct: 14, expectedBatteryPct: 58, tempCelsius: 33.8, expectedTempCelsius: 32.8, storageUsedGb: 198, currentApp: 'Arrived Campus', cpuLoadPct: 8, isAnomaly: false },
    ],
    recommendations: {
      primaryAction: {
        label: '7-Min iQOO FlashCharge',
        description: 'Plug in now for 7 minutes: 80W FlashCharge will inject +32% juice, guaranteeing a comfortable 68% arrival margin.',
        systemExecution: 'Alert sound chimed + priority countdown lockscreen widget engaged.',
      },
      secondaryAction: {
        label: 'Activate Smart Commute Profile',
        description: 'Constrain background Google Photos backup & cloud sync while locking high-priority GPS & audio codecs.',
        systemExecution: 'Restricts background 5G radio sync for 60 mins, saving ~9% battery.',
      },
    },
  },
  {
    id: 'scenario-storage-runaway',
    title: 'Storage Pressure Saturation Trajectory',
    category: 'STORAGE_PRESSURE',
    userProfileId: 'user-vikram',
    triggerTime: '14:25 PM',
    urgency: 'CRITICAL',
    headline: 'UFS Storage Predicted to Hit Critical Ceiling in 4.2 Days',
    leadExplanation:
      'Current free storage is 15.0 GB (5.8%). Your 7-day rolling derivative shows +3.45 GB/day consumption driven by 4K 60fps proxy renders and social app video cache. At this rate, app updates and camera recording will halt before your Friday shoot.',
    predictedOutcome:
      'Zero-storage error during 4K video recording on Friday at ~11:30 AM, corrupting ongoing MP4 buffer.',
    confidenceScore: 94.7,
    technicalAlgorithm: 'Robust Linear Regression with Theil-Sen Estimator + EWMA Derivative',
    modelType: 'Continuous Trend Drift Forecaster',
    mlMetrics: {
      precision: 96.0,
      recall: 93.4,
      inferenceLatencyMs: 1.2,
      modelSizeBytes: '0.3 MB',
    },
    reactiveVsPredictive: {
      reactiveBehavior:
        'User taps "Record 4K 60fps", after 42 seconds the camera app crashes with "Storage Full! Please delete files." Precious moment lost.',
      reactiveConsequence:
        'Frantic manual photo deletions in a panic; accidental deletion of raw footage; missed client deliverables.',
      predictiveAction:
        'Identifies 18.4 GB of non-essential temporary proxy renders, WhatsApp forwarded duplicates, and obsolete OTA patches 4 days ahead.',
      predictiveBenefit:
        '1-click surgical reclaim with zero cognitive load and zero risk to primary gallery pictures.',
    },
    evidenceList: [
      {
        feature: 'Available Free Storage',
        currentValue: '15.0 GB (5.8%)',
        baselineValue: '> 45.0 GB safe threshold',
        deviation: '-30 GB below safe zone',
        impactScore: 62,
        isPrimaryDriver: true,
      },
      {
        feature: 'Rolling 7-Day Net Storage Slope (dStorage/dt)',
        currentValue: '+3,450 MB / day',
        baselineValue: '+850 MB / day historical',
        deviation: '4.05x normal accumulation',
        impactScore: 28,
        isPrimaryDriver: true,
      },
      {
        feature: 'Identified Reclaimable Ephemeral Cache',
        currentValue: '18.4 GB safely purgable',
        baselineValue: 'N/A',
        deviation: 'Immediate remedy available',
        impactScore: 10,
        isPrimaryDriver: false,
      },
    ],
    telemetryStream: [
      { timestamp: 'Day -6', timeHour: 1, batteryPct: 80, expectedBatteryPct: 80, tempCelsius: 31, expectedTempCelsius: 31, storageUsedGb: 220, currentApp: 'Camera 4K', cpuLoadPct: 15, isAnomaly: false },
      { timestamp: 'Day -4', timeHour: 2, batteryPct: 75, expectedBatteryPct: 75, tempCelsius: 32, expectedTempCelsius: 32, storageUsedGb: 227, currentApp: 'CapCut Render', cpuLoadPct: 20, isAnomaly: false },
      { timestamp: 'Day -2', timeHour: 3, batteryPct: 82, expectedBatteryPct: 82, tempCelsius: 31, expectedTempCelsius: 31, storageUsedGb: 234, currentApp: 'Lightroom', cpuLoadPct: 18, isAnomaly: false },
      { timestamp: 'Today', timeHour: 4, batteryPct: 85, expectedBatteryPct: 85, tempCelsius: 31, expectedTempCelsius: 31, storageUsedGb: 241, currentApp: 'Storage Trigger', cpuLoadPct: 25, isAnomaly: true },
      { timestamp: 'Day +2 (Proj)', timeHour: 5, batteryPct: 80, expectedBatteryPct: 80, tempCelsius: 31, expectedTempCelsius: 31, storageUsedGb: 248, currentApp: 'Scheduled Shoot', cpuLoadPct: 20, isAnomaly: false },
      { timestamp: 'Day +4.2 (Crit)', timeHour: 6, batteryPct: 78, expectedBatteryPct: 78, tempCelsius: 31, expectedTempCelsius: 31, storageUsedGb: 255.8, currentApp: 'Storage Lockout', cpuLoadPct: 30, isAnomaly: false },
    ],
    recommendations: {
      primaryAction: {
        label: 'Surgically Flush 18.4 GB Temporary Workspace',
        description: 'Auto-purges CapCut proxy files (11.2 GB), telegram video caches (4.6 GB), and redundant system logs (2.6 GB).',
        systemExecution: 'Calls Android StorageManager.allocateBytes() & app cache deletion APIs.',
      },
      secondaryAction: {
        label: 'Auto-Offload Completed Projects to Cloud',
        description: 'Schedule overnight Wi-Fi sync of last week’s finished video projects to Google Drive / OneDrive.',
        systemExecution: 'Enqueues background WorkManager job with NetworkType.UNMETERED constraint.',
      },
    },
  },
  {
    id: 'scenario-thermal-anomaly',
    title: 'Contextual Thermal & Performance Anomaly',
    category: 'THERMAL_ANOMALY',
    userProfileId: 'user-aryan',
    triggerTime: '15:42 PM',
    urgency: 'CRITICAL',
    headline: 'Thermal Gradient Spike (+2.8°C/min) Detected During Light Activity',
    leadExplanation:
      'Chassis temperature reached 44.8°C while user is reading an article in Chrome. For Aryan, 44°C is normal during 120Hz BGMI sessions, but during lightweight Chrome/Social tasks, his personal baseline thermal ceiling is only 33.2°C.',
    predictedOutcome:
      'Within 3 minutes, Funtouch OS thermal daemon will throttle CPU big cores from 3.3GHz to 1.1GHz, causing severe display hitching and 2.8x battery drain.',
    confidenceScore: 92.1,
    technicalAlgorithm: 'Multi-Variate Isolation Forest + Context-Grounded Dynamic Z-Score',
    modelType: 'Unsupervised Contextual Outlier Detector',
    mlMetrics: {
      precision: 94.5,
      recall: 89.2,
      inferenceLatencyMs: 2.4,
      modelSizeBytes: '0.8 MB (quantized)',
    },
    reactiveVsPredictive: {
      reactiveBehavior:
        'OS waits until the device chassis gets uncomfortably hot to touch (>46°C) and throttles all CPU clusters indiscriminately, lagging the whole phone.',
      reactiveConsequence:
        'Stuttering UI, battery drains 1% every 3 minutes, phone burns in user hand without user knowing why.',
      predictiveAction:
        'System flags the context mismatch (High Heat + Low User Activity) and isolates the rogue background thread (an ad-network analytics SDK spinning in an infinite loop).',
      predictiveBenefit:
        'Freezes only the offending background sub-process without interrupting the user foreground browsing; thermal curve flattens immediately.',
    },
    evidenceList: [
      {
        feature: 'Foreground App Context vs Temperature',
        currentValue: 'Chrome (44.8°C)',
        baselineValue: 'Chrome (31.8°C - 33.5°C)',
        deviation: '+11.3°C above context norm (+3.8σ)',
        impactScore: 58,
        isPrimaryDriver: true,
      },
      {
        feature: 'Thermal Derivative (dT / dt)',
        currentValue: '+2.8°C / min',
        baselineValue: '< 0.4°C / min for web browsing',
        deviation: '7.0x typical thermal slope',
        impactScore: 26,
        isPrimaryDriver: true,
      },
      {
        feature: 'Isolated Offending PID / Thread',
        currentValue: 'com.utility.scanner:adservice (CPU 98% Core 7)',
        baselineValue: 'Idle (< 2% CPU)',
        deviation: 'Stuck loop detected',
        impactScore: 16,
        isPrimaryDriver: false,
      },
    ],
    telemetryStream: [
      { timestamp: '15:30', timeHour: 15.5, batteryPct: 68, expectedBatteryPct: 68, tempCelsius: 32.1, expectedTempCelsius: 32.0, storageUsedGb: 212, currentApp: 'Chrome', cpuLoadPct: 14, isAnomaly: false },
      { timestamp: '15:34', timeHour: 15.56, batteryPct: 67, expectedBatteryPct: 67, tempCelsius: 34.5, expectedTempCelsius: 32.2, storageUsedGb: 212, currentApp: 'Chrome', cpuLoadPct: 48, isAnomaly: false },
      { timestamp: '15:38', timeHour: 15.63, batteryPct: 65, expectedBatteryPct: 66, tempCelsius: 39.8, expectedTempCelsius: 32.5, storageUsedGb: 212, currentApp: 'Chrome', cpuLoadPct: 82, isAnomaly: true },
      { timestamp: '15:42', timeHour: 15.7, batteryPct: 63, expectedBatteryPct: 66, tempCelsius: 44.8, expectedTempCelsius: 32.8, storageUsedGb: 212, currentApp: 'Chrome (Trigger)', cpuLoadPct: 91, isAnomaly: true },
      { timestamp: '15:46 (Proj Unmitigated)', timeHour: 15.76, batteryPct: 59, expectedBatteryPct: 65, tempCelsius: 47.2, expectedTempCelsius: 33.0, storageUsedGb: 212, currentApp: 'Thermal Throttle', cpuLoadPct: 30, isAnomaly: true },
      { timestamp: '15:46 (Proj Mitigated)', timeHour: 15.76, batteryPct: 62, expectedBatteryPct: 65, tempCelsius: 36.4, expectedTempCelsius: 33.0, storageUsedGb: 212, currentApp: 'Chrome Normal', cpuLoadPct: 15, isAnomaly: false },
    ],
    recommendations: {
      primaryAction: {
        label: 'Isolate & Terminate Rogue Background Worker',
        description: 'Terminate com.utility.scanner:adservice thread and cool down Cortex-X4 prime core instantly.',
        systemExecution: 'Issues targeted SIGSTOP / Process.killProcess() on leaked background UID.',
      },
      secondaryAction: {
        label: 'Engage Intelligent Thermal Dissipation Profile',
        description: 'Cap prime core clock at 2.4GHz for 5 minutes and activate vapor chamber heat dissipation mode.',
        systemExecution: 'Temporarily overrides cpu governor policy via iQOO SuperComputing Q1 subsystem.',
      },
    },
  },
];
