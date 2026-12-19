import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { siteConfig, isWhatsAppConfigured } from '../data/siteConfig';

export const WhatsAppButton: React.FC = () => {
  const [showConfigHint, setShowConfigHint] = useState(false);

  const configured = isWhatsAppConfigured(siteConfig.whatsappNumber);
  const cleanNumber = siteConfig.whatsappNumber.replace(/\D/g, '');
  const encodedText = encodeURIComponent(siteConfig.defaultWhatsAppMessage);
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodedText}`;

  const buttonClasses =
    'group relative flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-[#FFFDF9] p-3.5 sm:px-4 sm:py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]';

  return (
    <>
      <aside aria-label="Quick contact" className="fixed bottom-6 right-6 z-40 flex items-center">
        {configured ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses}
            aria-label={`Chat with ${siteConfig.businessName} on WhatsApp (${siteConfig.whatsappDisplay})`}
          >
            <MessageCircle className="w-6 h-6 fill-current" aria-hidden="true" />
            <span className="hidden sm:inline-block text-xs font-semibold tracking-wide whitespace-nowrap">
              Chat with Us
            </span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setShowConfigHint(true)}
            className={buttonClasses}
            aria-label={`Chat with ${siteConfig.businessName} on WhatsApp`}
          >
            <MessageCircle className="w-6 h-6 fill-current" aria-hidden="true" />
            <span className="hidden sm:inline-block text-xs font-semibold tracking-wide whitespace-nowrap">
              Chat with Us
            </span>
          </button>
        )}
      </aside>

      {/* Owner Configuration Note Modal */}
      {showConfigHint && (
        <div
          className="fixed inset-0 z-50 bg-[#192B21]/70 backdrop-blur-xs flex items-center justify-center p-4 text-[#192B21]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-modal-title"
        >
          <div className="bg-[#FFFDF9] rounded-xs border border-[#263D30]/20 max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#263D30]/10 pb-3">
              <div className="flex items-center gap-2 text-[#25D366]">
                <MessageCircle className="w-5 h-5 fill-current" />
                <h3 id="wa-modal-title" className="font-serif text-base font-bold text-[#192B21]">
                  WhatsApp Channel Setup
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowConfigHint(false)}
                className="p-1 text-[#73766F] hover:text-[#192B21]"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#73766F] leading-relaxed">
              This floating button is ready to connect with your clients on WhatsApp.
            </p>

            <div className="bg-[#F5F1E9] p-3 rounded-xs border border-[#263D30]/10 text-xs text-[#192B21] space-y-1">
              <span className="font-semibold block">Owner Action:</span>
              <p className="text-[#73766F]">
                Open <code>src/data/siteConfig.ts</code> and update <code>whatsappNumber</code> with your 10-12 digit Indian business phone number.
              </p>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setShowConfigHint(false)}
                className="px-4 py-2 text-xs font-semibold text-[#FFFDF9] bg-[#263D30] hover:bg-[#192B21] rounded-xs transition-colors"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
