import React, { useState } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Clock, 
  Phone, 
  Star, 
  ShieldCheck, 
  Calendar, 
  ChevronRight, 
  Award, 
  Activity, 
  MessageSquare,
  ArrowUpRight,
  Stethoscope
} from 'lucide-react';
import { CLINIC_INFO, DENTAL_SERVICES } from '../data/clinicData';

interface BentoHeroProps {
  onNavigateToView?: (view: 'overview' | 'services' | 'transformations' | 'book' | 'reviews' | 'pricing' | string) => void;
  onSelectServiceForBooking?: (serviceId: string, serviceTitle?: string) => void;
  onOpenBooking?: (serviceId?: string, preferredDate?: string, preferredTime?: string, patientName?: string) => void;
  onSelectService?: (serviceId: string) => void;
}

export const BentoHero: React.FC<BentoHeroProps> = ({
  onNavigateToView,
  onSelectServiceForBooking,
  onOpenBooking,
  onSelectService,
}) => {
  const [quickName, setQuickName] = useState('Rahul Sharma');
  const [quickServiceId, setQuickServiceId] = useState('root-canal');
  const [quickDate, setQuickDate] = useState('Tomorrow, 6:00 PM');
  const [quickTime, setQuickTime] = useState('Evening Slot');

  const goToView = (view: string, sectionId?: string) => {
    if (typeof onNavigateToView === 'function') {
      onNavigateToView(view);
    }
    const targetId = sectionId || (view === 'transformations' ? 'gallery' : view);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleQuickBook = (e: React.FormEvent) => {
    e.preventDefault();
    const serv = DENTAL_SERVICES.find((s) => s.id === quickServiceId) || DENTAL_SERVICES[0];
    
    if (typeof onSelectServiceForBooking === 'function') {
      onSelectServiceForBooking(serv.id, serv.title);
    }
    if (typeof onSelectService === 'function') {
      onSelectService(serv.id);
    }
    if (typeof onOpenBooking === 'function') {
      onOpenBooking(serv.id, quickDate, quickTime, quickName);
    }
    if (typeof onNavigateToView === 'function') {
      onNavigateToView('book');
    }
  };

  const handleSelectSpecialty = (serviceId: string, serviceTitle: string) => {
    if (typeof onSelectServiceForBooking === 'function') {
      onSelectServiceForBooking(serviceId, serviceTitle);
    }
    if (typeof onSelectService === 'function') {
      onSelectService(serviceId);
    }
    goToView('services', 'services');
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {/* Top Banner Alert: Open late till 10:30 PM */}
      <div className="bg-teal-50 border border-teal-200/90 px-4 py-2.5 rounded-2xl flex flex-wrap items-center justify-between text-xs text-teal-900 gap-2 shadow-xs">
        <div className="flex items-center gap-2 font-medium">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
          </span>
          <span><strong>Clinic Open Now:</strong> Serving patients until <strong>10:30 PM</strong> in Dashmesh Nagar, New Usmanpura</span>
        </div>
        <div className="flex items-center gap-3 font-semibold">
          <a
            href={`tel:${CLINIC_INFO.phone.replace(/\s+/g, '')}`}
            className="hover:underline flex items-center gap-1 text-teal-800"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{CLINIC_INFO.phoneDisplay}</span>
          </a>
          <span className="text-teal-300">•</span>
          <button
            onClick={() => goToView('book')}
            className="text-teal-700 hover:text-teal-950 underline cursor-pointer"
          >
            Book Today
          </button>
        </div>
      </div>

      {/* Bento Grid Layout (Matches the requested Bento Theme) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        
        {/* Cell 1: Large Hero Bento (Cols: 8, Height/Padding optimized) */}
        <div className="md:col-span-8 bg-gradient-to-br from-teal-950 via-teal-900 to-slate-950 rounded-3xl p-6 sm:p-8 md:p-10 relative overflow-hidden flex flex-col justify-between shadow-lg border border-teal-900 text-white min-h-[360px] md:min-h-[420px]">
          {/* Background Decorative Rings */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-teal-600/15 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-60 h-60 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-teal-400/20 text-teal-300 border border-teal-400/30 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                Premier Dental &amp; Implant Center
              </span>
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full text-[11px] font-bold">
                ⭐ 5.0 Google Rating
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-5 mb-4 leading-tight tracking-tight">
              Advanced Care for <br className="hidden sm:inline" />
              <span className="text-teal-300">Your Perfect Smile.</span>
            </h1>

            <p className="text-teal-100/85 max-w-xl text-sm sm:text-base leading-relaxed">
              Specializing in computer-guided pain-free root canals, Swiss-grade dental implants, invisible aligners, and child dentistry with hospital-grade hygiene under <strong>Dr. Deepak</strong>.
            </p>
          </div>

          <div className="relative z-10 pt-6 flex flex-wrap items-center gap-3">
            <button
              id="hero-explore-services-btn"
              onClick={() => goToView('services')}
              className="bg-teal-500 hover:bg-teal-400 text-slate-950 px-6 py-3 rounded-2xl font-bold text-xs sm:text-sm transition-transform hover:scale-[1.02] shadow-lg shadow-teal-500/20 flex items-center gap-2 cursor-pointer"
            >
              <span>Explore Services Gallery</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              id="hero-view-cases-btn"
              onClick={() => goToView('transformations')}
              className="bg-white/10 hover:bg-white/20 text-white px-5 py-3 rounded-2xl font-semibold text-xs sm:text-sm border border-white/20 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-teal-300" />
              <span>Before &amp; After Cases</span>
            </button>
          </div>
        </div>

        {/* Cell 2: Quick Booking Bento (Cols: 4) */}
        <div className="md:col-span-4 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-extrabold text-slate-800">Quick Appointment</h3>
              <span className="text-[10px] uppercase font-bold text-teal-600 bg-teal-50 px-2.5 py-1 rounded-full">
                Instant Confirm
              </span>
            </div>

            <form onSubmit={handleQuickBook} className="space-y-3.5">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                  Patient Full Name
                </label>
                <input
                  type="text"
                  value={quickName}
                  onChange={(e) => setQuickName(e.target.value)}
                  placeholder="Patient Name"
                  className="w-full mt-1 p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-teal-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                  Select Treatment
                </label>
                <select
                  value={quickServiceId}
                  onChange={(e) => setQuickServiceId(e.target.value)}
                  className="w-full mt-1 p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-teal-600 focus:bg-white"
                >
                  {DENTAL_SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                  Date &amp; Evening Slot
                </label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  <div className="p-2.5 bg-teal-50 border border-teal-200 rounded-xl text-xs text-teal-800 text-center font-bold">
                    {quickDate}
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 text-center font-bold">
                    {quickTime}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                id="hero-quick-book-submit"
                className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3.5 rounded-2xl font-bold text-xs sm:text-sm shadow-md shadow-teal-600/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve Consultation</span>
              </button>
            </form>
          </div>

          <div className="text-[11px] text-slate-400 text-center mt-3 pt-3 border-t border-slate-100 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
            <span>Consultation by Dr. Deepak</span>
          </div>
        </div>

        {/* Cell 3: Our Featured Services (Cols: 4) */}
        <div className="md:col-span-4 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-extrabold text-slate-800 text-base">Key Specializations</h3>
              <button
                onClick={() => goToView('services')}
                className="text-teal-600 hover:text-teal-800 text-xs font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
              >
                <span>View All ({DENTAL_SERVICES.length})</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div 
                onClick={() => handleSelectSpecialty('dental-implants', 'Titanium Dental Implants')}
                className="p-3.5 bg-orange-50/80 hover:bg-orange-100/90 border border-orange-100 rounded-2xl flex flex-col items-center text-center cursor-pointer transition-colors"
              >
                <div className="w-10 h-10 bg-orange-100 rounded-full mb-1.5 flex items-center justify-center text-xl">
                  🦷
                </div>
                <span className="text-xs font-bold text-orange-900">Implants</span>
                <span className="text-[10px] text-orange-700/80 mt-0.5">Swiss Titanium</span>
              </div>

              <div 
                onClick={() => handleSelectSpecialty('clear-aligners', 'Invisible Braces & Clear Aligners')}
                className="p-3.5 bg-blue-50/80 hover:bg-blue-100/90 border border-blue-100 rounded-2xl flex flex-col items-center text-center cursor-pointer transition-colors"
              >
                <div className="w-10 h-10 bg-blue-100 rounded-full mb-1.5 flex items-center justify-center text-xl">
                  ✨
                </div>
                <span className="text-xs font-bold text-blue-900">Aligners</span>
                <span className="text-[10px] text-blue-700/80 mt-0.5">Invisible Trays</span>
              </div>

              <div 
                onClick={() => handleSelectSpecialty('root-canal', 'Single-Sitting Painless Root Canal (RCT)')}
                className="p-3.5 bg-emerald-50/80 hover:bg-emerald-100/90 border border-emerald-100 rounded-2xl flex flex-col items-center text-center cursor-pointer transition-colors"
              >
                <div className="w-10 h-10 bg-emerald-100 rounded-full mb-1.5 flex items-center justify-center text-xl">
                  💉
                </div>
                <span className="text-xs font-bold text-emerald-900">Painless RCT</span>
                <span className="text-[10px] text-emerald-700/80 mt-0.5">Single Sitting</span>
              </div>

              <div 
                onClick={() => handleSelectSpecialty('pediatric-dentistry', 'Child Care & Pediatric Dentistry')}
                className="p-3.5 bg-purple-50/80 hover:bg-purple-100/90 border border-purple-100 rounded-2xl flex flex-col items-center text-center cursor-pointer transition-colors"
              >
                <div className="w-10 h-10 bg-purple-100 rounded-full mb-1.5 flex items-center justify-center text-xl">
                  🧸
                </div>
                <span className="text-xs font-bold text-purple-900">Pediatric</span>
                <span className="text-[10px] text-purple-700/80 mt-0.5">Fear-Free Care</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Class-B Autoclave Sterilized</span>
            <span className="font-semibold text-teal-700">100% Safe</span>
          </div>
        </div>

        {/* Cell 4: 5.0 Google Review Highlight (Cols: 4) */}
        <div className="md:col-span-4 bg-slate-900 rounded-3xl p-6 flex flex-col justify-between text-white shadow-sm border border-slate-800">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex text-amber-400 text-base">
                {'★'.repeat(5)}
              </div>
              <span className="text-[10px] uppercase font-bold text-teal-400 tracking-wider">
                Google Verified Review
              </span>
            </div>

            <p className="text-slate-200 italic text-xs sm:text-sm leading-relaxed">
              &ldquo;Doctor Deepak : Knowledge, great at his work, understands our needs. Painless experience and very hygienic clinic. Highly recommended for quality dental care.&rdquo;
            </p>
          </div>

          <div className="flex items-center justify-between mt-5 pt-3 border-t border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-teal-800 text-teal-200 font-bold rounded-full flex items-center justify-center text-xs">
                SK
              </div>
              <div>
                <p className="text-white font-bold text-xs">S. Kulkarni</p>
                <p className="text-slate-400 text-[10px]">Local Guide • 52 Reviews</p>
              </div>
            </div>

            <button
              onClick={() => goToView('reviews')}
              className="text-teal-400 hover:text-teal-300 text-xs font-semibold flex items-center gap-0.5 cursor-pointer"
            >
              <span>Read 31 Reviews</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Cell 5: Location & Late Hours (Cols: 4) */}
        <div className="md:col-span-4 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-3.5">
            <div className="flex items-start gap-3">
              <div className="bg-teal-100 p-2.5 rounded-xl text-teal-700 shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Clinic Location
                </h4>
                <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug mt-0.5">
                  Dashmesh Nagar, New Usmanpura, Chhatrapati Sambhajinagar
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-teal-100 p-2.5 rounded-xl text-teal-700 shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Operating Hours
                </h4>
                <p className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5">
                  Open Today • Closes 10:30 PM
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
            <a
              id="hero-directions-link"
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 py-2 text-center bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
            >
              Get Directions
            </a>
            <a
              id="hero-call-link"
              href={`tel:${CLINIC_INFO.phone.replace(/\s+/g, '')}`}
              className="flex-1 py-2 text-center bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Clinic</span>
            </a>
          </div>
        </div>

        {/* Cell 6: Rating Stats Block (Cols: 6) */}
        <div className="md:col-span-6 bg-gradient-to-r from-teal-700 to-teal-800 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between text-white shadow-sm gap-4">
          <div className="flex items-center gap-4 text-left">
            <div className="h-16 w-16 bg-white/15 rounded-2xl flex items-center justify-center text-3xl shrink-0">
              🏆
            </div>
            <div>
              <p className="text-xs font-bold text-teal-200 uppercase tracking-widest">5-Star Excellence</p>
              <div className="flex items-baseline gap-2">
                <p className="text-4xl font-extrabold tracking-tight">5.0</p>
                <span className="text-xs text-teal-100">Google Rating (31 Verified Reviews)</span>
              </div>
              <p className="text-xs text-teal-100/80 mt-0.5">100% Recommended in Chhatrapati Sambhajinagar</p>
            </div>
          </div>
          <button
            onClick={() => goToView('reviews')}
            className="shrink-0 bg-white text-teal-900 hover:bg-teal-50 px-4 py-2 rounded-xl text-xs font-bold shadow transition-colors cursor-pointer"
          >
            Read All Reviews
          </button>
        </div>

        {/* Cell 7: Doctor & Technology Banner (Cols: 6) */}
        <div className="md:col-span-6 bg-slate-900 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between text-white shadow-sm gap-4 border border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-teal-600 rounded-2xl flex items-center justify-center text-white shrink-0">
              <Stethoscope className="w-7 h-7" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-teal-400 tracking-wider">
                Clinical Leadership
              </div>
              <h4 className="text-base font-bold text-white">Dr. Deepak</h4>
              <p className="text-xs text-slate-300">
                Specialist in Painless Rotary Endodontics &amp; Implantology
              </p>
            </div>
          </div>
          <button
            onClick={() => goToView('book')}
            className="shrink-0 bg-teal-500 hover:bg-teal-400 text-slate-950 px-4 py-2.5 rounded-xl text-xs font-extrabold transition-colors shadow cursor-pointer"
          >
            Book with Dr. Deepak
          </button>
        </div>

      </div>
    </div>
  );
};
