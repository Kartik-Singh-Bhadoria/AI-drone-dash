import React, { useState } from 'react';
import { useTelemetry } from '../context/TelemetryContext';
import type { AIChatMessage } from '../types/uav';
import { 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  CheckCircle2, 
  ArrowRight, 
  Lightbulb,
  Loader2,
} from 'lucide-react';

export const Page9AIAssistant: React.FC = () => {
  const { updateConfig } = useTelemetry();
  const [inputText, setInputText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [messages, setMessages] = useState<AIChatMessage[]>([
    {
      id: '1',
      sender: 'ai',
      text: "Greetings Engineer. I am your Propulsion Design Advisor tuned for the IIT Indore × HAL UAV Propulsion Challenge. How may I assist in optimizing your propulsion architecture today?",
      timestamp: '10:00:00 AM',
    },
    {
      id: '2',
      sender: 'user',
      text: "Increase endurance by 20%",
      timestamp: '10:01:15 AM',
    },
    {
      id: '3',
      sender: 'ai',
      text: `Recommended Architectural Adjustments:
• Increase Battery Capacity by 15% (from 30 kWh to 35 kWh)
• Maintain Turboshaft engine operation near peak thermal efficiency (38% - 42%)
• Reduce empty airframe structural mass by 45 kg using advanced carbon composites
• Optimize electric power assistance ratio during climb to preserve engine thermal margin`,
      timestamp: '10:01:17 AM',
      suggestedAction: {
        label: 'APPLY ENDURANCE +20% RECOMMENDATION',
        patch: { batteryCapacity: 35, thermalEfficiency: 40 },
      },
    },
  ]);

  const quickPrompts = [
    "Increase endurance by 20%",
    "Optimize for high altitude loiter",
    "Minimize battery weight for 1000kg MTOW",
    "Explain thermal efficiency losses",
  ];

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || inputText).trim();
    if (!query || isLoading) return;

    const userMsg: AIChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsLoading(true);

    let patchAction: Partial<typeof updateConfig> | undefined;

    if (query.toLowerCase().includes('endurance')) {
      patchAction = { batteryCapacity: 35, thermalEfficiency: 40 };
    } else if (query.toLowerCase().includes('loiter')) {
      patchAction = { enginePowerRating: 45, motorEfficiency: 96 };
    } else if (query.toLowerCase().includes('weight')) {
      patchAction = { batteryType: 'Solid-State Battery', batteryCapacity: 30 };
    }

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: query }),
      });

      if (!response.ok) {
        const errBody = await response.text();
        throw new Error(`Assistant API failed with status ${response.status}: ${errBody}`);
      }

      const data = await response.json();
      const aiReply = data?.reply || 'No response returned from Gemini.';

      const aiMsg: AIChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiReply,
        timestamp: new Date().toLocaleTimeString(),
        suggestedAction: patchAction ? {
          label: 'APPLY SUGGESTED CONFIGURATION',
          patch: patchAction as any,
        } : undefined,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      const aiMsg: AIChatMessage = {
        id: (Date.now() + 2).toString(),
        sender: 'ai',
        text: `I couldn’t reach Gemini right now. ${error instanceof Error ? error.message : 'Please try again.'}`,
        timestamp: new Date().toLocaleTimeString(),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-4 rounded-xl glass-panel border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold font-heading uppercase text-cyan-300 tracking-wider flex items-center gap-2">
            <Bot className="w-5 h-5 text-cyan-400" />
            AI Engineering Assistant: Propulsion Design Advisor
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Interactive AI assistant powered by aerospace optimization algorithms to answer design trade-offs and auto-configure parameters.
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-lg bg-cyan-950/60 border border-cyan-500/40 text-xs font-mono-tech text-cyan-300 flex items-center gap-1.5 box-glow-cyan">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>HAL DESIGN ADVISOR V2.4</span>
        </div>
      </div>

      {/* Main Chat Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 4 Cols: Quick Prompt Shortcuts */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-5 rounded-xl glass-panel border-cyan-500/30 space-y-3">
            <h3 className="text-xs font-bold font-heading uppercase text-cyan-300 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-amber-400" />
              Quick Engineering Queries
            </h3>

            <div className="space-y-2">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleSend(prompt)}
                  className="w-full p-3 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-800 text-xs font-mono-tech text-slate-300 hover:text-cyan-200 text-left transition-all cursor-pointer flex items-center justify-between"
                >
                  <span>"{prompt}"</span>
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right 8 Cols: Chat Conversation Box */}
        <div className="lg:col-span-8 p-5 rounded-xl glass-panel border-cyan-500/30 space-y-4 flex flex-col h-[520px]">
          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'ai' && (
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-cyan-400" />
                  </div>
                )}

                <div
                  className={`p-4 rounded-xl text-xs font-mono-tech max-w-lg space-y-2 ${
                    m.sender === 'user'
                      ? 'bg-cyan-600/30 border border-cyan-400/50 text-cyan-100 rounded-tr-none'
                      : 'bg-slate-900/90 border border-slate-700/80 text-slate-200 rounded-tl-none'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] text-slate-400 border-b border-slate-700/50 pb-1">
                    <span>{m.sender === 'user' ? 'AEROSPACE ENGINEER' : 'PROPULSION DESIGN ADVISOR'}</span>
                    <span>{m.timestamp}</span>
                  </div>

                  <div className="whitespace-pre-line leading-relaxed">{m.text}</div>

                  {m.suggestedAction && (
                    <button
                      onClick={() => {
                        updateConfig(m.suggestedAction!.patch);
                        alert('Applied suggested parameter updates to Configuration Designer!');
                      }}
                      className="mt-2 w-full py-2 px-3 rounded bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400 text-cyan-300 text-[11px] font-bold uppercase flex items-center justify-center gap-1.5 transition-all cursor-pointer box-glow-cyan"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{m.suggestedAction.label}</span>
                    </button>
                  )}
                </div>

                {m.sender === 'user' && (
                  <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-slate-300" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input Box */}
          <div className="flex gap-2 pt-2 border-t border-cyan-500/20">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              disabled={isLoading}
              placeholder="Ask Propulsion Design Advisor (e.g. Increase endurance by 20%)..."
              className="flex-1 px-4 py-2.5 rounded-lg bg-slate-900 border border-cyan-500/30 text-xs font-mono-tech text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400 disabled:opacity-60"
            />
            <button
              onClick={() => handleSend()}
              disabled={isLoading}
              className="px-4 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold font-mono-tech text-xs flex items-center gap-2 cursor-pointer transition-all box-glow-cyan disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>{isLoading ? 'THINKING' : 'SEND'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
