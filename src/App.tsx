import React, { useState } from 'react';
import { TelemetryProvider } from './context/TelemetryContext';
import { Header } from './components/Header';
import { NavigationTabs } from './components/NavigationTabs';
import { Page1MissionControl } from './pages/Page1MissionControl';
import { Page2ConfigDesigner } from './pages/Page2ConfigDesigner';
import { Page3AIOptimizer } from './pages/Page3AIOptimizer';
import { Page4MissionSimulation } from './pages/Page4MissionSimulation';
import { Page5PowerManagement } from './pages/Page5PowerManagement';
import { Page6BatteryAnalytics } from './pages/Page6BatteryAnalytics';
import { Page7OptimizationResults } from './pages/Page7OptimizationResults';
import { Page8TradeOffExplorer } from './pages/Page8TradeOffExplorer';
import { Page9AIAssistant } from './pages/Page9AIAssistant';

export const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(1);

  const renderActivePage = () => {
    switch (activeTab) {
      case 1: return <Page1MissionControl />;
      case 2: return <Page2ConfigDesigner />;
      case 3: return <Page3AIOptimizer />;
      case 4: return <Page4MissionSimulation />;
      case 5: return <Page5PowerManagement />;
      case 6: return <Page6BatteryAnalytics />;
      case 7: return <Page7OptimizationResults />;
      case 8: return <Page8TradeOffExplorer />;
      case 9: return <Page9AIAssistant />;
      default: return <Page1MissionControl />;
    }
  };

  return (
    <div className="min-h-screen bg-[#080b10] text-slate-100 font-sans flex flex-col tech-grid-bg">
      <Header />
      <NavigationTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Page Viewport Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 transition-all duration-300">
        {renderActivePage()}
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-cyan-500/20 bg-[#06080d]/90 py-3 px-4 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono-tech text-slate-500">
          <div>
            IIT INDORE × HAL AEROSPACE CHALLENGE • <span className="text-cyan-400">PROPULSION DECISION-SUPPORT SYSTEM</span>
          </div>
          <div className="flex items-center gap-3">
            <span>RELEASE V4.2-STABLE</span>
            <span>•</span>
            <span className="text-emerald-400">PHYSICAL SIMULATOR OK</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export function App() {
  return (
    <TelemetryProvider>
      <AppContent />
    </TelemetryProvider>
  );
}

export default App;
