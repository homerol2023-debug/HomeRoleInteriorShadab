import React, { useState } from 'react';
import { ArrowUp, Phone, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { servicesData } from '../data/services';
import { SocialLinks } from './SocialLinks';

interface FooterProps {
  onBookConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onBookConsultation }) => {
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#192B21] text-[#F5F1E9] pt-16 pb-12 border-t border-[#263D30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#263D30]">
          
          {/* Brand & Studio Summary */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-2xl font-bold tracking-tight text-[#FFFDF9]">
                HomeRole
              </span>
              <span className="text-xs uppercase font-sans font-semibold tracking-widest text-[#B59465]">
                Interior
              </span>
            </div>
            <p className="text-sm text-[#F5F1E9]/75 leading-relaxed max-w-sm">
              Thoughtful residential interior design studio serving Sohna and Gurugram, Haryana. Crafting bespoke spaces that balance comfort, ergonomics, and timeless modern aesthetics.
            </p>
            <div className="pt-2 space-y-2 text-xs text-[#B59465]">
              <div>Location: {siteConfig.location.displayString}</div>
              <div>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(siteConfig.defaultWhatsAppMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F5F1E9]/90 hover:text-[#FFFDF9] transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#B59465]" aria-hidden="true" />
                  <span>WhatsApp: {siteConfig.whatsappDisplay}</span>
                </a>
              </div>
            </div>
            <div className="pt-3 space-y-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#B59465] block">
                Follow Us
              </span>
              <SocialLinks variant="dark" showLabels />
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#B59465]">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#F5F1E9]/80">
              <li>
                <button
                  type="button"
                  onClick={() => handleScrollTo('home')}
                  className="hover:text-[#FFFDF9] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleScrollTo('services')}
                  className="hover:text-[#FFFDF9] transition-colors"
                >
                  Interior Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleScrollTo('gallery')}
                  className="hover:text-[#FFFDF9] transition-colors"
                >
                  Design Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleScrollTo('how-it-works')}
                  className="hover:text-[#FFFDF9] transition-colors"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleScrollTo('estimator')}
                  className="hover:text-[#FFFDF9] transition-colors"
                >
                  Budget Estimator
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleScrollTo('about')}
                  className="hover:text-[#FFFDF9] transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleScrollTo('faqs')}
                  className="hover:text-[#FFFDF9] transition-colors"
                >
                  FAQs
                </button>
              </li>
            </ul>
          </div>

          {/* Interior Services Links */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#B59465]">
              Services
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-xs text-[#F5F1E9]/80">
              {servicesData.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => handleScrollTo('services')}
                    className="hover:text-[#FFFDF9] text-left transition-colors"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <button
                type="button"
                onClick={onBookConsultation}
                className="inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-[#192B21] bg-[#F5F1E9] hover:bg-[#FFFDF9] rounded-xs transition-colors shadow-xs"
              >
                Schedule Consultation
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5F1E9]/60">
          <div>
            &copy; {currentYear} {siteConfig.businessName}. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setPrivacyModalOpen(true)}
              className="hover:text-[#FFFDF9] transition-colors underline underline-offset-4"
            >
              Privacy Notice
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => handleScrollTo('home')}
              className="inline-flex items-center gap-1 hover:text-[#FFFDF9] transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

      </div>

      {/* Privacy Policy Modal */}
      {privacyModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#192B21]/80 backdrop-blur-xs flex items-center justify-center p-4 text-[#192B21]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-title"
        >
          <div className="bg-[#FFFDF9] rounded-xs border border-[#263D30]/20 max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#263D30]/10 pb-3">
              <h3 id="privacy-title" className="font-serif text-lg font-bold text-[#192B21]">
                Privacy Notice & Policy
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyModalOpen(false)}
                className="p-1 text-[#73766F] hover:text-[#192B21]"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs text-[#73766F] leading-relaxed space-y-2 max-h-72 overflow-y-auto pr-2">
              <p>
                <strong>{siteConfig.businessName}</strong> respects the privacy of every client and website visitor. This website operates as a client-side static application without backend tracking, tracking cookies, or automated advertisement profiling.
              </p>
              <p>
                <strong>Inquiry Information:</strong> When you complete our consultation form, the information is used solely to prepare a direct communication via WhatsApp with our interior design studio. We do not sell, rent, or distribute your phone number or project information to third-party telemarketers.
              </p>
              <p>
                <strong>Location:</strong> Our services are based in Sohna, Gurugram, Haryana, India. For inquiries or privacy questions, connect directly via our consultation channels.
              </p>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-[#FFFDF9] bg-[#263D30] hover:bg-[#192B21] rounded-xs transition-colors"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
