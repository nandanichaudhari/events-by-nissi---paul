import React from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';

interface NotFoundPageProps {
  onBackHome: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onBackHome }) => {
  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#29221F] flex items-center justify-center p-6 text-center">
      <div className="max-w-md mx-auto space-y-6 bg-[#E8D8C5]/20 p-10 rounded-3xl border border-[#C6A46C]/30 shadow-sm relative">
        
        {/* Subtle Decorative Line */}
        <div className="w-12 h-[1px] bg-[#C6A46C] mx-auto" />

        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FAF8F4] border border-[#C6A46C]/30 text-[10px] uppercase tracking-[0.3em] text-[#C6A46C] font-semibold">
          <Sparkles className="w-3 h-3" />
          <span>404 ATELIER</span>
        </div>

        <h1 className="font-serif-editorial text-3xl sm:text-4xl text-[#29221F]">
          A little detail seems to be missing.
        </h1>

        <p className="text-xs sm:text-sm text-[#29221F]/70 font-light leading-relaxed">
          The page or experience you are looking for has been moved or curated into another section. Let's take you back to something beautiful.
        </p>

        <div className="pt-2">
          <button
            onClick={onBackHome}
            className="px-8 py-3.5 bg-[#29221F] text-[#FAF8F4] rounded-full text-xs uppercase tracking-widest font-medium hover:bg-[#29221F]/90 transition-all inline-flex items-center space-x-2 shadow-md group"
          >
            <ArrowLeft className="w-4 h-4 text-[#C6A46C] group-hover:-translate-x-1 transition-transform" />
            <span>Back Home</span>
          </button>
        </div>

        <div className="w-12 h-[1px] bg-[#C6A46C] mx-auto pt-2" />

      </div>
    </div>
  );
};
