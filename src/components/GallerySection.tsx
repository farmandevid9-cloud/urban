import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, FolderOpen, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategoryId,
  type GalleryItem,
} from '../config/salonData';
import { DriveStudioModal } from './DriveStudioModal';
import { SalonImage } from './SalonImage';

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategoryId>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [driveItems, setDriveItems] = useState<GalleryItem[]>([]);
  const [driveModalOpen, setDriveModalOpen] = useState(false);

  const allItems = useMemo(() => [...driveItems, ...GALLERY_ITEMS], [driveItems]);

  const importedDriveIds = useMemo(
    () => new Set(driveItems.map((item) => item.id)),
    [driveItems]
  );

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return allItems;
    return allItems.filter((item) => item.category === activeFilter);
  }, [activeFilter, allItems]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const handleImportFromDrive = useCallback((item: GalleryItem) => {
    setDriveItems((prev) => {
      if (prev.some((existing) => existing.id === item.id)) return prev;
      return [item, ...prev];
    });
  }, []);

  return (
    <section id="gallery" className="bg-[#FAF7F2] text-[#141416] py-16 sm:py-20 lg:py-24">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#A6864C] mb-3">
              Portfolio &amp; Spaces
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3.4vw,2.85rem)] leading-[1.12] font-medium text-[#141416]">
              Editorial Lookbook
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end gap-4 max-w-xl">
            <p className="text-[13px] leading-relaxed text-[#6B655D]">
              Illustrative portfolio imagery showcasing our signature salon aesthetic and styling
              disciplines. Connect Google Drive to import authentic salon photographs directly.
            </p>
            <button
              type="button"
              onClick={() => setDriveModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase bg-[#0B0B0C] text-[#FAF7F2] hover:bg-[#C9A96E] hover:text-[#0B0B0C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#141416]"
            >
              <FolderOpen className="w-4 h-4" aria-hidden="true" />
              <span>Google Drive Media</span>
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Gallery categories"
          className="flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-[#141416]/12"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = activeFilter === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveFilter(category.id);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2.5 text-xs font-medium tracking-[0.08em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#141416] ${
                  isSelected
                    ? 'bg-[#0B0B0C] text-[#FAF7F2]'
                    : 'bg-[#EFE8DC] text-[#46413B] hover:bg-[#E4DAC9] hover:text-[#141416]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Masonry Gallery */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {filteredItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.2) }}
              className="break-inside-avoid group relative overflow-hidden bg-[#141416]"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open ${item.title} in full-screen lightbox`}
                className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C9A96E]"
              >
                <div className={`relative w-full ${item.aspectClass} overflow-hidden`}>
                  <SalonImage
                    src={item.image}
                    alt={`${item.title} — ${item.categoryLabel}`}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/85 via-[#0B0B0C]/20 to-transparent opacity-90 transition-opacity duration-300"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute top-3.5 right-3.5 w-9 h-9 inline-flex items-center justify-center bg-[#0B0B0C]/70 text-[#FAF7F2] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  >
                    <Expand className="w-4 h-4" />
                  </span>

                  <figcaption className="absolute inset-x-0 bottom-0 p-5 text-[#FAF7F2]">
                    <div className="flex items-center gap-2 text-[11px] tracking-[0.12em] uppercase text-[#DFC693] mb-1">
                      <span>{item.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.isIllustrative ? 'Illustrative' : 'Salon Drive'}</span>
                    </div>
                    <h3 className="font-serif text-lg font-medium text-[#FAF7F2]">
                      {item.title}
                    </h3>
                  </figcaption>
                </div>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#0B0B0C]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 inline-flex items-center justify-center border border-white/20 text-[#FAF7F2] hover:border-[#C9A96E] hover:text-[#DFC693] transition-colors cursor-pointer z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center bg-[#0B0B0C]/75 border border-white/20 text-[#FAF7F2] hover:border-[#C9A96E] hover:text-[#DFC693] transition-colors cursor-pointer z-10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center bg-[#0B0B0C]/75 border border-white/20 text-[#FAF7F2] hover:border-[#C9A96E] hover:text-[#DFC693] transition-colors cursor-pointer z-10"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div className="max-w-4xl w-full flex flex-col items-center">
            <div className="w-full max-h-[72vh] overflow-hidden bg-[#151518]">
              <SalonImage
                src={activeItem.image}
                alt={activeItem.title}
                fallbackTitle={activeItem.title}
                loading="eager"
                className="w-full max-h-[72vh] object-contain mx-auto"
              />
            </div>

            <div className="w-full mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[#FAF7F2]">
              <div>
                <div className="flex items-center gap-2 text-xs tracking-[0.12em] uppercase text-[#DFC693]">
                  <span>{activeItem.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {activeItem.isIllustrative ? 'Illustrative Photo' : 'Google Drive Salon Photo'}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-medium mt-1">{activeItem.title}</h3>
                <p className="text-[13px] text-[#EFE8DC]/75 mt-0.5">{activeItem.caption}</p>
              </div>
              <span className="text-xs tabular-nums text-[#EFE8DC]/60 shrink-0">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Google Drive Salon Media Studio Modal */}
      <DriveStudioModal
        isOpen={driveModalOpen}
        onClose={() => setDriveModalOpen(false)}
        onImportToGallery={handleImportFromDrive}
        importedDriveIds={importedDriveIds}
      />
    </section>
  );
}
