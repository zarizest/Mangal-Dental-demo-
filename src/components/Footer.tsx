import React from 'react';
import { CLINIC_INFO } from '../data/dentalData';
import { 
  Phone, 
  MapPin, 
  Clock, 
  MessageCircle, 
  Star, 
  ExternalLink, 
  ShieldCheck, 
  Calendar,
  Heart
} from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenMyAppointments: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onOpenMyAppointments }) => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Bento Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Brand & Doctor Intro (Col span 4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center shadow-md">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 12c.5 0 1-1 1-3.5a3.5 3.5 0 0 0-7 0c0 2.5.5 3.5 1 3.5h5Z"/>
                  <path d="M17 12c.5 0 1-1 1-3.5a3.5 3.5 0 0 0-7 0c0 2.5.5 3.5 1 3.5h5Z"/>
                  <path d="M7 12c-.5 0-1 1-1 3.5a3.5 3.5 0 0 0 7 0c0-2.5-.5-3.5-1-3.5h-5Z"/>
                  <path d="M17 12c-.5 0-1 1-1 3.5a3.5 3.5 0 0 0 7 0c0-2.5-.5-3.5-1-3.5h-5Z"/>
                </svg>
              </div>
              <span className="font-extrabold text-xl text-white font-serif tracking-tight">
                MANGAL DENTAL
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Premier dental and implant center in Dashmesh Nagar, New Usmanpura, Chhatrapati Sambhajinagar. Led by {CLINIC_INFO.doctorName} ({CLINIC_INFO.doctorQualification}), delivering pain-free rotary root canals, digital dental implants, and cosmetic smile designs.
            </p>

            {/* Google Rating Badge */}
            <div className="p-3.5 bg-slate-900 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold text-white font-serif">5.0</span>
                <div className="flex text-amber-400 text-xs">
                  {'★★★★★'}
                </div>
                <span className="text-[11px] text-slate-400 font-medium">31 Google Reviews</span>
              </div>
              <a
                href={CLINIC_INFO.googleMapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-teal-400 hover:underline flex items-center gap-1 font-semibold"
              >
                <span>View</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Quick Links (Col span 2) */}
          <div className="lg:col-span-2 space-y-3 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-white text-xs">
              Quick Navigation
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#overview" className="text-slate-400 hover:text-teal-300 transition-colors">Overview</a>
              </li>
              <li>
                <a href="#services" className="text-slate-400 hover:text-teal-300 transition-colors">Dental Treatments</a>
              </li>
              <li>
                <a href="#gallery" className="text-slate-400 hover:text-teal-300 transition-colors">Smile Transformations</a>
              </li>
              <li>
                <a href="#pricing" className="text-slate-400 hover:text-teal-300 transition-colors">Cost & EMI Estimator</a>
              </li>
              <li>
                <a href="#reviews" className="text-slate-400 hover:text-teal-300 transition-colors">Google Patient Reviews</a>
              </li>
              <li>
                <a href="#about" className="text-slate-400 hover:text-teal-300 transition-colors">About Dr. Deepak</a>
              </li>
              <li>
                <a href="#location" className="text-slate-400 hover:text-teal-300 transition-colors">Clinic Hours & Map</a>
              </li>
            </ul>
          </div>

          {/* Treatments (Col span 3) */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-white text-xs">
              Key Treatments
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>• Single-Visit Rotary Root Canal (RCT)</li>
              <li>• German Titanium Dental Implants</li>
              <li>• Clear Invisible Aligners & Braces</li>
              <li>• Laser Cold-Blue Teeth Whitening</li>
              <li>• Child & Pediatric Preventive Care</li>
              <li>• CAD/CAM Zirconia Crowns & Bridges</li>
              <li>• Ultrasonic Scaling & Gum Therapy</li>
              <li>• Atraumatic Wisdom Tooth Extraction</li>
            </ul>
          </div>

          {/* Location & Emergency Connect (Col span 3) */}
          <div className="lg:col-span-3 space-y-4 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-white text-xs">
              Contact & Hours
            </h4>

            <div className="space-y-2 text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>
                  {CLINIC_INFO.address.street}, {CLINIC_INFO.address.city}, Maharashtra {CLINIC_INFO.address.pincode}
                </span>
              </div>

              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block">Mon – Sat: 9:30 AM – 10:30 PM</span>
                  <span className="text-[11px] text-slate-400">Sunday: 10:00 AM – 2:00 PM (Emergency)</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Phone className="w-4 h-4 text-teal-400" />
                <a href={`tel:${CLINIC_INFO.phone}`} className="font-bold text-white hover:text-teal-300 text-sm">
                  {CLINIC_INFO.phone}
                </a>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={onOpenBooking}
                className="w-full bg-teal-600 hover:bg-teal-500 text-white font-bold py-2.5 rounded-xl text-xs shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Instant Appointment</span>
              </button>

              <button
                onClick={onOpenMyAppointments}
                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold py-2 rounded-xl text-xs transition-all cursor-pointer border border-slate-700"
              >
                View My Booked Slots
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Mangal Dental Clinic. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <span>Dashmesh Nagar, New Usmanpura</span>
            <span>•</span>
            <span className="text-teal-400 font-semibold">5.0 ★ Google Rated</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
