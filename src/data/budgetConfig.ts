/**
 * HOMEROLE INTERIOR - BUDGET ESTIMATOR CONFIGURATION
 * 
 * Configurable rate assumptions (per sq. ft.) for Indian residential interiors.
 * Owner notice: Adjust these baseline rates to match your studio's operational pricing.
 * These are illustrative benchmarks and do not constitute a formal contractual quote.
 */

export interface FinishLevelConfig {
  id: 'essential' | 'contemporary' | 'premium';
  label: string;
  tagline: string;
  description: string;
  // Baseline rate per sq. ft. in INR (Low and High range)
  minRatePerSqFt: number;
  maxRatePerSqFt: number;
  specifications: string[];
}

export interface PropertyTypeConfig {
  id: 'apartment' | 'builder_floor' | 'independent_house';
  label: string;
  defaultAreaSqFt: number;
  minAreaSqFt: number;
  maxAreaSqFt: number;
  factor: number; // Slight architectural multiplier (e.g. plumbing/structural nuances)
}

export interface ScopeConfig {
  id: 'complete' | 'selected';
  label: string;
  description: string;
  factor: number; // Factor applied to complete home estimate
}

export interface BudgetConfig {
  disclaimer: string;
  propertyTypes: PropertyTypeConfig[];
  finishLevels: FinishLevelConfig[];
  scopes: ScopeConfig[];
}

export const budgetConfig: BudgetConfig = {
  disclaimer: "This budget estimate is illustrative and provided for preliminary planning only. Final quotations depend on precise site measurements, structural layouts, custom woodwork specifications, hardware brand selections, and finish choices.",
  propertyTypes: [
    {
      id: 'apartment',
      label: 'Apartment / High-Rise',
      defaultAreaSqFt: 1400,
      minAreaSqFt: 400,
      maxAreaSqFt: 5000,
      factor: 1.0
    },
    {
      id: 'builder_floor',
      label: 'Builder Floor',
      defaultAreaSqFt: 1800,
      minAreaSqFt: 600,
      maxAreaSqFt: 6000,
      factor: 1.05
    },
    {
      id: 'independent_house',
      label: 'Independent House / Villa',
      defaultAreaSqFt: 2400,
      minAreaSqFt: 800,
      maxAreaSqFt: 10000,
      factor: 1.12
    }
  ],
  finishLevels: [
    {
      id: 'essential',
      label: 'Essential',
      tagline: 'Practical & Clean',
      description: 'Durable BWR/commercial plywood, standard matte laminates, reliable soft-close hardware, essential ceiling coves.',
      minRatePerSqFt: 850,
      maxRatePerSqFt: 1100,
      specifications: [
        'Commercial BWR Plywood base',
        '0.8mm - 1.0mm Matte laminate finishes',
        'Hettich / Hafele basic soft-close hinges',
        'Standard acrylic emulsion paint & basic coves'
      ]
    },
    {
      id: 'contemporary',
      label: 'Contemporary',
      tagline: 'Refined & Modern',
      description: 'BWP marine plywood, high-gloss / textured acrylics, fluted wall accents, warm cove LED channels, premium quartz.',
      minRatePerSqFt: 1250,
      maxRatePerSqFt: 1650,
      specifications: [
        'Boiling Water Proof (BWP) calibrated plywood',
        'Textured, anti-fingerprint laminates & acrylics',
        'Concealed profile handles & warm linear lighting',
        'Quartz countertops & architectural fluted panels'
      ]
    },
    {
      id: 'premium',
      label: 'Premium Luxury',
      tagline: 'Artisanal & Bespoke',
      description: 'HDHMR / Marine ply, natural wood veneers, tinted glass wardrobes with profile LEDs, Italian marble accents, smart lighting.',
      minRatePerSqFt: 1850,
      maxRatePerSqFt: 2500,
      specifications: [
        'Premium HDHMR / Marine Grade construction',
        'Natural wood veneers with PU polish / fluted marble',
        'Tinted bronze glass wardrobes with internal illumination',
        'Smart architectural magnetic track & cove lighting'
      ]
    }
  ],
  scopes: [
    {
      id: 'complete',
      label: 'Complete Home Interior',
      description: 'Full woodwork, kitchen, wardrobes, false ceilings, lighting & wall finishes across all rooms.',
      factor: 1.0
    },
    {
      id: 'selected',
      label: 'Selected Priority Rooms',
      description: 'Modular kitchen and essential master suite/living space woodwork.',
      factor: 0.6
    }
  ]
};

/**
 * Calculates budget range in INR
 */
export function calculateBudget(
  propertyTypeId: string,
  areaSqFt: number,
  finishLevelId: string,
  scopeId: string
): { min: number; max: number; formattedMin: string; formattedMax: string; perSqFtMin: number; perSqFtMax: number } {
  const property = budgetConfig.propertyTypes.find(p => p.id === propertyTypeId) || budgetConfig.propertyTypes[0];
  const finish = budgetConfig.finishLevels.find(f => f.id === finishLevelId) || budgetConfig.finishLevels[1];
  const scope = budgetConfig.scopes.find(s => s.id === scopeId) || budgetConfig.scopes[0];

  const validArea = Math.max(property.minAreaSqFt, Math.min(property.maxAreaSqFt, areaSqFt || property.defaultAreaSqFt));

  const rawMin = validArea * finish.minRatePerSqFt * property.factor * scope.factor;
  const rawMax = validArea * finish.maxRatePerSqFt * property.factor * scope.factor;

  // Round to nearest thousand for clean readability
  const min = Math.round(rawMin / 1000) * 1000;
  const max = Math.round(rawMax / 1000) * 1000;

  return {
    min,
    max,
    formattedMin: formatINR(min),
    formattedMax: formatINR(max),
    perSqFtMin: Math.round(finish.minRatePerSqFt * property.factor * scope.factor),
    perSqFtMax: Math.round(finish.maxRatePerSqFt * property.factor * scope.factor)
  };
}

/**
 * Formats a number according to Indian Currency numbering (e.g. ₹12,50,000)
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}
