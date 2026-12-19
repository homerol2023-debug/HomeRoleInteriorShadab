import React from 'react';
import { Compass, LayoutGrid, Archive, HeartHandshake } from 'lucide-react';

export const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: Compass,
      title: 'Personalised Designs',
      description: 'Living concepts tailored to your daily routines, color preferences, and family requirements.'
    },
    {
      icon: LayoutGrid,
      title: 'Thoughtful Space Planning',
      description: 'Optimising every square foot for easy movement, natural ventilation, and functional zoning.'
    },
    {
      icon: Archive,
      title: 'Smart Storage Solutions',
      description: 'Integrated modular wardrobes and kitchen cabinetry engineered to eliminate everyday clutter.'
    },
    {
      icon: HeartHandshake,
      title: 'Customer-Focused Approach',
      description: 'Transparent material selections, continuous project communication, and respectful collaboration.'
    }
  ];

  return (
    <section className="bg-[#F5F1E9] border-y border-[#263D30]/10 py-10 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {benefits.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                className="flex items-start gap-4 p-4 rounded-xs bg-[#FFFDF9]/60 border border-[#263D30]/5 hover:bg-[#FFFDF9] transition-colors"
              >
                <div className="p-2.5 rounded-xs bg-[#263D30] text-[#FFFDF9] shrink-0 mt-0.5 shadow-xs">
                  <IconComponent className="w-5 h-5 text-[#B59465]" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-base font-semibold text-[#192B21]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#73766F] leading-relaxed">
                    {item.description}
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
