import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoadingProps {
  onComplete?: () => void;
}

export const LoadingExperience: React.FC<LoadingProps> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onComplete) onComplete();
    }, 950);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAF8F4] px-6 text-[#29221F]"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col items-center text-center space-y-4"
          >
            {/* Wordmark */}
            <div className="flex flex-col items-center tracking-widest">
              <span className="text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-[#C6A46C] font-semibold mb-1">
                EVENTS
              </span>
              <span className="font-serif-editorial text-2xl md:text-4xl text-[#29221F] tracking-tight font-normal">
                By Nissi & Paul
              </span>
            </div>

            {/* Expanding Champagne-Gold Line */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '120px' }}
              transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
              className="h-[1px] bg-gradient-to-r from-transparent via-[#C6A46C] to-transparent my-2"
            />

            {/* Micro-label */}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-[#29221F]/70 font-medium"
            >
              CURATING UNFORGETTABLE SETTINGS
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
