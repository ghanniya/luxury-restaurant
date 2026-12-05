import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Star,
  X,
} from 'lucide-react';
import {
  GALLERY_PHOTOS,
  GUEST_REVIEWS,
  RESTAURANT_NAME,
} from '../data/culinaryData';
import { ResilientImage } from './ResilientImage';

export function GalleryAndReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [showAllModal, setShowAllModal] = useState(false);

  const total = GALLERY_PHOTOS.length;
  const activePhoto = GALLERY_PHOTOS[activeIndex];

  const stepGallery = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + total) % total);
  };

  // Build 5-slot orbital window centered on activeIndex (-2, -1, 0, +1, +2)
  const orbitalSlots = [-2, -1, 0, 1, 2].map((offset) => {
    const idx = (activeIndex + offset + total) % total;
    return {
      offset,
      index: idx,
      photo: GALLERY_PHOTOS[idx],
    };
  });

  return (
    <section
      id="gallery"
      className="relative z-10 border-t border-[#e7dccb]/10"
    >
      {/* Section 1: Our Gallery (Visual Feast) — Orbital Curved Medallion Stage */}
      <div className="relative min-h-[620px] lg:min-h-[680px] flex items-center overflow-hidden">
        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 lg:px-12 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          {/* Left Content Zone */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="flex items-center gap-2.5 text-xs text-[#d6cab9]">
              <span className="font-medium text-[#d9b47a]">Visual Feast</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {total} Photos
              </span>
            </div>

            <h2
              className="font-display italic font-medium leading-[1.06] text-[#f8f2e9] text-balance"
              style={{ fontSize: 'clamp(2.4rem, 4vw, 3.6rem)' }}
            >
              Our Gallery
            </h2>

            <p className="text-[15px] md:text-base leading-[1.68] text-[#e1d6c7] max-w-[42ch]">
              Take a look inside {RESTAURANT_NAME}. From our vibrant ambiance to
              our mouth-watering dishes.
            </p>

            {/* Active Photo Label */}
            <p className="text-xs text-[#d2c5b5] tracking-wide">
              Now Viewing:{' '}
              <span className="font-medium text-[#f8f2e9]">
                {activePhoto.title}
              </span>{' '}
              · {activePhoto.subtitle}
            </p>

            {/* Translucent Action Button + Step Controls */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowAllModal(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-medium tracking-wide text-[#f8f2e9] bg-[#1b130e]/45 hover:bg-[#d4af76]/25 border border-[#e7dccb]/35 hover:border-[#d4af76] backdrop-blur-md transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af76]"
              >
                <span>Explore All {total} Photos</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepGallery(-1)}
                  aria-label="Previous gallery photo"
                  className="w-10 h-10 rounded-full inline-flex items-center justify-center bg-[#18110c]/45 hover:bg-[#d4af76]/25 border border-[#e7dccb]/25 hover:border-[#d4af76] text-[#f5efe6] backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af76]"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => stepGallery(1)}
                  aria-label="Next gallery photo"
                  className="w-10 h-10 rounded-full inline-flex items-center justify-center bg-[#18110c]/45 hover:bg-[#d4af76]/25 border border-[#e7dccb]/25 hover:border-[#d4af76] text-[#f5efe6] backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af76]"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Center Open Spacer to showcase the background cleanly */}
          <div className="hidden lg:block lg:col-span-2" aria-hidden="true" />

          {/* Right Orbital Curved Arc of Circular Photo Medallions */}
          <div className="lg:col-span-5 flex flex-col items-end justify-center gap-3 sm:gap-4">
            {orbitalSlots.map(({ offset, index, photo }) => {
              const isCenter = offset === 0;
              const isNear = Math.abs(offset) === 1;

              // Curved arc offsets matching screenshot composition
              const arcShiftClass = isCenter
                ? 'translate-x-0'
                : isNear
                  ? '-translate-x-5 sm:-translate-x-10 lg:-translate-x-14'
                  : '-translate-x-10 sm:-translate-x-20 lg:-translate-x-28';

              const circleSizeClass = isCenter
                ? 'w-24 h-24 sm:w-32 sm:h-32'
                : isNear
                  ? 'w-20 h-20 sm:w-24 sm:h-24'
                  : 'w-16 h-16 sm:w-20 sm:h-20';

              return (
                <button
                  key={`${photo.id}-${offset}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-current={isCenter ? 'true' : undefined}
                  className={`group flex items-center gap-4 text-right transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af76] ${arcShiftClass}`}
                >
                  {/* Title & Subtitle to the left of each circular medallion */}
                  <div
                    className={`transition-opacity duration-300 ${
                      isCenter
                        ? 'opacity-100'
                        : 'opacity-85 group-hover:opacity-100'
                    }`}
                  >
                    <p
                      className={`font-display italic leading-tight text-[#f8f2e9] ${
                        isCenter ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
                      }`}
                    >
                      {photo.title}
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#d6cab9]">
                      {photo.subtitle}
                    </p>
                  </div>

                  {/* Circular Medallion */}
                  <div
                    className={`relative rounded-full overflow-hidden shrink-0 transition-all duration-300 bg-[#120c09]/70 ${circleSizeClass} ${
                      isCenter
                        ? 'border-2 border-[#f3eadc]/90 ring-2 ring-[#d4af76]/60 shadow-[0_0_36px_rgba(212,175,118,0.28)] scale-105'
                        : 'border border-[#e7dccb]/35 opacity-85 group-hover:opacity-100 group-hover:border-[#d4af76]/75'
                    }`}
                  >
                    <ResilientImage
                      src={photo.image}
                      alt={`${photo.title} — ${photo.subtitle}`}
                      fallbackTitle={photo.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Section 2: What Our Guests Say (Testimonials) — Compact Translucent Strip */}
      <div className="relative z-10 max-w-[1040px] mx-auto px-6 lg:px-12 py-10 lg:py-12 border-t border-[#e7dccb]/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
          <div className="space-y-1">
            <p className="text-[11px] tracking-[0.14em] text-[#c89666]">
              Guest Reflections
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-medium text-[#f8f2e9] leading-tight">
              What Our Guests Say
            </h2>
          </div>

          <p className="text-xs text-[#d2c5b5]">
            Memorable evenings shared across family dinners and tasting tables.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {GUEST_REVIEWS.map((review) => (
            <blockquote
              key={review.id}
              className="flex flex-col justify-between rounded-xl p-4 bg-[#120c09]/35 backdrop-blur-md border border-[#e7dccb]/15 space-y-3"
            >
              <div className="space-y-2.5">
                <div
                  className="flex items-center gap-1"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-3.5 h-3.5 fill-[#d4af76] text-[#d4af76]"
                    />
                  ))}
                </div>

                <p className="text-xs leading-[1.6] text-[#e6dbcc]">
                  “{review.quote}”
                </p>
              </div>

              <footer className="pt-2.5 border-t border-[#e7dccb]/10 flex items-center justify-between text-[11px] text-[#cbbba6]">
                <span className="font-medium text-[#f8f2e9]">
                  {review.author}
                </span>
                <span>Verified Guest</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>

      {/* Interactive Full 10-Photo Gallery Modal */}
      {showAllModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Full Maison Verre Photo Gallery"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowAllModal(false);
          }}
        >
          <div className="relative w-full max-w-5xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#140e0a]/90 backdrop-blur-xl border border-[#e7dccb]/20 p-6 md:p-8 shadow-[0_32px_90px_rgba(0,0,0,0.8)]">
            <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#e7dccb]/15">
              <div>
                <p className="text-xs tracking-wide text-[#d4af76]">
                  {RESTAURANT_NAME} · Visual Feast
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-medium text-[#f8f2e9]">
                  Complete Gallery ({total} Photos)
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowAllModal(false)}
                aria-label="Close photo gallery"
                className="w-10 h-10 rounded-full inline-flex items-center justify-center border border-[#e7dccb]/20 text-[#dfd3c3] hover:text-[#f8f2e9] hover:border-[#d4af76] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {GALLERY_PHOTOS.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(index);
                    setShowAllModal(false);
                  }}
                  className={`group text-left rounded-xl overflow-hidden bg-[#0e0a08]/70 border transition-all cursor-pointer ${
                    index === activeIndex
                      ? 'border-[#d4af76]'
                      : 'border-[#e7dccb]/15 hover:border-[#d4af76]/60'
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ResilientImage
                      src={photo.image}
                      alt={photo.title}
                      fallbackTitle={photo.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3.5 flex items-baseline justify-between gap-2">
                    <div>
                      <p className="font-display text-lg text-[#f8f2e9]">
                        {photo.title}
                      </p>
                      <p className="text-xs text-[#cbbba6]">{photo.subtitle}</p>
                    </div>
                    <span className="text-[11px] text-[#d4af76]">
                      {photo.category}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
