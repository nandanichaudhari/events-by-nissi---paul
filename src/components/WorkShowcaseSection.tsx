import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_ITEMS } from '../data/portfolioData';
import { PortfolioItem } from '../types';
import { ProjectStoryModal } from './ProjectStoryModal';
import { ArrowUpRight, Sparkles, MapPin, Calendar } from 'lucide-react';

interface WorkShowcaseProps {
  onOpenInquiry: () => void;
}

export const WorkShowcaseSection: React.FC<WorkShowcaseProps> = ({ onOpenInquiry }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const categories = [
    { label: 'All', id: 'all' },
    { label: 'Tablescapes', id: 'tablescapes' },
    { label: 'Weddings', id: 'weddings' },
    { label: 'Celebrations', id: 'celebrations' },
    { label: 'Gift Hampers', id: 'gift-hampers' },
    { label: 'Event Styling', id: 'event-styling' },
  ];

  const filteredItems = activeCategory === 'all'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const featuredProject = PORTFOLIO_ITEMS[0];

  // Moment Strip Images
  const momentStrip = [
    { label: 'THE DETAILS', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80' },
    { label: 'THE TABLE', image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=600&q=80' },
    { label: 'THE FLOWERS', image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80' },
    { label: 'THE MOMENT', image: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=600&q=80' },
  ];

  return (
    <section id="work" className="relative py-20 md:py-32 bg-[#FAF8F4] text-[#29221F]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16 md:space-y-24">
        {/* 1. Section Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center space-y-4 max-w-3xl mx-auto"
        >
          <span className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-[#C6A46C] font-semibold">
            THE ART OF THE SETTING
          </span>
          <h2 className="font-serif-editorial text-4xl sm:text-6xl text-[#29221F] font-normal tracking-tight">
            Moments, Styled Beautifully.
          </h2>
          <p className="text-sm md:text-base text-[#29221F]/75 font-light leading-relaxed max-w-2xl">
            Thoughtfully curated celebrations, tablescapes and details designed to make every moment unforgettable.
          </p>
          {/* Decorative Champagne Gold Line */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[1.5px] bg-[#C6A46C] mt-2"
          />
        </motion.div>

        {/* 2. Category Filter Navigation */}
        <div className="flex items-center justify-center overflow-x-auto no-scrollbar py-2 border-b border-[#C6A46C]/20">
          <div className="flex items-center space-x-6 md:space-x-10 min-w-max px-4">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative py-2 text-xs md:text-sm tracking-widest uppercase transition-colors duration-300 ${
                    isActive ? 'text-[#29221F] font-semibold' : 'text-[#29221F]/60 hover:text-[#29221F]'
                  }`}
                >
                  {cat.label}
                  {/* Active Champagne Gold Underline */}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#C6A46C] transform origin-left transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Featured Project (If 'All' is selected) */}
        {activeCategory === 'all' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            onClick={() => setSelectedItem(featuredProject)}
            className="group cursor-pointer relative rounded-3xl overflow-hidden aspect-[16/9] md:aspect-[21/9] border border-[#C6A46C]/30 shadow-xl bg-[#29221F]"
          >
            <img
              src={featuredProject.image}
              alt={featuredProject.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#29221F]/80 via-[#29221F]/20 to-transparent" />

            {/* Minimal Glass Information Panel */}
            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 glass-card p-6 md:p-8 rounded-2xl max-w-lg border border-[#C6A46C]/30 text-[#FAF8F4] space-y-2 backdrop-blur-xl">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-[#E8D8C5]">
                <span>FEATURED STORY • 01</span>
                <span>{featuredProject.category.replace('-', ' ')}</span>
              </div>
              <h3 className="font-serif-editorial text-2xl md:text-4xl text-[#FAF8F4]">
                {featuredProject.title}
              </h3>
              <p className="text-xs text-[#E8D8C5]/90 font-light leading-relaxed hidden sm:block">
                {featuredProject.subtitle}
              </p>
              <div className="pt-2 flex items-center space-x-2 text-xs text-[#C6A46C] font-medium uppercase tracking-wider">
                <span>View Story</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </motion.div>
        )}

        {/* 4. Asymmetrical Editorial Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          <AnimatePresence>
            {filteredItems.map((item, index) => {
              // Assign grid span based on item aspectRatio or index for asymmetrical rhythm
              let gridSpan = 'md:col-span-6';
              if (item.aspectRatio === 'tall') gridSpan = 'md:col-span-5';
              if (item.aspectRatio === 'square') gridSpan = 'md:col-span-7';
              if (item.aspectRatio === 'wide') gridSpan = 'md:col-span-12';
              if (item.id === featuredProject.id && activeCategory === 'all') return null;

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  onClick={() => setSelectedItem(item)}
                  className={`group cursor-pointer flex flex-col space-y-3 ${gridSpan}`}
                >
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#C6A46C]/20 shadow-sm bg-[#E8D8C5]/20 group-hover:shadow-xl transition-all duration-500">
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#29221F]/70 via-transparent to-transparent opacity-40 group-hover:opacity-75 transition-opacity" />

                    {/* Top Category Badge */}
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FAF8F4]/80 backdrop-blur-md border border-[#C6A46C]/30 text-[9px] uppercase tracking-widest text-[#29221F] font-semibold">
                      {item.category.replace('-', ' ')}
                    </div>

                    {/* Floating Hover Indicator Badge */}
                    <div className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-full bg-[#29221F]/80 backdrop-blur-md text-[#FAF8F4] text-[10px] uppercase tracking-widest flex items-center space-x-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                      <span>VIEW</span>
                      <ArrowUpRight className="w-3 h-3 text-[#C6A46C]" />
                    </div>
                  </div>

                  <div className="px-1 text-left space-y-0.5">
                    <h3 className="font-serif-editorial text-2xl text-[#29221F] group-hover:text-[#C6A46C] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#29221F]/70 font-light tracking-wide">
                      {item.subtitle} • {item.location}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* 5. Featured Moment Strip (Editorial Moodboard) */}
        <div className="pt-16 border-t border-[#C6A46C]/20 space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#C6A46C] font-semibold">
              THE ESSENCE OF STYLE
            </span>
            <span className="text-xs font-serif-editorial italic text-[#29221F]/60">
              Tactile Moments & Details
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {momentStrip.map((strip, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl overflow-hidden aspect-[3/4] border border-[#C6A46C]/20 shadow-sm group"
              >
                <img
                  src={strip.image}
                  alt={strip.label}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#29221F]/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#FAF8F4]/80 backdrop-blur-md border border-[#C6A46C]/30 text-[9px] uppercase tracking-widest text-[#29221F] font-semibold">
                  {strip.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Story Modal */}
      <ProjectStoryModal
        item={selectedItem}
        allItems={PORTFOLIO_ITEMS}
        onClose={() => setSelectedItem(null)}
        onSelectProject={(item) => setSelectedItem(item)}
        onOpenInquiry={onOpenInquiry}
      />
    </section>
  );
};
