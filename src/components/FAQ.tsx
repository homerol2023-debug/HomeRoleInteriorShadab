import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { faqsData } from '../data/faqData';

export const FAQ: React.FC = () => {
  // Store open index; first open by default
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="bg-[#FFFDF9] py-16 lg:py-24 border-b border-[#263D30]/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="text-xs uppercase font-semibold tracking-widest text-[#B59465]">
              Common Inquiries
            </span>
            <span className="h-px w-6 bg-[#B59465]/40" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#192B21] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#73766F] leading-relaxed">
            Essential information regarding our service areas in Sohna and Gurugram, budget expectations, and consultation process.
          </p>
        </div>

        {/* Accessible Accordion List */}
        <div className="space-y-3.5">
          {faqsData.map((faq, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div
                key={index}
                className="bg-[#F5F1E9] border border-[#263D30]/10 rounded-xs overflow-hidden transition-all duration-200"
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleAccordion(index)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 font-serif text-base sm:text-lg font-bold text-[#192B21] hover:text-[#263D30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263D30]"
                  >
                    <span>{faq.question}</span>
                    <span className="p-1 rounded-xs bg-[#FFFDF9] text-[#263D30] shrink-0 border border-[#263D30]/10">
                      {isOpen ? (
                        <Minus className="w-4 h-4 text-[#B59465]" aria-hidden="true" />
                      ) : (
                        <Plus className="w-4 h-4 text-[#263D30]" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-[#73766F] leading-relaxed border-t border-[#263D30]/6"
                  >
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
