import React from 'react';
import { Quote, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface TestimonialsProps {
  onStartDiscussion: () => void;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ onStartDiscussion }) => {
  return (
    <section className="bg-[#FFFDF9] py-16 lg:py-20 border-b border-[#263D30]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Container */}
        <div className="max-w-4xl mx-auto text-center bg-[#F5F1E9] border border-[#263D30]/12 rounded-xs p-8 sm:p-12 relative overflow-hidden shadow-2xs">
          
          <div className="inline-flex p-3 bg-[#263D30] text-[#B59465] rounded-xs mb-6 shadow-xs">
            <Quote className="w-6 h-6" aria-hidden="true" />
          </div>

          <span className="text-xs uppercase font-semibold tracking-widest text-[#B59465] block mb-2">
            Client Stories & Experiences
          </span>

          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#192B21] tracking-tight max-w-xl mx-auto">
            Be Our Next Happy Homeowner Story
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#73766F] leading-relaxed max-w-2xl mx-auto">
            At {siteConfig.businessName}, we believe in authentic relationships built one home at a time. As we craft tailored interiors across Sohna and Gurugram, we look forward to partnering with you on your home journey.
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={onStartDiscussion}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-medium text-[#FFFDF9] bg-[#263D30] hover:bg-[#192B21] transition-all rounded-xs shadow-xs"
            >
              <span>Start Your Design Discussion</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 text-[11px] text-[#73766F]">
            Serving Sohna, Golf Course Ext Road, Sohna Road & New Gurugram
          </div>

        </div>

      </div>
    </section>
  );
};
