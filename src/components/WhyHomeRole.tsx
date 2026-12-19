import React from 'react';
import { Heart, Sparkles, ShieldCheck, MessagesSquare } from 'lucide-react';

export const WhyHomeRole: React.FC = () => {
  const reasons = [
    {
      icon: Heart,
      title: "Designed Around Your Lifestyle",
      description: "We don't impose generic templates. Every layout, wardrobe shelf, and counter height is designed around how your family lives and works."
    },
    {
      icon: Sparkles,
      title: "Beautiful and Functional Spaces",
      description: "We believe true luxury is everyday ease. Our interiors balance editorial warmth with practical, low-maintenance surfaces and durable hardware."
    },
    {
      icon: ShieldCheck,
      title: "Thoughtful Material Selection",
      description: "We specify authentic, branded materials suited to Haryana's climate—calibrated plywood, moisture-resistant laminates, and genuine quartz."
    },
    {
      icon: MessagesSquare,
      title: "Clear Project Discussions",
      description: "No hidden costs or unexpected surprises. You receive transparent material specifications, clear drawings, and structured communication throughout."
    }
  ];

  return (
    <section className="bg-[#F5F1E9] py-16 lg:py-24 border-b border-[#263D30]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="text-xs uppercase font-semibold tracking-widest text-[#B59465]">
              Our Commitment
            </span>
            <span className="h-px w-6 bg-[#B59465]/40" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#192B21] tracking-tight">
            Why Choose HomeRole Interior
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#73766F] leading-relaxed">
            A grounded, design-led partnership dedicated to creating your home with care, craft, and honesty.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <div
                key={i}
                className="bg-[#FFFDF9] p-6 rounded-xs border border-[#263D30]/10 flex flex-col justify-between hover:border-[#263D30]/30 transition-all duration-300 shadow-2xs hover:shadow-sm"
              >
                <div>
                  <div className="w-10 h-10 rounded-xs bg-[#263D30] text-[#B59465] flex items-center justify-center mb-5 shadow-xs">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#192B21] mb-2.5">
                    {r.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#73766F] leading-relaxed">
                    {r.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
