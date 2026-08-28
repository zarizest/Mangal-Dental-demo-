import React, { useState } from 'react';
import { BEFORE_AFTER_CASES } from '../data/dentalData';
import { Sparkles, ArrowRight, CheckCircle2, Sliders, Calendar } from 'lucide-react';

interface SmileGalleryProps {
  onOpenBooking: (serviceId?: string) => void;
}

export const SmileGallery: React.FC<SmileGalleryProps> = ({ onOpenBooking }) => {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [viewMode, setViewMode] = useState<'slider' | 'side-by-side'>('slider');

  const currentCase = BEFORE_AFTER_CASES[activeCaseIndex];

  return (
    <section id="gallery" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-teal-100 text-teal-900 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Clinical Results
            </span>
            <span className="text-xs font-semibold text-slate-500">• 100% Real Patient Cases</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-serif text-slate-950 tracking-tight">
            Smile Transformation Gallery
          </h2>
          <p className="text-slate-600 text-sm mt-1 max-w-2xl">
            See the transformative difference Dr. Deepak's advanced precision dentistry achieves for our patients.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-2xl border border-slate-200">
          <button
            onClick={() => setViewMode('slider')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              viewMode === 'slider' ? 'bg-white text-teal-800 shadow-xs' : 'text-slate-500'
            }`}
          >
            Interactive Slider
          </button>
          <button
            onClick={() => setViewMode('side-by-side')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              viewMode === 'side-by-side' ? 'bg-white text-teal-800 shadow-xs' : 'text-slate-500'
            }`}
          >
            Side-by-Side
          </button>
        </div>
      </div>

      {/* Case Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        {BEFORE_AFTER_CASES.map((item, idx) => {
          const isSelected = activeCaseIndex === idx;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveCaseIndex(idx);
                setSliderPosition(50);
              }}
              className={`p-4 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-teal-900 text-white border-teal-800 shadow-md ring-2 ring-teal-600'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-teal-300'
              }`}
            >
              <div>
                <span className={`text-[10px] font-bold uppercase tracking-wider block mb-1 ${isSelected ? 'text-teal-300' : 'text-teal-700'}`}>
                  {item.category}
                </span>
                <h4 className="font-bold text-xs sm:text-sm leading-snug">{item.title}</h4>
              </div>
              <span className={`text-[11px] font-semibold mt-3 flex items-center gap-1 ${isSelected ? 'text-teal-200' : 'text-slate-500'}`}>
                <Calendar className="w-3 h-3" />
                {item.timeframe}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Showcase Bento Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Visual Interactive Viewport */}
          <div className="lg:col-span-7">
            {viewMode === 'slider' ? (
              <div className="relative h-[340px] sm:h-[400px] w-full rounded-2xl overflow-hidden shadow-inner border border-slate-200 select-none">
                {/* After Image (Full background) */}
                <img
                  src={currentCase.afterImage}
                  alt="After treatment result"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <span className="absolute top-4 right-4 bg-teal-900/90 backdrop-blur-sm text-teal-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider z-10">
                  After
                </span>

                {/* Before Image (Clipped on top) */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${sliderPosition}%` }}
                >
                  <img
                    src={currentCase.beforeImage}
                    alt="Before treatment state"
                    className="absolute inset-0 w-full h-full object-cover max-w-none"
                    style={{ width: '100%', height: '100%' }}
                  />
                  <span className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-sm text-slate-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider z-10">
                    Before
                  </span>
                </div>

                {/* Slider Divider Line & Thumb */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20 cursor-ew-resize flex items-center justify-center"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="w-9 h-9 -ml-4 rounded-full bg-white shadow-lg border border-slate-200 flex items-center justify-center text-teal-800">
                    <Sliders className="w-4 h-4" />
                  </div>
                </div>

                {/* Range Input for Touch/Click Dragging */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-30"
                  aria-label="Drag before after slider"
                />
              </div>
            ) : (
              /* Side by Side Mode */
              <div className="grid grid-cols-2 gap-3 h-[340px] sm:h-[400px]">
                <div className="relative rounded-2xl overflow-hidden border border-slate-200">
                  <img
                    src={currentCase.beforeImage}
                    alt="Before"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                    Before
                  </span>
                </div>
                <div className="relative rounded-2xl overflow-hidden border border-slate-200">
                  <img
                    src={currentCase.afterImage}
                    alt="After"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-teal-900/90 text-teal-200 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                    After Result
                  </span>
                </div>
              </div>
            )}

            <p className="text-center text-xs text-slate-400 font-medium mt-3">
              ↔ Drag the interactive slider to compare clinical before & after results
            </p>
          </div>

          {/* Case Narrative Details */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="bg-teal-100 text-teal-900 font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full">
                {currentCase.category}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-serif text-slate-950 mt-2">
                {currentCase.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                {currentCase.description}
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Key Treatment Highlights
              </h4>
              {currentCase.details.map((det, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-slate-800 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{det}</span>
                </div>
              ))}
            </div>

            <div className="p-4 bg-teal-50/70 rounded-2xl border border-teal-200 flex items-center justify-between text-xs text-teal-950">
              <div>
                <span className="text-[10px] uppercase font-bold text-teal-700 block">
                  Total Treatment Timeframe
                </span>
                <span className="font-extrabold text-sm text-teal-900">{currentCase.timeframe}</span>
              </div>
              <button
                onClick={() => onOpenBooking()}
                className="bg-teal-700 hover:bg-teal-800 text-white px-4 py-2 rounded-xl font-bold text-xs shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span>Book Consult</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
