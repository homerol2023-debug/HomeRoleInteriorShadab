import React from 'react';
import { MessageSquareText, Maximize2, Layers, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export const About: React.FC = () => {
  const pillars = [
    {
      icon: MessageSquareText,
      title: "Personalised Design Discussions",
      description: "We listen carefully to how you cook, unwind, work, and host, translating your lifestyle habits into tailored spatial concepts."
    },
    {
      icon: Maximize2,
      title: "Practical Space Utilisation",
      description: "Every layout maximizes room proportions, natural sunlight, circulation, and discreet storage without crowding living zones."
    },
    {
      icon: Layers,
      title: "Thoughtful Material Selection",
      description: "Guidance on durable plywood grades, moisture-resistant hardware, quartz counters, and low-VOC finishes suited for Indian climates."
    },
    {
      icon: CheckCircle2,
      title: "Clear Project Communication",
      description: "Transparent scope discussions, honest estimates, and structured milestones so you always know what comes next."
    }
  ];

  return (
    <section id="about" className="bg-[#F5F1E9] py-16 lg:py-24 border-b border-[#263D30]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image Collage */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative rounded-xs overflow-hidden border border-[#263D30]/10 shadow-md bg-[#FFFDF9]">
              <img
                src="./images/interior-styling.jpg"
                alt="Refined interior details with natural stone textures, ceramic vessels and warm lighting"
                className="w-full h-auto aspect-4/3 object-cover"
                loading="lazy"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.dataset.fallbackApplied) {
                    target.dataset.fallbackApplied = 'true';
                    target.src = './images/hero-living-room.jpg';
                  }
                }}
              />
              <div className="p-4 bg-[#FFFDF9] border-t border-[#263D30]/10">
                <p className="font-serif italic text-sm text-[#192B21]">
                  &ldquo;A home should be a reflection of who you are and a sanctuary for how you live.&rdquo;
                </p>
                <p className="mt-1 text-xs uppercase tracking-widest text-[#B59465] font-sans font-semibold">
                  HomeRole Studio Philosophy
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy & Pillars */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-semibold tracking-widest text-[#B59465]">
                About HomeRole Interior
              </span>
              <span className="h-px w-6 bg-[#B59465]/40" aria-hidden="true" />
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#192B21] tracking-tight leading-snug">
              Good Design Feels Like Home.
            </h2>

            <p className="text-base text-[#73766F] leading-relaxed">
              Based in Sohna, {siteConfig.businessName} was established to help homeowners in Sohna and Gurugram create residences that are as functional and comfortable as they are aesthetically captivating.
            </p>

            <p className="text-sm sm:text-base text-[#73766F] leading-relaxed">
              We understand that designing an interior in Haryana’s dynamic residential hubs—from high-rise apartments to builder floors and standalone villas—requires attention to local climatic demands, family living patterns, and durable, genuine craftsmanship.
            </p>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div key={idx} className="space-y-1.5 p-3.5 rounded-xs bg-[#FFFDF9] border border-[#263D30]/8 shadow-2xs">
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-xs bg-[#263D30] text-[#B59465]">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <h3 className="font-serif text-sm font-semibold text-[#192B21]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[#73766F] leading-relaxed pl-8">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
