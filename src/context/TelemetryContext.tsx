import React, { createContext, useContext, useState, useEffect } from 'react';
import type { UAVConfig, TelemetryState, MissionPhase, OptimizationAlgorithm, OptimizationGoal, OptimizationResult, ParetoPoint } from '../types/uav';

const defaultConfig: UAVConfig = {
  mtow: 1000,
  payload: 200,
  cruiseSpeed: 250,
  cruiseAltitude: 5, // km
  aeroEfficiency: 18, // L/D
  engineType: 'Turboshaft Engine',
  enginePowerRating: 60, // kW
  fuelConsumption: 260, // g/kWh
  thermalEfficiency: 38, // %
  batteryType: 'Lithium-Ion',
  batteryCapacity: 30, // kWh
  batteryWeight: 136, // kg
  maxDischargeRate: 5, // C
  numMotors: 2,
  motorEfficiency: 94, // %
  generatorType: 'AC Generator',
};

const defaultTelemetry: TelemetryState = {
  altitude: 5000,
  velocity: 250,
  enginePower: 60,
  motorPower: 25,
  batterySOC: 78,
  batterySOH: 98,
  batteryTemp: 34,
  fuelRemaining: 65,
  systemEfficiency: 87,
  engineRPM: 12500,
  flightTimeElapsed: 3600, // 1 hour
  currentPhase: 'Cruise',
  powerSplitEngine: 80,
  powerSplitBattery: 20,
};

interface TelemetryContextType {
  config: UAVConfig;
  updateConfig: (patch: Partial<UAVConfig>) => void;
  telemetry: TelemetryState;
  setTelemetry: React.Dispatch<React.SetStateAction<TelemetryState>>;
  isSimulating: boolean;
  setIsSimulating: (sim: boolean) => void;
  missionPhase: MissionPhase;
  setMissionPhase: (phase: MissionPhase) => void;
  
  // Physics Derived Metrics
  calculatedWeight: {
    emptyWeight: number;
    batteryWeight: number;
    engineWeight: number;
    fuelWeight: number;
    totalWeight: number;
  };
  performanceMetrics: {
    cruisePowerReq: number; // kW
    estimatedEndurance: number; // hours
    conventionalEndurance: number; // hours
    overallEfficiency: number; // %
    fuelSavingsPercent: number; // %
    thrustToWeight: number;
  };

  // AI Optimization
  activeAlgorithm: OptimizationAlgorithm;
  setActiveAlgorithm: (alg: OptimizationAlgorithm) => void;
  goals: OptimizationGoal[];
  toggleGoal: (id: string) => void;
  optimizationResult: OptimizationResult;
  runOptimization: () => void;
  isOptimizing: boolean;

  // Pareto Frontier
  paretoPoints: ParetoPoint[];
  selectedParetoPoint: ParetoPoint | null;
  setSelectedParetoPoint: (pt: ParetoPoint | null) => void;

  // Subsystem highlight focus for 3D model
  activeSubsystemHighlight: string | null;
  setActiveSubsystemHighlight: (sub: string | null) => void;
}

const TelemetryContext = createContext<TelemetryContextType | undefined>(undefined);

