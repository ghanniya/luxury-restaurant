import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RESTAURANT_NAME } from '../data/culinaryData';

interface NavbarProps {
  onReserveClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Specialties', href: '#specialties' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onReserveClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-30 w-full border-b border-[#e7dccb]/10 bg-[#110c09]/35 backdrop-blur-md">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-2xl md:text-[26px] font-medium tracking-wide text-[#f7f1e8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af76]"
        >
          {RESTAURANT_NAME}
        </a>

        {/* Zone 2: Single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-normal tracking-wide text-[#dfd5c7]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#f7f1e8] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#d4af76] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af76]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onReserveClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-medium tracking-wide text-[#f7f1e8] bg-[#1e1510]/55 hover:bg-[#d4af76]/20 border border-[#e7dccb]/30 hover:border-[#d4af76]/70 backdrop-blur-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af76]"
          >
            Reserve Table
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#e7dccb]/20 bg-[#16100c]/50 text-[#f5efe6] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af76]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#e7dccb]/15 bg-[#120d0a]/90 backdrop-blur-xl px-6 py-5 space-y-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-base text-[#ebe2d5] hover:text-[#d4af76] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onReserveClick();
            }}
            className="w-full py-3 px-5 rounded-full text-sm font-medium text-[#f7f1e8] bg-[#d4af76]/20 border border-[#d4af76]/60 cursor-pointer whitespace-nowrap"
          >
            Reserve Table
          </button>
        </div>
      )}
    </header>
  );
}
