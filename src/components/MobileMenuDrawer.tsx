import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenInquiry: () => void;
}

export const MobileMenuDrawer: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenInquiry,
}) => {
  const menuLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'Our Work', id: 'work' },
    { name: 'Services', id: 'services' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    onClose();
  };

  const handleInquiryClick = () => {
    onClose();
    onOpenInquiry();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="fixed inset-0 z-[90] bg-[#FAF8F4] flex flex-col justify-between p-8 md:hidden"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-[#C6A46C]/20 pb-6">
            <div className="flex flex-col">
              <span className="text-[9px] tracking-[0.3em] text-[#C6A46C] uppercase font-semibold">
                EVENTS
              </span>
              <span className="font-serif-editorial text-xl text-[#29221F]">
                By Nissi & Paul
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-[#29221F] rounded-full hover:bg-[#E8D8C5]/30 transition-colors focus:outline-none"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Nav Links List */}
          <div className="flex flex-col my-auto space-y-6">
            {menuLinks.map((link, index) => (
              <motion.button
                key={link.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.4 }}
                onClick={() => handleLinkClick(link.id)}
                className="text-left font-serif-editorial text-3xl text-[#29221F] hover:text-[#C6A46C] transition-colors"
              >
                {link.name}
              </motion.button>
            ))}
          </div>

          {/* Footer Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="pt-6 border-t border-[#C6A46C]/20 space-y-4"
          >
            <p className="text-xs uppercase tracking-widest text-[#29221F]/60">
              Ready to celebrate?
            </p>
            <button
              onClick={handleInquiryClick}
              className="w-full flex items-center justify-between px-6 py-4 bg-[#29221F] text-[#FAF8F4] rounded-full text-sm uppercase tracking-wider font-medium hover:bg-[#29221F]/90 transition-all"
            >
              <span>Let's Create Something Beautiful</span>
              <ArrowUpRight className="w-4 h-4 text-[#C6A46C]" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
