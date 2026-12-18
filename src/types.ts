export interface UserProfile {
  id: string;
  name: string;
  deviceModel: string;
  archetype: string;
  tagline: string;
  avatarSeed: string;
  batteryBaseline: {
    avgDailyDrainPctPerHour: number;
    typicalMorningLevelPct: number; // at 08:30
    typicalCommuteDrainPct: number; // during commute
    chargingWindows: string[];
    batteryHealthScore: number;
  };
  appRoutineBaseline: {
    commuteApps: string[];
    nightApps: string[];
    topAppDailyHours: { app: string; hours: number; icon: string }[];
  };
  storageBaseline: {
    currentUsedGb: number;
    totalCapacityGb: number;
    avgDailyGrowthMb: number;
    predictedDaysUntilCritical: number;
    primaryGrowthCategory: string;
  };
  thermalBaseline: {
    idleTempC: number;
    gamingTempC: number;
    maxSafeAmbientSlope: number; // deg C per minute
  };
  confidenceScores: {
    routineStability: number; // 0-100%
    dataFreshnessDays: number;
    totalTelemetrySessions: number;
  };
}

export interface TelemetryPoint {
  timestamp: string;
  timeHour: number;
  batteryPct: number;
  expectedBatteryPct: number;
  tempCelsius: number;
  expectedTempCelsius: number;
  storageUsedGb: number;
  currentApp: string;
  cpuLoadPct: number;
  isAnomaly: boolean;
}

export interface EvidenceItem {
  feature: string;
  currentValue: string;
  baselineValue: string;
  deviation: string;
  impactScore: number; // -100 to 100
  isPrimaryDriver: boolean;
}

export interface PredictionScenario {
  id: string;
  title: string;
  category: 'BATTERY_DEFICIT' | 'STORAGE_PRESSURE' | 'THERMAL_ANOMALY';
  userProfileId: string;
  triggerTime: string;
  urgency: 'HIGH' | 'MEDIUM' | 'CRITICAL';
  headline: string;
  leadExplanation: string;
  predictedOutcome: string;
  confidenceScore: number; // e.g. 88%
  telemetryStream: TelemetryPoint[];
  evidenceList: EvidenceItem[];
  reactiveVsPredictive: {
    reactiveBehavior: string;
    reactiveConsequence: string;
    predictiveAction: string;
    predictiveBenefit: string;
  };
  recommendations: {
    primaryAction: {
      label: string;
      description: string;
      systemExecution: string;
    };
    secondaryAction: {
      label: string;
      description: string;
      systemExecution: string;
    };
  };
  technicalAlgorithm: string;
  modelType: string;
  mlMetrics: {
    precision: number;
    recall: number;
    inferenceLatencyMs: number;
    modelSizeBytes: string;
  };
}

export interface FeedbackLog {
  id: string;
  scenarioId: string;
  actionTaken: 'OPTIMIZE' | 'SECONDARY' | 'DISMISS' | 'CUSTOMIZE';
  timestamp: string;
  note: string;
  priorWeight: number;
  updatedWeight: number;
}

export interface SlideData {
  number: number;
  durationSec: number;
  title: string;
  tagline: string;
  keyPoints: string[];
  visualPrompt: string;
  speakerScript: string;
  qAndAPrep: string;
}

export interface SectionContent {
  id: string;
  number: number;
  title: string;
  shortSummary: string;
  criticalAnalysis: string; // The "be critical" reality check / edge
  contentMarkdown: string;
  badge: string;
}
