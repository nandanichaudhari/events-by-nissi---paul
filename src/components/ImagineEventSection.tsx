import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Sparkles } from 'lucide-react';

interface ImagineEventSectionProps {
  onOpenInquiry: () => void;
}

export const ImagineEventSection: React.FC<ImagineEventSectionProps> = ({ onOpenInquiry }) => {
  return (
    <section className="relative py-32 md:py-48 bg-[#29221F] text-[#FAF8F4] overflow-hidden flex items-center justify-center">
      {/* Full-width Cinematic Event Background Image */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0.8 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=90"
          alt="Cinematic candlelit event atmosphere"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        {/* Soft Warm Espresso Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#29221F] via-[#29221F]/75 to-[#29221F]/80" />
      </motion.div>

      {/* Decorative Champagne Gold Line Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-[1px] bg-gradient-to-r from-transparent via-[#C6A46C] to-transparent opacity-50 z-10" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-8">
        
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#FAF8F4]/10 border border-[#C6A46C]/40 backdrop-blur-md text-[10px] uppercase tracking-[0.35em] text-[#C6A46C] font-semibold"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>YOUR MOMENT</span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif-editorial text-4xl sm:text-6xl md:text-7xl text-[#FAF8F4] font-normal tracking-tight leading-[1.08]"
        >
          Imagine it beautifully.
        </motion.h2>

        {/* Supporting Line */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-[#E8D8C5]/90 font-light max-w-2xl mx-auto leading-relaxed"
        >
          We'll help turn the feeling you've imagined into a setting your guests remember long after the last candle dims.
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
            <span>Let's Create Together</span>
            <ArrowUpRight className="w-4 h-4 text-[#C6A46C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </motion.div>

      </div>
    </section>
  );
};
