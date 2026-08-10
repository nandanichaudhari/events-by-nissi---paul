import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, ChevronDown, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onExploreWork: () => void;
  onDiscoverStory: () => void;
  onOpenInquiry: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  onDiscoverStory,
  onOpenInquiry,
}) => {
  const { scrollY } = useScroll();
  
  // Subtle parallax scaling from 1.00 -> 1.04 GPU optimized
  const imageScale = useTransform(scrollY, [0, 800], [1.0, 1.05]);
  const imageOpacity = useTransform(scrollY, [0, 600], [1, 0.88]);
  const textY = useTransform(scrollY, [0, 500], [0, -40]);

  // High-fashion luxury wedding & tablescape image
  const heroImageUrl = 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=90';

  return (
    <section id="hero" className="relative min-h-[90vh] md:min-h-[95vh] w-full flex flex-col justify-between pt-24 md:pt-28 pb-8 px-4 md:px-12 overflow-hidden bg-[#FAF8F4]">
      {/* Background Image Container with Parallax & Soft Overlay */}
      <div className="absolute inset-x-3 md:inset-x-8 top-20 md:top-24 bottom-4 md:bottom-6 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl shadow-[#29221F]/10 border border-[#C6A46C]/20 z-0">
        <motion.div
          style={{ scale: imageScale, opacity: imageOpacity }}
          className="w-full h-full relative"
        >
          <img
            src={heroImageUrl}
            alt="Events By Nissi & Paul - Luxury Wedding Tablescape"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center transition-opacity duration-1000"
          />
          {/* Subtle Warm Cinematic Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#29221F]/80 via-[#29221F]/35 to-[#29221F]/20" />
          <div className="absolute inset-0 bg-[#C6A46C]/10 mix-blend-overlay" />
        </motion.div>

        {/* Floating Glass Editorial Badge (Top Right) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="hidden sm:flex absolute top-6 right-6 md:top-8 md:right-8 glass-card px-4 py-2.5 rounded-xl text-[#FAF8F4] items-center space-x-3 border border-[#C6A46C]/30 shadow-lg z-10"
        >
          <div className="w-2 h-2 rounded-full bg-[#C6A46C] animate-pulse" />
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-[0.25em] text-[#E8D8C5] font-semibold">
              EST. / BOUTIQUE STUDIO
            </span>
            <span className="text-xs font-serif-editorial text-[#FAF8F4] tracking-wide">
              01 / 05 • Curated Moments
            </span>
          </div>
        </motion.div>

        {/* Floating Glass Badge (Bottom Right) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="hidden lg:flex absolute bottom-8 right-8 glass-card p-4 rounded-xl max-w-xs text-[#FAF8F4] border border-[#C6A46C]/25 shadow-xl z-10"
        >
          <div className="flex items-start space-x-3">
            <Sparkles className="w-4 h-4 text-[#C6A46C] shrink-0 mt-0.5" />
            <p className="text-xs text-[#E8D8C5] leading-relaxed font-light">
              "We craft bespoke tablescapes and wedding environments where every detail feels like living poetry."
            </p>
          </div>
        </motion.div>
      </div>

      {/* Main Hero Content Container */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 my-auto max-w-4xl mx-auto md:mx-12 px-4 md:px-8 text-left text-[#FAF8F4]"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4 md:space-y-6"
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center space-x-2 bg-[#FAF8F4]/15 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#C6A46C]/30">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C6A46C]" />
            <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#E8D8C5] font-medium">
              EVENTS BY NISSI & PAUL
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-serif-editorial text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[0.98] text-[#FAF8F4] font-normal drop-shadow-sm">
            Where Elegance <br />
            <span className="italic font-light text-[#E8D8C5]">Meets Emotion</span>
          </h1>

          {/* Supporting line */}
          <p className="text-sm md:text-lg text-[#E8D8C5]/90 max-w-xl font-light tracking-wide leading-relaxed">
            Tablescapes, weddings & thoughtfully curated experiences tailored for modern luxury celebrations.
          </p>

          {/* CTA Buttons */}
          <div className="pt-2 md:pt-4 flex flex-wrap items-center gap-4">
            {/* Primary CTA */}
            <button
              onClick={onExploreWork}
              className="group relative inline-flex items-center justify-center px-7 py-3.5 bg-[#29221F] text-[#FAF8F4] rounded-full text-xs md:text-sm tracking-widest uppercase font-medium border border-[#C6A46C]/40 shadow-xl transition-all duration-300 hover:bg-[#FAF8F4] hover:text-[#29221F] hover:border-[#FAF8F4]"
            >
              <span>Explore Our Work</span>
              <ArrowUpRight className="ml-2 w-4 h-4 text-[#C6A46C] group-hover:text-[#29221F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
            </button>

            {/* Secondary CTA */}
            <button
              onClick={onDiscoverStory}
              className="group inline-flex items-center space-x-2 px-6 py-3.5 rounded-full text-xs md:text-sm tracking-widest uppercase text-[#FAF8F4] hover:text-[#E8D8C5] transition-colors"
            >
              <span>Discover Our Story</span>
              <ChevronDown className="w-4 h-4 text-[#C6A46C] group-hover:translate-y-0.5 transition-transform" />
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Hero Bottom Bar: Micro Masthead & Scroll Indicator */}
      <div className="relative z-10 w-full pt-6 border-t border-[#FAF8F4]/15 flex flex-col md:flex-row items-center justify-between text-[#E8D8C5] text-[10px] md:text-xs tracking-[0.25em] uppercase font-light space-y-3 md:space-y-0">
        {/* Micro Brand Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="flex items-center space-x-2 md:space-x-4 text-center md:text-left"
        >
          <span>TABLESCAPES</span>
          <span className="text-[#C6A46C]">•</span>
          <span>STYLE</span>
          <span className="text-[#C6A46C]">•</span>
          <span>STORYTELLING</span>
          <span className="text-[#C6A46C]">•</span>
          <span>CELEBRATIONS</span>
        </motion.div>

        {/* Minimal Scroll Indicator */}
        <motion.button
          onClick={onDiscoverStory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="group flex items-center space-x-2 text-[#E8D8C5] hover:text-[#FAF8F4] transition-colors focus:outline-none"
        >
          <span>SCROLL TO EXPLORE</span>
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="w-3 h-5 border border-[#C6A46C] rounded-full flex justify-center items-start p-0.5"
          >
            <div className="w-1 h-1 bg-[#C6A46C] rounded-full" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
};
