/**
 * HOMEROLE INTERIOR - SERVICES DATA
 */

export interface InteriorService {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  altText: string;
  features: string[];
}

export const servicesData: InteriorService[] = [
  {
    id: "modular-kitchens",
    title: "Modular Kitchens",
    category: "Kitchen & Utility",
    shortDescription: "Ergonomic straight, L-shaped, and island kitchens crafted with water-resistant cabinetry, soft-close Blum/Hettich hardware, and durable quartz surfaces.",
    fullDescription: "Tailored to Indian cooking requirements with heavy-duty tandem drawers, corner carousels, dedicated spice pull-outs, and anti-fingerprint acrylic or matte laminate finishes.",
    image: "./images/modular-kitchen.jpg",
    altText: "Modern luxury modular kitchen with forest green cabinetry, warm lighting, and quartz countertop",
    features: ["BWP Marine Grade Plywood", "Heavy-duty Soft-close Drawers", "Integrated Tall Pantries", "Heat & Stain Resistant Quartz"]
  },
  {
    id: "living-room-interiors",
    title: "Living Room Interiors",
    category: "Living Spaces",
    shortDescription: "Warm, inviting living environments featuring architectural TV media units, fluted wooden wall paneling, and layered ambient lighting.",
    fullDescription: "Designed for effortless entertaining and everyday relaxation, combining custom seating ergonomics, floating consoles, and subtle textured wall finishes.",
    image: "./images/hero-living-room.jpg",
    altText: "Warm contemporary living room interior with oak paneling, boucle sofa, and sheer curtains",
    features: ["Custom Fluted Media Consoles", "Layered Architectural Lighting", "Acoustic Wood Wall Slats", "Integrated Display Shelving"]
  },
  {
    id: "bedroom-interiors",
    title: "Bedroom Interiors",
    category: "Private Suites",
    shortDescription: "Serene retreats that balance peaceful aesthetics with smart utility, upholstered headboards, and soothing acoustic detailing.",
    fullDescription: "Thoughtful layouts designed around rest, featuring bedside hanging pendants, built-in study niches, and calming neutral palettes.",
    image: "./images/modern-bedroom.jpg",
    altText: "Modern master bedroom interior with upholstered king bed, wood slat accent wall, and pendant lighting",
    features: ["Bespoke Upholstered Headboards", "Concealed Bed Storage", "Reading & Task Lighting", "Coordinated Vanity Corners"]
  },
  {
    id: "wardrobes-storage",
    title: "Wardrobes & Storage",
    category: "Storage Solutions",
    shortDescription: "Floor-to-ceiling sliding, openable, and tinted-glass walk-in wardrobes with custom organizers for apparel, accessories, and valuables.",
    fullDescription: "Optimised storage configurations with automated motion-sensor LED strips, tie and jewellery organizers, pull-down hanging rods, and hidden digital lockboxes.",
    image: "./images/wardrobe-design.jpg",
    altText: "Floor to ceiling walnut wardrobe with bronze tinted glass doors and warm internal lighting",
    features: ["Tinted Bronze / Fluted Glass", "Interior Motion-Sensor LEDs", "Bespoke Drawer Organizers", "Full-height Floor-to-Ceiling Fit"]
  },
  {
    id: "dining-foyer",
    title: "Dining & Foyer Designs",
    category: "Transition & Dining",
    shortDescription: "Welcoming entryway consoles and refined dining zones that set an elegant, cohesive tone for the entire residence.",
    fullDescription: "Artistic partition screens, shoe storage seating, brass-accented credenzas, and ambient statement lighting tailored to your floor plan.",
    image: "./images/dining-foyer.jpg",
    altText: "Modern dining room with round-edge oak table and slatted partition wall with planters",
    features: ["Architectural Partition Screens", "Shoe & Entryway Storage", "Curated Dining Pendant Sets", "Stone & Wood Buffets"]
  },
  {
    id: "complete-home-interiors",
    title: "Complete Home Interiors",
    category: "Turnkey Solutions",
    shortDescription: "End-to-end design execution covering space planning, woodwork, civil modifications, painting, lighting, and final handover.",
    fullDescription: "A unified aesthetic language spanning every room in your 2BHK, 3BHK, 4BHK apartment, builder floor, or villa in Sohna and Gurugram.",
    image: "./images/complete-home.jpg",
    altText: "Spacious open plan apartment interior with seamless living, dining and balcony connection",
    features: ["Unified Design Language", "Dedicated Site Supervision", "Material & Finish Transparency", "Comprehensive Project Handover"]
  },
  {
    id: "false-ceilings-lighting",
    title: "False Ceilings & Lighting",
    category: "Ceiling & Illumination",
    shortDescription: "Minimalist gypsum false ceilings with concealed perimeter cove lighting, magnetic track lights, and glare-free architectural fixtures.",
    fullDescription: "Modern ceiling layouts designed to conceal AC conduits and wiring while creating gentle warm light gradients without harsh visual hotspots.",
    image: "./images/false-ceiling.jpg",
    altText: "Architectural ceiling design with warm LED perimeter cove lighting and magnetic track spotlights",
    features: ["Saint-Gobain Gyproc Board", "Concealed Warm Coves (3000K)", "Magnetic Track Spotlight Systems", "Zero-Crack Precision Jointing"]
  },
  {
    id: "space-planning-styling",
    title: "Space Planning & Styling",
    category: "Consultation & Decor",
    shortDescription: "Scientific furniture layouts, movement flow optimization, color palette consultations, and curated soft furnishing styling.",
    fullDescription: "Helping homeowners make sense of compact layouts and sprawling floor plates alike, ensuring every square foot functions smoothly.",
    image: "./images/interior-styling.jpg",
    altText: "Artisanal home decor vignette with handcrafted ceramic vases, linen textures, and warm lighting",
    features: ["2D Scaled Furniture Layouts", "Circulation & Flow Optimization", "Color & Texture Boards", "Soft Furnishing Selection"]
  }
];
