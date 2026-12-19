import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { servicesData, InteriorService } from '../data/services';

interface ServicesProps {
  onSelectService: (service: InteriorService) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="bg-[#FFFDF9] py-16 lg:py-24 border-b border-[#263D30]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs uppercase font-semibold tracking-widest text-[#B59465]">
              Tailored Solutions
            </span>
            <span className="h-px w-6 bg-[#B59465]/40" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#192B21] tracking-tight">
            Interior Design Services
          </h2>
          <p className="mt-3 text-base text-[#73766F] leading-relaxed">
            From precision modular woodwork to complete home turnkey execution, explore our comprehensive residential interior offerings designed for residences in Sohna and Gurugram.
          </p>
        </div>

        {/* Services Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col justify-between bg-[#FFFDF9] rounded-xs border border-[#263D30]/12 hover:border-[#263D30]/30 transition-all duration-300 hover:shadow-md overflow-hidden"
            >
              <div>
                {/* Service Card Image */}
                <div className="relative aspect-4/3 overflow-hidden bg-[#F5F1E9]">
                  <img
                    src={service.image}
                    alt={service.altText}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      // Fallback image handling
                      const target = e.currentTarget;
                      if (!target.src.includes('homerole_')) {
                        target.src = '/src/assets/images/homerole_hero_living_room_1793082716569.jpg';
                      }
                    }}
                  />
                  <div className="absolute top-3 left-3 bg-[#192B21]/90 backdrop-blur-xs text-[#FFFDF9] text-[11px] font-medium tracking-wide uppercase px-2.5 py-1 rounded-xs">
                    {service.category}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5">
                  <h3 className="font-serif text-lg font-bold text-[#192B21] group-hover:text-[#263D30] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#73766F] leading-relaxed line-clamp-3">
                    {service.shortDescription}
                  </p>

                  {/* Highlights */}
                  <div className="mt-4 pt-3 border-t border-[#263D30]/8 flex flex-wrap gap-1.5">
                    {service.features.slice(0, 2).map((feat, i) => (
                      <span
                        key={i}
                        className="text-[11px] text-[#263D30] bg-[#F5F1E9] px-2 py-0.5 rounded-xs font-medium"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-5 pt-0">
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="w-full inline-flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-[#192B21] bg-[#F5F1E9] hover:bg-[#263D30] hover:text-[#FFFDF9] transition-all rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263D30]"
                >
                  <span>Enquire for {service.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
