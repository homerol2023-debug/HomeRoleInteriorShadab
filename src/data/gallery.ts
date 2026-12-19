/**
 * HOMEROLE INTERIOR - DESIGN INSPIRATION GALLERY
 * 
 * Curated interior concept benchmarks showcasing contemporary residential styles.
 * Note: These images serve as design inspiration representing styles, materials,
 * and aesthetics offered by HomeRole Interior.
 */

export interface GalleryItem {
  id: string;
  title: string;
  category: 'living' | 'kitchen' | 'bedroom' | 'wardrobe' | 'complete';
  categoryLabel: string;
  image: string;
  aspectRatio: string;
  description: string;
  palette: string[];
}

export const galleryCategories = [
  { id: 'all', label: 'All Spaces' },
  { id: 'living', label: 'Living Rooms' },
  { id: 'kitchen', label: 'Kitchens' },
  { id: 'bedroom', label: 'Bedrooms' },
  { id: 'wardrobe', label: 'Wardrobes' },
  { id: 'complete', label: 'Complete Interiors' }
] as const;

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Minimal Warm Oak Living Lounge",
    category: "living",
    categoryLabel: "Living Room",
    image: "./images/hero-living-room.jpg",
    aspectRatio: "16:9",
    description: "Fluted timber wall paneling, curved boucle sectional, and concealed ceiling cove lights.",
    palette: ["Warm Cream", "Natural Oak", "Soft Ivory"]
  },
  {
    id: "g2",
    title: "Matte Forest & Quartz Modular Kitchen",
    category: "kitchen",
    categoryLabel: "Modular Kitchen",
    image: "./images/modular-kitchen.jpg",
    aspectRatio: "4:3",
    description: "Deep forest green cabinetry paired with anti-scratch quartz countertops and warm under-cabinet strip lighting.",
    palette: ["Forest Green", "Calacatta Quartz", "Brushed Brass"]
  },
  {
    id: "g3",
    title: "Serene Acoustic Master Bedroom Suite",
    category: "bedroom",
    categoryLabel: "Master Bedroom",
    image: "./images/modern-bedroom.jpg",
    aspectRatio: "4:3",
    description: "Warm vertical batten headboard wall, pendant bedside reading sconces, and natural linen textiles.",
    palette: ["Warm Walnut", "Oatmeal Linen", "Muted Gold"]
  },
  {
    id: "g4",
    title: "Illuminated Bronze Glass Wardrobe Unit",
    category: "wardrobe",
    categoryLabel: "Wardrobe & Dressing",
    image: "./images/wardrobe-design.jpg",
    aspectRatio: "4:3",
    description: "Full-height tinted glass panels with concealed vertical LED profiles and custom accessory dividers.",
    palette: ["Dark Walnut", "Bronze Glass", "Warm 3000K LED"]
  },
  {
    id: "g5",
    title: "Open Plan Living & Dining Flow",
    category: "complete",
    categoryLabel: "Complete Interiors",
    image: "./images/complete-home.jpg",
    aspectRatio: "4:3",
    description: "Harmonious wood paneling linking living, dining, and balcony areas with expansive city vistas.",
    palette: ["Warm Teak", "Travertine", "Terracotta Accents"]
  },
  {
    id: "g6",
    title: "Contemporary Foyer & Dining Partition",
    category: "living",
    categoryLabel: "Dining & Foyer",
    image: "./images/dining-foyer.jpg",
    aspectRatio: "4:3",
    description: "Fluted divider wall integrating live greenery with an organic curved dining table configuration.",
    palette: ["Earthy Beige", "Natural Oak", "Muted Brass"]
  },
  {
    id: "g7",
    title: "Architectural Perimeter Cove & Track Lighting",
    category: "complete",
    categoryLabel: "Ceilings & Lighting",
    image: "./images/false-ceiling.jpg",
    aspectRatio: "4:3",
    description: "Refined gypsum false ceiling with floating wooden reveal and glare-free magnetic track lighting.",
    palette: ["Pure White Gyproc", "Warm Perimeter Glow", "Matte Black Track"]
  },
  {
    id: "g8",
    title: "Artisanal Tabletop & Living Vignette",
    category: "complete",
    categoryLabel: "Interior Styling",
    image: "./images/interior-styling.jpg",
    aspectRatio: "4:3",
    description: "Textured ceramic vessels, natural stone trays, and linen accents bringing tactile warmth.",
    palette: ["Raw Terracotta", "Travertine Stone", "Unbleached Linen"]
  }
];
