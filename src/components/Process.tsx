import React from 'react';
import { ArrowRight, Calendar, Compass, FileCheck, Hammer } from 'lucide-react';

interface ProcessProps {
  onStartJourney: () => void;
}

export const Process: React.FC<ProcessProps> = ({ onStartJourney }) => {
  const steps = [
    {
      stepNumber: '01',
      icon: Calendar,
      title: 'Initial Consultation',
      description: 'We connect to understand your floor layout, aesthetic style, timeline expectations, and core interior priorities.'
    },
    {
      stepNumber: '02',
      icon: Compass,
      title: 'Design Discussion & Space Planning',
      description: 'We explore scaled 2D room layouts, functional zoning, storage configurations, and cohesive mood boards.'
    },
    {
      stepNumber: '03',
      icon: FileCheck,
      title: 'Scope, Materials & Budget Finalisation',
      description: 'We review material swatches, hardware brands, quartz stones, and transparent itemised price estimates.'
    },
    {
      stepNumber: '04',
      icon: Hammer,
      title: 'Project Execution & Handover',
      description: 'Supervised factory woodwork production, on-site assembly, thorough quality checks, and clean final handover.'
    }
  ];

  return (
    <section id="how-it-works" className="bg-[#F5F1E9] py-16 lg:py-24 border-b border-[#263D30]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="text-xs uppercase font-semibold tracking-widest text-[#B59465]">
              Seamless Experience
            </span>
            <span className="h-px w-6 bg-[#B59465]/40" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#192B21] tracking-tight">
            How It Works
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#73766F] leading-relaxed">
            A clear, collaborative four-step journey from your initial thoughts to moving into your beautifully crafted home.
          </p>
        </div>

        {/* Process Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="relative bg-[#FFFDF9] p-6 rounded-xs border border-[#263D30]/10 flex flex-col justify-between shadow-2xs hover:shadow-md transition-shadow"
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif text-3xl font-bold text-[#B59465]">
                      {item.stepNumber}
                    </span>
                    <div className="p-2.5 bg-[#F5F1E9] text-[#263D30] rounded-xs">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-serif text-lg font-bold text-[#192B21] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#73766F] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#263D30]/8 flex items-center gap-1.5 text-xs text-[#263D30] font-medium">
                  <span>Phase {idx + 1}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Deliverable Clarification Notice & CTA */}
        <div className="mt-12 p-6 rounded-xs bg-[#FFFDF9] border border-[#263D30]/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-xs sm:text-sm text-[#73766F] leading-relaxed max-w-2xl">
            <span className="font-semibold text-[#192B21]">Please note: </span>
            Exact deliverables, work schedules, material selections, and site arrangements are confirmed directly with HomeRole Interior during the initial discovery discussion.
          </div>
          <button
            type="button"
            onClick={onStartJourney}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#FFFDF9] bg-[#263D30] hover:bg-[#192B21] transition-colors rounded-xs shadow-xs shrink-0 whitespace-nowrap"
          >
            <span>Begin Your Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

      </div>
    </section>
  );
};
