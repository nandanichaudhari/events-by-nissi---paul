import React from 'react';
import { motion } from 'motion/react';
import { SERVICE_PILLARS } from '../data/portfolioData';
import { ArrowUpRight, Sparkles, Heart, Compass, Package, Utensils } from 'lucide-react';

interface BrandIntroProps {
  onOpenInquiry: () => void;
  onSelectService?: (serviceId: string) => void;
}

export const BrandIntroSection: React.FC<BrandIntroProps> = ({
  onOpenInquiry,
  onSelectService,
}) => {
  const iconMap: Record<string, React.ReactNode> = {
    'tablescape-design': <Utensils className="w-5 h-5 text-[#C6A46C]" />,
    'wedding-planning': <Heart className="w-5 h-5 text-[#C6A46C]" />,
    'curated-hampers': <Package className="w-5 h-5 text-[#C6A46C]" />,
    'private-soirees': <Compass className="w-5 h-5 text-[#C6A46C]" />,
  };

  return (
    <section id="about" className="relative py-20 md:py-32 px-6 md:px-12 bg-[#FAF8F4] text-[#29221F] overflow-hidden">
      {/* Decorative Background Accent Lines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-gradient-to-r from-transparent via-[#C6A46C]/40 to-transparent" />

      <div className="max-w-7xl mx-auto space-y-20 md:space-y-28">
        {/* Brand Statement / Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="inline-flex items-center space-x-2 text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#C6A46C] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE BRAND PHILOSOPHY</span>
            </div>
            <h2 className="font-serif-editorial text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#29221F] leading-[1.08] font-normal">
              Not just event styling. We design living, breathing atmosphere.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-7 space-y-6 text-[#29221F]/80 text-base md:text-lg font-light leading-relaxed"
          >
            <p>
              Founded by Nissi & Paul, our studio was born from a shared obsession with high-fashion aesthetics, sensory tablescapes, and intimate human connection. We believe every gathering deserves to feel like a bespoke work of art.
            </p>
            <p className="text-sm md:text-base text-[#29221F]/70">
              From candlelit dinners in historic French châteaux to sun-drenched Lake Como weddings and artisanal gift curations, our aesthetic is characterized by restraint, tactile luxury, and emotional warmth.
            </p>

            {/* Core Values / Aesthetic Pillars */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-[#C6A46C]/20">
              <div>
                <span className="block text-2xl md:text-3xl font-serif-editorial text-[#C6A46C]">100%</span>
                <span className="text-[11px] uppercase tracking-widest text-[#29221F]/60">Bespoke Curation</span>
              </div>
              <div>
                <span className="block text-2xl md:text-3xl font-serif-editorial text-[#C6A46C]">Tactile</span>
                <span className="text-[11px] uppercase tracking-widest text-[#29221F]/60">Sensory Linens & Florals</span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="block text-2xl md:text-3xl font-serif-editorial text-[#C6A46C]">Global</span>
                <span className="text-[11px] uppercase tracking-widest text-[#29221F]/60">Destination Styling</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 Core Pillars Section */}
        <div id="services" className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#C6A46C]/20 pb-6 space-y-4 md:space-y-0">
            <div>
              <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#C6A46C] font-semibold">
                OUR SPECIALTIES
              </span>
              <h3 className="font-serif-editorial text-3xl md:text-4xl text-[#29221F]">
                Curated Offerings
              </h3>
            </div>
            <p className="text-xs md:text-sm text-[#29221F]/70 max-w-md">
              Explore our four core pillars of luxury design and event orchestration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative bg-[#FAF8F4] rounded-2xl p-6 border border-[#C6A46C]/20 hover:border-[#C6A46C] transition-all duration-300 hover:shadow-xl hover:shadow-[#C6A46C]/10 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-[#E8D8C5]/30 rounded-xl group-hover:bg-[#C6A46C]/15 transition-colors">
                      {iconMap[pillar.id]}
                    </div>
                    <span className="text-xs font-serif-editorial text-[#C6A46C]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h4 className="font-serif-editorial text-2xl text-[#29221F] group-hover:text-[#C6A46C] transition-colors">
                    {pillar.title}
                  </h4>

                  <p className="text-xs text-[#29221F]/70 leading-relaxed">
                    {pillar.description}
                  </p>

                  <ul className="space-y-1.5 pt-2 border-t border-[#C6A46C]/15">
                    {pillar.features.map((feature, fIdx) => (
                      <li key={fIdx} className="text-[11px] text-[#29221F]/80 flex items-center space-x-1.5">
                        <span className="w-1 h-1 rounded-full bg-[#C6A46C]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={onOpenInquiry}
                  className="mt-6 pt-4 border-t border-[#C6A46C]/15 flex items-center justify-between text-xs tracking-wider uppercase text-[#29221F] group-hover:text-[#C6A46C] font-medium transition-colors"
                >
                  <span>Inquire Service</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C6A46C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
