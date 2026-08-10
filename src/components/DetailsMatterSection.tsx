import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowUpRight, Heart, Star } from 'lucide-react';

interface DetailsMatterProps {
  onOpenInquiry: () => void;
  onNavigateWork: () => void;
}

export const DetailsMatterSection: React.FC<DetailsMatterProps> = ({
  onOpenInquiry,
  onNavigateWork,
}) => {
  return (
    <section className="relative py-24 md:py-36 bg-[#29221F] text-[#FAF8F4] overflow-hidden">
      {/* Decorative Champagne Gold Line Art */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-[1px] bg-gradient-to-r from-transparent via-[#C6A46C] to-transparent opacity-60" />
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border border-[#C6A46C]/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-20 md:space-y-28">
        {/* Main Editorial Statement & Overlapping Detail Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Statement Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <div className="inline-flex items-center space-x-2 text-[10px] md:text-xs tracking-[0.35em] uppercase text-[#C6A46C] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>IT'S ALL IN THE DETAILS</span>
            </div>

            <h2 className="font-serif-editorial text-3xl sm:text-5xl md:text-6xl text-[#FAF8F4] leading-[1.08] font-normal">
              Because the smallest details often become the moments people remember most.
            </h2>

            <p className="text-sm md:text-base text-[#E8D8C5]/80 font-light max-w-xl leading-relaxed">
              A handwritten place card, the warm flicker of custom taper candles, or the delicate texture of raw silk—we treat every element as an intentional component of a larger sensory memory.
            </p>
          </motion.div>

          {/* Overlapping Image & Glass Card Right */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Close-Up Texture Image */}
            <div className="rounded-2xl overflow-hidden aspect-[4/5] border border-[#C6A46C]/30 shadow-2xl relative">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85"
                alt="Close-up luxury candlelit place setting"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#29221F]/60 via-transparent to-transparent" />
            </div>

            {/* Signature Luxury Glass Card Overlay */}
            <div className="absolute -bottom-8 -left-4 sm:-left-8 right-4 sm:right-auto sm:max-w-xs glass-card p-6 rounded-2xl border border-[#C6A46C]/35 shadow-2xl backdrop-blur-xl text-[#FAF8F4] space-y-2">
              <span className="text-[9px] uppercase tracking-[0.3em] text-[#C6A46C] font-semibold block">
                CURATED WITH INTENTION
              </span>
              <p className="text-xs text-[#E8D8C5] leading-relaxed font-light">
                Every table, texture, flower and detail is thoughtfully selected to create an experience that feels uniquely yours.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Portfolio CTA Strip */}
        <div className="pt-16 border-t border-[#C6A46C]/20 flex flex-col md:flex-row items-center justify-between gap-8 bg-[#FAF8F4]/5 p-8 md:p-12 rounded-3xl border border-[#C6A46C]/20">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#C6A46C] font-semibold">
              YOUR MOMENT COULD BE NEXT
            </span>
            <h3 className="font-serif-editorial text-3xl sm:text-4xl text-[#FAF8F4]">
              Let's Create Something Beautiful.
            </h3>
            <p className="text-xs text-[#E8D8C5]/80 font-light max-w-lg">
              Tell us what you're imagining, and let's turn it into an unforgettable setting.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenInquiry}
              className="px-8 py-3.5 bg-[#FAF8F4] text-[#29221F] rounded-full text-xs uppercase tracking-widest font-medium hover:bg-[#E8D8C5] transition-all flex items-center space-x-2 group shadow-xl"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4 text-[#C6A46C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            <button
              onClick={onNavigateWork}
              className="px-6 py-3.5 rounded-full text-xs uppercase tracking-widest text-[#E8D8C5] hover:text-[#FAF8F4] border border-[#C6A46C]/30 hover:border-[#C6A46C] transition-all"
            >
              View More Work
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
