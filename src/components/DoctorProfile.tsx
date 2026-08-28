import React from 'react';
import { CLINIC_INFO } from '../data/dentalData';
import { ShieldCheck, Award, CheckCircle2, Stethoscope, Sparkles, HeartPulse, Microscope } from 'lucide-react';

interface DoctorProfileProps {
  onOpenBooking: () => void;
}

export const DoctorProfile: React.FC<DoctorProfileProps> = ({ onOpenBooking }) => {
  return (
    <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Bento Grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Doctor Spotlight Card (Col span 7) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-teal-100 text-teal-900 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Lead Specialist
              </span>
              <span className="text-xs font-semibold text-slate-500">• 14+ Years of Trust</span>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-6">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-teal-800 text-white font-serif text-3xl font-bold flex items-center justify-center shadow-lg shadow-teal-900/10 shrink-0">
                Dr.D
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold font-serif text-slate-950">
                  {CLINIC_INFO.doctorName}
                </h2>
                <p className="text-xs font-bold text-teal-800 uppercase tracking-wide mt-0.5">
                  {CLINIC_INFO.doctorQualification}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Founder & Senior Dental Surgeon at Mangal Dental, Chhatrapati Sambhajinagar
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed space-y-2">
              Dr. Deepak is widely recognized for his gentle clinical demeanor, painless precision techniques, and commitment to conservative dentistry — preserving the natural tooth whenever possible. With over 14 years of clinical experience, he has successfully completed more than 5,000 root canal treatments and hundreds of full-mouth dental implant rehabilitations.
            </p>

            {/* Doctor highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-2.5">
                <Microscope className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-bold text-slate-900 block">Microscopic Precision</span>
                  <span className="text-slate-500 text-[11px]">Electronic apex locators for 100% painless RCT accuracy</span>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-2.5">
                <HeartPulse className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-bold text-slate-900 block">Patient-Centric Approach</span>
                  <span className="text-slate-500 text-[11px]">Takes time to explain diagnosis and transparent costs</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600">
              Available for Consultations Daily (9:30 AM – 10:30 PM)
            </span>
            <button
              onClick={onOpenBooking}
              className="bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer shadow-xs"
            >
              Book Consult
            </button>
          </div>
        </div>

        {/* Sterilization & Clinic Technology Card (Col span 5) */}
        <div className="lg:col-span-5 bg-teal-950 text-white rounded-3xl p-6 sm:p-8 border border-teal-900 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="bg-teal-500/20 text-teal-300 border border-teal-400/30 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                Hygiene Guarantee
              </span>
              <ShieldCheck className="w-6 h-6 text-teal-400" />
            </div>

            <h3 className="text-xl sm:text-2xl font-bold font-serif text-white">
              Hospital-Grade 4-Step Sterilization
            </h3>
            <p className="text-xs text-teal-200/80 mt-1 leading-relaxed">
              At Mangal Dental, patient safety is paramount. Every surgical and restorative instrument passes through medical autoclaving.
            </p>

            {/* Sterilization Steps */}
            <div className="space-y-3 mt-6">
              <div className="p-3 bg-teal-900/80 rounded-2xl border border-teal-800 flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-teal-400 text-teal-950 font-bold text-xs flex items-center justify-center shrink-0">
                  1
                </span>
                <div className="text-xs">
                  <span className="font-bold text-teal-100 block">Ultrasonic Enzyme Cleansing</span>
                  <span className="text-teal-200/70 text-[11px]">Decontaminates micro-crevices prior to heat processing</span>
                </div>
              </div>

              <div className="p-3 bg-teal-900/80 rounded-2xl border border-teal-800 flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-teal-400 text-teal-950 font-bold text-xs flex items-center justify-center shrink-0">
                  2
                </span>
                <div className="text-xs">
                  <span className="font-bold text-teal-100 block">Class-B Vacuum Autoclave (134°C)</span>
                  <span className="text-teal-200/70 text-[11px]">100% spore and virus elimination at 2.2 bar pressure</span>
                </div>
              </div>

              <div className="p-3 bg-teal-900/80 rounded-2xl border border-teal-800 flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-teal-400 text-teal-950 font-bold text-xs flex items-center justify-center shrink-0">
                  3
                </span>
                <div className="text-xs">
                  <span className="font-bold text-teal-100 block">Hermetically Sealed Pouching</span>
                  <span className="text-teal-200/70 text-[11px]">Pouches are unsealed only right in front of the patient</span>
                </div>
              </div>

              <div className="p-3 bg-teal-900/80 rounded-2xl border border-teal-800 flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-teal-400 text-teal-950 font-bold text-xs flex items-center justify-center shrink-0">
                  4
                </span>
                <div className="text-xs">
                  <span className="font-bold text-teal-100 block">Surface & Chair UV Sterilization</span>
                  <span className="text-teal-200/70 text-[11px]">Operatory sanitized thoroughly between every single visit</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-teal-800/80 text-[11px] text-teal-300/80 text-center">
            Certified COVID-Safe & Cross-Infection Free Facility
          </div>
        </div>

      </div>
    </section>
  );
};
