import { useState } from 'react';
import { LUXURY_MENU_CATEGORIES, RESTAURANT_NAME } from '../data/culinaryData';
import { ResilientImage } from './ResilientImage';

interface MenuAndCraftSectionProps {
  onReserveClick: () => void;
}

export function MenuAndCraftSection({ onReserveClick }: MenuAndCraftSectionProps) {
  const [selectedCourse, setSelectedCourse] = useState<string>('all');

  const visibleCategories =
    selectedCourse === 'all'
      ? LUXURY_MENU_CATEGORIES
      : LUXURY_MENU_CATEGORIES.filter((cat) => cat.id === selectedCourse);

  return (
    <section
      id="menu"
      className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-12 py-16 lg:py-20 border-t border-[#e7dccb]/10"
    >
      {/* Menu Section Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
        <p className="text-xs tracking-[0.14em] text-[#c89666]">
          {RESTAURANT_NAME} · Seasonal Selection
        </p>
        <h2 className="font-display text-3xl md:text-[44px] font-medium leading-[1.1] text-[#f8f2e9] text-balance">
          Culinary Excellence – Our Menu
        </h2>
        <p className="text-sm md:text-[15px] leading-relaxed text-[#d4c8b8]">
          An artisanal selection of dishes crafted from the finest seasonal and
          imported ingredients.
        </p>
      </div>

      {/* Course Filter Controls */}
      <div
        role="tablist"
        aria-label="Filter menu sections"
        className="flex flex-wrap items-center justify-center gap-2 mb-14 pb-6 border-b border-[#e7dccb]/10"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCourse === 'all'}
          onClick={() => setSelectedCourse('all')}
          className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af76] ${
            selectedCourse === 'all'
              ? 'bg-[#a87544]/35 text-[#f8f2e9] border border-[#c89666]/70'
              : 'bg-[#140e0a]/30 text-[#cfc3b3] hover:text-[#f8f2e9] border border-[#e7dccb]/15'
          }`}
        >
          All Courses
        </button>

        {LUXURY_MENU_CATEGORIES.map((category) => {
          const isActive = selectedCourse === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCourse(category.id)}
              className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af76] ${
                isActive
                  ? 'bg-[#a87544]/35 text-[#f8f2e9] border border-[#c89666]/70'
                  : 'bg-[#140e0a]/30 text-[#cfc3b3] hover:text-[#f8f2e9] border border-[#e7dccb]/15'
              }`}
            >
              {category.number}. {category.title.split(' (')[0]}
            </button>
          );
        })}
      </div>

      {/* Alternating Zigzag Editorial Menu Rows (compact footprint over visible background) */}
      <div className="space-y-6 lg:space-y-8">
        {visibleCategories.map((category, index) => {
          const isImageLeft = index % 2 === 1;

          return (
            <article
              key={category.id}
              className="grid grid-cols-[minmax(0,1fr)_104px] sm:grid-cols-[minmax(0,1fr)_170px] md:grid-cols-[minmax(0,1fr)_205px] lg:grid-cols-12 items-center gap-3.5 sm:gap-5 lg:gap-8 rounded-xl p-3.5 sm:p-4 md:p-5 bg-[#120c09]/30 backdrop-blur-[3px] border border-[#e7dccb]/12"
            >
              {/* Dish Details Text Block */}
              <div
                className={`min-w-0 lg:col-span-8 space-y-2.5 sm:space-y-3 order-1 ${
                  isImageLeft ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="space-y-1">
                  <p className="text-[11px] tracking-[0.16em] text-[#c89666] tabular-nums">
                    {category.number}. {category.kicker}
                  </p>
                  <h3 className="font-display text-2xl md:text-[26px] font-medium leading-[1.15] text-[#f8f2e9]">
                    {category.number}. {category.title}
                  </h3>
                  {category.note && (
                    <p className="pt-0.5 text-[11px] leading-relaxed text-[#cbbba6] italic">
                      {category.note}
                    </p>
                  )}
                </div>

                <div className="divide-y divide-[#e7dccb]/10">
                  {category.items.map((item) => (
                    <div
                      key={item.id}
                      className="py-2 first:pt-0.5 last:pb-0.5 flex items-start justify-between gap-4"
                    >
                      <div className="space-y-0.5">
                        <h4 className="text-sm font-medium text-[#f5efe6] leading-snug">
                          {item.name}
                        </h4>
                        {item.description && (
                          <p className="text-xs leading-relaxed text-[#cfc2b2]">
                            {item.description}
                          </p>
                        )}
                      </div>
                      <span className="text-xs font-medium text-[#d4af76] tabular-nums shrink-0 pt-0.5">
                        ${item.price}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={onReserveClick}
                    className="inline-flex items-center justify-center px-4 py-1.5 rounded-sm text-[11px] font-medium tracking-wide text-[#f8f2e9] bg-[#9c6b3f]/80 hover:bg-[#b57f4d] border border-[#c89666]/50 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af76]"
                  >
                    Reserve Table
                  </button>
                </div>
              </div>

              {/* Compact Editorial Dish Photograph */}
              <div
                className={`lg:col-span-4 flex justify-end order-2 ${
                  isImageLeft ? 'lg:order-1 lg:justify-start' : 'lg:order-2 lg:justify-end'
                }`}
              >
                <div className="w-[104px] sm:w-[170px] md:w-[205px] lg:w-[230px] aspect-square sm:aspect-[4/3] rounded-lg overflow-hidden bg-[#100b08]/60 border border-[#e7dccb]/15 shadow-[0_14px_34px_rgba(0,0,0,0.45)]">
                  <ResilientImage
                    src={category.image}
                    alt={category.imageAlt}
                    fallbackTitle={category.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
