import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Menu } from 'lucide-react';

interface NavbarProps {
  onOpenMobileMenu: () => void;
  onOpenInquiry: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const FloatingNavbar: React.FC<NavbarProps> = ({
  onOpenMobileMenu,
  onOpenInquiry,
  activeSection,
  onNavigate,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'Our Work', id: 'work' },
    { name: 'Services', id: 'services' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 md:top-6 left-0 right-0 z-50 flex justify-center px-4 md:px-8 pointer-events-none"
    >
      <div
        className={`pointer-events-auto w-full max-w-6xl transition-all duration-500 ease-out rounded-full border border-[#C6A46C]/25 ${
          isScrolled
            ? 'bg-[#FAF8F4]/85 backdrop-blur-xl shadow-lg shadow-[#29221F]/5 py-2.5 px-6 md:px-8'
            : 'bg-[#FAF8F4]/70 backdrop-blur-md shadow-sm py-3 px-6 md:px-9'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo Mark */}
          <button
            onClick={() => onNavigate('hero')}
            className="group flex flex-col text-left focus:outline-none text-left"
            aria-label="Events By Nissi & Paul - Home"
          >
            <span className="text-[9px] md:text-[10px] tracking-[0.28em] text-[#C6A46C] uppercase font-semibold group-hover:text-[#29221F] transition-colors duration-300">
              EVENTS
            </span>
            <span className="font-serif-editorial text-lg md:text-2xl text-[#29221F] tracking-tight -mt-1 font-normal">
              By Nissi & Paul
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className={`relative py-1 text-xs md:text-sm tracking-widest uppercase transition-colors duration-300 ${
                    isActive ? 'text-[#29221F] font-semibold' : 'text-[#29221F]/70 hover:text-[#29221F]'
                  }`}
                >
                  {link.name}
                  {/* Underline Animation */}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-[#C6A46C] transform origin-center transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right CTA Button & Mobile Trigger */}
          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenInquiry}
              className="group relative inline-flex items-center justify-center px-4 py-2 md:px-5 md:py-2.5 text-xs tracking-wider uppercase bg-[#29221F] text-[#FAF8F4] rounded-full overflow-hidden transition-all duration-300 hover:bg-[#29221F]/90 hover:shadow-md hover:shadow-[#C6A46C]/20"
            >
              <span className="relative z-10 font-medium">Let's Create</span>
              <ArrowUpRight className="relative z-10 ml-1.5 w-3.5 h-3.5 text-[#C6A46C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={onOpenMobileMenu}
              className="md:hidden p-2 text-[#29221F] rounded-full hover:bg-[#E8D8C5]/30 transition-colors focus:outline-none"
              aria-label="Open Mobile Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  );
};
