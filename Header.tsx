import React from 'react';
import { NavTab } from '../types/league';
import { BCL_LOGO_PATH } from '../data/seedData';
import { TAB_TO_PATH } from '../utils/seo';

interface HeaderProps {
  activeTab: NavTab;
  onNavigate: (tab: NavTab) => void;
}

const NAV_ITEMS: Array<{ key: NavTab; label: string }> = [
  { key: 'home', label: 'Home' },
  { key: 'teams', label: 'Teams' },
  { key: 'matches', label: 'Matches' },
  { key: 'points', label: 'Points Table' },
  { key: 'auction', label: 'Auction' },
];

export const Header: React.FC<HeaderProps> = ({ activeTab, onNavigate }) => {
  const handleSelect = (e: React.MouseEvent<HTMLAnchorElement>, tab: NavTab) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#050805]/95 backdrop-blur-md border-b border-white/[0.07]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand mark */}
        <a
          href={TAB_TO_PATH.home}
          onClick={(e) => handleSelect(e, 'home')}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] rounded-md cursor-pointer"
          aria-label="BCL Cricket League Home"
        >
          <img
            src={BCL_LOGO_PATH}
            alt="BCL Logo"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-lg object-cover border border-white/15 bg-[#0b100b]"
          />
          <span className="font-display font-extrabold text-2xl tracking-wide text-white uppercase leading-none">
            BCL
          </span>
        </a>

        {/* Zone 2: Desktop primary navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.key;
            return (
              <a
                key={item.key}
                href={TAB_TO_PATH[item.key]}
                onClick={(e) => handleSelect(e, item.key)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] rounded-sm ${
                  isActive ? 'text-[#A3E635]' : 'text-neutral-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-[20px] h-[2px] bg-[#A3E635]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={TAB_TO_PATH.register}
            onClick={(e) => handleSelect(e, 'register')}
            aria-current={activeTab === 'register' ? 'page' : undefined}
            className={`inline-flex items-center justify-center px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-bold tracking-wide whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] ${
              activeTab === 'register'
                ? 'bg-[#B8F74D] text-[#050805] lime-glow-btn'
                : 'bg-[#A3E635] text-[#050805] hover:bg-[#B8F74D]'
            }`}
          >
            Registration
          </a>
        </div>
      </div>

      {/* Mobile always-visible top navigation row */}
      <nav
        className="md:hidden border-t border-white/[0.06] bg-[#070B07]"
        aria-label="Mobile primary navigation"
      >
        <div className="max-w-[1280px] mx-auto px-4 flex items-center gap-1 overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.key;
            return (
              <a
                key={item.key}
                href={TAB_TO_PATH[item.key]}
                onClick={(e) => handleSelect(e, item.key)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive ? 'text-[#A3E635]' : 'text-neutral-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute left-2 right-2 bottom-0 h-[2px] bg-[#A3E635]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
};
