import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS_DATA } from '../data/testimonialsData';
import { ArrowLeft, ArrowRight, Instagram, ArrowUpRight, Sparkles } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const activeTestimonial = TESTIMONIALS_DATA[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const proofCollageImages = [
    {
      title: 'Taper Candlelight Architecture',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
      aspectRatio: 'col-span-1 row-span-2'
    },
    {
      title: 'Hand-embroidered Italian Linen',
      image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80',
      aspectRatio: 'col-span-1 row-span-1'
    },
    {
      title: 'Organic Garden Rose Installation',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
      aspectRatio: 'col-span-1 row-span-2'
    },
    {
      title: 'Monogrammed Wax Seal Hamper',
      image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
      aspectRatio: 'col-span-1 row-span-1'
    }
  ];

  return (
    <section className="py-24 md:py-36 bg-[#FAF8F4] text-[#29221F] border-t border-[#C6A46C]/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-24 md:space-y-32">
        
        {/* 1. TESTIMONIAL HEADER */}
        <div className="flex flex-col items-center text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-[#C6A46C] font-semibold">
            WORDS FROM THE PEOPLE WE'VE CELEBRATED WITH
          </span>
          <h2 className="font-serif-editorial text-3xl sm:text-5xl text-[#29221F] font-normal leading-tight">
            The moments speak for themselves.
          </h2>
          <div className="w-12 h-[1px] bg-[#C6A46C] mt-2" />
        </div>

        {/* 2. LUXURY EDITORIAL TESTIMONIAL CAROUSEL */}
        <div className="relative bg-[#E8D8C5]/20 p-8 sm:p-12 md:p-16 rounded-3xl border border-[#C6A46C]/25 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Supporting Event Photograph */}
            <div className="lg:col-span-5 relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5 }}
                  className="rounded-2xl overflow-hidden aspect-[4/5] border border-[#C6A46C]/30 shadow-xl bg-[#29221F]"
                >
                  <img
                    src={activeTestimonial.image}
                    alt={activeTestimonial.clientName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#29221F]/60 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 px-3.5 py-1.5 rounded-full bg-[#FAF8F4]/80 backdrop-blur-md text-[10px] uppercase tracking-widest text-[#29221F] font-semibold border border-[#C6A46C]/30">
                    {activeTestimonial.eventType}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Editorial Quote & Navigation */}
            <div className="lg:col-span-7 space-y-8 text-left relative flex flex-col justify-between h-full">
              
              {/* Counter Indicator */}
              <div className="flex items-center justify-between border-b border-[#C6A46C]/20 pb-4">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A46C] font-semibold">
                  CLIENT STORY
                </span>
                <span className="text-xs font-serif-editorial italic text-[#29221F]/60">
                  0{currentIndex + 1} / 0{TESTIMONIALS_DATA.length}
                </span>
              </div>

              {/* Animated Quote Block */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <span className="font-serif-editorial text-7xl text-[#C6A46C]/30 leading-none block -mb-6">
                    “
                  </span>
                  <p className="font-serif-editorial text-2xl sm:text-3xl md:text-4xl text-[#29221F] font-normal leading-snug">
                    "{activeTestimonial.quote}"
                  </p>

                  <div className="space-y-1 pt-2">
                    <h4 className="font-serif-editorial text-xl text-[#29221F]">
                      — {activeTestimonial.clientName}
                    </h4>
                    <p className="text-xs text-[#C6A46C] font-medium tracking-wider uppercase">
                      {activeTestimonial.eventType} • {activeTestimonial.year}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Minimal Line Navigation Controls */}
              <div className="pt-8 flex items-center justify-between border-t border-[#C6A46C]/20">
                <span className="text-[10px] uppercase tracking-widest text-[#29221F]/40 italic">
                  *Curated Client Perspective
                </span>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="p-3 rounded-full border border-[#C6A46C]/30 hover:border-[#C6A46C] hover:bg-[#29221F] hover:text-[#FAF8F4] transition-all text-[#29221F]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="p-3 rounded-full border border-[#C6A46C]/30 hover:border-[#C6A46C] hover:bg-[#29221F] hover:text-[#FAF8F4] transition-all text-[#29221F]"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* 3. VISUAL COLLAGE OF SELECTED WORK ("A FEW DETAILS WE'VE LOVED") */}
        <div className="space-y-12">
          <div className="flex flex-col items-center text-center space-y-2 max-w-xl mx-auto">
            <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#C6A46C] font-semibold">
              TACTILE VISUAL PROOF
            </span>
            <h3 className="font-serif-editorial text-2xl sm:text-4xl text-[#29221F]">
              A Few Details We've Loved
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {proofCollageImages.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative rounded-2xl overflow-hidden aspect-[3/4] border border-[#C6A46C]/20 shadow-sm bg-[#E8D8C5]/20"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#29221F]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-[#FAF8F4]/85 backdrop-blur-md border border-[#C6A46C]/30 text-[10px] uppercase tracking-wider text-[#29221F] font-medium opacity-90 group-hover:opacity-100 transition-all">
                  {item.title}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 4. REFINED INSTAGRAM SOCIAL SECTION */}
        <div className="pt-12 border-t border-[#C6A46C]/20 flex flex-col md:flex-row items-center justify-between gap-6 bg-[#FAF8F4] p-8 rounded-3xl border border-[#C6A46C]/20">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#C6A46C] font-semibold flex items-center justify-center md:justify-start space-x-1.5">
              <Instagram className="w-3.5 h-3.5" />
              <span>FOLLOW THE DETAILS</span>
            </span>
            <h3 className="font-serif-editorial text-2xl md:text-3xl text-[#29221F]">
              More moments, over on Instagram.
            </h3>
            <p className="text-xs text-[#29221F]/70 font-light">
              Follow <span className="font-semibold text-[#29221F]">@tablesbynissipaul</span> for daily behind-the-scenes styling.
            </p>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="px-8 py-3 bg-[#29221F] text-[#FAF8F4] rounded-full text-xs uppercase tracking-widest font-medium hover:bg-[#29221F]/90 transition-all flex items-center space-x-2 shadow-md group"
          >
            <span>Follow Along</span>
            <ArrowUpRight className="w-4 h-4 text-[#C6A46C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
};
