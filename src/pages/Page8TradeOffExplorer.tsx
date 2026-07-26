import React, { useState } from 'react';
import { useTelemetry } from '../context/TelemetryContext';
import type { ParetoPoint } from '../types/uav';
import { 
  GitMerge, 
  Sparkles, 
  CheckCircle2, 
  Battery, 
  Zap, 
  Cpu, 
  Scale 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  ScatterChart, 
  Scatter, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';

export const Page8TradeOffExplorer: React.FC = () => {
  const { paretoPoints, setSelectedParetoPoint, updateConfig } = useTelemetry();

  const [activeAxis, setActiveAxis] = useState<'battery_endurance' | 'engine_fuel' | 'weight_endurance'>('battery_endurance');

  const getAxisData = () => {
    switch (activeAxis) {
      case 'battery_endurance':
        return paretoPoints.map((p) => ({ ...p, x: p.batteryCapacity, y: p.endurance, xLabel: 'Battery (kWh)', yLabel: 'Endurance (hrs)' }));
      case 'engine_fuel':
        return paretoPoints.map((p) => ({ ...p, x: p.enginePower, y: p.fuelConsumption, xLabel: 'Engine Power (kW)', yLabel: 'Fuel Cons. (L/h)' }));
      case 'weight_endurance':
        return paretoPoints.map((p) => ({ ...p, x: p.weight, y: p.endurance, xLabel: 'Total Weight (kg)', yLabel: 'Endurance (hrs)' }));
    }
  };

  const chartData = getAxisData();

  const applyParetoConfig = (point: ParetoPoint) => {
    setSelectedParetoPoint(point);
    updateConfig({
      enginePowerRating: point.enginePower,
      batteryCapacity: point.batteryCapacity,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-4 rounded-xl glass-panel border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold font-heading uppercase text-cyan-300 tracking-wider flex items-center gap-2">
            <GitMerge className="w-5 h-5 text-cyan-400" />
            Multidimensional Engineering Trade-Off Explorer
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Evaluate Pareto frontier solution candidates balancing battery weight, engine size, fuel rate, and endurance.
          </p>
        </div>

        {/* Axis Switcher Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setActiveAxis('battery_endurance')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono-tech border cursor-pointer transition-all ${
              activeAxis === 'battery_endurance'
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 box-glow-cyan font-bold'
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            Battery vs Endurance
          </button>

          <button
            onClick={() => setActiveAxis('engine_fuel')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono-tech border cursor-pointer transition-all ${
              activeAxis === 'engine_fuel'
                ? 'bg-amber-500/20 text-amber-300 border-amber-400 box-glow-amber font-bold'
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            Engine Power vs Fuel Cons.
          </button>

          <button
            onClick={() => setActiveAxis('weight_endurance')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono-tech border cursor-pointer transition-all ${
              activeAxis === 'weight_endurance'
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400 box-glow-green font-bold'
                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            Weight vs Endurance
          </button>
        </div>
      </div>

      {/* Main Grid: Scatter Plot & Recommended Solution Highlight */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Cols: Interactive Scatter Chart */}
        <div className="lg:col-span-7 p-5 rounded-xl glass-panel border-cyan-500/30 space-y-4">
          <h3 className="text-xs font-bold font-heading uppercase text-cyan-300 flex items-center justify-between border-b border-cyan-500/20 pb-2">
            <span>Pareto Frontier Solution Space</span>
            <span className="text-[10px] font-mono-tech text-slate-400">CLICK POINT TO INSPECT & APPLY</span>
          </h3>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,240,255,0.1)" />
                <XAxis type="number" dataKey="x" name={chartData[0]?.xLabel} stroke="#64748b" fontSize={11} />
                <YAxis type="number" dataKey="y" name={chartData[0]?.yLabel} stroke="#00f0ff" fontSize={11} />
                <Tooltip
                  cursor={{ strokeDasharray: '3 3' }}
                  content={({ payload }) => {
                    if (!payload || !payload.length) return null;
                    const pt = payload[0].payload as ParetoPoint;
                    return (
                      <div className="p-3 rounded-lg bg-slate-900 border border-cyan-400 text-xs font-mono-tech space-y-1">
                        <div className="font-bold text-cyan-300">SOLUTION OPTION #{pt.id}</div>
                        <div>Endurance: <span className="text-white">{pt.endurance} hrs</span></div>
                        <div>Battery: <span className="text-white">{pt.batteryCapacity} kWh</span></div>
                        <div>Engine Power: <span className="text-white">{pt.enginePower} kW</span></div>
                        <div>Total Weight: <span className="text-white">{pt.weight} kg</span></div>
                        <div>Efficiency: <span className="text-emerald-400">{pt.efficiency}%</span></div>
                      </div>
                    );
                  }}
                />
                <Scatter
                  data={chartData}
                  fill="#00f0ff"
                  onClick={(entry) => applyParetoConfig(entry as unknown as ParetoPoint)}
                />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 5 Cols: Highlighted Recommended Optimal Configuration Card */}
        <div className="lg:col-span-5 p-6 rounded-xl glass-panel border-cyan-500/50 space-y-4 box-glow-cyan relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-cyan-500/30 pb-3">
            <div>
              <span className="text-[10px] font-mono-tech text-cyan-300 uppercase flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                AI RECOMMENDATION
              </span>
              <h3 className="text-base font-bold font-heading text-cyan-200 glow-cyan">
                Recommended Optimal Configuration
              </h3>
            </div>
            <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 text-xs font-mono-tech border border-emerald-500/40">
              BEST TRADE-OFF
            </span>
          </div>

          {/* Config Specs List */}
          <div className="space-y-2.5">
            <div className="p-3 rounded-lg bg-slate-900/90 border border-cyan-500/30 flex items-center justify-between text-xs font-mono-tech">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span className="text-slate-300">THERMAL ENGINE</span>
              </div>
              <span className="text-amber-300 font-bold">60 kW Turboshaft Engine</span>
            </div>

            <div className="p-3 rounded-lg bg-slate-900/90 border border-cyan-500/30 flex items-center justify-between text-xs font-mono-tech">
              <div className="flex items-center gap-2">
                <Battery className="w-4 h-4 text-cyan-400" />
                <span className="text-slate-300">BATTERY STORAGE</span>
              </div>
              <span className="text-cyan-300 font-bold">30 kWh Lithium Battery</span>
            </div>

            <div className="p-3 rounded-lg bg-slate-900/90 border border-cyan-500/30 flex items-center justify-between text-xs font-mono-tech">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-emerald-400" />
                <span className="text-slate-300">ELECTRIC PROPULSION</span>
              </div>
              <span className="text-emerald-300 font-bold">2x High-Efficiency Motors</span>
            </div>

            <div className="p-3 rounded-lg bg-slate-900/90 border border-cyan-500/30 flex items-center justify-between text-xs font-mono-tech">
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-sky-400" />
                <span className="text-slate-300">POWER STRATEGY</span>
              </div>
              <span className="text-sky-300 font-bold">Hybrid Rules-Based PMS</span>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-xs font-mono-tech text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>Yields 11.8 Hrs Endurance at 89.4% Efficiency with 982 kg MTOW mass constraint.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