export const TelemetryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<UAVConfig>(defaultConfig);
  const [telemetry, setTelemetry] = useState<TelemetryState>(defaultTelemetry);
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const [missionPhase, setMissionPhase] = useState<MissionPhase>('Cruise');
  const [activeSubsystemHighlight, setActiveSubsystemHighlight] = useState<string | null>(null);

  // AI Optimization state
  const [activeAlgorithm, setActiveAlgorithm] = useState<OptimizationAlgorithm>('Genetic Algorithm');
  const [isOptimizing, setIsOptimizing] = useState<boolean>(false);
  const [goals, setGoals] = useState<OptimizationGoal[]>([
    { id: 'endurance', label: 'Maximize Endurance', enabled: true },
    { id: 'fuel', label: 'Minimize Fuel Consumption', enabled: true },
    { id: 'weight', label: 'Reduce System Weight', enabled: true },
    { id: 'efficiency', label: 'Maximize Efficiency', enabled: true },
    { id: 'cost', label: 'Reduce Operating Cost', enabled: true },
  ]);

  const [optimizationResult, setOptimizationResult] = useState<OptimizationResult>({
    generation: 87,
    maxGenerations: 100,
    evaluatedDesigns: 12500,
    bestEndurance: 11.8,
    bestEfficiency: 89.4,
    bestWeight: 982,
    fuelReduction: 22,
    isComplete: false,
    history: Array.from({ length: 87 }, (_, i) => ({
      generation: i + 1,
      endurance: 8.0 + Math.sin(i / 10) * 0.5 + (i / 87) * 3.8,
      efficiency: 65 + (i / 87) * 24.4,
      weight: 1050 - (i / 87) * 68,
      fitness: 0.45 + (i / 87) * 0.52,
    })),
  });

  // Pareto Frontier dataset
  const paretoPoints: ParetoPoint[] = [
    { id: 1, batteryCapacity: 15, enginePower: 80, endurance: 8.5, fuelConsumption: 18.2, weight: 920, efficiency: 74 },
    { id: 2, batteryCapacity: 20, enginePower: 70, endurance: 9.6, fuelConsumption: 15.8, weight: 945, efficiency: 79 },
    { id: 3, batteryCapacity: 25, enginePower: 65, endurance: 10.4, fuelConsumption: 14.1, weight: 965, efficiency: 83 },
    { id: 4, batteryCapacity: 30, enginePower: 60, endurance: 11.8, fuelConsumption: 12.4, weight: 982, efficiency: 89.4, isRecommended: true },
    { id: 5, batteryCapacity: 40, enginePower: 50, endurance: 11.2, fuelConsumption: 11.9, weight: 1040, efficiency: 86 },
    { id: 6, batteryCapacity: 50, enginePower: 45, endurance: 10.1, fuelConsumption: 11.5, weight: 1110, efficiency: 82 },
  ];
  const [selectedParetoPoint, setSelectedParetoPoint] = useState<ParetoPoint | null>(paretoPoints[3]);

  const updateConfig = (patch: Partial<UAVConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  };

  const toggleGoal = (id: string) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, enabled: !g.enabled } : g))
    );
  };

  // Derive weights based on configuration formulas
  const batteryEnergyDensity = config.batteryType === 'Solid-State Battery' ? 0.38 : config.batteryType === 'Lithium Polymer' ? 0.25 : 0.22; // kWh/kg
  const batteryWeight = Math.round(config.batteryCapacity / batteryEnergyDensity);
  const emptyWeight = Math.round(config.mtow * 0.36);
  const engineWeight = Math.round(config.enginePowerRating * 0.72);
  const fuelWeight = Math.max(80, Math.round(config.mtow - (emptyWeight + config.payload + batteryWeight + engineWeight + config.numMotors * 8)));
  const totalWeight = emptyWeight + config.payload + batteryWeight + engineWeight + fuelWeight + config.numMotors * 8;

  // Derive aero & propulsion metrics
  const cruisePowerReq = Number(
    ((totalWeight * 9.81 * (config.cruiseSpeed / 3.6)) / (config.aeroEfficiency * 1000 * (config.motorEfficiency / 100))).toFixed(1)
  );

  const conventionalEndurance = Number(((fuelWeight * 11.8) / (config.enginePowerRating * (config.fuelConsumption / 1000))).toFixed(1));
  const hybridEndurance = Number((conventionalEndurance * (1 + (config.batteryCapacity / 100) * 0.85) * (config.thermalEfficiency / 32)).toFixed(1));
  const overallEfficiency = Math.min(96, Math.round(config.thermalEfficiency * 0.6 + config.motorEfficiency * 0.4));
  const fuelSavingsPercent = Math.min(38, Math.round((config.batteryCapacity / 30) * 22));
  const thrustToWeight = Number(((config.enginePowerRating * 3.2) / totalWeight).toFixed(2));

  // Run AI Optimization simulation tick
  const runOptimization = () => {
    setIsOptimizing(true);
    let gen = 0;
    setOptimizationResult((prev) => ({
      ...prev,
      generation: 0,
      evaluatedDesigns: 0,
      history: [],
      isComplete: false,
    }));

    const interval = setInterval(() => {
      gen += 2;
      setOptimizationResult((prev) => {
        const nextGen = Math.min(100, gen);
        const evalCount = nextGen * 125;
        const endurance = Number((8.0 + (nextGen / 100) * 3.8 + (Math.random() * 0.2 - 0.1)).toFixed(1));
        const efficiency = Number((65.0 + (nextGen / 100) * 24.4 + (Math.random() * 0.4 - 0.2)).toFixed(1));
        const weight = Math.round(1050 - (nextGen / 100) * 68 + (Math.random() * 4 - 2));

        const historyItem = {
          generation: nextGen,
          endurance,
          efficiency,
          weight,
          fitness: Number((0.45 + (nextGen / 100) * 0.52).toFixed(3)),
        };

        const isFinished = nextGen >= 100;
        if (isFinished) {
          clearInterval(interval);
          setIsOptimizing(false);
        }

        return {
          ...prev,
          generation: nextGen,
          evaluatedDesigns: evalCount,
          bestEndurance: endurance,
          bestEfficiency: efficiency,
          bestWeight: weight,
          isComplete: isFinished,
          history: [...prev.history, historyItem],
        };
      });
    }, 80);
  };

  // Real-time telemetry tick for simulation mode
  useEffect(() => {
    if (!isSimulating) return;

    const timer = setInterval(() => {
      setTelemetry((prev) => {
        let altTarget = 5000;
        let velTarget = config.cruiseSpeed;
        let engPowerTarget = 60;
        let motPowerTarget = 25;
        let splitEng = 80;
        let splitBat = 20;

        switch (missionPhase) {
          case 'Takeoff':
            altTarget = 400;
            velTarget = 140;
            engPowerTarget = 95;
            motPowerTarget = 50;
            splitEng = 60;
            splitBat = 40;
            break;
          case 'Climb':
            altTarget = 3200;
            velTarget = 210;
            engPowerTarget = 85;
            motPowerTarget = 35;
            splitEng = 70;
            splitBat = 30;
            break;
          case 'Cruise':
            altTarget = config.cruiseAltitude * 1000;
            velTarget = config.cruiseSpeed;
            engPowerTarget = 60;
            motPowerTarget = 20;
            splitEng = 90;
            splitBat = 10;
            break;
          case 'Loiter':
            altTarget = 4500;
            velTarget = 180;
            engPowerTarget = 45;
            motPowerTarget = 30;
            splitEng = 70;
            splitBat = 30;
            break;
          case 'Descent':
            altTarget = 1200;
            velTarget = 160;
            engPowerTarget = 25;
            motPowerTarget = 10;
            splitEng = 95;
            splitBat = 5;
            break;
          case 'Landing':
            altTarget = 20;
            velTarget = 90;
            engPowerTarget = 15;
            motPowerTarget = 5;
            splitEng = 100;
            splitBat = 0;
            break;
        }

        const nextAlt = Math.round(prev.altitude + (altTarget - prev.altitude) * 0.15);
        const nextVel = Math.round(prev.velocity + (velTarget - prev.velocity) * 0.15);
        const nextSoc = Math.max(12, Number((prev.batterySOC - 0.005).toFixed(2)));
        const nextFuel = Math.max(5, Number((prev.fuelRemaining - 0.008).toFixed(2)));
        const tempFluct = Number((34 + Math.sin(Date.now() / 2000) * 1.5).toFixed(1));

        return {
          ...prev,
          altitude: nextAlt,
          velocity: nextVel,
          enginePower: engPowerTarget,
          motorPower: motPowerTarget,
          batterySOC: nextSoc,
          fuelRemaining: nextFuel,
          batteryTemp: tempFluct,
          engineRPM: Math.round(12000 + (engPowerTarget / 100) * 4000 + (Math.random() * 100 - 50)),
          flightTimeElapsed: prev.flightTimeElapsed + 1,
          currentPhase: missionPhase,
          powerSplitEngine: splitEng,
          powerSplitBattery: splitBat,
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isSimulating, missionPhase, config]);

  return (
    <TelemetryContext.Provider
      value={{
        config,
        updateConfig,
        telemetry,
        setTelemetry,
        isSimulating,
        setIsSimulating,
        missionPhase,
        setMissionPhase,
        calculatedWeight: {
          emptyWeight,
          batteryWeight,
          engineWeight,
          fuelWeight,
          totalWeight,
        },
        performanceMetrics: {
          cruisePowerReq,
          estimatedEndurance: hybridEndurance,
          conventionalEndurance,
          overallEfficiency,
          fuelSavingsPercent,
          thrustToWeight,
        },
        activeAlgorithm,
        setActiveAlgorithm,
        goals,
        toggleGoal,
        optimizationResult,
        runOptimization,
        isOptimizing,
        paretoPoints,
        selectedParetoPoint,
        setSelectedParetoPoint,
        activeSubsystemHighlight,
        setActiveSubsystemHighlight,
      }}
    >
      {children}
    </TelemetryContext.Provider>
  );
};

export const useTelemetry = () => {
  const ctx = useContext(TelemetryContext);
  if (!ctx) throw new Error('useTelemetry must be used within TelemetryProvider');
  return ctx;
};
