import React, { useState } from 'react';
import { DOSSIER_SECTIONS } from '../data/dossier';
import { SectionContent } from '../types';
import {
  Search,
  BookOpen,
  AlertOctagon,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  FileText
} from 'lucide-react';

export const DossierView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSectionId, setSelectedSectionId] = useState<string>('sec-1-problem');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredSections = DOSSIER_SECTIONS.filter((sec) =>
    sec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sec.contentMarkdown.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sec.criticalAnalysis.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeSection: SectionContent =
    DOSSIER_SECTIONS.find((s) => s.id === selectedSectionId) || DOSSIER_SECTIONS[0];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 text-xs font-mono font-semibold mb-2">
            <FileText className="w-3.5 h-3.5" />
            <span>Complete 19-Point Hackathon Blueprint</span>
          </div>
          <h2 className="text-xl font-extrabold text-white tracking-tight">
            The Master Technical Dossier & Critical Audit
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            Exhaustive, pitch-ready analysis with critical edge checks, code architectures, mathematical models, and team execution plans.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative min-w-[260px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search all 19 sections..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30 font-sans"
          />
        </div>
      </div>

      {/* Main Split: Navigation Drawer (Left 4 cols) + Section Deep Dive (Right 8 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 19-Point Table of Contents */}
        <div className="lg:col-span-4 bg-slate-900/80 border border-slate-800 rounded-2xl p-3 max-h-[720px] overflow-y-auto space-y-1.5 shadow-xl">
          <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 px-3 py-1.5 font-bold">
            Table of Contents ({filteredSections.length} Sections)
          </div>
          {filteredSections.map((sec) => {
            const isSelected = sec.id === selectedSectionId;
            return (
              <button
                key={sec.id}
                id={`toc-item-${sec.id}`}
                onClick={() => setSelectedSectionId(sec.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-xs transition-all flex items-center justify-between gap-2 border ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-md shadow-amber-500/20'
                    : 'bg-slate-950/40 border-slate-800/80 text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <span
                    className={`font-mono text-[10px] w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-slate-950 text-amber-400' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {sec.number}
                  </span>
                  <span className="truncate">{sec.title}</span>
                </div>
                <span
                  className={`text-[9px] font-mono px-1.5 py-0.5 rounded shrink-0 ${
                    isSelected ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800/60 text-slate-400'
                  }`}
                >
                  {sec.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Selected Section Deep Dive */}
        <div className="lg:col-span-8 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 font-bold">
                  Section #{activeSection.number}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {activeSection.badge}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">
                {activeSection.title}
              </h3>
            </div>

            <button
              onClick={() => handleCopy(activeSection.contentMarkdown, activeSection.id)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-mono transition-all self-start shrink-0"
            >
              {copiedId === activeSection.id ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Markdown</span>
                </>
              )}
            </button>
          </div>

          {/* CRITICAL REALITY CHECK (The "Be Critical" Requirement) */}
          <div className="bg-amber-950/30 border border-amber-500/40 rounded-xl p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold font-mono">
              <AlertOctagon className="w-4 h-4 text-amber-400 shrink-0" />
              <span>CRITICAL REALITY CHECK & COMPETITIVE EDGE</span>
            </div>
            <p className="text-xs text-amber-200/90 leading-relaxed">
              {activeSection.criticalAnalysis}
            </p>
          </div>

          {/* Main Markdown Content Rendering */}
          <div className="text-xs text-slate-300 leading-relaxed space-y-3 prose prose-invert max-w-none">
            {activeSection.contentMarkdown.split('\n\n').map((block, idx) => {
              if (block.startsWith('### ')) {
                return (
                  <h4 key={idx} className="text-sm font-bold text-white mt-4 mb-2 pb-1 border-b border-slate-800">
                    {block.replace('### ', '')}
                  </h4>
                );
              }
              if (block.startsWith('#### ')) {
                return (
                  <h5 key={idx} className="text-xs font-bold text-amber-400 mt-3 mb-1">
                    {block.replace('#### ', '')}
                  </h5>
                );
              }
              if (block.startsWith('```')) {
                return (
                  <pre
                    key={idx}
                    className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-[11px] text-slate-200 overflow-x-auto my-3 leading-snug"
                  >
                    {block.replace(/```/g, '')}
                  </pre>
                );
              }
              if (block.startsWith('* ') || block.startsWith('1. ') || block.startsWith('- ')) {
                return (
                  <div key={idx} className="space-y-1 pl-3 my-2 text-slate-300">
                    {block.split('\n').map((line, lIdx) => (
                      <div key={lIdx} className="flex items-start gap-2">
                        <span className="text-amber-400 font-bold shrink-0">&bull;</span>
                        <span>{line.replace(/^(\*|-|\d+\.)\s*/, '')}</span>
                      </div>
                    ))}
                  </div>
                );
              }
              return (
                <p key={idx} className="text-slate-300 leading-relaxed">
                  {block}
                </p>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
