import {useCallback, useEffect, useState} from 'react';
import {MotionConfig} from 'framer-motion';
import {AboutSection} from './components/AboutSection';
import {AppointmentSection} from './components/AppointmentSection';
import {ContactSection} from './components/ContactSection';
import {DoctorSection} from './components/DoctorSection';
import {FinalCtaSection} from './components/FinalCtaSection';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ReviewsSection} from './components/ReviewsSection';
import {ServicesSection} from './components/ServicesSection';
import {TrustStrip} from './components/TrustStrip';
import {WhatsAppFloat} from './components/WhatsAppFloat';
import {WhyChooseSection} from './components/WhyChooseSection';
import {DENTAL_SERVICES} from './data/clinicData';

const TRACKED_SECTION_IDS = [
  'home',
  'about',
  'doctor',
  'services',
  'why-choose-us',
  'gallery',
  'appointment',
  'reviews',
  'contact',
] as const;

export default function App() {
  const [activeNavSection, setActiveNavSection] = useState<string>('home');
  const [preselectedService, setPreselectedService] = useState<string>(
    DENTAL_SERVICES[0].title,
  );

  const navigateToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
    if (sectionId === 'doctor') {
      setActiveNavSection('about');
    } else if (
      sectionId === 'home' ||
      sectionId === 'about' ||
      sectionId === 'services' ||
      sectionId === 'why-choose-us' ||
      sectionId === 'reviews' ||
      sectionId === 'contact'
    ) {
      setActiveNavSection(sectionId);
    }
  }, []);

  const handleSelectServiceForBooking = useCallback(
    (serviceTitle: string) => {
      setPreselectedService(serviceTitle);
      navigateToSection('appointment');
    },
    [navigateToSection],
  );

  useEffect(() => {
    const elements = TRACKED_SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length === 0) return;
        const id = visible[0].target.id;

        if (id === 'doctor') {
          setActiveNavSection('about');
        } else if (id === 'gallery') {
          setActiveNavSection('why-choose-us');
        } else if (id === 'appointment') {
          setActiveNavSection('contact');
        } else {
          setActiveNavSection(id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#20343D] flex flex-col">
        <Header
          activeSection={activeNavSection}
          onNavigate={navigateToSection}
        />

        <main className="flex-1">
          <HeroSection onNavigate={navigateToSection} />
          <TrustStrip />
          <AboutSection onNavigate={navigateToSection} />
          <DoctorSection onNavigate={navigateToSection} />
          <ServicesSection
            onSelectServiceForBooking={handleSelectServiceForBooking}
          />
          <WhyChooseSection />
          <GallerySection />
          <AppointmentSection preselectedService={preselectedService} />
          <ReviewsSection />
          <ContactSection />
          <FinalCtaSection onNavigate={navigateToSection} />
        </main>

        <Footer onNavigate={navigateToSection} />
        <WhatsAppFloat />
      </div>
    </MotionConfig>
  );
}
