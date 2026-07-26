import React from 'react';
import { useTelemetry } from '../context/TelemetryContext';
import type { OptimizationAlgorithm } from '../types/uav';
import { 
  Cpu, 
  Play, 
  CheckSquare, 
  Square, 
  LineChart as LineChartIcon, 
  Sparkles, 
  Loader2, 
  Trophy 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend 
} from 'recharts';

export const Page3AIOptimizer: React.FC = () => {
  const {
    activeAlgorithm,
    setActiveAlgorithm,
    goals,
    toggleGoal,
    optimizationResult,
    runOptimization,
    isOptimizing,
  } = useTelemetry();

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-5 rounded-xl glass-panel border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="w-6 h-6 text-cyan-400 animate-pulse-slow" />
            <h2 className="text-xl font-black font-heading uppercase text-cyan-300 tracking-wider">
              Autonomous Propulsion Architecture Optimizer
            </h2>
          </div>
          <p className="text-xs text-slate-400 font-sans mt-1">
            AI-driven multi-objective optimization suite to identify global Pareto optimal UAV hybrid powerplant configurations.
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-lg bg-cyan-950/60 border border-cyan-500/40 text-xs font-mono-tech text-cyan-300">
          ALGORITHM: <span className="font-bold text-white uppercase">{activeAlgorithm}</span>
        </div>
      </div>

      {/* Main Optimization Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 5 Cols: Controls & Objective Selection */}
        <div className="lg:col-span-5 space-y-6">
          {/* Algorithm Selection */}
          <div className="p-5 rounded-xl glass-panel border-cyan-500/30 space-y-3">
            <h3 className="text-xs font-bold font-heading uppercase text-slate-300 tracking-wider">
              Select Optimization Algorithm
            </h3>
            <div className="space-y-2">
              {(['Genetic Algorithm', 'Particle Swarm Optimization', 'Differential Evolution'] as OptimizationAlgorithm[]).map((alg) => (
                <button
                  key={alg}
                  disabled={isOptimizing}
                  onClick={() => setActiveAlgorithm(alg)}
                  className={`w-full p-3 rounded-lg text-xs font-mono-tech text-left border transition-all cursor-pointer flex items-center justify-between ${
                    activeAlgorithm === alg
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 box-glow-cyan font-bold'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span>{alg}</span>
                  <span className="text-[10px] text-slate-500 font-normal">
                    {alg === 'Genetic Algorithm' ? 'NSGA-II Multi-Obj' : alg === 'Particle Swarm Optimization' ? 'MO-PSO Vector' : 'DE-Strategy'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Objective Selection (Checkboxes) */}
          <div className="p-5 rounded-xl glass-panel border-cyan-500/30 space-y-3">
            <h3 className="text-xs font-bold font-heading uppercase text-slate-300 tracking-wider">
              Optimization Goals (Multi-Objective Targets)
            </h3>
            <div className="space-y-2">
              {goals.map((g) => (
                <button
                  key={g.id}
                  disabled={isOptimizing}
                  onClick={() => toggleGoal(g.id)}
                  className={`w-full p-2.5 rounded-lg text-xs font-mono-tech flex items-center gap-3 border transition-all cursor-pointer ${
                    g.enabled
                      ? 'bg-slate-900/90 border-cyan-500/40 text-cyan-300'
                      : 'bg-slate-900/30 border-slate-800 text-slate-500'
                  }`}
                >
                  {g.enabled ? (
                    <CheckSquare className="w-4 h-4 text-cyan-400" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-600" />
                  )}
                  <span>{g.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* LARGE ANIMATED BUTTON */}
          <button
            onClick={runOptimization}
            disabled={isOptimizing}
            className={`w-full py-4 rounded-xl font-heading text-base uppercase font-bold tracking-widest transition-all duration-300 flex items-center justify-center gap-3 border cursor-pointer ${
              isOptimizing
                ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 animate-pulse cursor-wait box-glow-cyan'
                : 'bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black border-cyan-300 shadow-lg box-glow-cyan hover:scale-[1.02]'
            }`}
          >
            {isOptimizing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-cyan-300" />
                <span>OPTIMIZING GENERATION {optimizationResult.generation} / 100...</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-current" />
                <span>RUN AI OPTIMIZATION</span>
              </>
            )}
          </button>
        </div>

        {/* Right 7 Cols: Progress Stats & Convergence Graphs */}
        <div className="lg:col-span-7 space-y-6">
          {/* Live Optimization Progress Summary */}
          <div className="p-5 rounded-xl glass-panel border-cyan-500/30 space-y-4">
            <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3">
              <h3 className="text-sm font-bold font-heading uppercase text-cyan-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                Optimization Progress & Live Solver Metrics
              </h3>
              {optimizationResult.isComplete && (
                <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 text-xs font-mono-tech border border-emerald-500/40 flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5 text-emerald-400" /> CONVERGED
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                <div className="text-[10px] font-mono-tech text-slate-400">GENERATION</div>
                <div className="text-xl font-bold font-mono-tech text-cyan-300">
                  {optimizationResult.generation} <span className="text-xs text-slate-500">/ 100</span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                <div className="text-[10px] font-mono-tech text-slate-400">DESIGNS EVALUATED</div>
                <div className="text-xl font-bold font-mono-tech text-cyan-300">
                  {optimizationResult.evaluatedDesigns.toLocaleString()}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 col-span-2 sm:col-span-1">
                <div className="text-[10px] font-mono-tech text-slate-400">SOLVER SPEED</div>
                <div className="text-xl font-bold font-mono-tech text-emerald-400">
                  1,250 <span className="text-xs text-slate-500">des/sec</span>
                </div>
              </div>
            </div>

            {/* Current Best Solution Highlight Card */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-950/80 via-slate-900/90 to-blue-950/80 border border-cyan-400/50 space-y-3 box-glow-cyan">
              <div className="text-xs font-mono-tech text-cyan-300 font-bold uppercase tracking-wider flex items-center justify-between">
                <span>Current Best Solution</span>
                <span className="text-[10px] text-emerald-400 font-normal">PARETO OPTIMAL #04</span>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-2 rounded bg-slate-900/70 border border-cyan-500/20">
                  <div className="text-[10px] font-mono-tech text-slate-400">ENDURANCE</div>
                  <div className="text-lg font-bold font-mono-tech text-cyan-300 glow-cyan">
                    {optimizationResult.bestEndurance} <span className="text-xs font-normal">hrs</span>
                  </div>
                </div>

                <div className="p-2 rounded bg-slate-900/70 border border-cyan-500/20">
                  <div className="text-[10px] font-mono-tech text-slate-400">EFFICIENCY</div>
                  <div className="text-lg font-bold font-mono-tech text-emerald-300 glow-green">
                    {optimizationResult.bestEfficiency} <span className="text-xs font-normal">%</span>
                  </div>
                </div>

                <div className="p-2 rounded bg-slate-900/70 border border-cyan-500/20">
                  <div className="text-[10px] font-mono-tech text-slate-400">WEIGHT</div>
                  <div className="text-lg font-bold font-mono-tech text-amber-300 glow-amber">
                    {optimizationResult.bestWeight} <span className="text-xs font-normal">kg</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Optimization Convergence Graph (Recharts) */}
          <div className="p-5 rounded-xl glass-panel border-cyan-500/30 space-y-3">
            <h3 className="text-xs font-bold font-heading uppercase text-cyan-300 flex items-center gap-2">
              <LineChartIcon className="w-4 h-4 text-cyan-400" />
              Optimization Convergence Curves (Endurance & Efficiency vs Generation)
            </h3>

            <div className="h-[240px] w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={optimizationResult.history}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,240,255,0.1)" />
                  <XAxis dataKey="generation" stroke="#64748b" fontSize={11} tickLine={false} />
                  <YAxis yAxisId="left" stroke="#00f0ff" fontSize={11} domain={[7, 13]} tickLine={false} />
                  <YAxis yAxisId="right" orientation="right" stroke="#10b981" fontSize={11} domain={[60, 100]} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: 'rgba(0,240,255,0.4)',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="endurance"
                    name="Endurance (hrs)"
                    stroke="#00f0ff"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="efficiency"
                    name="Efficiency (%)"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
