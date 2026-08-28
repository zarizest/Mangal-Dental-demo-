import React, { useState } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Calendar, 
  Menu, 
  X, 
  Star, 
  Sparkles, 
  MessageSquare,
  SlidersHorizontal,
  Calculator,
  Layers,
  Award
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface NavbarProps {
  currentView?: 'overview' | 'services' | 'transformations' | 'book' | 'reviews' | 'pricing' | string;
  onNavigate?: (view: any) => void;
  onOpenBooking?: (serviceId?: string) => void;
  activeSection?: string;
  setActiveSection?: (section: string) => void;
  onOpenMyAppointments?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView = 'overview',
  onNavigate,
  onOpenBooking,
  activeSection = 'overview',
  setActiveSection,
  onOpenMyAppointments,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'services', label: 'Services Gallery', icon: <Layers className="w-4 h-4" /> },
    { id: 'gallery', viewId: 'transformations', label: 'Before & After', icon: <SlidersHorizontal className="w-4 h-4" /> },
    { id: 'pricing', label: 'Pricing & EMI', icon: <Calculator className="w-4 h-4" /> },
    { id: 'reviews', label: 'Patient Reviews', icon: <Award className="w-4 h-4" /> },
    { id: 'about', viewId: 'overview', label: 'Doctor & Safety', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'location', viewId: 'overview', label: 'Location & Hours', icon: <MapPin className="w-4 h-4" /> },
  ];

  const handleNavClick = (itemId: string, viewId?: string) => {
    const targetView = viewId || itemId;
    if (typeof onNavigate === 'function') {
      onNavigate(targetView);
    }
    if (typeof setActiveSection === 'function') {
      setActiveSection(itemId);
    }

    // Attempt smooth scroll to anchor if element exists
    const el = document.getElementById(itemId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }

    setMobileMenuOpen(false);
  };

  const handleBookClick = () => {
    if (typeof onOpenBooking === 'function') {
      onOpenBooking();
    } else if (typeof onNavigate === 'function') {
      onNavigate('book');
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Top micro bar for quick trust & hours */}
      <div className="bg-slate-900 text-slate-300 text-[11px] py-1.5 px-4 hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-teal-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
              {CLINIC_INFO.openingHours}
            </span>
            <span className="text-slate-500">•</span>
            <span className="flex items-center gap-1 text-slate-300">
              <MapPin className="w-3 h-3 text-teal-400" />
              Dashmesh Nagar, New Usmanpura, Chhatrapati Sambhajinagar
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-amber-400 font-bold flex items-center gap-1">
              ★ 5.0 Google Rating (31 Reviews)
            </span>
            <span className="text-slate-600">|</span>
            <a
              href={`tel:${CLINIC_INFO.phone.replace(/\s+/g, '')}`}
              className="text-white hover:text-teal-300 font-bold transition-colors"
            >
              📞 {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <div 
          onClick={() => handleNavClick('overview')}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-10 h-10 bg-teal-700 group-hover:bg-teal-800 rounded-2xl flex items-center justify-center shadow-md transition-colors">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 12c.5 0 1-1 1-3.5a3.5 3.5 0 0 0-7 0c0 2.5.5 3.5 1 3.5h5Z" />
              <path d="M17 12c.5 0 1-1 1-3.5a3.5 3.5 0 0 0-7 0c0 2.5.5 3.5 1 3.5h5Z" />
              <path d="M7 12c-.5 0-1 1-1 3.5a3.5 3.5 0 0 0 7 0c0-2.5-.5-3.5-1-3.5h-5Z" />
              <path d="M17 12c-.5 0-1 1-1 3.5a3.5 3.5 0 0 0 7 0c0-2.5-.5-3.5-1-3.5h-5Z" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-tight text-slate-900 leading-none">
                MANGAL DENTAL
              </span>
              <span className="text-[10px] font-bold bg-teal-100 text-teal-800 px-1.5 py-0.5 rounded">
                5.0 ★
              </span>
            </div>
            <span className="text-[10px] font-semibold text-slate-400 tracking-wider uppercase block mt-0.5">
              Clinic &amp; Implant Center
            </span>
          </div>
        </div>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200/60">
          {navItems.map((item) => {
            const isCurrent = currentView === (item.viewId || item.id) || activeSection === item.id;
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id, item.viewId)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  isCurrent
                    ? 'bg-white text-teal-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Quick CTA Actions */}
        <div className="hidden sm:flex items-center gap-2.5">
          {onOpenMyAppointments && (
            <button
              id="nav-my-appointments-btn"
              onClick={onOpenMyAppointments}
              className="px-3 py-2 rounded-xl text-slate-700 hover:text-teal-800 text-xs font-bold transition-colors hover:bg-slate-100 cursor-pointer"
            >
              My Bookings
            </button>
          )}

          <a
            id="nav-call-btn"
            href={`tel:${CLINIC_INFO.phone.replace(/\s+/g, '')}`}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors flex items-center gap-1.5"
          >
            <Phone className="w-3.5 h-3.5 text-teal-700" />
            <span>Call Now</span>
          </a>

          <button
            id="nav-book-btn"
            onClick={handleBookClick}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-md flex items-center gap-1.5 cursor-pointer ${
              currentView === 'book'
                ? 'bg-slate-900 text-white'
                : 'bg-teal-600 hover:bg-teal-700 text-white shadow-teal-600/20'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Appointment</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 shadow-xl">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isCurrent = currentView === (item.viewId || item.id) || activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id, item.viewId)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold flex items-center gap-3 cursor-pointer ${
                    isCurrent
                      ? 'bg-teal-50 text-teal-900'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={handleBookClick}
              className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-bold text-center flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment Online</span>
            </button>
            {onOpenMyAppointments && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenMyAppointments();
                }}
                className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-sm font-bold text-center cursor-pointer"
              >
                View My Booked Slots
              </button>
            )}
            <a
              href={`tel:${CLINIC_INFO.phone.replace(/\s+/g, '')}`}
              className="w-full py-3 bg-slate-100 text-slate-800 rounded-xl text-sm font-bold text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-teal-700" />
              <span>Call: {CLINIC_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
