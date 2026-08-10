import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles } from 'lucide-react';

interface FinalSignatureCtaProps {
  onOpenInquiry: () => void;
}

export const FinalSignatureCta: React.FC<FinalSignatureCtaProps> = ({ onOpenInquiry }) => {
  return (
    <section className="relative py-28 md:py-40 bg-[#29221F] text-[#FAF8F4] overflow-hidden flex items-center justify-center">
      {/* Full-width Warm-Toned Background Photograph */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=2000&q=90"
          alt="Warm-toned luxury event setup background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        {/* Soft Warm Espresso Overlay */}
        <div className="absolute inset-0 bg-[#29221F]/80 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-8">
        
        {/* Label */}
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-[#C6A46C] font-semibold block"
        >
          EVENTS BY NISSI & PAUL
        </motion.span>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif-editorial text-4xl sm:text-6xl md:text-7xl text-[#FAF8F4] font-normal leading-tight"
        >
          Where elegance meets emotion.
        </motion.h2>

        {/* Small Disciplines Line */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xs sm:text-sm text-[#E8D8C5]/80 font-light tracking-widest uppercase"
        >
          Tablescapes • Style • Storytelling • Gift Hampers • Wedding Planning
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="pt-4"
        >
          <button
            onClick={onOpenInquiry}
            className="px-10 py-4 bg-[#FAF8F4] text-[#29221F] rounded-full text-xs uppercase tracking-widest font-medium hover:bg-[#E8D8C5] transition-all inline-flex items-center space-x-3 group shadow-2xl"
          >
            <span>Start Your Story</span>
            <ArrowUpRight className="w-4 h-4 text-[#C6A46C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </motion.div>

      </div>
    </section>
  );
};
