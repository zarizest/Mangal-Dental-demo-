import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { BentoHero } from './components/BentoHero';
import { ServicesGallery } from './components/ServicesGallery';
import { SmileGallery } from './components/SmileGallery';
import { CostEstimator } from './components/CostEstimator';
import { TestimonialsSection } from './components/TestimonialsSection';
import { DoctorProfile } from './components/DoctorProfile';
import { LocationContactSection } from './components/LocationContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { AppointmentScheduler } from './components/AppointmentScheduler';
import { MyAppointmentsModal } from './components/MyAppointmentsModal';
import { CLINIC_INFO } from './data/dentalData';
import { Phone, MessageCircle, Calendar, Sparkles, UserCheck } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [myAppointmentsOpen, setMyAppointmentsOpen] = useState<boolean>(false);
  
  // Pre-selected parameters for booking modal
  const [preselectedServiceId, setPreselectedServiceId] = useState<string>('root-canal');
  const [preselectedDate, setPreselectedDate] = useState<string>('');
  const [preselectedTime, setPreselectedTime] = useState<string>('');
  const [preselectedPatientName, setPreselectedPatientName] = useState<string>('');

  const handleOpenBooking = (
    serviceId?: string,
    preferredDate?: string,
    preferredTime?: string,
    patientName?: string
  ) => {
    if (serviceId) setPreselectedServiceId(serviceId);
    if (preferredDate) setPreselectedDate(preferredDate);
    if (preferredTime) setPreselectedTime(preferredTime);
    if (patientName) setPreselectedPatientName(patientName);
    setBookingModalOpen(true);
  };

  const handleNavigate = (viewOrSection: string) => {
    setActiveSection(viewOrSection);
    if (viewOrSection === 'book') {
      handleOpenBooking();
      return;
    }

    const targetId = viewOrSection === 'transformations' ? 'gallery' : viewOrSection;
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleServiceSelectFromHero = (serviceId: string, serviceTitle?: string) => {
    setPreselectedServiceId(serviceId);
    // Smooth scroll to services or open direct booking
    const servicesSection = document.querySelector('#services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookFromEstimator = (treatmentName: string) => {
    handleOpenBooking('root-canal');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-teal-600 selection:text-white">
      
      {/* Navigation Bar */}
      <Navbar
        currentView={activeSection}
        onNavigate={handleNavigate}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onOpenBooking={() => handleOpenBooking()}
        onOpenMyAppointments={() => setMyAppointmentsOpen(true)}
      />

      {/* Main Content Areas */}
      <main className="flex-1 pb-16 space-y-6">
        
        {/* Bento Grid Hero Area */}
        <section id="overview">
          <BentoHero
            onNavigateToView={handleNavigate}
            onSelectServiceForBooking={handleServiceSelectFromHero}
            onOpenBooking={handleOpenBooking}
            onSelectService={handleServiceSelectFromHero}
          />
        </section>

        {/* Dental Services Gallery */}
        <ServicesGallery
          onBookService={(serviceId) => handleOpenBooking(serviceId)}
          onSelectServiceForBooking={handleServiceSelectFromHero}
          onNavigateToView={handleNavigate}
          selectedServiceId={preselectedServiceId}
        />

        {/* Smile Transformation Gallery */}
        <SmileGallery
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Treatment Cost & 0% EMI Estimator */}
        <CostEstimator
          onBookTreatment={handleBookFromEstimator}
          onOpenBooking={handleOpenBooking}
        />

        {/* Patient Testimonials & Google 5-Star Reviews */}
        <TestimonialsSection />

        {/* Doctor Deepak Profile & 4-Step Sterilization */}
        <DoctorProfile
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Clinic Location & Hours (Dashmesh Nagar Usmanpura) */}
        <LocationContactSection
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Frequently Asked Questions */}
        <FaqSection />

      </main>

      {/* Footer */}
      <Footer
        onOpenBooking={() => handleOpenBooking()}
        onOpenMyAppointments={() => setMyAppointmentsOpen(true)}
      />

      {/* Interactive Appointment Scheduler Modal */}
      <AppointmentScheduler
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialServiceId={preselectedServiceId}
        initialDate={preselectedDate}
        initialTime={preselectedTime}
        initialPatientName={preselectedPatientName}
      />

      {/* Patient Appointments Management Modal */}
      <MyAppointmentsModal
        isOpen={myAppointmentsOpen}
        onClose={() => setMyAppointmentsOpen(false)}
        onBookNew={() => handleOpenBooking()}
      />

      {/* Mobile Floating Action Dock (Bento Floating Bar) */}
      <div className="md:hidden fixed bottom-3 left-3 right-3 z-40 bg-slate-900/95 backdrop-blur-md p-2 rounded-2xl border border-slate-800 shadow-xl flex items-center justify-between gap-2">
        <a
          href={`tel:${CLINIC_INFO.phone}`}
          className="flex-1 bg-slate-800 text-white p-2.5 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 border border-slate-700 active:scale-95 transition-all"
        >
          <Phone className="w-3.5 h-3.5 text-teal-400" />
          <span>Call</span>
        </a>

        <a
          href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-emerald-600 text-white p-2.5 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-all"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>

        <button
          onClick={() => handleOpenBooking()}
          className="flex-2 bg-teal-600 hover:bg-teal-500 text-white p-2.5 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Book Slot</span>
        </button>
      </div>

    </div>
  );
}
