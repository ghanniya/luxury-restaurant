import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SIGNATURE_DISHES } from '../data/culinaryData';
import { ResilientImage } from './ResilientImage';

interface SpecialtiesSectionProps {
  activeDishId: string;
  onPreviewDish: (dishId: string) => void;
}

export function SpecialtiesSection({
  activeDishId,
  onPreviewDish,
}: SpecialtiesSectionProps) {
  const [isPaused, setIsPaused] = useState(false);

  const activeIndex = Math.max(
    0,
    SIGNATURE_DISHES.findIndex((dish) => dish.id === activeDishId)
  );

  const stepSlide = (delta: number) => {
    const nextIndex =
      (activeIndex + delta + SIGNATURE_DISHES.length) % SIGNATURE_DISHES.length;
    onPreviewDish(SIGNATURE_DISHES[nextIndex].id);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      const nextIndex = (activeIndex + 1) % SIGNATURE_DISHES.length;
      onPreviewDish(SIGNATURE_DISHES[nextIndex].id);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [activeIndex, isPaused, onPreviewDish]);

  return (
    <section
      id="specialties"
      className="relative z-10 max-w-[1360px] mx-auto px-6 lg:px-12 py-10 lg:py-12 border-t border-[#e7dccb]/10"
    >
      <div className="mb-6">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs tracking-wide text-[#d9b47a]">
            Our Specialties · Chef’s Signature Creations
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-medium leading-[1.12] text-[#f8f2e9] text-balance">
            Three Signature Plates Defining the Evening
          </h2>
        </div>
      </div>

      {/* Compact Layered Slideshow Stage */}
      <div
        className="relative mx-auto max-w-[660px] h-[290px] sm:h-[300px] flex items-center justify-center overflow-visible"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
      >
        {SIGNATURE_DISHES.map((dish, index) => {
          const total = SIGNATURE_DISHES.length;
          const offset = (index - activeIndex + total) % total;
          const isCenter = offset === 0;
          const isRight = offset === 1;

          const positionClasses = isCenter
            ? 'z-20 translate-x-0 scale-100 opacity-100 border-[#d4af76]/80 bg-[#16100c]/75 shadow-[0_18px_48px_rgba(0,0,0,0.6)]'
            : isRight
              ? 'z-10 translate-x-[50%] sm:translate-x-[68%] scale-[0.82] opacity-60 hover:opacity-85 border-[#e7dccb]/20 bg-[#140e0a]/50 cursor-pointer'
              : 'z-10 -translate-x-[50%] sm:-translate-x-[68%] scale-[0.82] opacity-60 hover:opacity-85 border-[#e7dccb]/20 bg-[#140e0a]/50 cursor-pointer';

          return (
            <article
              key={dish.id}
              onClick={() => {
                if (!isCenter) {
                  onPreviewDish(dish.id);
                }
              }}
              aria-current={isCenter ? 'true' : undefined}
              className={`group absolute w-[205px] sm:w-[225px] flex flex-col justify-between rounded-xl p-2.5 backdrop-blur-md border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${positionClasses}`}
            >
              <div>
                <div className="h-[112px] w-full rounded-lg overflow-hidden bg-[#100b08]/70">
                  <ResilientImage
                    src={dish.image}
                    alt={dish.title}
                    fallbackTitle={dish.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="pt-2.5 px-0.5 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[10px] text-[#cbbba6]">
                    <span className="tabular-nums truncate">
                      0{index + 1}. {dish.origin}
                    </span>
                    <span className="text-[11px] font-medium text-[#d9b47a] tabular-nums shrink-0">
                      ${dish.price}
                    </span>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-medium text-[#f8f2e9] leading-snug truncate">
                    {dish.title}
                  </h3>

                  <p className="text-[11px] leading-[1.45] text-[#d6cab9] line-clamp-2">
                    {dish.description}
                  </p>
                </div>
              </div>

              <div className="pt-2 px-0.5 mt-2 border-t border-[#e7dccb]/10 flex items-center justify-between gap-2 text-[10px] text-[#cbbba6]">
                <span className="truncate">
                  {isCenter ? 'Featured' : 'Click to View'}
                </span>
                <span className="text-[#d9b47a]/85 tabular-nums shrink-0">
                  0{index + 1} / 0{total}
                </span>
              </div>
            </article>
          );
        })}

        {/* Left & Right Slide Controls */}
        <button
          type="button"
          onClick={() => stepSlide(-1)}
          aria-label="Previous specialty dish"
          className="absolute left-0 sm:left-2 z-30 w-9 h-9 rounded-full inline-flex items-center justify-center bg-[#140e0a]/65 hover:bg-[#d4af76]/25 border border-[#e7dccb]/25 hover:border-[#d4af76] text-[#f5efe6] backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af76]"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => stepSlide(1)}
          aria-label="Next specialty dish"
          className="absolute right-0 sm:right-2 z-30 w-9 h-9 rounded-full inline-flex items-center justify-center bg-[#140e0a]/65 hover:bg-[#d4af76]/25 border border-[#e7dccb]/25 hover:border-[#d4af76] text-[#f5efe6] backdrop-blur-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af76]"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <p className="mt-4 mx-auto text-center text-xs md:text-sm leading-relaxed text-[#d2c5b5] max-w-md">
        Each creation balances contemporary European technique with Modern
        American wood-fired warmth, plated to order from global harvests.
      </p>

      {/* Slide Selector Indicators */}
      <div className="mt-4 flex items-center justify-center gap-2">
        {SIGNATURE_DISHES.map((dish, index) => {
          const isCurrent = index === activeIndex;
          return (
            <button
              key={dish.id}
              type="button"
              onClick={() => onPreviewDish(dish.id)}
              aria-label={`Show ${dish.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af76] ${
                isCurrent
                  ? 'w-8 bg-[#d4af76]'
                  : 'w-2.5 bg-[#e7dccb]/30 hover:bg-[#e7dccb]/60'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
