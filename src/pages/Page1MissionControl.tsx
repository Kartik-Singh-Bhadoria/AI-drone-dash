import React from 'react';
import { UAV3DModel } from '../components/UAV3DModel';
import { useTelemetry } from '../context/TelemetryContext';
import { 
  Zap, 
  Gauge, 
  Compass, 
  Battery, 
  Fuel, 
  Activity, 
  Weight, 
  Package, 
  Wind, 
  Mountain, 
  Target 
} from 'lucide-react';

export const Page1MissionControl: React.FC = () => {
  const { config, telemetry, performanceMetrics } = useTelemetry();

  return (
    <div className="space-y-6">
      {/* Top Banner & Status Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-4 rounded-xl glass-panel border-cyan-500/30">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping"></span>
            <h2 className="text-lg font-bold font-heading uppercase text-cyan-300 tracking-wider">
              Executive Mission Control & Telemetry Feed
            </h2>
          </div>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Real-time digital twin monitoring and propulsion architecture state for IIT Indore × HAL aerospace evaluation.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="px-3 py-1.5 rounded-lg bg-cyan-950/60 border border-cyan-500/40 text-xs font-mono-tech text-cyan-300">
            STRATEGY: <span className="font-bold text-white">OPTIMIZED HYBRID</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-xs font-mono-tech text-emerald-300">
            EST. ENDURANCE: <span className="font-bold text-white">{performanceMetrics.estimatedEndurance} HRS</span>
          </div>
        </div>
      </div>

      {/* Main Grid: 3D Twin & Telemetry Gauges */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: Interactive 3D Digital Twin */}
        <div className="lg:col-span-8 space-y-4">
          <UAV3DModel />

          {/* Mission Parameters Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <div className="p-3 rounded-lg glass-panel border-cyan-500/20 hover:border-cyan-400/50 transition-all">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono-tech mb-1">
                <Weight className="w-3.5 h-3.5 text-cyan-400" />
                <span>MTOW</span>
              </div>
              <div className="text-lg font-bold font-heading text-slate-100">
                {config.mtow} <span className="text-xs text-cyan-400 font-mono-tech">kg</span>
              </div>
              <div className="text-[10px] text-slate-500 mt-1 font-mono-tech">Max Take-Off Weight</div>
            </div>

            <div className="p-3 rounded-lg glass-panel border-cyan-500/20 hover:border-cyan-400/50 transition-all">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono-tech mb-1">
                <Package className="w-3.5 h-3.5 text-cyan-400" />
                <span>PAYLOAD</span>
              </div>
              <div className="text-lg font-bold font-heading text-slate-100">
                {config.payload} <span className="text-xs text-cyan-400 font-mono-tech">kg</span>
              </div>
              <div className="text-[10px] text-slate-500 mt-1 font-mono-tech">Sensor & ISR Suite</div>
            </div>

            <div className="p-3 rounded-lg glass-panel border-cyan-500/20 hover:border-cyan-400/50 transition-all">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono-tech mb-1">
                <Wind className="w-3.5 h-3.5 text-cyan-400" />
                <span>CRUISE SPEED</span>
              </div>
              <div className="text-lg font-bold font-heading text-slate-100">
                {config.cruiseSpeed} <span className="text-xs text-cyan-400 font-mono-tech">km/h</span>
              </div>
              <div className="text-[10px] text-slate-500 mt-1 font-mono-tech">Optimal TAS</div>
            </div>

            <div className="p-3 rounded-lg glass-panel border-cyan-500/20 hover:border-cyan-400/50 transition-all">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono-tech mb-1">
                <Mountain className="w-3.5 h-3.5 text-cyan-400" />
                <span>ALTITUDE</span>
              </div>
              <div className="text-lg font-bold font-heading text-slate-100">
                3-10 <span className="text-xs text-cyan-400 font-mono-tech">km</span>
              </div>
              <div className="text-[10px] text-slate-500 mt-1 font-mono-tech">Operating Ceiling</div>
            </div>

            <div className="p-3 rounded-lg glass-panel border-cyan-500/20 hover:border-cyan-400/50 transition-all col-span-2 sm:col-span-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono-tech mb-1">
                <Target className="w-3.5 h-3.5 text-cyan-400" />
                <span>MISSION</span>
              </div>
              <div className="text-sm font-bold font-heading text-cyan-300 leading-tight">
                Surveillance
              </div>
              <div className="text-[10px] text-slate-500 mt-1 font-mono-tech">Long Endurance</div>
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Real-Time Telemetry Widgets */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-4 rounded-xl glass-panel border-cyan-500/30">
            <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3 mb-4">
              <h3 className="text-sm font-bold font-heading uppercase text-cyan-300 flex items-center gap-2">
                <Gauge className="w-4 h-4 text-cyan-400" />
                Real-Time Telemetry Feed
              </h3>
              <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                100 Hz LINK
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Altitude Widget */}
              <div className="p-3 rounded-lg bg-slate-900/80 border border-cyan-500/20 relative overflow-hidden">
                <div className="text-[11px] font-mono-tech text-slate-400 flex items-center justify-between mb-1">
                  <span>ALTITUDE</span>
                  <Mountain className="w-3.5 h-3.5 text-cyan-400" />
                </div>
                <div className="text-xl font-bold font-mono-tech text-cyan-300 glow-cyan">
                  {telemetry.altitude} <span className="text-xs text-slate-400">m</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div 
                    className="bg-cyan-400 h-full transition-all duration-500" 
                    style={{ width: `${(telemetry.altitude / 10000) * 100}%` }}
                  />
                </div>
              </div>

              {/* Velocity Widget */}
              <div className="p-3 rounded-lg bg-slate-900/80 border border-cyan-500/20 relative overflow-hidden">
                <div className="text-[11px] font-mono-tech text-slate-400 flex items-center justify-between mb-1">
                  <span>VELOCITY</span>
                  <Compass className="w-3.5 h-3.5 text-cyan-400" />
                </div>
                <div className="text-xl font-bold font-mono-tech text-cyan-300 glow-cyan">
                  {telemetry.velocity} <span className="text-xs text-slate-400">km/h</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div 
                    className="bg-cyan-400 h-full transition-all duration-500" 
                    style={{ width: `${(telemetry.velocity / 350) * 100}%` }}
                  />
                </div>
              </div>

              {/* Engine Power Widget */}
              <div className="p-3 rounded-lg bg-slate-900/80 border border-amber-500/30 relative overflow-hidden">
                <div className="text-[11px] font-mono-tech text-slate-400 flex items-center justify-between mb-1">
                  <span>ENGINE POWER</span>
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <div className="text-xl font-bold font-mono-tech text-amber-300 glow-amber">
                  {telemetry.enginePower} <span className="text-xs text-slate-400">kW</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div 
                    className="bg-amber-400 h-full transition-all duration-500" 
                    style={{ width: `${(telemetry.enginePower / 100) * 100}%` }}
                  />
                </div>
              </div>

              {/* Battery SOC Widget */}
              <div className="p-3 rounded-lg bg-slate-900/80 border border-cyan-500/20 relative overflow-hidden">
                <div className="text-[11px] font-mono-tech text-slate-400 flex items-center justify-between mb-1">
                  <span>BATTERY SOC</span>
                  <Battery className="w-3.5 h-3.5 text-cyan-400" />
                </div>
                <div className="text-xl font-bold font-mono-tech text-cyan-300 glow-cyan">
                  {telemetry.batterySOC} <span className="text-xs text-slate-400">%</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div 
                    className="bg-cyan-400 h-full transition-all duration-500" 
                    style={{ width: `${telemetry.batterySOC}%` }}
                  />
                </div>
              </div>

              {/* Fuel Remaining Widget */}
              <div className="p-3 rounded-lg bg-slate-900/80 border border-emerald-500/30 relative overflow-hidden">
                <div className="text-[11px] font-mono-tech text-slate-400 flex items-center justify-between mb-1">
                  <span>FUEL REMAINING</span>
                  <Fuel className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <div className="text-xl font-bold font-mono-tech text-emerald-300 glow-green">
                  {telemetry.fuelRemaining} <span className="text-xs text-slate-400">%</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div 
                    className="bg-emerald-400 h-full transition-all duration-500" 
                    style={{ width: `${telemetry.fuelRemaining}%` }}
                  />
                </div>
              </div>

              {/* System Efficiency Widget */}
              <div className="p-3 rounded-lg bg-slate-900/80 border border-cyan-500/20 relative overflow-hidden">
                <div className="text-[11px] font-mono-tech text-slate-400 flex items-center justify-between mb-1">
                  <span>SYS EFFICIENCY</span>
                  <Activity className="w-3.5 h-3.5 text-cyan-400" />
                </div>
                <div className="text-xl font-bold font-mono-tech text-cyan-300 glow-cyan">
                  {telemetry.systemEfficiency} <span className="text-xs text-slate-400">%</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div 
                    className="bg-cyan-400 h-full transition-all duration-500" 
                    style={{ width: `${telemetry.systemEfficiency}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Subsystem Power Split Card */}
          <div className="p-4 rounded-xl glass-panel border-cyan-500/20">
            <h4 className="text-xs font-bold font-heading uppercase text-slate-300 mb-3 flex items-center justify-between">
              <span>Active Power Assist Ratio</span>
              <span className="font-mono-tech text-[10px] text-cyan-400">{telemetry.powerSplitEngine}% ENG / {telemetry.powerSplitBattery}% BAT</span>
            </h4>
            <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden flex border border-slate-700">
              <div 
                className="bg-amber-500 h-full transition-all duration-500 flex items-center justify-center text-[9px] font-bold text-black font-mono-tech"
                style={{ width: `${telemetry.powerSplitEngine}%` }}
              >
                ENG {telemetry.powerSplitEngine}%
              </div>
              <div 
                className="bg-cyan-400 h-full transition-all duration-500 flex items-center justify-center text-[9px] font-bold text-black font-mono-tech"
                style={{ width: `${telemetry.powerSplitBattery}%` }}
              >
                BAT {telemetry.powerSplitBattery}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
