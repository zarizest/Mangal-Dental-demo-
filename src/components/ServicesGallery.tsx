import React, { useState } from 'react';
import { SERVICES_DATA, CLINIC_INFO } from '../data/dentalData';
import { DentalService, ServiceCategory } from '../types';
import { 
  Sparkles, 
  Clock, 
  ShieldCheck, 
  Check, 
  ChevronRight, 
  Calendar, 
  Info, 
  Zap, 
  Activity, 
  Smile, 
  Heart, 
  X,
  ArrowRight,
  Phone
} from 'lucide-react';

interface ServicesGalleryProps {
  onBookService?: (serviceId: string) => void;
  onSelectServiceForBooking?: (serviceId: string, serviceTitle?: string) => void;
  onNavigateToView?: (view: string) => void;
  selectedServiceId?: string | null;
}

export const ServicesGallery: React.FC<ServicesGalleryProps> = ({
  onBookService,
  onSelectServiceForBooking,
  onNavigateToView,
  selectedServiceId,
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [activeModalService, setActiveModalService] = useState<DentalService | null>(null);

  const handleTriggerBooking = (serviceId: string, serviceTitle?: string) => {
    if (typeof onBookService === 'function') {
      onBookService(serviceId);
    }
    if (typeof onSelectServiceForBooking === 'function') {
      onSelectServiceForBooking(serviceId, serviceTitle);
    }
    if (typeof onNavigateToView === 'function') {
      onNavigateToView('book');
    }
  };

  const categories: { id: ServiceCategory; label: string; count: number }[] = [
    { id: 'all', label: 'All Treatments', count: SERVICES_DATA.length },
    { id: 'root-canal', label: 'Root Canal', count: 1 },
    { id: 'implants', label: 'Dental Implants', count: 1 },
    { id: 'cosmetic', label: 'Cosmetic & Crowns', count: 2 },
    { id: 'orthodontics', label: 'Braces & Aligners', count: 1 },
    { id: 'pediatric', label: 'Pediatric Care', count: 1 },
    { id: 'general', label: 'General & Cleaning', count: 1 },
    { id: 'emergency', label: 'Emergency Tooth Extraction', count: 1 },
  ];

  const filteredServices = activeCategory === 'all'
    ? SERVICES_DATA
    : SERVICES_DATA.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-teal-100 text-teal-900 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Comprehensive Dental Treatments
            </span>
            <span className="text-xs font-semibold text-slate-500">• 100% Painless Care</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-serif text-slate-950 tracking-tight">
            Dental Services Gallery
          </h2>
          <p className="text-slate-600 text-sm mt-1 max-w-2xl">
            State-of-the-art dental procedures engineered for comfort, long-term durability, and aesthetic precision by Dr. Deepak in Chhatrapati Sambhajinagar.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${CLINIC_INFO.phone}`}
            className="text-xs font-bold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 px-3.5 py-2 rounded-xl transition-all inline-flex items-center gap-1.5"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Consult Dr. Deepak</span>
          </a>
        </div>
      </div>

      {/* Category Filter Pills (Bento Style) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              id={`filter-category-${cat.id}`}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                isActive
                  ? 'bg-teal-800 text-white shadow-sm shadow-teal-900/20'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? 'bg-teal-900 text-teal-200' : 'bg-slate-100 text-slate-500'}`}>
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Services Grid (Bento Grid Style Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            id={`service-card-${service.id}`}
            className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-teal-300 transition-all flex flex-col justify-between overflow-hidden group"
          >
            {/* Image Header with Badge */}
            <div className="relative h-48 w-full overflow-hidden bg-slate-100">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>

              <div className="absolute top-3 left-3 flex gap-2">
                {service.isPopular && (
                  <span className="bg-amber-500 text-white text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full shadow-sm">
                    ★ Most Requested
                  </span>
                )}
                {service.isEmergency && (
                  <span className="bg-rose-600 text-white text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1">
                    <Zap className="w-3 h-3" /> Fast Relief
                  </span>
                )}
              </div>

              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="text-[10px] uppercase font-bold text-teal-300 tracking-wider">
                  {service.category.toUpperCase()}
                </span>
                <h3 className="font-bold text-base text-white leading-tight font-serif">
                  {service.title}
                </h3>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                  {service.shortDesc}
                </p>

                {/* Micro Meta Grid */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">
                      Duration
                    </span>
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3 text-teal-600" />
                      {service.duration}
                    </span>
                  </div>

                  <div className="bg-teal-50/60 p-2.5 rounded-xl border border-teal-100">
                    <span className="text-[10px] uppercase font-bold text-teal-700/80 block">
                      Price Guide
                    </span>
                    <span className="text-xs font-extrabold text-teal-900 mt-0.5 block">
                      {service.priceRange}
                    </span>
                  </div>
                </div>

                {/* Key Benefits List */}
                <div className="space-y-1.5 mb-4">
                  {service.benefits.slice(0, 2).map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 text-xs text-slate-700">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="leading-snug">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                <button
                  onClick={() => setActiveModalService(service)}
                  className="flex-1 text-xs font-bold text-slate-700 hover:text-teal-900 bg-slate-100 hover:bg-slate-200/80 py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1"
                >
                  <Info className="w-3.5 h-3.5 text-slate-500" />
                  <span>Procedure Guide</span>
                </button>

                <button
                  id={`book-service-${service.id}`}
                  onClick={() => handleTriggerBooking(service.id, service.title)}
                  className="flex-1 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 py-2.5 rounded-xl transition-all cursor-pointer shadow-xs flex items-center justify-center gap-1"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Slot</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Procedure Modal Drawer */}
      {activeModalService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6 animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="bg-teal-950 text-white p-6 relative">
              <button
                onClick={() => setActiveModalService(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
                aria-label="Close procedure modal"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="bg-teal-500/20 text-teal-300 border border-teal-400/30 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Clinical Procedure Overview
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-serif text-white mt-1">
                {activeModalService.title}
              </h3>
              <p className="text-teal-200/80 text-xs mt-1">
                Performed with international sterilization standards by {CLINIC_INFO.doctorName}
              </p>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto text-slate-800">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                  About the Treatment
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {activeModalService.fullDesc}
                </p>
              </div>

              {/* Bento Details Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Duration</span>
                  <span className="text-xs font-bold text-slate-800 mt-0.5 block">{activeModalService.duration}</span>
                </div>
                <div className="bg-teal-50 p-3 rounded-2xl border border-teal-200">
                  <span className="text-[10px] font-bold text-teal-700 uppercase block">Est. Cost Range</span>
                  <span className="text-xs font-extrabold text-teal-900 mt-0.5 block">{activeModalService.priceRange}</span>
                </div>
                <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200 col-span-2 sm:col-span-1">
                  <span className="text-[10px] font-bold text-emerald-700 uppercase block">Anesthesia Level</span>
                  <span className="text-xs font-bold text-emerald-900 mt-0.5 block">{activeModalService.anesthesiaLevel}</span>
                </div>
              </div>

              {/* Procedure Step by Step */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
                  Step-by-Step Procedure Process
                </h4>
                <div className="space-y-2">
                  {activeModalService.procedureSteps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                      <div className="w-6 h-6 rounded-full bg-teal-700 text-white font-bold text-xs flex items-center justify-center shrink-0">
                        {idx + 1}
                      </div>
                      <p className="text-xs text-slate-700 font-medium leading-relaxed pt-0.5">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Key Advantages
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeModalService.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recovery info */}
              <div className="p-3.5 bg-amber-50/80 border border-amber-200 rounded-2xl text-xs text-amber-950 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-amber-900">Recovery & Post-Care:</span>
                  {activeModalService.recoveryTime}
                </div>
              </div>
            </div>

            {/* Modal Footer CTA */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
              <button
                onClick={() => setActiveModalService(null)}
                className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const sId = activeModalService.id;
                  const sTitle = activeModalService.title;
                  setActiveModalService(null);
                  handleTriggerBooking(sId, sTitle);
                }}
                className="bg-teal-700 hover:bg-teal-800 text-white px-6 py-2.5 rounded-xl font-bold text-xs shadow-md flex items-center gap-2 cursor-pointer"
              >
                <span>Book This Procedure</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
