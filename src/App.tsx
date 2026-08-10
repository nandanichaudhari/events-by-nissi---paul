import React, { useState, useEffect } from 'react';
import { LoadingExperience } from './components/LoadingExperience';
import { FloatingNavbar } from './components/FloatingNavbar';
import { MobileMenuDrawer } from './components/MobileMenuDrawer';
import { HeroSection } from './components/HeroSection';
import { BrandIntroSection } from './components/BrandIntroSection';
import { WorkShowcaseSection } from './components/WorkShowcaseSection';
import { BrandStorySection } from './components/BrandStorySection';
import { SignatureServicesSection } from './components/SignatureServicesSection';
import { SignatureExperienceSection } from './components/SignatureExperienceSection';
import { WhyUsSection } from './components/WhyUsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ImagineEventSection } from './components/ImagineEventSection';
import { EnquiryAndFaqSection } from './components/EnquiryAndFaqSection';
import { DetailsMatterSection } from './components/DetailsMatterSection';
import { SocialWorldSection } from './components/SocialWorldSection';
import { FinalSignatureCta } from './components/FinalSignatureCta';
import { InquiryModal } from './components/InquiryModal';
import { FooterSection } from './components/FooterSection';
import { BackToTopButton } from './components/BackToTopButton';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [selectedServiceForInquiry, setSelectedServiceForInquiry] = useState<string | undefined>(undefined);
  const [activeSection, setActiveSection] = useState('hero');

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenInquiryWithService = (serviceName?: string) => {
    setSelectedServiceForInquiry(serviceName);
    setIsInquiryOpen(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'services', 'work', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FAF8F4] text-[#29221F] selection:bg-[#C6A46C]/20 selection:text-[#29221F] font-sans-clean antialiased">
      {/* 1. Fast, Elegant <1s Loading Overlay */}
      <LoadingExperience />

      {/* 2. Floating Liquid-Glass Navbar */}
      <FloatingNavbar
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        onOpenInquiry={() => handleOpenInquiryWithService()}
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />

      {/* 3. Mobile Navigation Drawer */}
      <MobileMenuDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onNavigate={scrollToSection}
        onOpenInquiry={() => handleOpenInquiryWithService()}
      />

      {/* Main Content Area */}
      <main className="relative">
        {/* 4. Luxury Editorial Hero Section */}
        <HeroSection
          onExploreWork={() => scrollToSection('work')}
          onDiscoverStory={() => scrollToSection('about')}
          onOpenInquiry={() => handleOpenInquiryWithService()}
        />

        {/* 5. Brand Introduction & Core Pillars */}
        <BrandIntroSection
          onOpenInquiry={() => handleOpenInquiryWithService()}
          onSelectService={() => scrollToSection('services')}
        />

        {/* 6. Selected Work Gallery, Asymmetrical Grid & Editorial Story Modal */}
        <WorkShowcaseSection onOpenInquiry={() => handleOpenInquiryWithService()} />

        {/* 7. PART 3: Brand Story & Founders ("The People Behind The Details") */}
        <BrandStorySection />

        {/* 8. PART 3: Signature Services ("What We Create" - Editorial List & Hover Preview) */}
        <SignatureServicesSection onOpenInquiry={handleOpenInquiryWithService} />

        {/* 9. PART 3: Signature Experience ("The Experience" - 3-Stage Timeline) */}
        <SignatureExperienceSection />

        {/* 10. PART 3: Why Events By Nissi & Paul ("Why It Feels Different" & Brand Quote) */}
        <WhyUsSection />

        {/* 11. PART 4: Testimonials Carousel & Tactile Proof ("The moments speak for themselves") */}
        <TestimonialsSection />

        {/* 12. PART 4: Full-width Cinematic Moment ("Imagine it beautifully") */}
        <ImagineEventSection onOpenInquiry={() => handleOpenInquiryWithService()} />

        {/* 13. PART 4: Final Editorial Enquiry Form, WhatsApp & FAQ Accordion */}
        <EnquiryAndFaqSection />

        {/* 14. "Details Matter" Signature Dark Section & Glass Card */}
        <DetailsMatterSection
          onOpenInquiry={() => handleOpenInquiryWithService()}
          onNavigateWork={() => scrollToSection('work')}
        />

        {/* 15. "From Our World" Editorial Social Moodboard */}
        <SocialWorldSection />

        {/* 16. PART 4: Final Immersive Brand Signature ("Where elegance meets emotion") */}
        <FinalSignatureCta onOpenInquiry={() => handleOpenInquiryWithService()} />
      </main>

      {/* 17. Footer Section */}
      <FooterSection
        onNavigate={scrollToSection}
        onOpenInquiry={() => handleOpenInquiryWithService()}
      />

      {/* 18. Interactive "Let's Create" Inquiry Modal */}
      <InquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        initialService={selectedServiceForInquiry}
      />

      {/* 19. Back To Top Floating Control */}
      <BackToTopButton />
    </div>
  );
}
