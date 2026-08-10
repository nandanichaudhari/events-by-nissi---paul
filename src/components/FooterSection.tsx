import React, { useState } from 'react';
import { Instagram, Mail, MessageCircle, ArrowUpRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenInquiry: () => void;
}

export const FooterSection: React.FC<FooterProps> = ({ onNavigate, onOpenInquiry }) => {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | null>(null);

  const whatsappMessage = encodeURIComponent(
    "Hello Events By Nissi & Paul, I'd love to discuss styling for an upcoming event."
  );

  return (
    <footer id="contact" className="bg-[#FAF8F4] text-[#29221F] border-t border-[#C6A46C]/25 relative pt-24 pb-12 overflow-hidden">
      
      {/* 1. FINAL BRAND SIGNATURE TRANSITION */}
      <div className="max-w-5xl mx-auto px-6 text-center space-y-6 pb-20 border-b border-[#C6A46C]/20">
        <span className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-[#C6A46C] font-semibold block">
          EVENTS BY NISSI & PAUL
        </span>
        <h2 className="font-serif-editorial text-4xl sm:text-6xl md:text-7xl text-[#29221F] font-normal leading-tight">
          Where elegance meets emotion.
        </h2>
        <p className="text-xs sm:text-sm text-[#29221F]/70 tracking-widest uppercase font-light">
          Tablescapes • Style • Storytelling • Gift Hampers • Wedding Planning
        </p>
        <div className="w-16 h-[1.5px] bg-[#C6A46C] mx-auto mt-4" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16 pt-16">
        
        {/* 2. FLOATING GLASS CTA CARD */}
        <div className="glass-card p-8 sm:p-10 rounded-3xl border border-[#C6A46C]/30 bg-[#FAF8F4]/80 backdrop-blur-md shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A46C] font-semibold flex items-center justify-center md:justify-start space-x-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>FINAL STEP</span>
            </span>
            <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#29221F]">
              Planning something beautiful?
            </h3>
            <p className="text-xs text-[#29221F]/70 font-light">
              Let's turn what you're imagining into a setting your guests never forget.
            </p>
          </div>

          <button
            onClick={onOpenInquiry}
            className="px-8 py-3.5 bg-[#29221F] text-[#FAF8F4] rounded-full text-xs uppercase tracking-widest font-medium hover:bg-[#29221F]/90 transition-all flex items-center space-x-2.5 shadow-md group shrink-0"
          >
            <span>Let's Create Together</span>
            <ArrowUpRight className="w-4 h-4 text-[#C6A46C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* 3. FOUR COMPACT FOOTER COLUMNS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 md:gap-12 pt-6">
          
          {/* COLUMN 1: BRAND */}
          <div className="md:col-span-4 space-y-4 text-left">
            <div className="space-y-1">
              <span className="text-[9px] uppercase tracking-[0.35em] text-[#C6A46C] font-semibold block">
                EVENTS
              </span>
              <h4 className="font-serif-editorial text-2xl text-[#29221F]">
                By Nissi & Paul
              </h4>
            </div>

            <p className="text-xs text-[#29221F]/70 font-light leading-relaxed max-w-sm">
              Where elegance meets emotion. Curating bespoke tablescapes, architectural florals, luxury weddings, and artisan hampers.
            </p>

            <div className="pt-2 space-y-1">
              <span className="text-[9px] uppercase tracking-[0.3em] text-[#C6A46C] font-semibold block">
                CURATING UNFORGETTABLE SETTINGS
              </span>
              <div className="w-full h-[1px] bg-[#C6A46C]/30" />
            </div>

            <p className="text-[11px] text-[#29221F]/60 font-light">
              Provence • Lake Como • London • Worldwide
            </p>
          </div>

          {/* COLUMN 2: EXPLORE */}
          <div className="md:col-span-2 space-y-3 text-left">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C6A46C] font-semibold block">
              EXPLORE
            </span>
            <ul className="space-y-2 text-xs text-[#29221F]/80 font-light">
              <li>
                <button
                  onClick={() => onNavigate('hero')}
                  className="hover:text-[#C6A46C] transition-colors focus:outline-none"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('work')}
                  className="hover:text-[#C6A46C] transition-colors focus:outline-none"
                >
                  Our Work
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="hover:text-[#C6A46C] transition-colors focus:outline-none"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#C6A46C] transition-colors focus:outline-none"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#C6A46C] transition-colors focus:outline-none"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: CONNECT */}
          <div className="md:col-span-3 space-y-3 text-left">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C6A46C] font-semibold block">
              CONNECT
            </span>
            <ul className="space-y-3 text-xs text-[#29221F]/80 font-light">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-2 hover:text-[#C6A46C] transition-all group"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#C6A46C] group-hover:scale-110 transition-transform" />
                  <span className="group-hover:translate-x-0.5 transition-transform">@tablesbynissipaul</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-2 hover:text-[#C6A46C] transition-all group"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#C6A46C] group-hover:scale-110 transition-transform" />
                  <span className="group-hover:translate-x-0.5 transition-transform">WhatsApp Direct Line</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@eventsbynissipaul.com"
                  className="inline-flex items-center space-x-2 hover:text-[#C6A46C] transition-all group"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C6A46C] group-hover:scale-110 transition-transform" />
                  <span className="group-hover:translate-x-0.5 transition-transform">hello@eventsbynissipaul.com</span>
                </a>
              </li>
            </ul>
          </div>

          {/* COLUMN 4: START A CONVERSATION */}
          <div className="md:col-span-3 space-y-4 text-left">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C6A46C] font-semibold block">
              START A CONVERSATION
            </span>
            <p className="text-xs text-[#29221F]/70 font-light leading-relaxed">
              Enquire early for upcoming peak season wedding dates and luxury private dining styling.
            </p>
            <button
              onClick={onOpenInquiry}
              className="px-6 py-2.5 bg-[#29221F] text-[#FAF8F4] rounded-full text-[11px] uppercase tracking-widest font-medium hover:bg-[#29221F]/90 transition-all inline-flex items-center space-x-2 shadow-sm group"
            >
              <span>Let's Create</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C6A46C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

        </div>

        {/* 4. FOOTER LEGAL AREA */}
        <div className="pt-8 border-t border-[#C6A46C]/20 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#29221F]/60 font-light space-y-3 sm:space-y-0">
          <p>© {new Date().getFullYear()} Events By Nissi & Paul. All rights reserved.</p>
          
          <div className="flex items-center space-x-6 text-[10px] uppercase tracking-wider text-[#29221F]/70">
            <button
              onClick={() => setActiveModal('privacy')}
              className="hover:text-[#C6A46C] transition-colors"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              onClick={() => setActiveModal('terms')}
              className="hover:text-[#C6A46C] transition-colors"
            >
              Terms & Conditions
            </button>
          </div>
        </div>

      </div>

      {/* Legal Information Modal */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#29221F]/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#FAF8F4] p-8 rounded-3xl max-w-lg w-full border border-[#C6A46C]/40 space-y-4 shadow-2xl text-left"
            >
              <div className="flex items-center justify-between border-b border-[#C6A46C]/20 pb-3">
                <h3 className="font-serif-editorial text-2xl text-[#29221F]">
                  {activeModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
                </h3>
                <button
                  onClick={() => setActiveModal(null)}
                  className="text-xs uppercase tracking-widest text-[#C6A46C] font-semibold hover:underline"
                >
                  Close
                </button>
              </div>

              <div className="text-xs text-[#29221F]/80 space-y-3 max-h-60 overflow-y-auto pr-2 font-light leading-relaxed">
                {activeModal === 'privacy' ? (
                  <>
                    <p>
                      At Events By Nissi & Paul, we value your privacy and are committed to protecting all personal information shared through our enquiry form or direct correspondence.
                    </p>
                    <p>
                      Information collected (name, email, phone number, event dates) is strictly used for event styling consultations and client communication. We never sell or distribute your data to third parties.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      All styling concepts, custom proposals, moodboards, and floral designs created by Events By Nissi & Paul remain the intellectual property of the studio until formal booking contracts are signed.
                    </p>
                    <p>
                      Event availability is granted on a first-confirmed basis upon deposit receipt. Terms regarding custom hamper deliveries and floral installations are detailed in individual client service agreements.
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
};
