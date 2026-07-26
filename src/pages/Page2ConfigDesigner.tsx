import React from 'react';
import { useTelemetry } from '../context/TelemetryContext';
import type { EngineType, BatteryType, GeneratorType } from '../types/uav';
import { 
  Sliders, 
  Cpu, 
  Battery, 
  Zap, 
  Scale, 
  CheckCircle2, 
  RefreshCw, 
  Flame 
} from 'lucide-react';

export const Page2ConfigDesigner: React.FC = () => {
  const { config, updateConfig, calculatedWeight, performanceMetrics } = useTelemetry();

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-4 rounded-xl glass-panel border-cyan-500/30">
        <div>
          <h2 className="text-lg font-bold font-heading uppercase text-cyan-300 tracking-wider flex items-center gap-2">
            <Sliders className="w-5 h-5 text-cyan-400" />
            UAV Configuration & Subsystem Architecture Designer
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Modify aircraft aerodynamics, hybrid powerplants, energy storage, and motor drives to dynamically compute performance metrics.
          </p>
        </div>

        <button
          onClick={() => {
            updateConfig({
              mtow: 1000,
              payload: 200,
              cruiseSpeed: 250,
              cruiseAltitude: 5,
              aeroEfficiency: 18,
              engineType: 'Turboshaft Engine',
              enginePowerRating: 60,
              fuelConsumption: 260,
              thermalEfficiency: 38,
              batteryType: 'Lithium-Ion',
              batteryCapacity: 30,
              maxDischargeRate: 5,
              numMotors: 2,
              motorEfficiency: 94,
              generatorType: 'AC Generator',
            });
          }}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono-tech flex items-center gap-1.5 border border-slate-700 transition-all cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
          <span>RESET DEFAULTS</span>
        </button>
      </div>

      {/* Main Designer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: Input Controls */}
        <div className="lg:col-span-8 space-y-6">
          {/* Aircraft Airframe Inputs */}
          <div className="p-5 rounded-xl glass-panel border-cyan-500/30 space-y-4">
            <h3 className="text-sm font-bold font-heading uppercase text-cyan-300 flex items-center gap-2 border-b border-cyan-500/20 pb-2">
              <Scale className="w-4 h-4 text-cyan-400" />
              1. Aircraft Airframe & Aerodynamics
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* MTOW Slider */}
              <div className="space-y-1.5 p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                <div className="flex justify-between text-xs font-mono-tech">
                  <span className="text-slate-300">MTOW (Max Take-Off Weight)</span>
                  <span className="text-cyan-400 font-bold">{config.mtow} kg</span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={2000}
                  step={25}
                  value={config.mtow}
                  onChange={(e) => updateConfig({ mtow: Number(e.target.value) })}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              {/* Payload Slider */}
              <div className="space-y-1.5 p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                <div className="flex justify-between text-xs font-mono-tech">
                  <span className="text-slate-300">Payload Capacity</span>
                  <span className="text-cyan-400 font-bold">{config.payload} kg</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={500}
                  step={10}
                  value={config.payload}
                  onChange={(e) => updateConfig({ payload: Number(e.target.value) })}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              {/* Cruise Speed Slider */}
              <div className="space-y-1.5 p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                <div className="flex justify-between text-xs font-mono-tech">
                  <span className="text-slate-300">Cruise Speed</span>
                  <span className="text-cyan-400 font-bold">{config.cruiseSpeed} km/h</span>
                </div>
                <input
                  type="range"
                  min={150}
                  max={400}
                  step={5}
                  value={config.cruiseSpeed}
                  onChange={(e) => updateConfig({ cruiseSpeed: Number(e.target.value) })}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              {/* Cruise Altitude Slider */}
              <div className="space-y-1.5 p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                <div className="flex justify-between text-xs font-mono-tech">
                  <span className="text-slate-300">Cruise Altitude</span>
                  <span className="text-cyan-400 font-bold">{config.cruiseAltitude} km</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={12}
                  step={0.5}
                  value={config.cruiseAltitude}
                  onChange={(e) => updateConfig({ cruiseAltitude: Number(e.target.value) })}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              {/* Aerodynamic Efficiency (L/D) Slider */}
              <div className="space-y-1.5 p-3 rounded-lg bg-slate-900/60 border border-slate-800 sm:col-span-2">
                <div className="flex justify-between text-xs font-mono-tech">
                  <span className="text-slate-300">Aerodynamic Efficiency (L/D Ratio)</span>
                  <span className="text-cyan-400 font-bold">{config.aeroEfficiency}:1</span>
                </div>
                <input
                  type="range"
                  min={12}
                  max={26}
                  step={0.5}
                  value={config.aeroEfficiency}
                  onChange={(e) => updateConfig({ aeroEfficiency: Number(e.target.value) })}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Thermal Engine Subsystem Inputs */}
          <div className="p-5 rounded-xl glass-panel border-amber-500/30 space-y-4">
            <h3 className="text-sm font-bold font-heading uppercase text-amber-300 flex items-center gap-2 border-b border-amber-500/20 pb-2">
              <Flame className="w-4 h-4 text-amber-400" />
              2. Thermal Engine Selection & Parameters
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(['Turboshaft Engine', 'Turbojet Engine', 'IC Engine'] as EngineType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => updateConfig({ engineType: type })}
                  className={`p-3 rounded-lg text-xs font-mono-tech text-left border transition-all cursor-pointer ${
                    config.engineType === type
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200 box-glow-amber font-bold'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span>{type}</span>
                    {config.engineType === type && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    {type === 'Turboshaft Engine' ? 'High power density' : type === 'Turbojet Engine' ? 'High speed capability' : 'Low fuel consumption'}
                  </div>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {/* Engine Rating */}
              <div className="space-y-1.5 p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                <div className="flex justify-between text-xs font-mono-tech">
                  <span className="text-slate-300">Engine Rating</span>
                  <span className="text-amber-400 font-bold">{config.enginePowerRating} kW</span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={200}
                  step={5}
                  value={config.enginePowerRating}
                  onChange={(e) => updateConfig({ enginePowerRating: Number(e.target.value) })}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              {/* Fuel Consumption */}
              <div className="space-y-1.5 p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                <div className="flex justify-between text-xs font-mono-tech">
                  <span className="text-slate-300">Fuel Cons. (BSFC)</span>
                  <span className="text-amber-400 font-bold">{config.fuelConsumption} g/kWh</span>
                </div>
                <input
                  type="range"
                  min={200}
                  max={400}
                  step={10}
                  value={config.fuelConsumption}
                  onChange={(e) => updateConfig({ fuelConsumption: Number(e.target.value) })}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              {/* Thermal Efficiency */}
              <div className="space-y-1.5 p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                <div className="flex justify-between text-xs font-mono-tech">
                  <span className="text-slate-300">Thermal Efficiency</span>
                  <span className="text-amber-400 font-bold">{config.thermalEfficiency}%</span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={48}
                  step={1}
                  value={config.thermalEfficiency}
                  onChange={(e) => updateConfig({ thermalEfficiency: Number(e.target.value) })}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Battery & Energy Storage Inputs */}
          <div className="p-5 rounded-xl glass-panel border-cyan-500/30 space-y-4">
            <h3 className="text-sm font-bold font-heading uppercase text-cyan-300 flex items-center gap-2 border-b border-cyan-500/20 pb-2">
              <Battery className="w-4 h-4 text-cyan-400" />
              3. Electrochemical Energy Storage (Battery)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(['Lithium-Ion', 'Lithium Polymer', 'Solid-State Battery'] as BatteryType[]).map((btype) => (
                <button
                  key={btype}
                  onClick={() => updateConfig({ batteryType: btype })}
                  className={`p-3 rounded-lg text-xs font-mono-tech text-left border transition-all cursor-pointer ${
                    config.batteryType === btype
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 box-glow-cyan font-bold'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span>{btype}</span>
                    {config.batteryType === btype && <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />}
                  </div>
                  <div className="text-[10px] text-slate-500">
                    {btype === 'Solid-State Battery' ? '400 Wh/kg (Next-Gen)' : btype === 'Lithium Polymer' ? '250 Wh/kg (High C)' : '220 Wh/kg (Standard)'}
                  </div>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {/* Battery Capacity */}
              <div className="space-y-1.5 p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                <div className="flex justify-between text-xs font-mono-tech">
                  <span className="text-slate-300">Battery Capacity</span>
                  <span className="text-cyan-400 font-bold">{config.batteryCapacity} kWh</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={config.batteryCapacity}
                  onChange={(e) => updateConfig({ batteryCapacity: Number(e.target.value) })}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              {/* Discharge Rate */}
              <div className="space-y-1.5 p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                <div className="flex justify-between text-xs font-mono-tech">
                  <span className="text-slate-300">Max Discharge Rate</span>
                  <span className="text-cyan-400 font-bold">{config.maxDischargeRate} C</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={12}
                  step={1}
                  value={config.maxDischargeRate}
                  onChange={(e) => updateConfig({ maxDischargeRate: Number(e.target.value) })}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Electric Propulsion & Generator Selection */}
          <div className="p-5 rounded-xl glass-panel border-emerald-500/30 space-y-4">
            <h3 className="text-sm font-bold font-heading uppercase text-emerald-300 flex items-center gap-2 border-b border-emerald-500/20 pb-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              4. Electric Motors & Generator Systems
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Motors count */}
              <div className="space-y-1.5 p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-xs font-mono-tech text-slate-300 block mb-1.5">Electric Motors</span>
                <div className="flex gap-2">
                  {[1, 2, 4].map((num) => (
                    <button
                      key={num}
                      onClick={() => updateConfig({ numMotors: num })}
                      className={`flex-1 py-1.5 text-xs font-mono-tech font-bold rounded border cursor-pointer ${
                        config.numMotors === num
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400'
                          : 'bg-slate-800 text-slate-400 border-slate-700'
                      }`}
                    >
                      {num} {num === 1 ? 'Motor' : 'Motors'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Motor Efficiency */}
              <div className="space-y-1.5 p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                <div className="flex justify-between text-xs font-mono-tech">
                  <span className="text-slate-300">Motor Efficiency</span>
                  <span className="text-emerald-400 font-bold">{config.motorEfficiency}%</span>
                </div>
                <input
                  type="range"
                  min={85}
                  max={98}
                  step={1}
                  value={config.motorEfficiency}
                  onChange={(e) => updateConfig({ motorEfficiency: Number(e.target.value) })}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>

              {/* Generator Type */}
              <div className="space-y-1.5 p-3 rounded-lg bg-slate-900/60 border border-slate-800">
                <span className="text-xs font-mono-tech text-slate-300 block mb-1.5">Generator Topology</span>
                <div className="flex gap-2">
                  {(['AC Generator', 'DC Generator'] as GeneratorType[]).map((gtype) => (
                    <button
                      key={gtype}
                      onClick={() => updateConfig({ generatorType: gtype })}
                      className={`flex-1 py-1.5 text-[11px] font-mono-tech font-bold rounded border cursor-pointer ${
                        config.generatorType === gtype
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400'
                          : 'bg-slate-800 text-slate-400 border-slate-700'
                      }`}
                    >
                      {gtype.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Dynamic Performance Predictions Card */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-5 rounded-xl glass-panel border-cyan-500/30 sticky top-20 space-y-5">
            <h3 className="text-sm font-bold font-heading uppercase text-cyan-300 flex items-center justify-between border-b border-cyan-500/20 pb-3">
              <span className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                Predicted Performance
              </span>
              <span className="text-[10px] font-mono-tech text-emerald-400 animate-pulse">SOLVED LIVE</span>
            </h3>

            {/* Endurance Output Big Card */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-950/70 to-blue-950/70 border border-cyan-400/40 text-center box-glow-cyan">
              <div className="text-xs font-mono-tech text-cyan-300 uppercase tracking-widest mb-1">
                MAX FLIGHT ENDURANCE
              </div>
              <div className="text-4xl font-black font-heading text-cyan-200 glow-cyan">
                {performanceMetrics.estimatedEndurance} <span className="text-base font-normal">HRS</span>
              </div>
              <div className="text-[11px] font-mono-tech text-slate-400 mt-1">
                vs Conventional Baseline: <span className="text-emerald-400 font-bold">+{performanceMetrics.fuelSavingsPercent}%</span>
              </div>
            </div>

            {/* Mass Breakdown Table */}
            <div className="space-y-2">
              <div className="text-xs font-mono-tech text-slate-400 uppercase tracking-wider">
                System Weight Distribution
              </div>
              <div className="space-y-1.5 text-xs font-mono-tech bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                <div className="flex justify-between text-slate-400">
                  <span>Airframe Structure:</span>
                  <span className="text-slate-200 font-bold">{calculatedWeight.emptyWeight} kg</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Payload:</span>
                  <span className="text-slate-200 font-bold">{config.payload} kg</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Battery Pack:</span>
                  <span className="text-cyan-300 font-bold">{calculatedWeight.batteryWeight} kg</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Engine & Motors:</span>
                  <span className="text-amber-300 font-bold">{calculatedWeight.engineWeight} kg</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Fuel Mass:</span>
                  <span className="text-emerald-300 font-bold">{calculatedWeight.fuelWeight} kg</span>
                </div>
                <div className="border-t border-slate-700 pt-1.5 flex justify-between text-cyan-400 font-bold">
                  <span>Computed Total MTOW:</span>
                  <span>{calculatedWeight.totalWeight} kg</span>
                </div>
              </div>
            </div>

            {/* Aerodynamic & Power Requirements */}
            <div className="space-y-2">
              <div className="text-xs font-mono-tech text-slate-400 uppercase tracking-wider">
                Power & Thrust Balance
              </div>
              <div className="space-y-1.5 text-xs font-mono-tech bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                <div className="flex justify-between text-slate-400">
                  <span>Level Cruise Power Req:</span>
                  <span className="text-cyan-300 font-bold">{performanceMetrics.cruisePowerReq} kW</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Thrust-to-Weight Ratio:</span>
                  <span className="text-slate-200 font-bold">{performanceMetrics.thrustToWeight}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>System Efficiency:</span>
                  <span className="text-emerald-300 font-bold">{performanceMetrics.overallEfficiency}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
