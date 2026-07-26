import React from 'react';
import { useTelemetry } from '../context/TelemetryContext';
import type { MissionPhase } from '../types/uav';
import { 
  Plane, 
  Play, 
  Pause, 
  Compass, 
  Zap, 
  Fuel, 
  LineChart as LineChartIcon 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  BarChart, 
  Bar 
} from 'recharts';

export const Page4MissionSimulation: React.FC = () => {
  const { telemetry, missionPhase, setMissionPhase, isSimulating, setIsSimulating } = useTelemetry();

  const phases: MissionPhase[] = ['Takeoff', 'Climb', 'Cruise', 'Loiter', 'Descent', 'Landing'];

  // Mission timeline dummy dataset for graphs
  const missionTimelineData = [
    { time: '0m', phase: 'Takeoff', altitude: 0, speed: 0, power: 120, fuel: 100, soc: 100 },
    { time: '10m', phase: 'Climb', altitude: 1500, speed: 180, power: 110, fuel: 94, soc: 92 },
    { time: '25m', phase: 'Climb', altitude: 3200, speed: 210, power: 100, fuel: 86, soc: 86 },
    { time: '40m', phase: 'Cruise', altitude: 5000, speed: 250, power: 65, fuel: 75, soc: 80 },
    { time: '180m', phase: 'Cruise', altitude: 5000, speed: 250, power: 65, fuel: 52, soc: 72 },
    { time: '360m', phase: 'Loiter', altitude: 4500, speed: 180, power: 45, fuel: 32, soc: 60 },
    { time: '540m', phase: 'Descent', altitude: 1200, speed: 160, power: 25, fuel: 18, soc: 54 },
    { time: '600m', phase: 'Landing', altitude: 0, speed: 90, power: 15, fuel: 12, soc: 50 },
  ];

  const formatFlightTime = (sec: number) => {
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="p-4 rounded-xl glass-panel border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold font-heading uppercase text-cyan-300 tracking-wider flex items-center gap-2">
            <Plane className="w-5 h-5 text-cyan-400" />
            UAV Mission Simulation Digital Twin
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Full mission profile flight path simulator with real-time powertrain telemetry and phase switching.
          </p>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsSimulating(!isSimulating)}
            className={`px-3 py-1.5 rounded-lg font-mono-tech text-xs font-bold flex items-center gap-2 border cursor-pointer transition-all ${
              isSimulating
                ? 'bg-amber-500/20 text-amber-300 border-amber-400 hover:bg-amber-500/30'
                : 'bg-cyan-500/20 text-cyan-300 border-cyan-400 hover:bg-cyan-500/30 box-glow-cyan'
            }`}
          >
            {isSimulating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isSimulating ? 'PAUSE FLIGHT' : 'RESUME FLIGHT'}</span>
          </button>
        </div>
      </div>

      {/* Phase Tracker Ribbon */}
      <div className="p-4 rounded-xl glass-panel border-cyan-500/20 space-y-3">
        <div className="flex items-center justify-between text-xs font-mono-tech">
          <span className="text-slate-400">ACTIVE MISSION PHASE ROUTE:</span>
          <span className="text-cyan-300 font-bold uppercase">{missionPhase} PHASE</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {phases.map((ph, idx) => {
            const isActive = missionPhase === ph;
            return (
              <button
                key={ph}
                onClick={() => setMissionPhase(ph)}
                className={`p-3 rounded-lg border text-left font-mono-tech transition-all cursor-pointer relative overflow-hidden ${
                  isActive
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 box-glow-cyan font-bold'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="text-[10px] text-slate-500">STAGE 0{idx + 1}</div>
                <div className="text-xs uppercase mt-0.5 flex items-center justify-between">
                  <span>{ph}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Telemetry Meters Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        <div className="p-3 rounded-lg glass-panel border-cyan-500/20 text-center">
          <div className="text-[10px] font-mono-tech text-slate-400">ALTITUDE</div>
          <div className="text-lg font-bold font-mono-tech text-cyan-300">{telemetry.altitude} m</div>
        </div>

        <div className="p-3 rounded-lg glass-panel border-cyan-500/20 text-center">
          <div className="text-[10px] font-mono-tech text-slate-400">SPEED</div>
          <div className="text-lg font-bold font-mono-tech text-cyan-300">{telemetry.velocity} km/h</div>
        </div>

        <div className="p-3 rounded-lg glass-panel border-amber-500/20 text-center">
          <div className="text-[10px] font-mono-tech text-slate-400">ENGINE RPM</div>
          <div className="text-lg font-bold font-mono-tech text-amber-300">{telemetry.engineRPM}</div>
        </div>

        <div className="p-3 rounded-lg glass-panel border-cyan-500/20 text-center">
          <div className="text-[10px] font-mono-tech text-slate-400">MOTOR POWER</div>
          <div className="text-lg font-bold font-mono-tech text-cyan-300">{telemetry.motorPower} kW</div>
        </div>

        <div className="p-3 rounded-lg glass-panel border-cyan-500/20 text-center">
          <div className="text-[10px] font-mono-tech text-slate-400">BATTERY SOC</div>
          <div className="text-lg font-bold font-mono-tech text-cyan-300">{telemetry.batterySOC}%</div>
        </div>

        <div className="p-3 rounded-lg glass-panel border-emerald-500/20 text-center">
          <div className="text-[10px] font-mono-tech text-slate-400">FUEL REMAINING</div>
          <div className="text-lg font-bold font-mono-tech text-emerald-300">{telemetry.fuelRemaining}%</div>
        </div>

        <div className="p-3 rounded-lg glass-panel border-cyan-500/20 text-center col-span-2 sm:col-span-1">
          <div className="text-[10px] font-mono-tech text-slate-400">REMAINING TIME</div>
          <div className="text-base font-bold font-mono-tech text-cyan-300">
            {formatFlightTime(Math.round((telemetry.fuelRemaining / 100) * 11.5 * 3600))}
          </div>
        </div>
      </div>

      {/* Synchronized Telemetry Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Altitude vs Time */}
        <div className="p-5 rounded-xl glass-panel border-cyan-500/30 space-y-3">
          <h3 className="text-xs font-bold font-heading uppercase text-cyan-300 flex items-center gap-2">
            <LineChartIcon className="w-4 h-4 text-cyan-400" />
            Altitude Profile vs Flight Time (m)
          </h3>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={missionTimelineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,240,255,0.1)" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#00f0ff" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(0,240,255,0.4)', borderRadius: '8px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="altitude" name="Altitude (m)" stroke="#00f0ff" fill="rgba(0,240,255,0.2)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Speed vs Time */}
        <div className="p-5 rounded-xl glass-panel border-cyan-500/30 space-y-3">
          <h3 className="text-xs font-bold font-heading uppercase text-cyan-300 flex items-center gap-2">
            <Compass className="w-4 h-4 text-cyan-400" />
            Speed Profile vs Flight Time (km/h)
          </h3>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={missionTimelineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,240,255,0.1)" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#3b82f6" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(0,240,255,0.4)', borderRadius: '8px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="speed" name="Speed (km/h)" stroke="#3b82f6" fill="rgba(59,130,246,0.2)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Power Requirement vs Phase */}
        <div className="p-5 rounded-xl glass-panel border-amber-500/30 space-y-3">
          <h3 className="text-xs font-bold font-heading uppercase text-amber-300 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            Power Requirement vs Mission Phase (kW)
          </h3>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={missionTimelineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(245,158,11,0.1)" />
                <XAxis dataKey="phase" stroke="#64748b" fontSize={10} />
                <YAxis stroke="#f59e0b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(245,158,11,0.4)', borderRadius: '8px', fontSize: '12px' }} />
                <Bar dataKey="power" name="Power Req (kW)" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Fuel & Battery Depletion Curve */}
        <div className="p-5 rounded-xl glass-panel border-emerald-500/30 space-y-3">
          <h3 className="text-xs font-bold font-heading uppercase text-emerald-300 flex items-center gap-2">
            <Fuel className="w-4 h-4 text-emerald-400" />
            Fuel & Battery Depletion Curves (%)
          </h3>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={missionTimelineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.1)" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#10b981" fontSize={11} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(16,185,129,0.4)', borderRadius: '8px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="fuel" name="Fuel Remaining (%)" stroke="#10b981" fill="rgba(16,185,129,0.2)" strokeWidth={2} />
                <Area type="monotone" dataKey="soc" name="Battery SOC (%)" stroke="#00f0ff" fill="rgba(0,240,255,0.1)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
