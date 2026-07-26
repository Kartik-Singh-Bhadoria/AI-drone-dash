import React, { useState } from 'react';
import { useTelemetry } from '../context/TelemetryContext';
import { 
  Zap, 
  Flame, 
  Battery, 
  ArrowRight, 
  Activity, 
  RotateCw, 
  SlidersHorizontal 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  Legend 
} from 'recharts';

export const Page5PowerManagement: React.FC = () => {
  const { telemetry, config } = useTelemetry();
  
  // Interactive power split state for custom overrides
  const [engineSplit, setEngineSplit] = useState<number>(telemetry.powerSplitEngine);
  const batterySplit = 100 - engineSplit;

  const presetSplits = [
    { label: 'Takeoff Phase', engine: 60, battery: 40, desc: 'Maximum Thrust Assist' },
    { label: 'Cruise Phase', engine: 90, battery: 10, desc: 'Optimal Thermal Efficiency' },
    { label: 'Loiter Phase', engine: 70, battery: 30, desc: 'Low Noise & Endurance Assist' },
  ];

  const pieData = [
    { name: 'Turboshaft Engine', value: engineSplit, color: '#f59e0b' },
    { name: 'Battery Assist', value: batterySplit, color: '#00f0ff' },
  ];

  const conversionStages = [
    { stage: 'Fuel Thermal Energy', input: '100% Chemical Energy', loss: '62% Heat / Exhaust Loss', output: '38% Mechanical Shaft Power' },
    { stage: 'Generator Coupling', input: '38% Mechanical Power', loss: '4% Electromagnetic Loss', output: '36.5% Electrical Power' },
    { stage: 'DC-DC / Inverter Bus', input: '36.5% + Battery Power', loss: '2.5% Switching Loss', output: '35% Motor Drive Power' },
    { stage: 'Electric Motors', input: '35% Electrical Input', loss: '6% Copper & Friction Loss', output: '32.9% Mechanical Thrust' },
    { stage: 'Propeller Aerodynamics', input: '32.9% Shaft Power', loss: '13% Aerodynamic Slip', output: '28.6% Net Propulsive Thrust' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-4 rounded-xl glass-panel border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold font-heading uppercase text-cyan-300 tracking-wider flex items-center gap-2">
            <Zap className="w-5 h-5 text-cyan-400" />
            Hybrid Power Management System (PMS) Architecture
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Real-time power routing matrix, Sankey energy conversion flow, and phase power split optimizer.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-lg bg-cyan-950/60 border border-cyan-500/40 text-xs font-mono-tech text-cyan-300">
            PMS MODE: <span className="font-bold text-white uppercase">ADAPTIVE RULES-BASED</span>
          </div>
        </div>
      </div>

      {/* Interactive Power Split Preset Buttons */}
      <div className="p-4 rounded-xl glass-panel border-cyan-500/20 space-y-3">
        <div className="text-xs font-mono-tech text-slate-400 flex items-center justify-between">
          <span>MISSION PHASE POWER DISTRIBUTION PRESETS:</span>
          <span className="text-cyan-400 font-bold">{engineSplit}% ENGINE / {batterySplit}% BATTERY</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {presetSplits.map((p) => (
            <button
              key={p.label}
              onClick={() => setEngineSplit(p.engine)}
              className={`p-3 rounded-lg border text-left font-mono-tech transition-all cursor-pointer ${
                engineSplit === p.engine
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 box-glow-cyan font-bold'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="text-xs uppercase text-slate-200">{p.label}</div>
              <div className="text-sm font-bold text-cyan-300 mt-0.5">
                ENGINE {p.engine}% / BAT {p.battery}%
              </div>
              <div className="text-[10px] text-slate-500 mt-1">{p.desc}</div>
            </button>
          ))}
        </div>

        {/* Manual Ratio Slider */}
        <div className="pt-2 space-y-1.5">
          <div className="flex justify-between text-xs font-mono-tech">
            <span className="text-slate-400 flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" />
              Manual Power Assist Ratio Override
            </span>
            <span className="text-cyan-300 font-bold">{engineSplit}% Thermal Engine / {batterySplit}% Battery</span>
          </div>
          <input
            type="range"
            min={40}
            max={100}
            step={5}
            value={engineSplit}
            onChange={(e) => setEngineSplit(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Main Energy Flow Architecture Diagram (Sankey / Node Representation) */}
      <div className="p-6 rounded-xl glass-panel border-cyan-500/30 space-y-4">
        <h3 className="text-xs font-bold font-heading uppercase text-cyan-300 flex items-center justify-between border-b border-cyan-500/20 pb-2">
          <span>Interactive Energy Flow Architecture</span>
          <span className="text-[10px] font-mono-tech text-emerald-400">PARTICLE POWER STREAM LIVE</span>
        </h3>

        {/* Flow Nodes Container */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 py-4 px-2 overflow-x-auto">
          {/* Node 1: Fuel Tank */}
          <div className="flex flex-col items-center text-center p-3 w-40 rounded-xl bg-slate-900/90 border border-amber-500/40 box-glow-amber">
            <Flame className="w-6 h-6 text-amber-400 mb-1" />
            <div className="text-xs font-bold font-heading text-amber-300">Fuel Tank</div>
            <div className="text-[10px] font-mono-tech text-slate-400">Jet-A1 / AVGAS</div>
            <div className="text-xs font-bold font-mono-tech text-amber-400 mt-1">{telemetry.fuelRemaining}%</div>
          </div>

          <ArrowRight className="w-5 h-5 text-amber-400 hidden lg:block animate-pulse" />

          {/* Node 2: Turboshaft Engine */}
          <div className="flex flex-col items-center text-center p-3 w-44 rounded-xl bg-slate-900/90 border border-amber-500/40 box-glow-amber">
            <Zap className="w-6 h-6 text-amber-400 mb-1" />
            <div className="text-xs font-bold font-heading text-amber-300">Turboshaft Engine</div>
            <div className="text-[10px] font-mono-tech text-slate-400">{config.engineType}</div>
            <div className="text-xs font-bold font-mono-tech text-amber-400 mt-1">{(config.enginePowerRating * (engineSplit / 100)).toFixed(0)} kW ({engineSplit}%)</div>
          </div>

          <ArrowRight className="w-5 h-5 text-cyan-400 hidden lg:block animate-pulse" />

          {/* Node 3: Generator */}
          <div className="flex flex-col items-center text-center p-3 w-40 rounded-xl bg-slate-900/90 border border-cyan-500/40 box-glow-cyan">
            <RotateCw className="w-6 h-6 text-cyan-400 mb-1" />
            <div className="text-xs font-bold font-heading text-cyan-300">{config.generatorType}</div>
            <div className="text-[10px] font-mono-tech text-slate-400">Mech $\rightarrow$ Elec</div>
            <div className="text-xs font-bold font-mono-tech text-cyan-300 mt-1">96% Eff</div>
          </div>

          <ArrowRight className="w-5 h-5 text-cyan-400 hidden lg:block animate-pulse" />

          {/* Node 4: Battery & Electric Motors Bus */}
          <div className="flex flex-col items-center text-center p-3 w-52 rounded-xl bg-slate-900/90 border border-cyan-500/50 box-glow-cyan relative">
            <div className="flex items-center gap-2">
              <Battery className="w-5 h-5 text-cyan-400" />
              <span className="text-xs text-slate-400">+</span>
              <Zap className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="text-xs font-bold font-heading text-cyan-300 mt-1">Hybrid Bus + Motors</div>
            <div className="text-[10px] font-mono-tech text-slate-400">Bat ({batterySplit}%) + Mot ({config.numMotors}x)</div>
            <div className="text-xs font-bold font-mono-tech text-emerald-400 mt-1">{config.motorEfficiency}% Efficiency</div>
          </div>

          <ArrowRight className="w-5 h-5 text-emerald-400 hidden lg:block animate-pulse" />

          {/* Node 5: Propeller Thrust */}
          <div className="flex flex-col items-center text-center p-3 w-40 rounded-xl bg-slate-900/90 border border-emerald-500/50 box-glow-green">
            <Activity className="w-6 h-6 text-emerald-400 mb-1" />
            <div className="text-xs font-bold font-heading text-emerald-300">Propeller Thrust</div>
            <div className="text-[10px] font-mono-tech text-slate-400">Net Propulsive Thrust</div>
            <div className="text-xs font-bold font-mono-tech text-emerald-300 mt-1">{telemetry.systemEfficiency}% Overall</div>
          </div>
        </div>
      </div>

      {/* Grid: Distribution Chart & Conversion Stages Loss Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 5 Cols: Distribution Chart */}
        <div className="lg:col-span-5 p-5 rounded-xl glass-panel border-cyan-500/30 space-y-3">
          <h3 className="text-xs font-bold font-heading uppercase text-cyan-300">
            Power Contribution Breakdown
          </h3>

          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(0,240,255,0.4)', borderRadius: '8px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 7 Cols: Energy Conversion Losses Table */}
        <div className="lg:col-span-7 p-5 rounded-xl glass-panel border-cyan-500/30 space-y-3">
          <h3 className="text-xs font-bold font-heading uppercase text-cyan-300">
            Energy Conversion Stages & Efficiency Loss Tree
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono-tech border-collapse">
              <thead>
                <tr className="border-b border-cyan-500/30 text-slate-400">
                  <th className="py-2 px-2">STAGE</th>
                  <th className="py-2 px-2">ENERGY INPUT</th>
                  <th className="py-2 px-2">SYSTEM LOSS</th>
                  <th className="py-2 px-2">NET OUTPUT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {conversionStages.map((stg) => (
                  <tr key={stg.stage} className="hover:bg-slate-900/60">
                    <td className="py-2.5 px-2 font-bold text-cyan-300">{stg.stage}</td>
                    <td className="py-2.5 px-2">{stg.input}</td>
                    <td className="py-2.5 px-2 text-rose-400">{stg.loss}</td>
                    <td className="py-2.5 px-2 text-emerald-400 font-bold">{stg.output}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
