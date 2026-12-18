import { UserProfile } from '../types';

export const USER_PROFILES: UserProfile[] = [
  {
    id: 'user-sneha',
    name: 'Sneha Rao',
    deviceModel: 'iQOO Neo 9 Pro (Snapdragon 8 Gen 2)',
    archetype: 'Daily College Commuter & Social User',
    tagline: 'Predictable transit schedule with variable charging habits',
    avatarSeed: 'sneha',
    batteryBaseline: {
      avgDailyDrainPctPerHour: 4.8,
      typicalMorningLevelPct: 78,
      typicalCommuteDrainPct: 18.5,
      chargingWindows: ['23:30 - 06:45 (Overnight 80W)'],
      batteryHealthScore: 96,
    },
    appRoutineBaseline: {
      commuteApps: ['Google Maps', 'Spotify', 'WhatsApp'],
      nightApps: ['Instagram', 'YouTube', 'Reddit'],
      topAppDailyHours: [
        { app: 'WhatsApp', hours: 2.8, icon: 'message-circle' },
        { app: 'Spotify', hours: 2.1, icon: 'music' },
        { app: 'Google Maps', hours: 1.2, icon: 'map-pin' },
        { app: 'Instagram', hours: 1.8, icon: 'camera' },
      ],
    },
    storageBaseline: {
      currentUsedGb: 198,
      totalCapacityGb: 256,
      avgDailyGrowthMb: 680, // WhatsApp media + campus lecture slides
      predictedDaysUntilCritical: 22,
      primaryGrowthCategory: 'WhatsApp Media Cache & Lecture PDFs',
    },
    thermalBaseline: {
      idleTempC: 31.5,
      gamingTempC: 38.0,
      maxSafeAmbientSlope: 1.4, // C per min
    },
    confidenceScores: {
      routineStability: 94, // very consistent weekday schedule
      dataFreshnessDays: 28,
      totalTelemetrySessions: 1340,
    },
  },
  {
    id: 'user-aryan',
    name: 'Aryan Verma',
    deviceModel: 'iQOO 12 Legend Edition (SD 8 Gen 3 + Q1 Chip)',
    archetype: 'Esports Mobile Gamer & Power User',
    tagline: 'Heavy nocturnal gaming, Monster Mode, dual-charge cycle',
    avatarSeed: 'aryan',
    batteryBaseline: {
      avgDailyDrainPctPerHour: 8.2,
      typicalMorningLevelPct: 45, // often sleeps without plugging in
      typicalCommuteDrainPct: 12.0,
      chargingWindows: ['16:30 - 17:15 (120W Flash)', '01:30 - 02:00 (120W Flash)'],
      batteryHealthScore: 92,
    },
    appRoutineBaseline: {
      commuteApps: ['Twitter / X', 'Discord'],
      nightApps: ['BGMI (Battlegrounds Mobile India)', 'Genshin Impact', 'Discord Voice'],
      topAppDailyHours: [
        { app: 'BGMI', hours: 3.4, icon: 'gamepad-2' },
        { app: 'Discord', hours: 2.6, icon: 'headphones' },
        { app: 'YouTube', hours: 2.2, icon: 'play-square' },
        { app: 'Chrome', hours: 1.5, icon: 'globe' },
      ],
    },
    storageBaseline: {
      currentUsedGb: 212,
      totalCapacityGb: 256,
      avgDailyGrowthMb: 1100, // Game updates, high-res screen recordings
      predictedDaysUntilCritical: 14,
      primaryGrowthCategory: 'Game Asset Packs & Replay Clips',
    },
    thermalBaseline: {
      idleTempC: 32.0,
      gamingTempC: 43.5, // Monster Mode threshold
      maxSafeAmbientSlope: 3.2,
    },
    confidenceScores: {
      routineStability: 87,
      dataFreshnessDays: 45,
      totalTelemetrySessions: 2210,
    },
  },
  {
    id: 'user-vikram',
    name: 'Vikram Patel',
    deviceModel: 'iQOO 11 Pro (BMW Motorsport Edition)',
    archetype: 'Mobile Content Creator & Videographer',
    tagline: 'High camera sensor throughput, rapid episodic storage bursts',
    avatarSeed: 'vikram',
    batteryBaseline: {
      avgDailyDrainPctPerHour: 6.4,
      typicalMorningLevelPct: 88,
      typicalCommuteDrainPct: 9.0,
      chargingWindows: ['07:00 - 07:30 (200W FlashCharge)'],
      batteryHealthScore: 89,
    },
    appRoutineBaseline: {
      commuteApps: ['CapCut', 'Notion', 'Gmail'],
      nightApps: ['Lightroom Mobile', 'Instagram', 'Drive'],
      topAppDailyHours: [
        { app: 'Stock Camera 4K', hours: 2.4, icon: 'video' },
        { app: 'CapCut', hours: 2.0, icon: 'scissors' },
        { app: 'Lightroom', hours: 1.6, icon: 'sliders' },
        { app: 'Instagram', hours: 1.9, icon: 'share-2' },
      ],
    },
    storageBaseline: {
      currentUsedGb: 241,
      totalCapacityGb: 256,
      avgDailyGrowthMb: 3450, // 4K 60fps renders
      predictedDaysUntilCritical: 4.2,
      primaryGrowthCategory: 'Unedited 4K 60fps ProRes/MP4 Footage',
    },
    thermalBaseline: {
      idleTempC: 30.8,
      gamingTempC: 41.2,
      maxSafeAmbientSlope: 2.6,
    },
    confidenceScores: {
      routineStability: 79,
      dataFreshnessDays: 32,
      totalTelemetrySessions: 1680,
    },
  },
];
