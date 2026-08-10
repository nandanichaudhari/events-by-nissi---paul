import React from 'react';
import { motion } from 'motion/react';
import { WHY_US_POINTS } from '../data/brandData';
import { Sparkles, Utensils, Gift, Flower2, Layers } from 'lucide-react';

export const WhyUsSection: React.FC = () => {
  // Custom thin-line champagne icon mapper
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'table':
        return <Utensils className="w-6 h-6 text-[#C6A46C] stroke-[1.25]" />;
      case 'gift':
        return <Gift className="w-6 h-6 text-[#C6A46C] stroke-[1.25]" />;
      case 'floral':
        return <Flower2 className="w-6 h-6 text-[#C6A46C] stroke-[1.25]" />;
      case 'sparkles':
      default:
        return <Layers className="w-6 h-6 text-[#C6A46C] stroke-[1.25]" />;
    }
  };

  return (
    <section className="py-24 md:py-36 bg-[#FAF8F4] text-[#29221F] border-t border-[#C6A46C]/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-24 md:space-y-32">
        
        {/* 1. WHY IT FEELS DIFFERENT */}
        <div className="space-y-16">
          <div className="flex flex-col items-center text-center space-y-3 max-w-xl mx-auto">
            <span className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-[#C6A46C] font-semibold">
              THE NISSI & PAUL DIFFERENCE
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl text-[#29221F] font-normal">
              Why It Feels Different
            </h2>
            <div className="w-12 h-[1px] bg-[#C6A46C] mt-1" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
            {WHY_US_POINTS.map((point, index) => (
              <motion.div
                key={point.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-[#E8D8C5]/15 border border-[#C6A46C]/20 hover:border-[#C6A46C]/40 hover:bg-[#E8D8C5]/30 transition-all duration-300 text-left space-y-4 group shadow-sm"
              >
                <div className="w-12 h-12 rounded-full bg-[#FAF8F4] border border-[#C6A46C]/30 flex items-center justify-center group-hover:border-[#C6A46C] transition-colors shadow-sm">
                  {renderIcon(point.iconName)}
                </div>

                <h3 className="font-serif-editorial text-2xl text-[#29221F]">
                  {point.title}
                </h3>

                <p className="text-xs text-[#29221F]/75 font-light leading-relaxed">
                  {point.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. BRAND QUOTE & FLOATING LIQUID GLASS FEATURE CARD */}
        <div className="relative py-16 px-8 md:px-16 bg-[#29221F] rounded-3xl border border-[#C6A46C]/30 text-[#FAF8F4] overflow-hidden shadow-2xl">
          {/* Subtle Background Lighting Accent */}
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#C6A46C]/10 blur-2xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Left: Large Serif Emotional Statement */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <span className="font-serif-editorial text-6xl text-[#C6A46C]/30 leading-none block -mb-4">
                “
              </span>
              <h3 className="font-serif-editorial text-3xl sm:text-5xl md:text-6xl text-[#FAF8F4] leading-[1.12] font-normal">
                The details may be small, but the feeling they create can last forever.
              </h3>
              <div className="flex items-center space-x-3 text-xs text-[#C6A46C] uppercase tracking-widest font-medium">
                <Sparkles className="w-4 h-4" />
                <span>EVENTS BY NISSI & PAUL</span>
              </div>
            </div>

            {/* Right: Floating Liquid Glass Feature Card */}
            <div className="lg:col-span-5 relative">
              <div className="glass-card p-8 rounded-3xl border border-[#C6A46C]/40 text-[#FAF8F4] space-y-4 shadow-2xl backdrop-blur-2xl text-left">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A46C] font-semibold block">
                  CURATED WITH INTENTION
                </span>
                <p className="text-sm md:text-base text-[#E8D8C5] leading-relaxed font-light">
                  Every celebration deserves details that feel considered, personal and beautifully yours.
                </p>
                <div className="pt-2 border-t border-[#C6A46C]/20 flex items-center justify-between text-xs text-[#C6A46C]">
                  <span>Bespoke Event Architecture</span>
                  <span>Est. 2025</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
