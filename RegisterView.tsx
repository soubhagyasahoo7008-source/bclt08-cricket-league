import React from 'react';
import { Calendar, Gavel, Lock, Shield, Users } from 'lucide-react';
import { Season } from '../types/league';

interface RegisterViewProps {
  seasons: Season[];
  activeSeasonYear: number;
  onGoToAuction: () => void;
  onGoToTeams: () => void;
}

export const RegisterView: React.FC<RegisterViewProps> = ({
  seasons,
  activeSeasonYear,
  onGoToAuction,
  onGoToTeams,
}) => {
  const activeSeason = seasons.find((s) => s.year === activeSeasonYear) ?? seasons[0];

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 pb-20 space-y-10">
      <div>
        <p className="text-xs font-medium text-[#A3E635] mb-1">
          Official Entry Information · Season 1 (2026) · Every 3 Years Thereafter
        </p>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
          Registration & League Info
        </h1>
        <p className="text-sm text-neutral-400 mt-2 max-w-2xl">
          BCL is a Circle Cricket tournament — no sixes allowed (hitting a 6 is OUT). Season 2 (2029) registration will open anytime, so please wait patiently.
        </p>
      </div>

      {/* Prominent Season 2 Registration Wait Banner */}
      <div className="rounded-2xl bg-[#10180F] border border-[#A3E635]/40 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-[#A3E635] uppercase tracking-wider">
            Season 2 (2029) Notice
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
            Registration Will Open Anytime — Please Wait Patiently
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 max-w-2xl">
            The Season 2 (2029) Grand Auction will be held in the future. Participating teams, player lists, and official fixtures will be published here after verification.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onGoToAuction}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#E5B84B] text-[#050805] text-xs font-bold whitespace-nowrap cursor-pointer"
          >
            <Gavel size={14} />
            <span>View Auction</span>
          </button>
          <button
            type="button"
            onClick={onGoToTeams}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
          >
            <Users size={14} />
            <span>View Teams</span>
          </button>
        </div>
      </div>

      {/* Read-only Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-2xl bg-[#0B100B] border border-white/[0.08] p-6 space-y-3">
          <Lock size={22} className="text-[#A3E635]" />
          <h3 className="font-display font-bold text-2xl text-white">
            Official Records Only
          </h3>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            This website is strictly read-only. Team squads, injury replacements, auction records, and match scorecards can only be updated by league officials.
          </p>
        </div>

        <div className="rounded-2xl bg-[#0B100B] border border-white/[0.08] p-6 space-y-3">
          <Shield size={22} className="text-[#E5B84B]" />
          <h3 className="font-display font-bold text-2xl text-white">
            Circle Cricket Rule
          </h3>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            No sixes are allowed in BCL tournaments. Any batter who hits a 6 is immediately declared OUT. All scorecards track fours and circle dismissals only.
          </p>
        </div>

        <div className="rounded-2xl bg-[#0B100B] border border-white/[0.08] p-6 space-y-3">
          <Calendar size={22} className="text-[#A3E635]" />
          <h3 className="font-display font-bold text-2xl text-white">
            Triennial Cycle
          </h3>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            BCL is held every three years — Season 1 (2026) is complete, and {activeSeason.year >= 2029 ? `${activeSeason.label} (${activeSeason.year})` : 'Season 2 (2029)'} is scheduled next.
          </p>
        </div>
      </div>

      {/* Published Seasons Schedule Summary */}
      <div className="rounded-2xl bg-[#0B100B] border border-white/[0.08] overflow-hidden">
        <div className="px-6 py-4 border-b border-white/[0.07]">
          <h2 className="font-display font-bold text-2xl text-white">
            Published Seasons Schedule
          </h2>
        </div>
        <div className="divide-y divide-white/[0.06]">
          {seasons.map((s) => (
            <div
              key={s.id}
              className="px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-sm"
            >
              <div>
                <div className="font-semibold text-white">
                  {s.label} · {s.year}
                </div>
                <div className="text-xs text-neutral-400 mt-0.5">
                  {s.startDate} – {s.endDate} · {s.hostCity}
                </div>
              </div>
              <span
                className={`text-xs font-semibold ${
                  s.status === 'completed'
                    ? 'text-[#E5B84B]'
                    : s.year === 2029
                    ? 'text-[#A3E635]'
                    : 'text-neutral-400'
                }`}
              >
                {s.status === 'completed'
                  ? 'Completed'
                  : s.year === 2029
                  ? 'Registration Opens Anytime'
                  : 'Upcoming'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
