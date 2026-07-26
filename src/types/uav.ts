export type EngineType = 'Turboshaft Engine' | 'Turbojet Engine' | 'IC Engine';
export type BatteryType = 'Lithium-Ion' | 'Lithium Polymer' | 'Solid-State Battery';
export type GeneratorType = 'AC Generator' | 'DC Generator';
export type MissionPhase = 'Takeoff' | 'Climb' | 'Cruise' | 'Loiter' | 'Descent' | 'Landing';
export type OptimizationAlgorithm = 'Genetic Algorithm' | 'Particle Swarm Optimization' | 'Differential Evolution';

export interface UAVConfig {
  mtow: number; // kg (500 - 2000)
  payload: number; // kg (50 - 500)
  cruiseSpeed: number; // km/h (150 - 400)
  cruiseAltitude: number; // km (1 - 12)
  aeroEfficiency: number; // L/D (12 - 24)
  
  // Engine
  engineType: EngineType;
  enginePowerRating: number; // kW (30 - 200)
  fuelConsumption: number; // g/kWh (200 - 400)
  thermalEfficiency: number; // % (25 - 45)
  
  // Battery
  batteryType: BatteryType;
  batteryCapacity: number; // kWh (10 - 100)
  batteryWeight: number; // kg (computed/manual)
  maxDischargeRate: number; // C-rate (2C - 10C)
  
  // Electric Motor
  numMotors: number; // 1, 2, 4
  motorEfficiency: number; // % (85 - 98)
  generatorType: GeneratorType;
}

export interface TelemetryState {
  altitude: number; // m
  velocity: number; // km/h
  enginePower: number; // kW
  motorPower: number; // kW
  batterySOC: number; // %
  batterySOH: number; // %
  batteryTemp: number; // °C
  fuelRemaining: number; // %
  systemEfficiency: number; // %
  engineRPM: number; // RPM
  flightTimeElapsed: number; // seconds
  currentPhase: MissionPhase;
  powerSplitEngine: number; // %
  powerSplitBattery: number; // %
}

export interface OptimizationGoal {
  id: string;
  label: string;
  enabled: boolean;
}

export interface OptimizationResult {
  generation: number;
  maxGenerations: number;
  evaluatedDesigns: number;
  bestEndurance: number; // hours
  bestEfficiency: number; // %
  bestWeight: number; // kg
  fuelReduction: number; // %
  isComplete: boolean;
  history: Array<{
    generation: number;
    endurance: number;
    efficiency: number;
    weight: number;
    fitness: number;
  }>;
}

export interface ParetoPoint {
  id: number;
  batteryCapacity: number; // kWh
  enginePower: number; // kW
  endurance: number; // hours
  fuelConsumption: number; // L/h
  weight: number; // kg
  efficiency: number; // %
  isRecommended?: boolean;
}

export interface AIChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  suggestedAction?: {
    label: string;
    patch: Partial<UAVConfig>;
  };
}
