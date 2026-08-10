import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PortfolioItem } from '../types';
import { X, Sparkles, MapPin, Calendar, CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';

interface ProjectStoryModalProps {
  item: PortfolioItem | null;
  allItems: PortfolioItem[];
  onClose: () => void;
  onSelectProject: (item: PortfolioItem) => void;
  onOpenInquiry: () => void;
}

export const ProjectStoryModal: React.FC<ProjectStoryModalProps> = ({
  item,
  allItems,
  onClose,
  onSelectProject,
  onOpenInquiry,
}) => {
  if (!item) return null;

  const currentIndex = allItems.findIndex((p) => p.id === item.id);
  const prevProject = allItems[currentIndex === 0 ? allItems.length - 1 : currentIndex - 1];
  const nextProject = allItems[currentIndex === allItems.length - 1 ? 0 : currentIndex + 1];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-3 md:p-8 bg-[#29221F]/70 backdrop-blur-md overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#FAF8F4] border border-[#C6A46C]/30 rounded-3xl max-w-5xl w-full my-auto shadow-2xl p-6 md:p-12 relative text-[#29221F] space-y-10"
        >
          {/* Top Bar Navigation & Close */}
          <div className="flex items-center justify-between border-b border-[#C6A46C]/20 pb-6">
            <div className="flex items-center space-x-3">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A46C] font-semibold">
                EDITORIAL STORY
              </span>
              <span className="text-xs text-[#29221F]/40">•</span>
              <span className="text-xs font-serif-editorial italic text-[#29221F]/70">
                0{currentIndex + 1} / 0{allItems.length}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-[#E8D8C5]/30 hover:bg-[#E8D8C5] transition-colors text-[#29221F] focus:outline-none"
              aria-label="Close story"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Story Header */}
          <div className="space-y-3 text-left">
            <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#C6A46C] font-semibold">
              {item.category.replace('-', ' ')}
            </span>
            <h2 className="font-serif-editorial text-3xl sm:text-5xl md:text-6xl text-[#29221F] font-normal">
              {item.title}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#29221F]/70 pt-1">
              <span className="flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-[#C6A46C]" />
                <span>{item.location}</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-[#C6A46C]" />
                <span>{item.year}</span>
              </span>
            </div>
          </div>

          {/* Large Hero Story Image */}
          <div className="rounded-2xl overflow-hidden aspect-[16/9] border border-[#C6A46C]/20 shadow-md">
            <img
              src={item.image}
              alt={item.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Narrative & Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start text-left">
            <div className="md:col-span-7 space-y-5">
              <h3 className="font-serif-editorial text-2xl text-[#29221F]">
                The Design Concept
              </h3>
              <p className="text-sm md:text-base text-[#29221F]/80 font-light leading-relaxed">
                {item.description}
              </p>

              {item.quote && (
                <div className="p-5 bg-[#E8D8C5]/25 rounded-2xl border-l-2 border-[#C6A46C] space-y-1">
                  <p className="text-sm font-serif-editorial italic text-[#29221F]/90">
                    "{item.quote}"
                  </p>
                  <span className="text-[10px] uppercase tracking-widest text-[#C6A46C] font-semibold block">
                    — Host Reaction
                  </span>
                </div>
              )}
            </div>

            <div className="md:col-span-5 space-y-4 bg-[#E8D8C5]/15 p-6 rounded-2xl border border-[#C6A46C]/20">
              <span className="text-xs uppercase tracking-widest text-[#C6A46C] font-semibold block">
                CURATED ELEMENTS
              </span>
              <ul className="space-y-2.5">
                {item.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5 text-xs text-[#29221F]/80">
                    <CheckCircle2 className="w-4 h-4 text-[#C6A46C] shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Secondary Detail Images Gallery */}
          {item.secondaryImages && item.secondaryImages.length > 0 && (
            <div className="space-y-4 text-left">
              <span className="text-xs uppercase tracking-widest text-[#C6A46C] font-semibold block">
                TACTILE GALLERY
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {item.secondaryImages.map((imgUrl, imgIdx) => (
                  <div key={imgIdx} className="rounded-xl overflow-hidden aspect-[4/3] border border-[#C6A46C]/20 shadow-sm">
                    <img
                      src={imgUrl}
                      alt={`${item.title} detail ${imgIdx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Action & Project Navigation */}
          <div className="pt-8 border-t border-[#C6A46C]/20 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex items-center space-x-2 text-xs uppercase tracking-wider text-[#29221F]/70 hover:text-[#C6A46C] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#C6A46C]" />
                <span>Previous</span>
              </button>
              <span className="text-[#C6A46C]">•</span>
              <button
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex items-center space-x-2 text-xs uppercase tracking-wider text-[#29221F]/70 hover:text-[#C6A46C] transition-colors"
              >
                <span>Next Project</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C6A46C]" />
              </button>
            </div>

            <button
              onClick={() => {
                onClose();
                onOpenInquiry();
              }}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#29221F] text-[#FAF8F4] rounded-full text-xs uppercase tracking-widest font-medium hover:bg-[#29221F]/90 transition-all flex items-center justify-center space-x-2 shadow-lg"
            >
              <span>Request Similar Style</span>
              <Sparkles className="w-4 h-4 text-[#C6A46C]" />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
