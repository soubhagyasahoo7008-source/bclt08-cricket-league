import React from 'react';
import { Calendar } from 'lucide-react';
import { Season } from '../types/league';

interface SeasonBarProps {
  seasons: Season[];
  activeSeasonYear: number;
  onSelectSeason: (year: number) => void;
}

export const SeasonBar: React.FC<SeasonBarProps> = ({
  seasons,
  activeSeasonYear,
  onSelectSeason,
}) => {
  const activeSeason = seasons.find((s) => s.year === activeSeasonYear) ?? seasons[0];

  return (
    <div className="bg-[#080C08] border-b border-white/[0.06]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs text-neutral-400">
          <Calendar size={14} className="text-[#A3E635] shrink-0" />
          <span className="font-medium text-neutral-300">Triennial Cycle (Every 3 Years)</span>
          <span aria-hidden="true">·</span>
          <span>
            {activeSeason.year === 2026
              ? 'Season 1 Completed (4 Teams)'
              : activeSeason.year === 2029
              ? 'Season 2 Registration Opens Anytime'
              : `${activeSeason.startDate} – ${activeSeason.endDate}`}
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0">
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#0E140E] border border-white/[0.07]">
            {seasons.map((season) => {
              const selected = season.year === activeSeasonYear;
              return (
                <button
                  key={season.id}
                  type="button"
                  onClick={() => onSelectSeason(season.year)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#A3E635] text-[#050805]'
                      : 'text-neutral-300 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {season.year} · S{season.number}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
