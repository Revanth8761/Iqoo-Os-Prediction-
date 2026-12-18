/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header, TabKey } from './components/Header';
import { ConceptOverview } from './components/ConceptOverview';
import { IntelligenceLoop } from './components/IntelligenceLoop';
import { DeviceTwinTree } from './components/DeviceTwinTree';
import { CrossSignalSimulator } from './components/CrossSignalSimulator';
import { PitchDeckView } from './components/PitchDeckView';
import { DossierView } from './components/DossierView';
import { SubmissionDocView } from './components/SubmissionDocView';
import { Smartphone, Zap, Shield, Award, ArrowRight } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('concept');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-200">
      {/* Top Header & Navigation */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'concept' && <ConceptOverview />}
        {activeTab === 'loop' && <IntelligenceLoop />}
        {activeTab === 'twin' && <DeviceTwinTree />}
        {activeTab === 'simulator' && <CrossSignalSimulator />}
        {activeTab === 'slides' && <PitchDeckView />}
        {activeTab === 'dossier' && <DossierView />}
        {activeTab === 'submission' && <SubmissionDocView />}

        {/* Guided Story Progression Footer (Helps judges & users walk through smoothly) */}
        <div className="mt-12 pt-6 border-t border-slate-900 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
          <div className="text-slate-400">
            Suggested Presentation Flow:
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setActiveTab('concept')}
              className={`px-2.5 py-1 rounded-lg border ${
                activeTab === 'concept'
                  ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              1. The Gap
            </button>
            <span className="text-slate-600">→</span>
            <button
              onClick={() => setActiveTab('loop')}
              className={`px-2.5 py-1 rounded-lg border ${
                activeTab === 'loop'
                  ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              2. Loop
            </button>
            <span className="text-slate-600">→</span>
            <button
              onClick={() => setActiveTab('twin')}
              className={`px-2.5 py-1 rounded-lg border ${
                activeTab === 'twin'
                  ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              3. Device Twin
            </button>
            <span className="text-slate-600">→</span>
            <button
              onClick={() => setActiveTab('simulator')}
              className={`px-2.5 py-1 rounded-lg border ${
                activeTab === 'simulator'
                  ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              4. Simulator
            </button>
            <span className="text-slate-600">→</span>
            <button
              onClick={() => setActiveTab('slides')}
              className={`px-2.5 py-1 rounded-lg border ${
                activeTab === 'slides'
                  ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              5. Pitch Deck
            </button>
            <span className="text-slate-600">→</span>
            <button
              onClick={() => setActiveTab('submission')}
              className={`px-2.5 py-1 rounded-lg border ${
                activeTab === 'submission'
                  ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                  : 'bg-slate-900 border-slate-800 text-amber-400 hover:text-white font-bold'
              }`}
            >
              7. Official Doc
            </button>
          </div>
        </div>
      </main>

      {/* Global Hackathon Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/90 py-6 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 font-bold text-slate-200">
              <Smartphone className="w-4 h-4 text-amber-400" />
              <span>iQOO Predictive OS</span>
            </div>
            <span>&bull;</span>
            <span>Participating in the iQOO Flagship Hackathon</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400 text-[11px] font-mono">
            <span className="flex items-center gap-1 text-slate-300">
              <Shield className="w-3.5 h-3.5 text-emerald-400" /> Member 1: CS/Cybersecurity
            </span>
            <span className="flex items-center gap-1 text-slate-300">
              <Zap className="w-3.5 h-3.5 text-amber-400" /> Member 2: AI/ML
            </span>
            <span className="flex items-center gap-1 text-slate-300">
              <Award className="w-3.5 h-3.5 text-orange-400" /> Member 3: AI/ML
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
