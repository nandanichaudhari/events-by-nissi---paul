import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQ_DATA } from '../data/testimonialsData';
import { Plus, Minus, Send, Sparkles, MessageCircle, CheckCircle2 } from 'lucide-react';

export const EnquiryAndFaqSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_DATA[0].id);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Wedding',
    eventDate: '',
    vision: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    "Hello Events By Nissi & Paul, I'd love to discuss styling for an upcoming event."
  );

  return (
    <section id="contact" className="py-24 md:py-36 bg-[#FAF8F4] text-[#29221F] border-t border-[#C6A46C]/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-24 md:space-y-32">
        
        {/* 1. FINAL ENQUIRY SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading & Contact Info */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-3">
              <span className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-[#C6A46C] font-semibold block">
                LET'S BEGIN
              </span>
              <h2 className="font-serif-editorial text-3xl sm:text-5xl text-[#29221F] font-normal leading-tight">
                Tell us what you're dreaming of.
              </h2>
            </div>

            <p className="text-sm md:text-base text-[#29221F]/80 font-light leading-relaxed">
              Whether you're planning a destination wedding, an intimate private dinner, a bespoke tablescape or a thoughtful gift hamper, we'd love to hear what you're imagining.
            </p>

            {/* Direct WhatsApp Alternative */}
            <div className="pt-2">
              <a
                href={`https://wa.me/?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2.5 px-6 py-3 rounded-full bg-[#E8D8C5]/30 hover:bg-[#E8D8C5] border border-[#C6A46C]/30 text-xs uppercase tracking-widest text-[#29221F] font-medium transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#C6A46C]" />
                <span>Prefer WhatsApp? →</span>
              </a>
            </div>

            {/* Contact Details & Floating Glass Card */}
            <div className="space-y-4 pt-6 border-t border-[#C6A46C]/20">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#C6A46C] font-semibold block">
                DIRECT CONTACT
              </span>
              <div className="space-y-1 text-xs text-[#29221F]/80 font-light">
                <p><strong className="font-medium text-[#29221F]">Email:</strong> hello@eventsbynissipaul.com</p>
                <p><strong className="font-medium text-[#29221F]">Studio:</strong> Bespoke Destination & Worldwide</p>
              </div>

              {/* Signature Glass Card */}
              <div className="glass-card p-6 rounded-2xl border border-[#C6A46C]/30 text-[#29221F] space-y-2 mt-6 shadow-md bg-[#FAF8F4]/80">
                <span className="text-[9px] uppercase tracking-[0.3em] text-[#C6A46C] font-semibold block">
                  BESPOKE ATELIER
                </span>
                <p className="text-xs text-[#29221F]/80 font-light leading-relaxed">
                  Good things begin with a conversation. We respond to all enquiries within 24–48 business hours.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Editorial Form or Branded Success State */}
          <div className="lg:col-span-7 bg-[#E8D8C5]/15 p-8 sm:p-12 rounded-3xl border border-[#C6A46C]/25 shadow-sm text-left relative">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="enquiry-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleFormSubmit}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    
                    {/* Name */}
                    <div className="space-y-1 relative">
                      <label className="text-[10px] uppercase tracking-widest text-[#29221F]/70 font-semibold block">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Sarah Vance"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full bg-transparent border-b border-[#C6A46C]/40 focus:border-[#C6A46C] text-sm text-[#29221F] py-2 focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1 relative">
                      <label className="text-[10px] uppercase tracking-widest text-[#29221F]/70 font-semibold block">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="sarah@example.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full bg-transparent border-b border-[#C6A46C]/40 focus:border-[#C6A46C] text-sm text-[#29221F] py-2 focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-1 relative">
                      <label className="text-[10px] uppercase tracking-widest text-[#29221F]/70 font-semibold block">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="w-full bg-transparent border-b border-[#C6A46C]/40 focus:border-[#C6A46C] text-sm text-[#29221F] py-2 focus:outline-none transition-colors"
                      />
                    </div>

                    {/* Event Type */}
                    <div className="space-y-1 relative">
                      <label className="text-[10px] uppercase tracking-widest text-[#29221F]/70 font-semibold block">
                        Event Type
                      </label>
                      <select
                        value={formState.eventType}
                        onChange={(e) => setFormState({ ...formState, eventType: e.target.value })}
                        className="w-full bg-transparent border-b border-[#C6A46C]/40 focus:border-[#C6A46C] text-sm text-[#29221F] py-2 focus:outline-none transition-colors"
                      >
                        <option value="Wedding">Wedding Styling & Planning</option>
                        <option value="Tablescape">Tablescape Design</option>
                        <option value="Celebration">Private Celebration / Soirée</option>
                        <option value="Gift Hampers">Bespoke Gift Hampers</option>
                        <option value="Event Styling">Complete Event Styling</option>
                        <option value="Other">Other Custom Request</option>
                      </select>
                    </div>

                  </div>

                  {/* Event Date */}
                  <div className="space-y-1 relative">
                    <label className="text-[10px] uppercase tracking-widest text-[#29221F]/70 font-semibold block">
                      Estimated Event Date
                    </label>
                    <input
                      type="date"
                      value={formState.eventDate}
                      onChange={(e) => setFormState({ ...formState, eventDate: e.target.value })}
                      className="w-full bg-transparent border-b border-[#C6A46C]/40 focus:border-[#C6A46C] text-sm text-[#29221F] py-2 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Vision Details */}
                  <div className="space-y-1 relative">
                    <label className="text-[10px] uppercase tracking-widest text-[#29221F]/70 font-semibold block">
                      Tell us a little about your vision
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Share your location, guest count, atmosphere, or specific aesthetic desires..."
                      value={formState.vision}
                      onChange={(e) => setFormState({ ...formState, vision: e.target.value })}
                      className="w-full bg-transparent border-b border-[#C6A46C]/40 focus:border-[#C6A46C] text-sm text-[#29221F] py-2 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      className="w-full py-4 bg-[#29221F] text-[#FAF8F4] rounded-full text-xs uppercase tracking-widest font-medium hover:bg-[#29221F]/90 transition-all flex items-center justify-center space-x-2 shadow-lg group"
                    >
                      <span>Send Enquiry</span>
                      <Send className="w-4 h-4 text-[#C6A46C] group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.form>
              ) : (
                /* Branded Success State */
                <motion.div
                  key="form-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 px-6 text-center space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-[#FAF8F4] border border-[#C6A46C] mx-auto flex items-center justify-center text-[#C6A46C] shadow-md">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A46C] font-semibold block">
                      ENQUIRY RECEIVED
                    </span>
                    <h3 className="font-serif-editorial text-3xl sm:text-4xl text-[#29221F]">
                      Thank you.
                    </h3>
                  </div>

                  <p className="font-serif-editorial italic text-lg sm:text-xl text-[#29221F]/80 max-w-md mx-auto">
                    "Your story has found its way to us. We'll be in touch soon."
                  </p>

                  <div className="w-16 h-[1.5px] bg-[#C6A46C] mx-auto" />

                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="text-xs uppercase tracking-widest text-[#C6A46C] hover:underline font-medium"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* 2. FREQUENTLY ASKED QUESTIONS (ACCORDION) */}
        <div className="pt-16 border-t border-[#C6A46C]/20 space-y-12">
          <div className="flex flex-col items-center text-center space-y-2 max-w-xl mx-auto">
            <span className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-[#C6A46C] font-semibold">
              COMMON INQUIRIES
            </span>
            <h3 className="font-serif-editorial text-2xl sm:text-4xl text-[#29221F]">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="max-w-3xl mx-auto space-y-4 text-left">
            {FAQ_DATA.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-[#C6A46C]/25 bg-[#FAF8F4] overflow-hidden transition-all duration-300 shadow-sm"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none select-none"
                  >
                    <span className="font-serif-editorial text-lg sm:text-xl text-[#29221F] font-medium">
                      {faq.question}
                    </span>
                    <div className="p-1.5 rounded-full bg-[#E8D8C5]/30 text-[#C6A46C] shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-6 pb-6 pt-0 text-xs sm:text-sm text-[#29221F]/80 font-light leading-relaxed border-t border-[#C6A46C]/15"
                      >
                        <p className="pt-3">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
