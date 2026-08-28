import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  CheckCircle2, 
  AlertCircle, 
  FileText, 
  MessageSquare, 
  ChevronRight, 
  Sparkles, 
  ShieldCheck, 
  Share2,
  CalendarCheck,
  Stethoscope,
  X
} from 'lucide-react';
import { DENTAL_SERVICES, CLINIC_INFO } from '../data/clinicData';

interface AppointmentSchedulerProps {
  isOpen?: boolean;
  onClose?: () => void;
  initialServiceId?: string;
  initialDate?: string;
  initialTime?: string;
  initialPatientName?: string;
  onSuccessBooking?: () => void;
}

interface BookingRecord {
  id: string;
  referenceCode: string;
  serviceName: string;
  serviceId: string;
  date: string;
  timeSlot: string;
  patientName: string;
  phone: string;
  email: string;
  symptoms: string[];
  notes: string;
  reminderType: 'whatsapp' | 'call' | 'sms';
  isFirstVisit: boolean;
  createdAt: string;
}

export const AppointmentScheduler: React.FC<AppointmentSchedulerProps> = ({
  isOpen,
  onClose,
  initialServiceId,
  initialDate,
  initialTime,
  initialPatientName,
  onSuccessBooking,
}) => {
  // Form State
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    initialServiceId || DENTAL_SERVICES[0].id
  );
  const [selectedDate, setSelectedDate] = useState<string>(initialDate || '');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>(initialTime || '');
  const [patientName, setPatientName] = useState<string>(initialPatientName || '');
  const [patientPhone, setPatientPhone] = useState<string>('');
  const [patientEmail, setPatientEmail] = useState<string>('');
  const [isFirstVisit, setIsFirstVisit] = useState<boolean>(true);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [additionalNotes, setAdditionalNotes] = useState<string>('');
  const [reminderType, setReminderType] = useState<'whatsapp' | 'call' | 'sms'>('whatsapp');
  
  // Submission & Confirmation state
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);
  const [bookedAppointmentsHistory, setBookedAppointmentsHistory] = useState<BookingRecord[]>([]);

  // Sync with prop changes
  useEffect(() => {
    if (initialServiceId) {
      setSelectedServiceId(initialServiceId);
    }
  }, [initialServiceId]);

  useEffect(() => {
    if (initialDate) {
      setSelectedDate(initialDate);
    }
  }, [initialDate]);

  useEffect(() => {
    if (initialTime) {
      setSelectedTimeSlot(initialTime);
    }
  }, [initialTime]);

  useEffect(() => {
    if (initialPatientName) {
      setPatientName(initialPatientName);
    }
  }, [initialPatientName]);

  // Load existing bookings from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('mangal_dental_appointments');
      if (saved) {
        setBookedAppointmentsHistory(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  // Generate next 10 days for easy picking
  const availableDates = Array.from({ length: 10 }).map((_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() + idx);
    const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
    const monthName = d.toLocaleDateString('en-US', { month: 'short' });
    const dayNum = d.getDate();
    const isoDate = d.toISOString().split('T')[0];
    const isSunday = d.getDay() === 0;
    return {
      isoDate,
      label: `${dayName}, ${monthName} ${dayNum}`,
      shortDay: dayName,
      dayNum,
      isSunday,
    };
  });

  // Default to today if not selected
  useEffect(() => {
    if (!selectedDate && availableDates.length > 0) {
      setSelectedDate(availableDates[0].isoDate);
    }
  }, [availableDates, selectedDate]);

  const morningSlots = ['10:00 AM', '10:30 AM', '11:15 AM', '12:00 PM', '12:45 PM'];
  const eveningSlots = ['05:00 PM', '05:45 PM', '06:30 PM', '07:15 PM', '08:00 PM'];
  const lateNightSlots = ['08:45 PM', '09:30 PM', '10:00 PM']; // Mangal Dental closes at 10:30 PM

  const commonSymptoms = [
    'Acute Toothache',
    'Severe Sensitivity (Cold/Hot)',
    'Broken or Chipped Tooth',
    'Bleeding Gums',
    'Teeth Discoloration',
    'Loose Tooth / Missing Tooth',
    'Swollen Cheeks or Gums',
    'Routine 6-Month Checkup',
  ];

  const handleToggleSymptom = (sym: string) => {
    if (selectedSymptoms.includes(sym)) {
      setSelectedSymptoms(selectedSymptoms.filter((s) => s !== sym));
    } else {
      setSelectedSymptoms([...selectedSymptoms, sym]);
    }
  };

  const selectedServiceObj = DENTAL_SERVICES.find((s) => s.id === selectedServiceId) || DENTAL_SERVICES[0];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) {
      alert('Please enter your full name');
      return;
    }
    if (!patientPhone.trim() || patientPhone.length < 10) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }
    if (!selectedTimeSlot) {
      alert('Please select a convenient time slot');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const refCode = 'MD-' + Math.floor(100000 + Math.random() * 900000);
      const newBooking: BookingRecord = {
        id: 'bk_' + Date.now(),
        referenceCode: refCode,
        serviceName: selectedServiceObj.title,
        serviceId: selectedServiceObj.id,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        patientName: patientName.trim(),
        phone: patientPhone.trim(),
        email: patientEmail.trim(),
        symptoms: selectedSymptoms,
        notes: additionalNotes.trim(),
        reminderType,
        isFirstVisit,
        createdAt: new Date().toISOString(),
      };

      const updated = [newBooking, ...bookedAppointmentsHistory];
      setBookedAppointmentsHistory(updated);
      try {
        localStorage.setItem('mangal_dental_appointments', JSON.stringify(updated));
      } catch {
        // ignore
      }

      setConfirmedBooking(newBooking);
      setIsSubmitting(false);
      if (onSuccessBooking) onSuccessBooking();
    }, 600);
  };

  const createWhatsAppLink = (booking: BookingRecord) => {
    const text = encodeURIComponent(
      `Hello Dr. Deepak / Mangal Dental,\n\nI have booked an appointment online:\n• Patient: ${booking.patientName}\n• Ref Code: ${booking.referenceCode}\n• Treatment: ${booking.serviceName}\n• Date: ${booking.date}\n• Time: ${booking.timeSlot}\n• Contact: ${booking.phone}\n\nPlease confirm my slot. Thank you!`
    );
    return `https://wa.me/${CLINIC_INFO.whatsapp}?text=${text}`;
  };

  if (isOpen === false) {
    return null;
  }

  const content = (
    <div className={`w-full max-w-7xl mx-auto space-y-8 ${isOpen ? 'bg-white p-6 sm:p-8 rounded-3xl shadow-2xl border border-slate-200 my-8' : 'pb-12'}`}>
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 relative">
        {isOpen && onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
            aria-label="Close scheduler"
          >
            <X className="w-5 h-5" />
          </button>
        )}
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-700 border border-teal-200">
            <Sparkles className="w-3.5 h-3.5" />
            Online Doctor Appointment
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            Schedule Your Visit at Mangal Dental
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-2xl">
            Consult Dr. Deepak in Dashmesh Nagar, New Usmanpura. Flexible morning, evening &amp; late night slots available until <strong>10:30 PM</strong>.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 bg-teal-600 text-white rounded-xl flex items-center justify-center font-bold text-xl shadow-md">
            5.0
          </div>
          <div>
            <div className="text-xs font-bold text-slate-800">5.0 Star Rated Care</div>
            <div className="text-[11px] text-slate-500">31+ Verified Google Reviews</div>
            <div className="text-[11px] text-teal-600 font-semibold mt-0.5">Painless Guarantee</div>
          </div>
        </div>
      </div>

      {/* Confirmation Card if Just Booked */}
      {confirmedBooking && (
        <div id="booking-confirmation-banner" className="bg-gradient-to-br from-teal-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white border border-teal-700 shadow-xl space-y-6 animate-in fade-in duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-teal-800 pb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-400/40 text-teal-300 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-teal-300">
                  Appointment Confirmed!
                </span>
                <h3 className="text-xl sm:text-2xl font-bold">
                  Reference: #{confirmedBooking.referenceCode}
                </h3>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-400">Doctor In-Charge</div>
              <div className="text-sm font-bold text-teal-200">Dr. Deepak (M.D.S)</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
              <div className="text-xs text-slate-400">Treatment Requested</div>
              <div className="text-sm font-bold text-white mt-1">{confirmedBooking.serviceName}</div>
            </div>
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
              <div className="text-xs text-slate-400">Date &amp; Time</div>
              <div className="text-sm font-bold text-white mt-1">
                {confirmedBooking.date} at {confirmedBooking.timeSlot}
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
              <div className="text-xs text-slate-400">Patient Name</div>
              <div className="text-sm font-bold text-white mt-1">{confirmedBooking.patientName}</div>
            </div>
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
              <div className="text-xs text-slate-400">Clinic Location</div>
              <div className="text-xs font-semibold text-teal-200 mt-1">
                Dashmesh Nagar, New Usmanpura
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="text-xs text-slate-300 max-w-md">
              A copy of your booking has been registered. You can directly notify the clinic desk on WhatsApp for instant confirmation.
            </p>
            <div className="flex items-center gap-3">
              <a
                id="whatsapp-confirm-btn"
                href={createWhatsAppLink(confirmedBooking)}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-lg transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Confirm on WhatsApp</span>
              </a>
              <button
                onClick={() => setConfirmedBooking(null)}
                className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-xl transition-colors"
              >
                Book Another Slot
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Booking Interface */}
      <form onSubmit={handleFormSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Treatment & Date/Time Selection (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Select Dental Service */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-teal-600 text-white text-xs flex items-center justify-center">1</span>
                <span>Select Dental Treatment</span>
              </h3>
              <span className="text-xs font-semibold text-teal-600">
                {selectedServiceObj.priceGuide}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {DENTAL_SERVICES.map((serv) => (
                <button
                  type="button"
                  key={serv.id}
                  id={`slot-service-${serv.id}`}
                  onClick={() => setSelectedServiceId(serv.id)}
                  className={`p-3.5 rounded-2xl text-left border transition-all flex flex-col justify-between ${
                    selectedServiceId === serv.id
                      ? 'bg-teal-50/80 border-teal-600 shadow-sm ring-2 ring-teal-600/20'
                      : 'bg-slate-50/70 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-slate-800 leading-snug">{serv.title}</span>
                    {selectedServiceId === serv.id && (
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-2 flex items-center justify-between">
                    <span>{serv.duration}</span>
                    <span className="font-semibold text-teal-700">{serv.priceGuide}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Pick Date */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-teal-600 text-white text-xs flex items-center justify-center">2</span>
              <span>Choose Preferred Date</span>
            </h3>

            <div className="grid grid-cols-5 gap-2">
              {availableDates.slice(0, 10).map((d) => (
                <button
                  type="button"
                  key={d.isoDate}
                  id={`date-btn-${d.isoDate}`}
                  onClick={() => setSelectedDate(d.isoDate)}
                  className={`p-2.5 sm:p-3 rounded-2xl border text-center transition-all ${
                    selectedDate === d.isoDate
                      ? 'bg-teal-700 text-white border-teal-700 shadow-md font-bold'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-[10px] uppercase font-semibold opacity-80">{d.shortDay}</div>
                  <div className="text-base sm:text-lg font-extrabold my-0.5">{d.dayNum}</div>
                  {d.isSunday && (
                    <div className="text-[9px] text-amber-500 font-bold uppercase">Sun Spcl</div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Pick Time Slot */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-teal-600 text-white text-xs flex items-center justify-center">3</span>
              <span>Select Time Slot</span>
            </h3>

            {/* Morning */}
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Morning Sessions (09:30 AM - 01:30 PM)
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {morningSlots.map((slot) => (
                  <button
                    type="button"
                    key={slot}
                    onClick={() => setSelectedTimeSlot(slot)}
                    className={`py-2 px-1 text-xs font-bold rounded-xl border transition-all ${
                      selectedTimeSlot === slot
                        ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-teal-50 hover:border-teal-300'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Evening */}
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Evening Sessions (05:00 PM - 08:00 PM)
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {eveningSlots.map((slot) => (
                  <button
                    type="button"
                    key={slot}
                    onClick={() => setSelectedTimeSlot(slot)}
                    className={`py-2 px-1 text-xs font-bold rounded-xl border transition-all ${
                      selectedTimeSlot === slot
                        ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-teal-50 hover:border-teal-300'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Late Evening Exclusive */}
            <div className="space-y-2 bg-teal-50/60 p-3.5 rounded-2xl border border-teal-100">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-teal-900">
                <span>Late Evening Slots (Open till 10:30 PM)</span>
                <span className="text-[10px] bg-teal-200/70 text-teal-800 px-2 py-0.5 rounded-full">
                  After-Office Friendly
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1">
                {lateNightSlots.map((slot) => (
                  <button
                    type="button"
                    key={slot}
                    onClick={() => setSelectedTimeSlot(slot)}
                    className={`py-2 px-1 text-xs font-bold rounded-xl border transition-all ${
                      selectedTimeSlot === slot
                        ? 'bg-teal-800 text-white border-teal-800 shadow-sm'
                        : 'bg-white border-teal-200 text-teal-900 hover:bg-teal-100'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Patient Details & Submission (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-teal-600 text-white text-xs flex items-center justify-center">4</span>
              <span>Patient Information</span>
            </h3>

            {/* Patient Name */}
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="patient-name-input"
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-600 focus:bg-white"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                WhatsApp / Mobile Number *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="patient-phone-input"
                  type="tel"
                  required
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-600 focus:bg-white"
                />
              </div>
            </div>

            {/* Email (Optional) */}
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                Email Address (Optional)
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="patient-email-input"
                  type="email"
                  value={patientEmail}
                  onChange={(e) => setPatientEmail(e.target.value)}
                  placeholder="for appointment calendar invite"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-teal-600 focus:bg-white"
                />
              </div>
            </div>

            {/* First Visit Toggle */}
            <div className="pt-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                Have you visited Mangal Dental before?
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setIsFirstVisit(true)}
                  className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all ${
                    isFirstVisit
                      ? 'bg-teal-50 border-teal-600 text-teal-900 font-bold'
                      : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                >
                  Yes, First Visit
                </button>
                <button
                  type="button"
                  onClick={() => setIsFirstVisit(false)}
                  className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all ${
                    !isFirstVisit
                      ? 'bg-teal-50 border-teal-600 text-teal-900 font-bold'
                      : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                >
                  Existing Patient
                </button>
              </div>
            </div>

            {/* Common Symptoms Checklist */}
            <div className="pt-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                Current Symptoms or Concerns (Select all that apply)
              </label>
              <div className="flex flex-wrap gap-1.5">
                {commonSymptoms.map((sym) => (
                  <button
                    type="button"
                    key={sym}
                    onClick={() => handleToggleSymptom(sym)}
                    className={`px-3 py-1.5 rounded-xl text-xs transition-all ${
                      selectedSymptoms.includes(sym)
                        ? 'bg-teal-700 text-white font-bold shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {sym}
                  </button>
                ))}
              </div>
            </div>

            {/* Preferred Reminder */}
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                Preferred Confirmation Channel
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'whatsapp', label: 'WhatsApp' },
                  { id: 'call', label: 'Phone Call' },
                  { id: 'sms', label: 'SMS Text' },
                ].map((rem) => (
                  <button
                    type="button"
                    key={rem.id}
                    onClick={() => setReminderType(rem.id as any)}
                    className={`py-2 text-xs font-bold rounded-xl border ${
                      reminderType === rem.id
                        ? 'bg-teal-600 text-white border-teal-600'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    {rem.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Summary Review Card */}
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl space-y-2 text-xs">
              <div className="font-bold text-slate-800 border-b border-slate-200 pb-2 flex items-center justify-between">
                <span>Appointment Summary</span>
                <span className="text-teal-700 font-bold">{selectedTimeSlot || 'Select slot'}</span>
              </div>
              <div className="text-slate-600 flex justify-between">
                <span>Selected Treatment:</span>
                <span className="font-semibold text-slate-800">{selectedServiceObj.title}</span>
              </div>
              <div className="text-slate-600 flex justify-between">
                <span>Doctor In-Charge:</span>
                <span className="font-semibold text-slate-800">Dr. Deepak</span>
              </div>
              <div className="text-slate-600 flex justify-between">
                <span>Date:</span>
                <span className="font-semibold text-slate-800">{selectedDate || 'Choose date'}</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              id="confirm-appointment-submit"
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white py-4 rounded-2xl font-extrabold text-sm shadow-lg shadow-teal-600/30 transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Reserving Slot...</span>
                </div>
              ) : (
                <>
                  <CalendarCheck className="w-5 h-5" />
                  <span>Confirm Appointment Reservation</span>
                </>
              )}
            </button>

            <div className="text-center text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-teal-600" />
              <span>Zero cancellation fee • Pay directly at clinic</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );

  if (isOpen) {
    return (
      <div 
        className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm overflow-y-auto p-4 sm:p-6 flex items-start justify-center animate-in fade-in duration-200"
        onClick={(e) => {
          if (e.target === e.currentTarget && onClose) {
            onClose();
          }
        }}
      >
        <div className="w-full max-w-6xl">
          {content}
        </div>
      </div>
    );
  }

  return content;
};
