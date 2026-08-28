import React from 'react';
import { CLINIC_INFO } from '../data/dentalData';
import { 
  MapPin, 
  Clock, 
  Phone, 
  MessageCircle, 
  Navigation, 
  ExternalLink, 
  ShieldCheck, 
  Car, 
  Check, 
  Zap,
  Calendar
} from 'lucide-react';

interface LocationContactSectionProps {
  onOpenBooking: () => void;
}

export const LocationContactSection: React.FC<LocationContactSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="location" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-teal-100 text-teal-900 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Visit Mangal Dental
            </span>
            <span className="text-xs font-semibold text-slate-500">• Prime Location</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-serif text-slate-950 tracking-tight">
            Clinic Location & Hours
          </h2>
          <p className="text-slate-600 text-sm mt-1 max-w-2xl">
            Conveniently situated at Dashmesh Nagar, New Usmanpura with late evening hours until 10:30 PM for working professionals.
          </p>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Location & Map Card (Col span 7) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {CLINIC_INFO.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 font-medium mt-0.5">
                    {CLINIC_INFO.address.street}, {CLINIC_INFO.address.landmark}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {CLINIC_INFO.address.city}, {CLINIC_INFO.address.state} – {CLINIC_INFO.address.pincode}
                  </p>
                </div>
              </div>

              <span className="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-full border border-slate-200 shrink-0">
                {CLINIC_INFO.address.distanceNote}
              </span>
            </div>

            {/* Interactive Map Visual Box */}
            <div className="relative h-64 w-full bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 flex items-center justify-center group shadow-inner">
              <iframe
                title="Mangal Dental Google Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15008.284766898863!2d75.3150!3d19.8762!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDUyJzM0LjMiTiA3NcKwMTgnNTQuMCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 filter contrast-[1.05]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>

              <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-slate-200/80 shadow-md flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></div>
                  <span className="text-xs font-bold text-slate-800">
                    Mangal Dental • Usmanpura
                  </span>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Mangal Dental Dashmesh Nagar New Usmanpura Chhatrapati Sambhajinagar')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-bold text-teal-800 hover:text-teal-900 bg-teal-50 px-3 py-1.5 rounded-lg border border-teal-200 flex items-center gap-1"
                >
                  <Navigation className="w-3 h-3" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>

            {/* Accessibility features */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-4 text-xs text-slate-600">
              <div className="flex items-center gap-1.5">
                <Car className="w-4 h-4 text-teal-700" />
                <span>Dedicated Patient Parking</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-teal-700" />
                <span>Wheelchair Accessible</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-teal-700" />
                <span>Air Conditioned Waiting Area</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="text-xs font-bold text-teal-800 inline-flex items-center gap-1.5 hover:underline"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Reception: {CLINIC_INFO.phone}</span>
            </a>
            <span className="text-xs text-slate-400">Walk-ins Welcome</span>
          </div>
        </div>

        {/* Operating Hours & Direct Connect Bento Card (Col span 5) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Operating Hours Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-teal-700" />
                <h3 className="font-bold text-base text-slate-900">Clinic Hours</h3>
              </div>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Open Today
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="p-3 bg-teal-50/70 border border-teal-200 rounded-2xl flex items-center justify-between font-medium">
                <div>
                  <span className="font-bold text-teal-950 block">Monday – Saturday</span>
                  <span className="text-teal-700 text-[11px]">Regular & Evening Operatory</span>
                </div>
                <span className="font-extrabold text-teal-900">09:30 AM – 10:30 PM</span>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between font-medium">
                <div>
                  <span className="font-bold text-slate-900 block">Sunday</span>
                  <span className="text-slate-500 text-[11px]">Emergency & By Appointment</span>
                </div>
                <span className="font-bold text-slate-700">10:00 AM – 02:00 PM</span>
              </div>
            </div>

            <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-2.5 text-xs text-rose-950">
              <Zap className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block text-rose-900">Emergency Toothache Support:</span>
                Patients in severe acute pain are accommodated with zero queue wait time. Call directly at <span className="font-bold underline">{CLINIC_INFO.phone}</span>.
              </div>
            </div>
          </div>

          {/* Quick Contact & WhatsApp Bento Card */}
          <div className="bg-teal-950 text-white rounded-3xl p-6 border border-teal-900 shadow-md space-y-4">
            <h3 className="font-bold text-base font-serif text-white">Direct Connect Channels</h3>
            
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="p-3.5 bg-teal-900 hover:bg-teal-800 border border-teal-700 rounded-2xl flex flex-col items-center text-center transition-all"
              >
                <Phone className="w-5 h-5 text-teal-300 mb-1" />
                <span className="text-xs font-bold text-white">Call Clinic</span>
                <span className="text-[10px] text-teal-300 font-mono mt-0.5">{CLINIC_INFO.phone}</span>
              </a>

              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappNumber}?text=Hello%20Mangal%20Dental%2C%20I%20would%20like%20to%20book%20a%20consultation.`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 bg-emerald-900/80 hover:bg-emerald-800 border border-emerald-700 rounded-2xl flex flex-col items-center text-center transition-all"
              >
                <MessageCircle className="w-5 h-5 text-emerald-300 mb-1" />
                <span className="text-xs font-bold text-white">WhatsApp Chat</span>
                <span className="text-[10px] text-emerald-300 mt-0.5">Instant Reply</span>
              </a>
            </div>

            <button
              onClick={onOpenBooking}
              className="w-full bg-teal-500 hover:bg-teal-400 text-teal-950 font-bold py-3 rounded-2xl text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment Online</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
