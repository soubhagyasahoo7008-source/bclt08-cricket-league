import React, { useMemo } from 'react';
import { Gavel, Info } from 'lucide-react';
import { AuctionSaleRecord, Player, Season, Team } from '../types/league';
import { AUCTION_STAGE_IMAGE_PATH, BCL_LOGO_PATH } from '../data/seedData';
import { formatLakhs, getTeamPurseInfo } from '../utils/standings';
import { TeamCrest } from './TeamCrest';

interface AuctionViewProps {
  season: Season;
  teams: Team[];
  players: Player[];
  auctionHistory: AuctionSaleRecord[];
  onGoToRegister: () => void;
}

export const AuctionView: React.FC<AuctionViewProps> = ({
  season,
  teams,
  players,
  auctionHistory,
  onGoToRegister,
}) => {
  const seasonPlayers = useMemo(
    () => players.filter((p) => p.seasonYear === season.year),
    [players, season.year]
  );

  const poolPlayers = useMemo(
    () => seasonPlayers.filter((p) => p.auctionStatus === 'in_pool'),
    [seasonPlayers]
  );

  const seasonLedger = useMemo(
    () =>
      auctionHistory
        .filter((rec) => rec.seasonYear === season.year)
        .slice()
        .reverse(),
    [auctionHistory, season.year]
  );

  const teamMap = useMemo(() => new Map(teams.map((t) => [t.id, t])), [teams]);
  const soldCount = seasonLedger.filter((r) => r.outcome === 'sold').length;
  const retainedCount = seasonLedger.filter((r) => r.outcome === 'sold' && r.amount === 0).length;

  return (
    <div className="bg-[#070E14] min-h-[calc(100vh-4rem)] pb-20">
      {/* GRAND AUCTION BROADCAST HERO STAGE */}
      <section className="relative overflow-hidden border-b border-[#E5B84B]/20">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={AUCTION_STAGE_IMAGE_PATH}
            alt="Gleaming golden auction gavel illuminated by a spotlight inside a twilight cricket stadium"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0C1926]/80 via-[#0C1822]/55 to-[#070E14]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070E14]/90 via-transparent to-[#070E14]/85" />
        </div>

        <svg
          className="hidden sm:block absolute -top-12 -right-12 w-56 h-56 text-rose-300/25 pointer-events-none"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
        >
          {Array.from({ length: 24 }).map((_, i) => (
            <line
              key={`tr-${i}`}
              x1="100"
              y1="100"
              x2={100 + Math.cos((i * Math.PI) / 12) * 92}
              y2={100 + Math.sin((i * Math.PI) / 12) * 92}
              stroke="currentColor"
              strokeWidth="2.5"
              strokeDasharray="18 74"
              strokeDashoffset="-58"
            />
          ))}
        </svg>
        <svg
          className="hidden sm:block absolute -bottom-14 -left-14 w-52 h-52 text-rose-300/20 pointer-events-none"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
        >
          {Array.from({ length: 24 }).map((_, i) => (
            <line
              key={`bl-${i}`}
              x1="100"
              y1="100"
              x2={100 + Math.cos((i * Math.PI) / 12) * 92}
              y2={100 + Math.sin((i * Math.PI) / 12) * 92}
              stroke="currentColor"
              strokeWidth="2.5"
              strokeDasharray="18 74"
              strokeDashoffset="-58"
            />
          ))}
        </svg>

        <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 pt-10 pb-10 space-y-6">
          {/* Broadcast Stage Title Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#E5B84B] uppercase">
                BCL Presents · {season.label} ({season.year})
              </p>
              <h1 className="font-display font-extrabold text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[0.95] text-white uppercase tracking-tight">
                Official{' '}
                <span className="text-[#E5B84B] block sm:inline">Grand Auction</span>
              </h1>
              <p className="text-xs sm:text-sm text-neutral-300">
                {soldCount > 0
                  ? `${soldCount} players signed (${retainedCount} retained) · ${formatLakhs(season.pursePerTeam)} purse per team`
                  : `${poolPlayers.length} players in pool · ${formatLakhs(season.pursePerTeam)} purse per team`}
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="flex items-center gap-3">
                <img
                  src={BCL_LOGO_PATH}
                  alt="BCL Logo"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-xl object-cover border border-[#E5B84B]/40"
                />
                <div className="leading-tight">
                  <div className="font-display font-extrabold text-xl text-white uppercase tracking-wide">
                    BCL {season.year}
                  </div>
                  <div className="text-[11px] text-rose-200 font-medium">
                    Triennial Player Draft
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Broadcast Season Status Banner */}
          {season.auctionScheduled === 'future' && (
            <div className="rounded-xl bg-[#0B1824]/92 border border-[#E5B84B]/45 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-[#E5B84B] uppercase tracking-wider">
                  {season.label} ({season.year}) · Future Auction
                </div>
                <div className="font-display font-bold text-2xl text-white mt-0.5">
                  {season.label} Auction Will Be Held in the Future — Registration Opens Anytime
                </div>
                <p className="text-xs text-neutral-300 mt-1">
                  Please wait patiently for official Season {season.number} registration and auction date announcements.
                </p>
              </div>
              <button
                type="button"
                onClick={onGoToRegister}
                className="px-4 py-2 rounded-full bg-[#E5B84B] text-[#070E14] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
              >
                Registration Info
              </button>
            </div>
          )}

          {season.year === 2026 && (
            <div className="rounded-xl bg-[#14120B]/92 border border-[#E5B84B]/40 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-[#E5B84B] uppercase tracking-wider">
                  Season 1 (2026) · Official Auction Archive · 4 Teams
                </div>
                <div className="font-display font-bold text-2xl text-white mt-0.5">
                  Official Season 1 Auction Completed ({soldCount} Players Signed & Retained)
                </div>
                <p className="text-xs text-neutral-300 mt-1">
                  All four founding franchises started with a {formatLakhs(season.pursePerTeam)} purse. Mid-league injury replacements appear in Teams and do not alter auction spending.
                </p>
              </div>
            </div>
          )}

          {/* Read-only Stage Notice */}
          {season.auctionScheduled === 'future' && (
            <div className="rounded-2xl bg-[#0A131C]/90 border border-white/[0.12] p-10 text-center space-y-4">
              <Gavel size={32} className="text-[#E5B84B] mx-auto" />
              <h2 className="font-display font-bold text-3xl text-white">
                {season.label} ({season.year}) Auction Coming in the Future
              </h2>
              <p className="text-sm text-neutral-300 max-w-md mx-auto">
                Registration will open anytime — please wait patiently. Official sold players, retained lists, and team purses will be published here once the auction concludes.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onGoToRegister}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#A3E635] text-[#050805] text-xs font-bold cursor-pointer"
                >
                  <Info size={14} />
                  <span>Registration Status</span>
                </button>
              </div>
            </div>
          )}

          {/* Team Purse Strip */}
          <div className="pt-4 border-t border-white/10">
            <div className="text-[11px] font-semibold tracking-[0.12em] text-neutral-400 uppercase mb-3">
              Franchise Purses · Season {season.year} {teams.length > 0 ? `(${teams.length} Teams)` : ''}
            </div>
            {teams.length === 0 ? (
              <div className="rounded-xl bg-[#070E14]/90 border border-white/[0.08] px-5 py-4 text-center text-xs text-neutral-300">
                Participating teams and franchise purses for {season.label} ({season.year}) will be published in the future.
              </div>
            ) : (
              <div
                className={`grid grid-cols-2 gap-3 ${
                  teams.length <= 4 ? 'lg:grid-cols-4' : 'sm:grid-cols-3 lg:grid-cols-6'
                }`}
              >
                {teams.map((team) => {
                  const purse = getTeamPurseInfo(
                    team.id,
                    players,
                    season.year,
                    season.pursePerTeam
                  );
                  return (
                    <div
                      key={team.id}
                      className="rounded-xl bg-[#070E14]/90 border border-white/[0.08] px-3.5 py-2.5 flex items-center gap-2.5"
                    >
                      <TeamCrest
                        crest={team.crest}
                        color={team.accentColor}
                        logoUrl={team.logoUrl}
                        logoBg={team.logoBg}
                        alt={team.name}
                        size={34}
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-white truncate">
                          {team.shortName} · {purse.squadCount}/{team.maxSquadSize}
                        </div>
                        <div className="font-mono text-xs font-bold text-[#E5B84B] tabular-nums">
                          {formatLakhs(purse.remaining)} left
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Lower Read-Only Auction Ledger & Team Breakdown */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Team Spend Breakdown */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="font-display font-bold text-2xl text-white">
            Team Spending Summary
          </h2>
          {teams.length === 0 ? (
            <div className="rounded-xl bg-[#0B141D] border border-white/[0.07] p-6 text-sm text-neutral-400">
              Team spending will be published here after the {season.year} auction.
            </div>
          ) : (
            <div className="space-y-3">
              {teams.map((team) => {
                const purse = getTeamPurseInfo(
                  team.id,
                  players,
                  season.year,
                  season.pursePerTeam
                );
                const spentPct = Math.min(100, Math.round((purse.spent / season.pursePerTeam) * 100));
                return (
                  <div
                    key={team.id}
                    className="rounded-xl bg-[#0B141D] border border-white/[0.08] p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <TeamCrest
                          crest={team.crest}
                          color={team.accentColor}
                          logoUrl={team.logoUrl}
                          logoBg={team.logoBg}
                          alt={team.name}
                          size={38}
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-white truncate">{team.name}</div>
                          <div className="text-xs text-neutral-400">
                            {purse.squadCount} / {team.maxSquadSize} active players
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-mono text-xs font-bold text-[#A3E635] tabular-nums">
                          {formatLakhs(purse.spent)}
                        </div>
                        <div className="font-mono text-[11px] text-neutral-400 tabular-nums">
                          {formatLakhs(purse.remaining)} left
                        </div>
                      </div>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${spentPct}%`, backgroundColor: team.accentColor }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Official Auction Ledger */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-display font-bold text-2xl text-white">
            Official Auction Ledger ({seasonLedger.length})
          </h2>

          <div className="rounded-xl bg-[#0B141D] border border-white/[0.08] overflow-hidden">
            {seasonLedger.length === 0 ? (
              <div className="p-8 text-center text-sm text-neutral-400">
                No official auction records published yet for {season.year}.
              </div>
            ) : (
              <div className="divide-y divide-white/[0.06] max-h-[560px] overflow-y-auto">
                {seasonLedger.map((rec) => {
                  const buyer = rec.teamId ? teamMap.get(rec.teamId) : undefined;
                  return (
                    <div
                      key={rec.id}
                      className="px-4 py-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-white truncate">
                          {rec.playerName}
                        </div>
                        <div className="text-xs text-neutral-400 flex items-center gap-1.5 mt-0.5">
                          <span>{rec.role}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {rec.outcome === 'sold' ? buyer?.name ?? rec.teamName : 'Unsold'}
                          </span>
                        </div>
                      </div>
                      <div
                        className={`font-mono text-xs font-bold tabular-nums shrink-0 ${
                          rec.outcome === 'sold'
                            ? rec.amount === 0
                              ? 'text-[#E5B84B]'
                              : 'text-[#A3E635]'
                            : 'text-rose-400'
                        }`}
                      >
                        {rec.outcome === 'sold'
                          ? rec.amount === 0
                            ? 'RETAINED'
                            : formatLakhs(rec.amount)
                          : 'UNSOLD'}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
