import React, { useState, useEffect } from 'react';
import { PITCH_SLIDES } from '../data/slides';
import { SlideData } from '../types';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
  Clock,
  HelpCircle,
  Mic,
  Maximize2
} from 'lucide-react';

export const PitchDeckView: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [timerSeconds, setTimerSeconds] = useState<number>(180); // 3 minutes total
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [showSpeakerScript, setShowSpeakerScript] = useState<boolean>(true);

  const currentSlide: SlideData = PITCH_SLIDES[currentSlideIndex];

  // Timer countdown
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setIsTimerRunning(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timerSeconds]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex]);

  const nextSlide = () => {
    if (currentSlideIndex < PITCH_SLIDES.length - 1) {
      setCurrentSlideIndex((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex((prev) => prev - 1);
    }
  };

  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimerSeconds(180);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="space-y-6">
      {/* Deck Controls & Timer Toolbar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 font-mono text-xs">
            <span className="text-slate-400">Slide:</span>
            <span className="text-amber-400 font-bold">{currentSlideIndex + 1}</span>
            <span className="text-slate-500">/</span>
            <span className="text-slate-400">{PITCH_SLIDES.length}</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={prevSlide}
              disabled={currentSlideIndex === 0}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white transition-all"
              title="Previous Slide (Left Arrow)"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              disabled={currentSlideIndex === PITCH_SLIDES.length - 1}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white transition-all"
              title="Next Slide (Right Arrow or Space)"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3-Minute Hackathon Pitch Timer */}
        <div className="flex items-center gap-3">
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border font-mono text-xs ${
              timerSeconds < 30
                ? 'bg-red-950/60 border-red-500/60 text-red-300 animate-pulse'
                : timerSeconds < 60
                ? 'bg-amber-950/60 border-amber-500/60 text-amber-300'
                : 'bg-slate-950 border-slate-800 text-slate-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Time Remaining:</span>
            <span className="font-bold text-sm">{formatTime(timerSeconds)}</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="p-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition-all text-xs flex items-center gap-1"
            >
              {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isTimerRunning ? 'Pause' : 'Start Timer'}</span>
            </button>
            <button
              onClick={resetTimer}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all"
              title="Reset Timer to 3:00"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={() => setShowSpeakerScript(!showSpeakerScript)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-mono transition-all flex items-center gap-1.5 ${
              showSpeakerScript
                ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                : 'bg-slate-950 border-slate-800 text-slate-400'
            }`}
          >
            <Mic className="w-3.5 h-3.5" />
            <span>Speaker Notes</span>
          </button>
        </div>
      </div>

      {/* Main Slide Canvas */}
      <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl relative min-h-[460px] flex flex-col justify-between overflow-hidden">
        {/* Subtle Ambient Background Accent */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-orange-600/5 rounded-full blur-3xl pointer-events-none" />

        {/* Slide Header */}
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
              iQOO HACKATHON PITCH &bull; SLIDE {currentSlide.number} OF 12
            </span>
            <span className="text-[11px] font-mono text-slate-500">
              Recommended Duration: ~{currentSlide.durationSec}s
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
            {currentSlide.title}
          </h2>
          <p className="text-sm sm:text-base text-amber-300/90 font-medium mt-1">
            {currentSlide.tagline}
          </p>
        </div>

        {/* Slide Body Key Points */}
        <div className="relative z-10 my-6 space-y-3">
          {currentSlide.keyPoints.map((point, idx) => (
            <div
              key={idx}
              className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-4 flex items-start gap-3.5 shadow-sm"
            >
              <div className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-mono font-bold text-xs shrink-0 mt-0.5">
                {idx + 1}
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                {point}
              </p>
            </div>
          ))}
        </div>

        {/* Slide Footer Visual Prompt Note */}
        <div className="relative z-10 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-400 font-mono gap-2">
          <div>
            <span className="text-slate-500 uppercase text-[10px] block">Recommended Visual Layout:</span>
            <span className="text-slate-300">{currentSlide.visualPrompt}</span>
          </div>
          <div className="text-[11px] text-amber-400 font-semibold self-end">
            Press [Space] or [→] for next slide
          </div>
        </div>
      </div>

      {/* Speaker Notes & Q&A Defense Panel */}
      {showSpeakerScript && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Speaker Script */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-2 shadow-xl">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400 font-mono">
              <Mic className="w-4 h-4" />
              <span>Verbatim Speaker Script ({currentSlide.durationSec}s)</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed italic bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              {currentSlide.speakerScript}
            </p>
          </div>

          {/* Judges Q&A Defense Strategy */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-2 shadow-xl">
            <div className="flex items-center gap-2 text-xs font-bold text-orange-400 font-mono">
              <HelpCircle className="w-4 h-4" />
              <span>Judges Q&A Defense Angle</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              {currentSlide.qAndAPrep}
            </p>
          </div>
        </div>
      )}

      {/* Thumbnail Carousel */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {PITCH_SLIDES.map((slide, idx) => (
          <button
            key={slide.number}
            onClick={() => setCurrentSlideIndex(idx)}
            className={`px-3 py-2 rounded-xl text-left border shrink-0 transition-all ${
              idx === currentSlideIndex
                ? 'bg-amber-500 text-slate-950 font-bold border-amber-400 shadow-md shadow-amber-500/20'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <div className="text-[10px] font-mono">Slide {slide.number}</div>
            <div className="text-xs truncate max-w-[130px]">{slide.title}</div>
          </button>
        ))}
      </div>
    </div>
  );
};
