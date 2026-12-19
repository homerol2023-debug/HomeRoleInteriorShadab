import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface HeroProps {
  onBookConsultation: () => void;
  onExploreDesigns: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookConsultation, onExploreDesigns }) => {
  return (
    <section id="home" className="relative bg-[#FFFDF9] overflow-hidden pt-6 pb-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            
            {/* Eyebrow */}
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-semibold tracking-widest text-[#B59465]">
                {siteConfig.eyebrow}
              </span>
              <span className="h-px w-8 bg-[#B59465]/40" aria-hidden="true" />
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-[#192B21] tracking-tight leading-[1.15] text-balance">
              Your Home.{' '}
              <span className="italic font-normal text-[#263D30]">Your Style.</span>{' '}
              <br className="hidden sm:inline" />
              Your Story.
            </h1>

            {/* Supporting Prose */}
            <p className="text-base sm:text-lg text-[#73766F] leading-relaxed max-w-xl">
              Thoughtfully designed interiors that bring comfort, functionality and timeless beauty to the place you call home.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                onClick={onBookConsultation}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#FFFDF9] bg-[#263D30] hover:bg-[#192B21] transition-all rounded-xs shadow-xs hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#263D30]"
              >
                <span>Book a Free Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                onClick={onExploreDesigns}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-[#192B21] bg-[#F5F1E9] hover:bg-[#EAE4D7] transition-all rounded-xs border border-[#263D30]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#263D30]"
              >
                Explore Our Designs
              </button>
            </div>

            {/* Quiet Supporting Notice */}
            <div className="pt-3 border-t border-[#263D30]/10 flex items-center gap-2 text-xs text-[#73766F]">
              <Sparkles className="w-3.5 h-3.5 text-[#B59465] shrink-0" aria-hidden="true" />
              <span>Personalised residential spaces crafted for homeowners in Sohna & Gurugram.</span>
            </div>

          </div>

          {/* Right Column: Hero Architectural Photograph */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-xs overflow-hidden border border-[#263D30]/10 shadow-lg bg-[#F5F1E9]">
              <img
                src="/images/hero-living-room.jpg"
                alt="Contemporary luxury living room interior with oak fluted wall slats, plush beige sofa and warm ambient lighting"
                className="w-full h-auto aspect-4/3 sm:aspect-16/10 lg:aspect-4/3 object-cover transition-transform duration-700 hover:scale-[1.02]"
                loading="eager"
                fetchPriority="high"
                onError={(e) => {
                  // Fallback to direct generated asset if public URL needs time to index
                  const target = e.currentTarget;
                  if (!target.src.includes('homerole_hero_living_room')) {
                    target.src = '/src/assets/images/homerole_hero_living_room_1793082716569.jpg';
                  }
                }}
              />
              {/* Subtle architectural caption strip */}
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-[#192B21]/80 via-[#192B21]/40 to-transparent text-[#FFFDF9] flex items-center justify-between text-xs">
                <span className="font-medium tracking-wide">Modern Residential Living Concept</span>
                <span className="text-[#B59465] font-serif italic">Sohna & Gurugram</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
