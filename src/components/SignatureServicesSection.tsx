import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SIGNATURE_SERVICES_DATA, ServiceDetailItem } from '../data/brandData';
import { ArrowRight, ChevronDown, Sparkles, CheckCircle2 } from 'lucide-react';

interface SignatureServicesProps {
  onOpenInquiry: (serviceName?: string) => void;
}

export const SignatureServicesSection: React.FC<SignatureServicesProps> = ({ onOpenInquiry }) => {
  const [hoveredService, setHoveredService] = useState<ServiceDetailItem | null>(SIGNATURE_SERVICES_DATA[0]);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="services" className="py-24 md:py-36 bg-[#FAF8F4] text-[#29221F] border-t border-[#C6A46C]/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16 md:space-y-24">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-[#C6A46C] font-semibold">
            WHAT WE CREATE
          </span>
          <h2 className="font-serif-editorial text-3xl sm:text-5xl text-[#29221F] font-normal leading-tight">
            From the setting to the smallest detail.
          </h2>
          <p className="text-sm md:text-base text-[#29221F]/75 font-light leading-relaxed">
            Discover our tailored design disciplines, created for Hosts who value beauty, atmosphere, and thoughtful execution.
          </p>
          <div className="w-12 h-[1px] bg-[#C6A46C] mt-2" />
        </div>

        {/* Editorial Split Layout: Interactive List Left + Floating Dynamic Preview Image Right (Desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left: Editorial Rows List */}
          <div className="lg:col-span-7 space-y-3">
            {SIGNATURE_SERVICES_DATA.map((service) => {
              const isHovered = hoveredService?.id === service.id;
              const isExpanded = expandedId === service.id;

              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setHoveredService(service)}
                  className={`group transition-all duration-300 rounded-2xl border ${
                    isExpanded ? 'bg-[#E8D8C5]/30 border-[#C6A46C]/40 shadow-md' : 'bg-transparent border-[#C6A46C]/20 hover:border-[#C6A46C]/40 hover:bg-[#E8D8C5]/20'
                  }`}
                >
                  {/* Row Main Trigger Bar */}
                  <div
                    onClick={() => toggleExpand(service.id)}
                    className="p-6 md:p-8 cursor-pointer flex items-center justify-between gap-4 select-none"
                  >
                    <div className="flex items-center space-x-4 md:space-x-6">
                      <span className="font-serif-editorial text-lg md:text-xl text-[#C6A46C] font-medium shrink-0">
                        {service.number}
                      </span>

                      {/* Animated Gold Accent Line on Hover */}
                      <span
                        className={`hidden md:block h-[1.5px] bg-[#C6A46C] transition-all duration-300 ${
                          isHovered ? 'w-8 opacity-100' : 'w-0 opacity-0'
                        }`}
                      />

                      <div className={`transition-transform duration-300 ${isHovered ? 'md:translate-x-2' : ''}`}>
                        <h3 className="font-serif-editorial text-xl sm:text-2xl md:text-3xl text-[#29221F] group-hover:text-[#C6A46C] transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-xs text-[#29221F]/70 font-light mt-1 max-w-md line-clamp-1">
                          {service.oneLiner}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 shrink-0">
                      <span className="hidden sm:inline-block text-[10px] uppercase tracking-widest text-[#29221F]/50 group-hover:text-[#29221F]">
                        {isExpanded ? 'Less' : 'Explore'}
                      </span>
                      <div className={`p-2 rounded-full bg-[#29221F]/5 group-hover:bg-[#29221F] group-hover:text-[#FAF8F4] transition-all duration-300 ${
                        isExpanded ? 'rotate-180 bg-[#29221F] text-[#FAF8F4]' : ''
                      }`}>
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Mobile Preview Image & Expanded Details Drawer */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden border-t border-[#C6A46C]/20 px-6 pb-8 pt-4 md:px-8 space-y-6 text-left"
                      >
                        {/* Mobile Image (Visible on smaller screens) */}
                        <div className="block lg:hidden rounded-xl overflow-hidden aspect-[16/9] border border-[#C6A46C]/30 shadow-md">
                          <img
                            src={service.previewImage}
                            alt={service.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <p className="text-sm text-[#29221F]/85 font-light leading-relaxed">
                          {service.fullDescription}
                        </p>

                        <div className="space-y-3">
                          <span className="text-[10px] uppercase tracking-[0.25em] text-[#C6A46C] font-semibold block">
                            KEY DELIVERABLES
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {service.features.map((feature, fIdx) => (
                              <div key={fIdx} className="flex items-center space-x-2 text-xs text-[#29221F]/80">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#C6A46C] shrink-0" />
                                <span>{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2">
                          <button
                            onClick={() => onOpenInquiry(service.title)}
                            className="inline-flex items-center space-x-2 px-6 py-2.5 bg-[#29221F] text-[#FAF8F4] rounded-full text-xs uppercase tracking-widest font-medium hover:bg-[#29221F]/90 transition-all shadow-md group/btn"
                          >
                            <span>Inquire Service</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#C6A46C] group-hover/btn:translate-x-1 transition-transform" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: Dynamic High-Res Editorial Service Preview Image (Desktop Sticky) */}
          <div className="hidden lg:block lg:col-span-5 sticky top-32">
            <AnimatePresence mode="wait">
              {hoveredService && (
                <motion.div
                  key={hoveredService.id}
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-3xl overflow-hidden aspect-[3/4] border border-[#C6A46C]/30 shadow-2xl relative bg-[#29221F] group"
                >
                  <img
                    src={hoveredService.previewImage}
                    alt={hoveredService.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#29221F]/80 via-transparent to-transparent" />

                  {/* Floating Information Glass Overlay */}
                  <div className="absolute bottom-6 left-6 right-6 p-6 glass-card rounded-2xl border border-[#C6A46C]/30 text-[#FAF8F4] space-y-2 backdrop-blur-xl">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-[#C6A46C]">
                      <span>SERVICE {hoveredService.number}</span>
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                    <h4 className="font-serif-editorial text-2xl text-[#FAF8F4]">
                      {hoveredService.title}
                    </h4>
                    <p className="text-xs text-[#E8D8C5]/90 font-light leading-relaxed line-clamp-2">
                      {hoveredService.oneLiner}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
