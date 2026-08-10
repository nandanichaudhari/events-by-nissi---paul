import React from 'react';
import { Instagram, ArrowUpRight } from 'lucide-react';

export const SocialWorldSection: React.FC = () => {
  const instagramFeed = [
    {
      id: 'ig-1',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
      caption: 'Candlelight rhythms for a autumn estate wedding in Provence.'
    },
    {
      id: 'ig-2',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
      caption: 'Lake Como waterside setup with custom velvet seating.'
    },
    {
      id: 'ig-3',
      image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
      caption: 'Bespoke wax-sealed hamper curations for private hosts.'
    },
    {
      id: 'ig-4',
      image: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=800&q=80',
      caption: 'Al fresco garden table arrangements in Florence.'
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-[#FAF8F4] text-[#29221F] border-t border-[#C6A46C]/20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#C6A46C]/20 pb-6 gap-4">
          <div className="space-y-1 text-left">
            <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#C6A46C] font-semibold">
              @EVENTSBYNISSIPAUL
            </span>
            <h3 className="font-serif-editorial text-3xl md:text-4xl text-[#29221F]">
              From Our World
            </h3>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#29221F] hover:text-[#C6A46C] font-medium transition-colors"
          >
            <Instagram className="w-4 h-4 text-[#C6A46C]" />
            <span>Follow Along</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#C6A46C]" />
          </a>
        </div>

        {/* 4 Square Editorial Images */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {instagramFeed.map((item) => (
            <a
              key={item.id}
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden border border-[#C6A46C]/20 shadow-sm bg-[#E8D8C5]/20"
            >
              <img
                src={item.image}
                alt={item.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-[#29221F]/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4 text-[#FAF8F4]">
                <Instagram className="w-5 h-5 text-[#C6A46C] self-end" />
                <p className="text-[11px] font-light leading-relaxed line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
