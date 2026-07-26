import React, { useState, useEffect } from 'react';
import { Activity, ShieldCheck, Cpu, Radio, Award } from 'lucide-react';
import { useTelemetry } from '../context/TelemetryContext';

export const Header: React.FC = () => {
  const [utcTime, setUtcTime] = useState<string>('');
  const { isSimulating, setIsSimulating, telemetry } = useTelemetry();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setUtcTime(now.toUTCString().replace('GMT', 'UTC'));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="w-full bg-[#0b121e]/90 border-b border-cyan-500/20 backdrop-blur-md px-4 py-3 sticky top-0 z-50 shadow-lg shadow-cyan-950/20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-3">
        {/* Left Section: Branding & Titles */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/30 border border-cyan-400/40 box-glow-cyan">
            <Cpu className="w-6 h-6 text-cyan-400 animate-pulse-slow" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl lg:text-2xl font-black font-heading tracking-wider bg-gradient-to-r from-cyan-400 via-sky-200 to-blue-400 bg-clip-text text-transparent uppercase">
                Hybrid-Electric UAV Propulsion Optimization System
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold font-mono-tech bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                <Award className="w-3 h-3 text-cyan-400" />
                IIT INDORE × HAL
              </span>
            </div>
            <p className="text-xs text-slate-400 font-sans tracking-wide">
              AI-driven propulsion architecture design, mission simulation and endurance optimization platform.
            </p>
          </div>
        </div>

        {/* Right Section: Telemetry Clock & System Badges */}
        <div className="flex items-center gap-3 flex-wrap justify-end">
          {/* UTC Clock */}
          <div className="px-3 py-1.5 rounded-md bg-slate-900/80 border border-slate-700/60 font-mono-tech text-xs flex items-center gap-2">
            <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span className="text-slate-400">TELEMETRY UTC:</span>
            <span className="text-cyan-300 font-semibold">{utcTime || 'SYS ONLINE'}</span>
          </div>

          {/* System Status Indicators */}
          <div className="flex items-center gap-2">
            <div className="px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono-tech flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>SYS OK</span>
            </div>

            <div className="px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[11px] font-mono-tech flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              <span>EFF: {telemetry.systemEfficiency}%</span>
            </div>

            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className={`px-3 py-1 rounded text-xs font-mono-tech font-bold uppercase transition-all duration-300 border flex items-center gap-1.5 cursor-pointer ${
                isSimulating
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400/50 hover:bg-cyan-500/30 box-glow-cyan'
                  : 'bg-amber-500/20 text-amber-300 border-amber-400/50 hover:bg-amber-500/30'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isSimulating ? 'bg-cyan-400 animate-ping' : 'bg-amber-400'}`}></span>
              {isSimulating ? 'SIM LIVE' : 'SIM PAUSED'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
