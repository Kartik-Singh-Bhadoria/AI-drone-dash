import React from 'react';
import { 
  Gauge, 
  Sliders, 
  Cpu, 
  Plane, 
  Zap, 
  BatteryCharging, 
  BarChart3, 
  GitMerge, 
  Bot 
} from 'lucide-react';

export interface TabItem {
  id: number;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const tabs: TabItem[] = [
  { id: 1, label: '1. Mission Overview', shortLabel: 'Overview', icon: Gauge },
  { id: 2, label: '2. Config Designer', shortLabel: 'Designer', icon: Sliders },
  { id: 3, label: '3. AI Optimizer', shortLabel: 'Optimizer', icon: Cpu },
  { id: 4, label: '4. Digital Twin Simulation', shortLabel: 'Simulation', icon: Plane },
  { id: 5, label: '5. Power Management', shortLabel: 'Power (PMS)', icon: Zap },
  { id: 6, label: '6. Battery Analytics', shortLabel: 'Battery', icon: BatteryCharging },
  { id: 7, label: '7. Optimization Results', shortLabel: 'Results', icon: BarChart3 },
  { id: 8, label: '8. Trade-Off Explorer', shortLabel: 'Trade-Offs', icon: GitMerge },
  { id: 9, label: '9. AI Assistant', shortLabel: 'AI Assistant', icon: Bot },
];

interface NavigationTabsProps {
  activeTab: number;
  setActiveTab: (tab: number) => void;
}

export const NavigationTabs: React.FC<NavigationTabsProps> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="w-full bg-[#080d16]/90 border-b border-cyan-500/20 px-2 py-2 overflow-x-auto no-scrollbar">
      <div className="max-w-7xl mx-auto flex items-center justify-start xl:justify-between gap-1.5 min-w-max">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-2 rounded-lg font-heading text-xs uppercase font-bold tracking-wider transition-all duration-200 flex items-center gap-2 cursor-pointer border ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/30 text-cyan-300 border-cyan-400/60 box-glow-cyan shadow-md'
                  : 'bg-slate-900/50 text-slate-400 border-slate-800 hover:text-slate-200 hover:bg-slate-800/70 hover:border-slate-700'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400 animate-pulse' : 'text-slate-500'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
