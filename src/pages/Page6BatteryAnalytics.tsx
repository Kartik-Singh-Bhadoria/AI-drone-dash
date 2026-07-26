import React from 'react';
import { useTelemetry } from '../context/TelemetryContext';
import { 
  BatteryCharging, 
  Thermometer, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  LineChart as LineChartIcon 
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

export const Page6BatteryAnalytics: React.FC = () => {
  const { telemetry, config } = useTelemetry();

  // Battery metrics computation
  const voltage = Number((270 + (telemetry.batterySOC / 100) * 30).toFixed(1)); // V
  const current = Number(((telemetry.motorPower * 1000) / voltage).toFixed(1)); // A
  const remainingEnergyKWh = Number(((telemetry.batterySOC / 100) * config.batteryCapacity).toFixed(1));

  // Determine safety status
  let safetyStatus: 'Normal' | 'Warning' | 'Critical' = 'Normal';
  if (telemetry.batteryTemp > 45 || telemetry.batterySOC < 15) {
    safetyStatus = 'Critical';
  } else if (telemetry.batteryTemp > 38 || telemetry.batterySOC < 25) {
    safetyStatus = 'Warning';
  }

  // Battery degradation & temperature timeline
  const batteryTimeline = [
    { time: '0m', soc: 100, temp: 28, energy: 30 },
    { time: '30m', soc: 92, temp: 31, energy: 27.6 },
    { time: '60m', soc: 84, temp: 33, energy: 25.2 },
    { time: '90m', soc: 78, temp: 34.5, energy: 23.4 },
    { time: '120m', soc: 71, temp: 36, energy: 21.3 },
    { time: '150m', soc: 63, temp: 37.2, energy: 18.9 },
    { time: '180m', soc: 54, temp: 38, energy: 16.2 },
    { time: '210m', soc: 45, temp: 37.5, energy: 13.5 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-4 rounded-xl glass-panel border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold font-heading uppercase text-cyan-300 tracking-wider flex items-center gap-2">
            <BatteryCharging className="w-5 h-5 text-cyan-400" />
            Electrochemical Energy Storage & Battery Analytics
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Cell-level thermal monitoring, voltage stability, state of health (SOH), and thermal runaway safety watch.
          </p>
        </div>

        {/* Safety Indicator Badge */}
        <div className="flex items-center gap-2">
          {safetyStatus === 'Normal' && (
            <div className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-mono-tech flex items-center gap-1.5 box-glow-green">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>SAFETY STATUS: NORMAL</span>
            </div>
          )}
          {safetyStatus === 'Warning' && (
            <div className="px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-mono-tech flex items-center gap-1.5 box-glow-amber">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>SAFETY STATUS: WARNING</span>
            </div>
          )}
          {safetyStatus === 'Critical' && (
            <div className="px-3 py-1.5 rounded-lg bg-rose-500/20 text-rose-300 border border-rose-500/40 text-xs font-mono-tech flex items-center gap-1.5 animate-pulse">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <span>SAFETY STATUS: CRITICAL</span>
            </div>
          )}
        </div>
      </div>

      {/* Main 6 Telemetry Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* SOC */}
        <div className="p-4 rounded-xl glass-panel border-cyan-500/30 text-center space-y-1">
          <div className="text-[10px] font-mono-tech text-slate-400 uppercase">STATE OF CHARGE (SOC)</div>
          <div className="text-2xl font-bold font-mono-tech text-cyan-300 glow-cyan">{telemetry.batterySOC}%</div>
          <div className="text-[10px] text-slate-500 font-mono-tech">{config.batteryType}</div>
        </div>

        {/* SOH */}
        <div className="p-4 rounded-xl glass-panel border-cyan-500/30 text-center space-y-1">
          <div className="text-[10px] font-mono-tech text-slate-400 uppercase">STATE OF HEALTH (SOH)</div>
          <div className="text-2xl font-bold font-mono-tech text-emerald-300 glow-green">{telemetry.batterySOH}%</div>
          <div className="text-[10px] text-slate-500 font-mono-tech">Nominal Degradation</div>
        </div>

        {/* Temperature */}
        <div className="p-4 rounded-xl glass-panel border-amber-500/30 text-center space-y-1">
          <div className="text-[10px] font-mono-tech text-slate-400 uppercase flex items-center justify-center gap-1">
            <Thermometer className="w-3 h-3 text-amber-400" />
            PACK TEMP
          </div>
          <div className="text-2xl font-bold font-mono-tech text-amber-300 glow-amber">{telemetry.batteryTemp} °C</div>
          <div className="text-[10px] text-slate-500 font-mono-tech">Limit: 55.0 °C</div>
        </div>

        {/* Voltage */}
        <div className="p-4 rounded-xl glass-panel border-cyan-500/30 text-center space-y-1">
          <div className="text-[10px] font-mono-tech text-slate-400 uppercase">PACK VOLTAGE</div>
          <div className="text-2xl font-bold font-mono-tech text-cyan-300">{voltage} V</div>
          <div className="text-[10px] text-slate-500 font-mono-tech">Nominal: 300 V</div>
        </div>

        {/* Current */}
        <div className="p-4 rounded-xl glass-panel border-cyan-500/30 text-center space-y-1">
          <div className="text-[10px] font-mono-tech text-slate-400 uppercase">BUS CURRENT</div>
          <div className="text-2xl font-bold font-mono-tech text-cyan-300">{current} A</div>
          <div className="text-[10px] text-slate-500 font-mono-tech">Max: 250 A</div>
        </div>

        {/* Remaining Energy */}
        <div className="p-4 rounded-xl glass-panel border-emerald-500/30 text-center space-y-1">
          <div className="text-[10px] font-mono-tech text-slate-400 uppercase">REMAINING ENERGY</div>
          <div className="text-2xl font-bold font-mono-tech text-emerald-300">{remainingEnergyKWh} kWh</div>
          <div className="text-[10px] text-slate-500 font-mono-tech">Capacity: {config.batteryCapacity} kWh</div>
        </div>
      </div>

      {/* Safety Status Indicators Detail Panel */}
      <div className="p-4 rounded-xl glass-panel border-cyan-500/20">
        <h3 className="text-xs font-bold font-heading uppercase text-cyan-300 mb-3">
          Multi-Tier Battery Safety Watchdog
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-between text-xs font-mono-tech">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-200">NORMAL OPERATING RANGE</span>
            </div>
            <span className="text-slate-400">Temp &lt; 38°C</span>
          </div>

          <div className="p-3 rounded-lg bg-amber-950/40 border border-amber-500/30 flex items-center justify-between text-xs font-mono-tech">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span className="text-amber-200">THERMAL WARNING</span>
            </div>
            <span className="text-slate-400">38°C - 45°C</span>
          </div>

          <div className="p-3 rounded-lg bg-rose-950/40 border border-rose-500/30 flex items-center justify-between text-xs font-mono-tech">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <span className="text-rose-200">CRITICAL CUTOFF</span>
            </div>
            <span className="text-slate-400">&gt; 45°C / SOC &lt; 15%</span>
          </div>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* SOC Depletion Curve */}
        <div className="p-5 rounded-xl glass-panel border-cyan-500/30 space-y-3">
          <h3 className="text-xs font-bold font-heading uppercase text-cyan-300 flex items-center gap-2">
            <LineChartIcon className="w-4 h-4 text-cyan-400" />
            SOC Depletion Curve (%) vs Time
          </h3>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={batteryTimeline}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,240,255,0.1)" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#00f0ff" fontSize={11} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(0,240,255,0.4)', borderRadius: '8px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Line type="monotone" dataKey="soc" name="Battery SOC (%)" stroke="#00f0ff" strokeWidth={2.5} dot={{ fill: '#00f0ff' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Temperature Variation & Energy Prediction */}
        <div className="p-5 rounded-xl glass-panel border-amber-500/30 space-y-3">
          <h3 className="text-xs font-bold font-heading uppercase text-amber-300 flex items-center gap-2">
            <Thermometer className="w-4 h-4 text-amber-400" />
            Pack Temperature Variation (°C) & Energy Prediction
          </h3>
          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={batteryTimeline}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(245,158,11,0.1)" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#f59e0b" fontSize={11} domain={[20, 50]} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(245,158,11,0.4)', borderRadius: '8px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Line type="monotone" dataKey="temp" name="Pack Temp (°C)" stroke="#f59e0b" strokeWidth={2.5} dot={{ fill: '#f59e0b' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
