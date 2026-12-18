import React from 'react';
import {
  Layers,
  Presentation,
  ShieldCheck,
  Activity,
  Smartphone,
  RotateCcw,
  FolderTree,
  Lightbulb,
  FileText,
  Award
} from 'lucide-react';

export type TabKey = 'concept' | 'loop' | 'twin' | 'simulator' | 'slides' | 'dossier' | 'submission';

interface HeaderProps {
  activeTab: TabKey;
  setActiveTab: (tab: TabKey) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-slate-800/80 shadow-lg">
      {/* iQOO Brand Accent Bar */}
      <div className="h-1 w-full bg-gradient-to-r from-amber-500 via-orange-600 to-red-600" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col lg:flex-row items-center justify-between gap-3">
        {/* Logo & Paradigm Statement */}
        <div className="flex items-center gap-3 w-full lg:w-auto justify-between lg:justify-start">
          <div className="flex items-center gap-2.5">
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-slate-950 font-black shadow-md shadow-amber-500/20 shrink-0">
              <Smartphone className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-extrabold tracking-tight text-white font-sans">
                  iQOO <span className="text-amber-400 font-mono font-bold">Predictive OS</span>
                </span>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 font-bold hidden sm:inline">
                  Reactive → Adaptive → Predictive
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-sans">
                Predicting Upcoming User Needs & Device Friction &bull; Hackathon Team (1 CS/Cyber + 2 AI/ML)
              </p>
            </div>
          </div>
        </div>

        {/* Structured 6-Step Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800 text-xs font-medium overflow-x-auto w-full lg:w-auto">
          <button
            id="nav-tab-concept"
            onClick={() => setActiveTab('concept')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all shrink-0 ${
              activeTab === 'concept'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/25'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>1. The Gap & Concept</span>
          </button>

          <button
            id="nav-tab-loop"
            onClick={() => setActiveTab('loop')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all shrink-0 ${
              activeTab === 'loop'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/25'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>2. Intelligence Loop</span>
          </button>

          <button
            id="nav-tab-twin"
            onClick={() => setActiveTab('twin')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all shrink-0 ${
              activeTab === 'twin'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/25'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <FolderTree className="w-3.5 h-3.5" />
            <span>3. Personal Twin Tree</span>
          </button>

          <button
            id="nav-tab-simulator"
            onClick={() => setActiveTab('simulator')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all shrink-0 ${
              activeTab === 'simulator'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/25'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>4. Friction Predictor</span>
          </button>

          <button
            id="nav-tab-slides"
            onClick={() => setActiveTab('slides')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all shrink-0 ${
              activeTab === 'slides'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/25'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Presentation className="w-3.5 h-3.5" />
            <span>5. Pitch Deck</span>
          </button>

          <button
            id="nav-tab-dossier"
            onClick={() => setActiveTab('dossier')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all shrink-0 ${
              activeTab === 'dossier'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/25'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>6. Technical Dossier</span>
          </button>

          <button
            id="nav-tab-submission"
            onClick={() => setActiveTab('submission')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all shrink-0 ${
              activeTab === 'submission'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/25'
                : 'text-amber-400 hover:text-amber-300 hover:bg-slate-800/60 font-semibold'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>7. Official Submission Doc</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
