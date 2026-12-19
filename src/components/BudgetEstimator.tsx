import React, { useState, useMemo } from 'react';
import { Calculator, ArrowRight, Info, Check, ShieldAlert } from 'lucide-react';
import { budgetConfig, calculateBudget, formatINR } from '../data/budgetConfig';

export interface BudgetEnquiryData {
  propertyType: string;
  propertyTypeLabel: string;
  areaSqFt: number;
  finishLevel: string;
  finishLevelLabel: string;
  scope: string;
  scopeLabel: string;
  estimatedMin: string;
  estimatedMax: string;
}

interface BudgetEstimatorProps {
  onEnquireBudget: (data: BudgetEnquiryData) => void;
}

export const BudgetEstimator: React.FC<BudgetEstimatorProps> = ({ onEnquireBudget }) => {
  const [propertyType, setPropertyType] = useState<string>('apartment');
  const [areaInput, setAreaInput] = useState<number>(1400);
  const [finishLevel, setFinishLevel] = useState<string>('contemporary');
  const [scope, setScope] = useState<string>('complete');
  const [areaError, setAreaError] = useState<string | null>(null);

  const selectedProperty = useMemo(() => {
    return budgetConfig.propertyTypes.find(p => p.id === propertyType) || budgetConfig.propertyTypes[0];
  }, [propertyType]);

  const selectedFinish = useMemo(() => {
    return budgetConfig.finishLevels.find(f => f.id === finishLevel) || budgetConfig.finishLevels[1];
  }, [finishLevel]);

  const selectedScope = useMemo(() => {
    return budgetConfig.scopes.find(s => s.id === scope) || budgetConfig.scopes[0];
  }, [scope]);

  // Handle area change with validation
  const handleAreaChange = (val: number) => {
    setAreaInput(val);
    if (isNaN(val) || val < 300) {
      setAreaError('Area must be at least 300 sq. ft.');
    } else if (val > 15000) {
      setAreaError('For estates larger than 15,000 sq. ft., please contact us directly.');
    } else {
      setAreaError(null);
    }
  };

  const calculation = useMemo(() => {
    return calculateBudget(propertyType, areaInput, finishLevel, scope);
  }, [propertyType, areaInput, finishLevel, scope]);

  const handleEnquire = () => {
    onEnquireBudget({
      propertyType,
      propertyTypeLabel: selectedProperty.label,
      areaSqFt: areaInput,
      finishLevel,
      finishLevelLabel: selectedFinish.label,
      scope,
      scopeLabel: selectedScope.label,
      estimatedMin: calculation.formattedMin,
      estimatedMax: calculation.formattedMax,
    });
  };

  return (
    <section id="estimator" className="bg-[#FFFDF9] py-16 lg:py-24 border-b border-[#263D30]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs uppercase font-semibold tracking-widest text-[#B59465]">
              Interactive Tool
            </span>
            <span className="h-px w-6 bg-[#B59465]/40" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#192B21] tracking-tight">
            Interior Budget Estimator
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#73766F] leading-relaxed">
            Get an instant, realistic budget range for your home in Sohna or Gurugram based on your floor area, preferred materials, and project scope.
          </p>
        </div>

        {/* Estimator Card / 2-Column Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-[#F5F1E9] p-6 sm:p-8 rounded-xs border border-[#263D30]/12 space-y-6">
            
            {/* Step 1: Property Type */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#192B21] mb-2">
                1. Select Property Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {budgetConfig.propertyTypes.map((pt) => (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => {
                      setPropertyType(pt.id);
                      setAreaInput(pt.defaultAreaSqFt);
                    }}
                    className={`p-3 text-left rounded-xs text-xs sm:text-sm font-medium transition-all border ${
                      propertyType === pt.id
                        ? 'bg-[#263D30] text-[#FFFDF9] border-[#263D30] shadow-xs'
                        : 'bg-[#FFFDF9] text-[#192B21] border-[#263D30]/10 hover:border-[#263D30]/30'
                    }`}
                  >
                    {pt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Carpet / Built-up Area */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="area-slider" className="text-xs font-semibold uppercase tracking-wider text-[#192B21]">
                  2. Approximate Area (sq. ft.)
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min="300"
                    max="10000"
                    step="50"
                    value={areaInput}
                    onChange={(e) => handleAreaChange(Number(e.target.value))}
                    className="w-24 text-right px-2.5 py-1 text-sm font-medium bg-[#FFFDF9] border border-[#263D30]/20 rounded-xs text-[#192B21] focus:ring-1 focus:ring-[#263D30] focus:border-[#263D30]"
                    aria-label="Enter approximate area in square feet"
                  />
                  <span className="text-xs text-[#73766F]">sq.ft</span>
                </div>
              </div>

              {/* Slider */}
              <input
                id="area-slider"
                type="range"
                min="400"
                max="4500"
                step="50"
                value={areaInput}
                onChange={(e) => handleAreaChange(Number(e.target.value))}
                className="w-full accent-[#263D30] h-1.5 bg-[#FFFDF9] rounded-xs cursor-pointer"
                aria-label="Area in square feet slider"
              />
              <div className="flex justify-between text-[11px] text-[#73766F] mt-1">
                <span>400 sq.ft (1BHK)</span>
                <span>1,400 sq.ft (2-3BHK)</span>
                <span>2,500 sq.ft (4BHK)</span>
                <span>4,500+ sq.ft</span>
              </div>

              {areaError && (
                <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                  {areaError}
                </p>
              )}
            </div>

            {/* Step 3: Finish & Material Level */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#192B21] mb-2">
                3. Material & Finish Level
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {budgetConfig.finishLevels.map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => setFinishLevel(lvl.id)}
                    className={`p-3.5 text-left rounded-xs transition-all border flex flex-col justify-between ${
                      finishLevel === lvl.id
                        ? 'bg-[#263D30] text-[#FFFDF9] border-[#263D30] shadow-xs'
                        : 'bg-[#FFFDF9] text-[#192B21] border-[#263D30]/10 hover:border-[#263D30]/30'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-serif font-bold text-sm">{lvl.label}</span>
                        {finishLevel === lvl.id && <Check className="w-4 h-4 text-[#B59465]" />}
                      </div>
                      <span className={`text-[11px] block mt-0.5 ${finishLevel === lvl.id ? 'text-[#B59465]' : 'text-[#73766F]'}`}>
                        {lvl.tagline}
                      </span>
                    </div>
                    <span className="text-[11px] mt-2 block opacity-90">
                      ₹{lvl.minRatePerSqFt} - ₹{lvl.maxRatePerSqFt} / sq.ft
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Project Scope */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#192B21] mb-2">
                4. Project Scope
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {budgetConfig.scopes.map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setScope(sc.id)}
                    className={`p-3 text-left rounded-xs transition-all border ${
                      scope === sc.id
                        ? 'bg-[#263D30] text-[#FFFDF9] border-[#263D30] shadow-xs'
                        : 'bg-[#FFFDF9] text-[#192B21] border-[#263D30]/10 hover:border-[#263D30]/30'
                    }`}
                  >
                    <div className="font-serif font-bold text-sm">{sc.label}</div>
                    <div className={`text-xs mt-1 leading-snug ${scope === sc.id ? 'text-[#F5F1E9]/80' : 'text-[#73766F]'}`}>
                      {sc.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Results Column */}
          <div className="lg:col-span-5 bg-[#FFFDF9] p-6 sm:p-8 rounded-xs border border-[#263D30]/20 shadow-md space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-[#263D30]/10">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-[#263D30]" aria-hidden="true" />
                <h3 className="font-serif text-lg font-bold text-[#192B21]">
                  Estimated Budget
                </h3>
              </div>
              <span className="text-xs uppercase font-semibold text-[#B59465]">
                {selectedFinish.label} Tier
              </span>
            </div>

            {/* Price Display */}
            <div className="bg-[#F5F1E9] p-5 rounded-xs border border-[#263D30]/10">
              <span className="text-xs uppercase tracking-wider text-[#73766F] block">
                Estimated Price Range (INR)
              </span>
              <div className="mt-1 font-serif text-2xl sm:text-3xl font-extrabold text-[#192B21] tracking-tight">
                {calculation.formattedMin} &ndash; {calculation.formattedMax}
              </div>
              <div className="mt-1 text-xs text-[#73766F]">
                Approx. ₹{calculation.perSqFtMin} &ndash; ₹{calculation.perSqFtMax} per sq. ft. for {areaInput} sq.ft
              </div>
            </div>

            {/* Key Inclusions for selected finish */}
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#192B21] block">
                What this estimate includes:
              </span>
              <ul className="space-y-1.5 text-xs text-[#73766F]">
                {selectedFinish.specifications.map((spec, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#263D30] shrink-0" aria-hidden="true" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action CTA: Enquire with this budget */}
            <button
              type="button"
              onClick={handleEnquire}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-[#FFFDF9] bg-[#263D30] hover:bg-[#192B21] transition-all rounded-xs shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263D30]"
            >
              <span>Enquire About This Budget</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            {/* Clear Illustrative Disclaimer */}
            <div className="pt-2 border-t border-[#263D30]/10 flex items-start gap-2 text-[11px] text-[#73766F] leading-relaxed">
              <Info className="w-4 h-4 text-[#B59465] shrink-0 mt-0.5" aria-hidden="true" />
              <p>{budgetConfig.disclaimer}</p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
