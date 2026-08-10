import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, CheckCircle2, Send, Calendar, Users, DollarSign, Mail, Phone, User } from 'lucide-react';
import { InquiryFormData } from '../types';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({ isOpen, onClose, initialService }) => {
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    email: '',
    phone: '',
    eventType: 'wedding',
    eventDate: '',
    guestCount: '20 - 60 Guests',
    estimatedBudget: '$8,000 - $20,000',
    visionDetails: '',
    preferredServices: initialService ? [initialService] : ['Tablescape Styling'],
  });

  React.useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({
        ...prev,
        preferredServices: Array.from(new Set([...prev.preferredServices, initialService]))
      }));
    }
  }, [initialService]);

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setIsSubmitted(false);
    onClose();
  };

  const toggleService = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      preferredServices: prev.preferredServices.includes(service)
        ? prev.preferredServices.filter((s) => s !== service)
        : [...prev.preferredServices, service],
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-[#29221F]/70 backdrop-blur-md overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF8F4] border border-[#C6A46C]/30 rounded-3xl max-w-2xl w-full my-auto shadow-2xl p-6 md:p-10 relative text-[#29221F]"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#E8D8C5]/30 hover:bg-[#E8D8C5] transition-colors text-[#29221F]"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {isSubmitted ? (
              <div className="py-12 text-center space-y-6">
                <div className="w-16 h-16 bg-[#C6A46C]/20 text-[#C6A46C] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#C6A46C] font-semibold">
                    INQUIRY RECEIVED
                  </span>
                  <h3 className="font-serif-editorial text-3xl md:text-4xl text-[#29221F]">
                    Thank You, {formData.fullName || 'Valued Guest'}
                  </h3>
                  <p className="text-sm text-[#29221F]/70 max-w-md mx-auto font-light leading-relaxed">
                    Nissi & Paul will personally review your event vision and respond within 24 hours with a curated consultation proposal.
                  </p>
                </div>
                <button
                  onClick={resetForm}
                  className="px-8 py-3 bg-[#29221F] text-[#FAF8F4] rounded-full text-xs uppercase tracking-widest font-medium hover:bg-[#29221F]/90 transition-colors"
                >
                  Return to Site
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="space-y-2 text-left">
                  <div className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.3em] text-[#C6A46C] font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>LET'S CREATE TOGETHER</span>
                  </div>
                  <h2 className="font-serif-editorial text-3xl md:text-4xl text-[#29221F]">
                    Curate Your Unforgettable Setting
                  </h2>
                  <p className="text-xs text-[#29221F]/70 font-light">
                    Share details about your celebration and let us tailor an extraordinary aesthetic journey.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 text-left text-xs">
                  {/* Service Pills Selector */}
                  <div className="space-y-2">
                    <label className="text-[11px] uppercase tracking-wider text-[#C6A46C] font-semibold block">
                      Services Needed
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['Tablescape Styling', 'Wedding Planning', 'Gift Hampers', 'Private Soirée'].map(
                        (svc) => {
                          const isSelected = formData.preferredServices.includes(svc);
                          return (
                            <button
                              type="button"
                              key={svc}
                              onClick={() => toggleService(svc)}
                              className={`px-3.5 py-1.5 rounded-full text-xs transition-all ${
                                isSelected
                                  ? 'bg-[#29221F] text-[#FAF8F4] border border-[#29221F]'
                                  : 'bg-[#FAF8F4] text-[#29221F]/70 border border-[#C6A46C]/30 hover:border-[#29221F]'
                              }`}
                            >
                              {svc}
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>

                  {/* Personal Contact Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider text-[#29221F]/70">Full Name</label>
                      <div className="relative">
                        <User className="w-3.5 h-3.5 absolute left-3 top-3 text-[#C6A46C]" />
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="Lady Eleanor Vance"
                          className="w-full pl-9 pr-3 py-2.5 bg-[#FAF8F4] border border-[#C6A46C]/30 rounded-xl focus:outline-none focus:border-[#C6A46C] text-xs text-[#29221F]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider text-[#29221F]/70">Email Address</label>
                      <div className="relative">
                        <Mail className="w-3.5 h-3.5 absolute left-3 top-3 text-[#C6A46C]" />
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="eleanor@vance-estate.com"
                          className="w-full pl-9 pr-3 py-2.5 bg-[#FAF8F4] border border-[#C6A46C]/30 rounded-xl focus:outline-none focus:border-[#C6A46C] text-xs text-[#29221F]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider text-[#29221F]/70">Event Date</label>
                      <div className="relative">
                        <Calendar className="w-3.5 h-3.5 absolute left-3 top-3 text-[#C6A46C]" />
                        <input
                          type="date"
                          value={formData.eventDate}
                          onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                          className="w-full pl-9 pr-3 py-2.5 bg-[#FAF8F4] border border-[#C6A46C]/30 rounded-xl focus:outline-none focus:border-[#C6A46C] text-xs text-[#29221F]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider text-[#29221F]/70">Estimated Guests</label>
                      <select
                        value={formData.guestCount}
                        onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                        className="w-full px-3 py-2.5 bg-[#FAF8F4] border border-[#C6A46C]/30 rounded-xl focus:outline-none focus:border-[#C6A46C] text-xs text-[#29221F]"
                      >
                        <option>Intimate (&lt;20 Guests)</option>
                        <option>20 - 60 Guests</option>
                        <option>60 - 150 Guests</option>
                        <option>150+ Guests</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-wider text-[#29221F]/70">Estimated Budget</label>
                      <select
                        value={formData.estimatedBudget}
                        onChange={(e) => setFormData({ ...formData, estimatedBudget: e.target.value })}
                        className="w-full px-3 py-2.5 bg-[#FAF8F4] border border-[#C6A46C]/30 rounded-xl focus:outline-none focus:border-[#C6A46C] text-xs text-[#29221F]"
                      >
                        <option>$3,000 - $8,000</option>
                        <option>$8,000 - $20,000</option>
                        <option>$20,000 - $50,000+</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-[#29221F]/70">Vision & Atmosphere Details</label>
                    <textarea
                      rows={3}
                      value={formData.visionDetails}
                      onChange={(e) => setFormData({ ...formData, visionDetails: e.target.value })}
                      placeholder="Describe your color palette, venue setting, preferred flora, or mood board..."
                      className="w-full p-3 bg-[#FAF8F4] border border-[#C6A46C]/30 rounded-xl focus:outline-none focus:border-[#C6A46C] text-xs text-[#29221F]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#29221F] text-[#FAF8F4] rounded-full text-xs uppercase tracking-widest font-medium hover:bg-[#29221F]/90 transition-colors flex items-center justify-center space-x-2"
                  >
                    <span>Submit Inquiry</span>
                    <Send className="w-3.5 h-3.5 text-[#C6A46C]" />
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
