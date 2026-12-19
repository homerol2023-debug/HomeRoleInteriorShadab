import React, { useState } from 'react';
import { Eye, X } from 'lucide-react';
import { galleryCategories, galleryItems, GalleryItem } from '../data/gallery';

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filteredItems = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="bg-[#FFFDF9] py-16 lg:py-24 border-b border-[#263D30]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs uppercase font-semibold tracking-widest text-[#B59465]">
                Curated Concepts
              </span>
              <span className="h-px w-6 bg-[#B59465]/40" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#192B21] tracking-tight">
              Design Inspiration Gallery
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#73766F] max-w-2xl">
              Explore room ideas, joinery details, and material pairings to inspire your home interior concept.
            </p>
          </div>

          {/* Demonstration Notice */}
          <div className="text-xs text-[#73766F] bg-[#F5F1E9] px-3.5 py-2 rounded-xs border border-[#263D30]/8 shrink-0">
            <span>Illustrative design concepts & styling benchmarks</span>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 border-b border-[#263D30]/10 overflow-x-auto">
          {galleryCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xs transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#263D30] ${
                activeCategory === cat.id
                  ? 'bg-[#263D30] text-[#FFFDF9] shadow-xs'
                  : 'bg-[#F5F1E9] text-[#192B21] hover:bg-[#EAE4D7]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group cursor-pointer rounded-xs overflow-hidden border border-[#263D30]/12 bg-[#F5F1E9] hover:border-[#263D30]/30 transition-all duration-300 hover:shadow-md flex flex-col"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedImage(item);
                }
              }}
              aria-label={`View enlarged photo: ${item.title}`}
            >
              {/* Image Frame */}
              <div className="relative aspect-4/3 overflow-hidden bg-[#EAE4D7]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.dataset.fallbackApplied) {
                      target.dataset.fallbackApplied = 'true';
                      target.src = './images/hero-living-room.jpg';
                    }
                  }}
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#192B21]/90 via-[#192B21]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-[#FFFDF9]">
                  <div className="flex items-center justify-between text-xs text-[#B59465] font-semibold tracking-wider uppercase mb-1">
                    <span>{item.categoryLabel}</span>
                    <Eye className="w-4 h-4 text-[#FFFDF9]" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-base font-bold text-[#FFFDF9]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#F5F1E9]/80 line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Quiet caption underneath */}
              <div className="p-4 flex-1 flex flex-col justify-between bg-[#FFFDF9]">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#B59465]">
                    {item.categoryLabel}
                  </div>
                  <h3 className="font-serif text-sm font-bold text-[#192B21] mt-0.5">
                    {item.title}
                  </h3>
                </div>
                <div className="mt-3 pt-2 border-t border-[#263D30]/8 flex flex-wrap gap-1">
                  {item.palette.map((p, i) => (
                    <span key={i} className="text-[10px] text-[#73766F] bg-[#F5F1E9] px-1.5 py-0.5 rounded-xs">
                      {p}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-[#192B21]/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FFFDF9] rounded-xs overflow-hidden border border-[#263D30]/20 shadow-2xl animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-[#192B21]/80 hover:bg-[#192B21] text-[#FFFDF9] rounded-xs transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-8 bg-[#192B21]">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="w-full h-auto max-h-[75vh] object-cover"
                />
              </div>
              <div className="md:col-span-4 p-6 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#B59465]">
                    {selectedImage.categoryLabel}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#192B21] mt-1">
                    {selectedImage.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#73766F] leading-relaxed">
                    {selectedImage.description}
                  </p>
                  <div className="mt-4 pt-4 border-t border-[#263D30]/10">
                    <span className="text-xs font-medium text-[#192B21] block mb-2">Palette & Finishes:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedImage.palette.map((p, i) => (
                        <span key={i} className="text-xs text-[#263D30] bg-[#F5F1E9] px-2 py-1 rounded-xs">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#263D30]/10 text-xs text-[#73766F]">
                  <p>Curated design reference benchmark for HomeRole Interior projects.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
