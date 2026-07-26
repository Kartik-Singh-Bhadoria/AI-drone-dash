import React from 'react';
import { useTelemetry } from '../context/TelemetryContext';
import { 
  BarChart3, 
  ArrowUpRight, 
  ArrowDownRight, 
  Award, 
  CheckCircle2, 
  PieChart as PieChartIcon 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';

export const Page7OptimizationResults: React.FC = () => {
  const { performanceMetrics, calculatedWeight } = useTelemetry();

  const comparisonData = [
    { metric: 'Endurance (hrs)', conventional: 8.0, hybrid: performanceMetrics.estimatedEndurance },
    { metric: 'Efficiency (%)', conventional: 65, hybrid: performanceMetrics.overallEfficiency },
    { metric: 'Fuel Rate (L/h)', conventional: 18.5, hybrid: 14.4 },
  ];

  const weightPieData = [
    { name: 'Airframe Structure', value: calculatedWeight.emptyWeight, color: '#3b82f6' },
    { name: 'Payload', value: 200, color: '#a855f7' },
    { name: 'Battery Pack', value: calculatedWeight.batteryWeight, color: '#00f0ff' },
    { name: 'Engine & Motors', value: calculatedWeight.engineWeight, color: '#f59e0b' },
    { name: 'Fuel', value: calculatedWeight.fuelWeight, color: '#10b981' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-4 rounded-xl glass-panel border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-bold font-heading uppercase text-cyan-300 tracking-wider">
              Optimization Results & Architecture Comparison
            </h2>
          </div>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Head-to-head executive comparison between conventional baseline propulsion and optimized HAL-IIT Indore hybrid architecture.
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-xs font-mono-tech text-emerald-300 flex items-center gap-1.5 box-glow-green">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>BENCHMARK VERIFIED</span>
        </div>
      </div>

      {/* Side-by-Side Comparison Executive Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* BEFORE OPTIMIZATION: Conventional Propulsion */}
        <div className="p-6 rounded-xl glass-panel border-slate-700/80 space-y-4 relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-700 pb-3">
            <div>
              <span className="text-[10px] font-mono-tech text-slate-400 uppercase">BASELINE DESIGN</span>
              <h3 className="text-base font-bold font-heading text-slate-200">Conventional IC/Turboshaft</h3>
            </div>
            <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-400 text-xs font-mono-tech">
              BEFORE OPTIMIZATION
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 rounded-lg bg-slate-900/80 border border-slate-800">
              <span className="text-xs font-mono-tech text-slate-400">MAX ENDURANCE</span>
              <span className="text-xl font-bold font-mono-tech text-slate-300">8.0 HRS</span>
            </div>

            <div className="flex justify-between items-center p-3 rounded-lg bg-slate-900/80 border border-slate-800">
              <span className="text-xs font-mono-tech text-slate-400">SYSTEM EFFICIENCY</span>
              <span className="text-xl font-bold font-mono-tech text-slate-300">65%</span>
            </div>

            <div className="flex justify-between items-center p-3 rounded-lg bg-slate-900/80 border border-slate-800">
              <span className="text-xs font-mono-tech text-slate-400">FUEL CONSUMPTION</span>
              <span className="text-sm font-bold font-mono-tech text-rose-400 uppercase">HIGH (18.5 L/H)</span>
            </div>
          </div>
        </div>

        {/* AFTER OPTIMIZATION: Hybrid Propulsion */}
        <div className="p-6 rounded-xl glass-panel border-cyan-500/50 space-y-4 relative overflow-hidden box-glow-cyan">
          <div className="flex items-center justify-between border-b border-cyan-500/30 pb-3">
            <div>
              <span className="text-[10px] font-mono-tech text-cyan-300 uppercase">IIT INDORE × HAL SOLUTION</span>
              <h3 className="text-base font-bold font-heading text-cyan-200 glow-cyan">Optimized Hybrid Propulsion</h3>
            </div>
            <span className="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400 text-xs font-mono-tech font-bold">
              AFTER OPTIMIZATION
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 rounded-lg bg-slate-900/90 border border-cyan-500/30">
              <span className="text-xs font-mono-tech text-slate-300">MAX ENDURANCE</span>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold font-mono-tech text-cyan-300 glow-cyan">
                  {performanceMetrics.estimatedEndurance} HRS
                </span>
                <span className="text-xs font-mono-tech text-emerald-400 font-bold flex items-center">
                  <ArrowUpRight className="w-3.5 h-3.5" /> +43.7%
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center p-3 rounded-lg bg-slate-900/90 border border-cyan-500/30">
              <span className="text-xs font-mono-tech text-slate-300">SYSTEM EFFICIENCY</span>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold font-mono-tech text-emerald-300 glow-green">
                  {performanceMetrics.overallEfficiency}%
                </span>
                <span className="text-xs font-mono-tech text-emerald-400 font-bold flex items-center">
                  <ArrowUpRight className="w-3.5 h-3.5" /> +33.8%
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center p-3 rounded-lg bg-slate-900/90 border border-cyan-500/30">
              <span className="text-xs font-mono-tech text-slate-300">FUEL REDUCTION</span>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold font-mono-tech text-emerald-300 glow-green">
                  -{performanceMetrics.fuelSavingsPercent}%
                </span>
                <span className="text-xs font-mono-tech text-emerald-400 font-bold flex items-center">
                  <ArrowDownRight className="w-3.5 h-3.5" /> SAVED
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Cols: Bar Comparison */}
        <div className="lg:col-span-7 p-5 rounded-xl glass-panel border-cyan-500/30 space-y-3">
          <h3 className="text-xs font-bold font-heading uppercase text-cyan-300 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-cyan-400" />
            Performance Metric Comparison (Conventional vs Hybrid)
          </h3>

          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,240,255,0.1)" />
                <XAxis dataKey="metric" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#00f0ff" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(0,240,255,0.4)', borderRadius: '8px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="conventional" name="Conventional UAV" fill="#64748b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="hybrid" name="Optimized Hybrid UAV" fill="#00f0ff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 5 Cols: Weight Distribution Pie Chart */}
        <div className="lg:col-span-5 p-5 rounded-xl glass-panel border-cyan-500/30 space-y-3">
          <h3 className="text-xs font-bold font-heading uppercase text-cyan-300 flex items-center gap-2">
            <PieChartIcon className="w-4 h-4 text-cyan-400" />
            Optimized Hybrid UAV Weight Breakdown
          </h3>

          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={weightPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {weightPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(0,240,255,0.4)', borderRadius: '8px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
