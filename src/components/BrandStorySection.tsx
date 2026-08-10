import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart } from 'lucide-react';

export const BrandStorySection: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-36 bg-[#FAF8F4] text-[#29221F] border-t border-[#C6A46C]/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-20 md:space-y-28">
        
        {/* 1. TRANSITION FROM PORTFOLIO */}
        <div className="flex flex-col items-center text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-[#C6A46C] font-semibold">
            THE PEOPLE BEHIND THE DETAILS
          </span>
          <h2 className="font-serif-editorial text-3xl sm:text-5xl text-[#29221F] font-normal leading-tight">
            Beautiful celebrations begin with thoughtful details.
          </h2>
          <p className="text-sm md:text-base text-[#29221F]/80 font-light leading-relaxed max-w-xl">
            From the first idea to the final setting, Nissi & Paul bring together styling, storytelling and thoughtful details to create experiences that feel personal, effortless and unforgettable.
          </p>
          <div className="w-12 h-[1px] bg-[#C6A46C] mt-2" />
        </div>

        {/* 2. BRAND STORY — VISUAL FIRST SPLIT EDITORIAL */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Craftsmanship Photography */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] border border-[#C6A46C]/30 shadow-2xl bg-[#E8D8C5]/30">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85"
                alt="Nissi & Paul creative styling process and fine details"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#29221F]/50 via-transparent to-transparent" />
              
              {/* Subtle Overlay Label */}
              <div className="absolute bottom-6 left-6 px-4 py-2 rounded-full bg-[#FAF8F4]/80 backdrop-blur-md border border-[#C6A46C]/30 text-[10px] uppercase tracking-widest text-[#29221F] font-semibold flex items-center space-x-2">
                <Sparkles className="w-3.5 h-3.5 text-[#C6A46C]" />
                <span>CRAFTSMANSHIP IN MOTION</span>
              </div>
            </div>

            {/* Accent Secondary Image Badge */}
            <div className="hidden sm:block absolute -bottom-8 -right-6 w-48 aspect-[3/4] rounded-2xl overflow-hidden border-2 border-[#FAF8F4] shadow-2xl z-10">
              <img
                src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80"
                alt="Tactile floral detail curation"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right: Brand Philosophy & Founders */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 space-y-8 text-left"
          >
            {/* Oversized Quote Mark & Believe Header */}
            <div className="space-y-3 relative">
              <span className="font-serif-editorial text-7xl md:text-8xl text-[#C6A46C]/25 leading-none absolute -top-10 -left-4 pointer-events-none select-none">
                “
              </span>
              <span className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-[#C6A46C] font-semibold block relative z-10">
                WE BELIEVE
              </span>
              <h3 className="font-serif-editorial text-2xl sm:text-4xl text-[#29221F] leading-tight font-normal relative z-10">
                An event should feel as beautiful as it feels meaningful.
              </h3>
            </div>

            <p className="text-sm md:text-base text-[#29221F]/80 font-light leading-relaxed">
              We approach every celebration not simply as a floor plan, but as a sensory experience. Our passion lies in capturing the quiet subtleties—the warm ambient glow of taper candles, the drape of tactile linens, and floral arrangements that feel organic and expressive.
            </p>

            <p className="text-sm text-[#29221F]/70 font-light leading-relaxed">
              By balancing spatial harmony with personalized touchpoints, we ensure that your guests don't just attend a gathering—they step into a living memory.
            </p>

            {/* Refined Founder Introduction Area */}
            <div className="pt-6 border-t border-[#C6A46C]/25 flex items-center space-x-5">
              <div className="w-12 h-12 rounded-full bg-[#E8D8C5] border border-[#C6A46C]/40 flex items-center justify-center font-serif-editorial text-lg text-[#29221F] shrink-0 shadow-sm">
                N&P
              </div>
              <div>
                <h4 className="font-serif-editorial text-xl text-[#29221F] tracking-wide">
                  NISSI & PAUL
                </h4>
                <p className="text-xs text-[#C6A46C] font-medium tracking-wider uppercase">
                  Creators of thoughtfully styled celebrations and unforgettable settings.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
