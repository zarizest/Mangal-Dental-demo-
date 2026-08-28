import React, { useState, useRef } from 'react';
import { Sparkles, MoveHorizontal, CheckCircle2, Clock, Award } from 'lucide-react';

interface BeforeAfterProps {
  beforeImage: string;
  afterImage: string;
  title: string;
  treatmentName: string;
  timeframe: string;
  notes: string;
  badge?: string;
  onBookTreatment?: () => void;
}

export const BeforeAfterSlider: React.FC<BeforeAfterProps> = ({
  beforeImage,
  afterImage,
  title,
  treatmentName,
  timeframe,
  notes,
  badge = 'Verified Clinical Case',
  onBookTreatment,
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-5 md:p-6 border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-700 border border-teal-200">
            <Sparkles className="w-3.5 h-3.5" />
            {treatmentName}
          </span>
          <h4 className="text-lg font-bold text-slate-800 mt-1.5">{title}</h4>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-xl">
          <Clock className="w-3.5 h-3.5 text-teal-600" />
          <span>{timeframe}</span>
        </div>
      </div>

      {/* Interactive Drag Stage */}
      <div
        ref={containerRef}
        id={`before-after-${title.toLowerCase().replace(/\s+/g, '-')}`}
        className="relative w-full h-72 sm:h-80 md:h-96 rounded-2xl overflow-hidden select-none cursor-ew-resize bg-slate-900 border border-slate-200 shadow-inner group"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
      >
        {/* After Image (Full background) */}
        <img
          src={afterImage}
          alt={`After ${treatmentName}`}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Before Image (Clipped overlay) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={beforeImage}
            alt={`Before ${treatmentName}`}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none max-w-none"
            style={{
              width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%',
              height: '100%',
            }}
          />
          {/* Tint overlay on Before for visual distinction */}
          <div className="absolute inset-0 bg-amber-950/10 pointer-events-none" />
        </div>

        {/* Badges on images */}
        <div className="absolute top-4 left-4 z-10 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
          Before
        </div>
        <div className="absolute top-4 right-4 z-10 bg-teal-700/90 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
          After Treatment
        </div>

        {/* Dividing line & handle */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl z-20 transition-opacity"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center border-2 border-teal-600 text-teal-700 transition-transform group-hover:scale-110">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>

        {/* Instruction hint */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-slate-900/75 backdrop-blur-sm text-slate-200 text-xs px-3.5 py-1 rounded-full pointer-events-none opacity-90 transition-opacity">
          Drag slider left/right to compare
        </div>
      </div>

      {/* Case Details */}
      <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-teal-600 mt-0.5 shrink-0" />
          <p className="text-xs text-slate-600 leading-relaxed max-w-xl">
            <strong className="text-slate-800 font-semibold">Clinical Outcome:</strong> {notes}
          </p>
        </div>
        {onBookTreatment && (
          <button
            id={`book-case-${treatmentName.toLowerCase().replace(/\s+/g, '-')}`}
            onClick={onBookTreatment}
            className="shrink-0 bg-teal-50 hover:bg-teal-600 text-teal-700 hover:text-white px-4 py-2 rounded-xl text-xs font-bold transition-colors border border-teal-200 hover:border-transparent flex items-center gap-1.5 justify-center"
          >
            <span>Consult Dr. Deepak</span>
            <Award className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
