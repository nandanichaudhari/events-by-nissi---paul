import React from 'react';
import { motion } from 'motion/react';
import { EXPERIENCE_STAGES } from '../data/brandData';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export const SignatureExperienceSection: React.FC = () => {
  return (
    <section className="py-24 md:py-36 bg-[#29221F] text-[#FAF8F4] relative overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C6A46C]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#C6A46C]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-20 md:space-y-28 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-[#C6A46C] font-semibold flex items-center space-x-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>THE EXPERIENCE</span>
          </span>
          <h2 className="font-serif-editorial text-3xl sm:text-5xl md:text-6xl text-[#FAF8F4] font-normal leading-tight">
            Thoughtfully curated. Beautifully executed.
          </h2>
          <p className="text-sm md:text-base text-[#E8D8C5]/80 font-light max-w-xl leading-relaxed">
            Our structured three-stage methodology ensures complete clarity, effortless orchestration, and pure magic on the day of your event.
          </p>
          <div className="w-12 h-[1px] bg-[#C6A46C] mt-2" />
        </div>

        {/* Desktop Horizontal Editorial Timeline */}
        <div className="hidden lg:block relative py-12">
          {/* Connecting Champagne Gold Line */}
          <div className="absolute top-1/2 left-12 right-12 h-[1.5px] bg-gradient-to-r from-[#C6A46C]/20 via-[#C6A46C] to-[#C6A46C]/20 -translate-y-1/2" />

          <div className="grid grid-cols-3 gap-8 relative z-10">
            {EXPERIENCE_STAGES.map((stage, idx) => (
              <motion.div
                key={stage.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Floating Node Badge */}
                <div className="w-16 h-16 rounded-full bg-[#29221F] border-2 border-[#C6A46C] flex items-center justify-center font-serif-editorial text-xl text-[#C6A46C] shadow-xl group-hover:scale-110 group-hover:bg-[#C6A46C] group-hover:text-[#29221F] transition-all duration-300 mb-8 relative">
                  <span>{stage.number}</span>
                  {/* Subtle Glow Ring */}
                  <div className="absolute inset-0 rounded-full border border-[#C6A46C]/40 animate-ping opacity-25" />
                </div>

                {/* Glass Detail Card */}
                <div className="glass-card p-8 rounded-3xl border border-[#C6A46C]/25 text-left space-y-4 shadow-2xl hover:border-[#C6A46C]/50 transition-all duration-300 w-full">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A46C] font-semibold block">
                    STAGE {stage.number}
                  </span>
                  <h3 className="font-serif-editorial text-3xl text-[#FAF8F4]">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-[#E8D8C5] font-light leading-relaxed">
                    {stage.summary}
                  </p>
                  <p className="text-xs text-[#E8D8C5]/70 font-light leading-relaxed pt-2 border-t border-[#C6A46C]/20">
                    {stage.description}
                  </p>

                  <ul className="space-y-2 pt-2">
                    {stage.deliverables.map((item, dIdx) => (
                      <li key={dIdx} className="flex items-center space-x-2 text-[11px] text-[#E8D8C5]/90">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C6A46C] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Editorial Timeline */}
        <div className="block lg:hidden relative pl-6 sm:pl-8 space-y-12">
          {/* Vertical Connecting Line */}
          <div className="absolute top-0 bottom-0 left-3 sm:left-4 w-[1.5px] bg-gradient-to-b from-[#C6A46C] via-[#C6A46C]/50 to-[#C6A46C]/20" />

          {EXPERIENCE_STAGES.map((stage, idx) => (
            <motion.div
              key={stage.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative pl-6 space-y-3 text-left"
            >
              {/* Timeline Dot Node */}
              <div className="absolute -left-[27px] sm:-left-[31px] top-1.5 w-8 h-8 rounded-full bg-[#29221F] border-2 border-[#C6A46C] flex items-center justify-center font-serif-editorial text-xs text-[#C6A46C] shadow-lg">
                <span>{stage.number}</span>
              </div>

              <div className="glass-card p-6 rounded-2xl border border-[#C6A46C]/25 space-y-3">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C6A46C] font-semibold block">
                  STAGE {stage.number}
                </span>
                <h3 className="font-serif-editorial text-2xl text-[#FAF8F4]">
                  {stage.title}
                </h3>
                <p className="text-xs text-[#E8D8C5] font-light leading-relaxed">
                  {stage.summary}
                </p>
                <p className="text-xs text-[#E8D8C5]/70 font-light leading-relaxed pt-2 border-t border-[#C6A46C]/20">
                  {stage.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
