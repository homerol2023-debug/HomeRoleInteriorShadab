import React from 'react';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export const AnnouncementBar: React.FC = () => {
  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#192B21] text-[#F5F1E9] text-xs sm:text-sm py-2 px-4 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 text-center">
        <span className="font-medium tracking-wide">
          {siteConfig.announcement}
        </span>
        <a
          href="#contact"
          onClick={scrollToContact}
          className="inline-flex items-center gap-1 font-semibold text-[#B59465] hover:text-[#FFFDF9] underline underline-offset-4 transition-colors whitespace-nowrap"
        >
          <span>Schedule Discussion</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
