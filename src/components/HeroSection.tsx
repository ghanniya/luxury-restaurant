import { ArrowDown, ArrowUpRight, Instagram, Globe } from 'lucide-react';
import { RESTAURANT_NAME, SIGNATURE_DISHES, SignatureDish } from '../data/culinaryData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  activeDish: SignatureDish;
  onSelectDish: (dishId: string) => void;
  onReserveClick: (dishId?: string) => void;
}

export function HeroSection({
  activeDish,
  onSelectDish,
  onReserveClick,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative z-10 min-h-[calc(100vh-5rem)] flex flex-col justify-between max-w-[1360px] mx-auto px-6 lg:px-12 pt-8 pb-8 lg:pt-12 lg:pb-10"
    >
      {/* Main 3-Column Editorial Stage matching Reference Composition */}
      <div className="my-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
        {/* Left Column: Hero Headline, Sub-headline & Primary Pill CTA */}
        <div className="lg:col-span-4 space-y-6 text-left order-2 lg:order-1">
          <h1
            className="font-display font-medium leading-[1.06] tracking-[-0.01em] text-[#f8f2e9] text-balance"
            style={{ fontSize: 'clamp(2.35rem, 3.65vw, 3.55rem)' }}
          >
            A Symphony of Global Flavors &amp; Culinary Artistry.
          </h1>

          <p className="text-[15px] md:text-base leading-[1.68] text-[#ddd2c3] max-w-[42ch] font-normal">
            Welcome to {RESTAURANT_NAME}, an upscale dining destination offering
            contemporary European and Modern American cuisine in a breathtaking
            ambiance.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onReserveClick(activeDish.id)}
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium tracking-wide text-[#f8f2e9] bg-[#1b130e]/45 hover:bg-[#d4af76]/20 border border-[#e7dccb]/45 hover:border-[#d4af76] backdrop-blur-md transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-[0_12px_32px_rgba(0,0,0,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af76]"
            >
              Reserve a Table
            </button>

            <a
              href="#specialties"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#e5d8c5] hover:text-[#d4af76] transition-colors duration-200 whitespace-nowrap shrink-0 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af76]"
            >
              <span>Chef’s Signatures</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Center Column Spacer: Keeps transparent background open */}
        <div className="hidden lg:block lg:col-span-4 order-2" aria-hidden="true" />

        {/* Right Column: Compact Short Introduction + Our Specialties Thumbnail Selector */}
        <div className="lg:col-span-4 lg:max-w-[330px] lg:ml-auto space-y-3.5 order-3">
          {/* Short Introduction (Redefining Fine Dining) */}
          <div className="rounded-xl p-3.5 md:p-4 bg-[#140e0a]/35 backdrop-blur-md border border-[#e7dccb]/15 space-y-1.5">
            <h2 className="font-display italic text-xl md:text-2xl font-medium leading-tight text-[#f7f1e8]">
              Redefining Fine Dining
            </h2>
            <p className="text-xs leading-[1.55] text-[#d9cebf]">
              At {RESTAURANT_NAME}, we source the finest ingredients from around
              the globe. From prime-aged steaks and fresh Atlantic seafood to
              handmade artisanal pastas, every plate is crafted with precision
              and passion.
            </p>
          </div>

          {/* Our Specialties (Chef's Signature Creations) Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-[11px] text-[#d6cab9]">
              <span className="font-medium text-[#f5efe6] tracking-wide">
                Our Specialties
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#cbbba6]">Chef’s Signature Creations</span>
            </div>

            {/* 3 Compact Interactive Translucent Dish Cards */}
            <div
              role="radiogroup"
              aria-label="Chef's Signature Creations"
              className="grid grid-cols-3 gap-2"
            >
              {SIGNATURE_DISHES.map((dish) => {
                const isActive = dish.id === activeDish.id;
                return (
                  <button
                    key={dish.id}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    onClick={() => onSelectDish(dish.id)}
                    className={`group text-left rounded-lg p-1 transition-all duration-200 backdrop-blur-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af76] ${
                      isActive
                        ? 'bg-[#241a13]/65 border border-[#d4af76] shadow-[0_6px_18px_rgba(0,0,0,0.4)]'
                        : 'bg-[#16100c]/35 border border-[#e7dccb]/18 hover:border-[#e7dccb]/45 hover:bg-[#1e1611]/45'
                    }`}
                  >
                    <div className="h-14 w-full rounded-md overflow-hidden bg-[#120c09]/70">
                      <ResilientImage
                        src={dish.image}
                        alt={dish.title}
                        fallbackTitle={dish.shortTitle}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p
                      className={`mt-1 px-0.5 text-[10px] leading-tight font-medium truncate ${
                        isActive ? 'text-[#f8f2e9]' : 'text-[#cfc3b3] group-hover:text-[#f5efe6]'
                      }`}
                    >
                      {dish.shortTitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Live Active Dish Description Readout */}
            <div className="rounded-lg px-3 py-2 bg-[#140e0a]/35 backdrop-blur-md border border-[#e7dccb]/15">
              <p className="text-[11.5px] leading-snug text-[#e3d8c9]">
                <span className="font-medium text-[#f8f2e9]">{activeDish.title}</span>
                <span className="mx-1.5 text-[#d4af76]">—</span>
                {activeDish.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Anchors (scroll cue + quiet links) */}
      <div className="pt-6 flex items-center justify-between text-xs text-[#cfc3b3]">
        <a
          href="#specialties"
          className="inline-flex items-center gap-2 hover:text-[#f8f2e9] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af76]"
        >
          <ArrowDown className="w-3.5 h-3.5 text-[#d4af76]" />
          <span>Explore Signature Plates</span>
        </a>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            aria-label="Follow Maison Verre on Instagram"
            className="p-2 rounded-full border border-[#e7dccb]/15 bg-[#150f0b]/35 hover:border-[#d4af76]/60 hover:text-[#f8f2e9] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af76]"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href="#menu"
            aria-label="Explore evening menu"
            className="p-2 rounded-full border border-[#e7dccb]/15 bg-[#150f0b]/35 hover:border-[#d4af76]/60 hover:text-[#f8f2e9] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af76]"
          >
            <Globe className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
