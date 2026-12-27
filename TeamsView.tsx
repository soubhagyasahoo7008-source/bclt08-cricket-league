import React, { useMemo, useState } from 'react';
import { Search, Shield, UserCheck, X } from 'lucide-react';
import { AuctionStatus, Player, PlayerRole, Season, Team } from '../types/league';
import { formatLakhs, getTeamPurseInfo } from '../utils/standings';
import { TeamCrest } from './TeamCrest';

interface TeamsViewProps {
  season: Season;
  seasons: Season[];
  teams: Team[];
  players: Player[];
  selectedTeamId: string | null;
  onSelectTeam: (teamId: string | null) => void;
}

const ROLES: Array<'All' | PlayerRole> = ['All', 'Batter', 'Bowler', 'All-Rounder', 'Wicketkeeper'];
const STATUSES: Array<'All' | AuctionStatus> = ['All', 'sold', 'in_pool', 'registered', 'unsold'];

function formatStatusLabel(status: AuctionStatus): string {
  if (status === 'in_pool') return 'In Auction Pool';
  if (status === 'sold') return 'Sold';
  if (status === 'unsold') return 'Unsold';
  return 'Registered';
}

export const TeamsView: React.FC<TeamsViewProps> = ({
  season,
  seasons,
  teams,
  players,
  selectedTeamId,
  onSelectTeam,
}) => {
  const [subView, setSubView] = useState<'teams' | 'players'>('teams');
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'All' | PlayerRole>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | AuctionStatus>('All');
  const [activePlayer, setActivePlayer] = useState<Player | null>(null);

  const teamMap = useMemo(() => new Map(teams.map((t) => [t.id, t])), [teams]);
  const seasonPlayers = useMemo(
    () => players.filter((p) => p.seasonYear === season.year),
    [players, season.year]
  );

  const filteredPlayers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return seasonPlayers.filter((p) => {
      if (roleFilter !== 'All' && p.role !== roleFilter) return false;
      if (statusFilter !== 'All' && p.auctionStatus !== statusFilter) return false;
      if (!q) return true;
      const teamName = p.teamId ? teamMap.get(p.teamId)?.name.toLowerCase() ?? '' : '';
      return (
        p.name.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q) ||
        teamName.includes(q)
      );
    });
  }, [seasonPlayers, roleFilter, statusFilter, searchQuery, teamMap]);

  const selectedTeam = selectedTeamId ? teamMap.get(selectedTeamId) ?? null : null;
  const selectedTeamSquad = selectedTeam
    ? seasonPlayers.filter((p) => p.teamId === selectedTeam.id && p.auctionStatus === 'sold')
    : [];

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 space-y-10 pb-20">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div>
          <p className="text-xs font-medium text-[#A3E635] mb-1">
            Season {season.number} · {season.year}
          </p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
            Teams & Player Details
          </h1>
          <p className="text-sm text-neutral-400 mt-2 max-w-xl">
            Inspect franchise squads, remaining auction purses, and complete career profiles for every registered player in {season.year}.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#0D130D] border border-white/[0.08] self-start">
          <button
            type="button"
            onClick={() => setSubView('teams')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subView === 'teams'
                ? 'bg-[#A3E635] text-[#050805]'
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            Franchise Teams {teams.length > 0 ? `(${teams.length})` : '(TBD)'}
          </button>
          <button
            type="button"
            onClick={() => setSubView('players')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subView === 'players'
                ? 'bg-[#A3E635] text-[#050805]'
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            Player Directory ({seasonPlayers.length})
          </button>
        </div>
      </div>

      {/* TEAMS GRID */}
      {subView === 'teams' && (
        teams.length === 0 ? (
          <div className="rounded-2xl bg-[#0B100B] border border-white/[0.08] p-14 text-center space-y-3">
            <Shield size={32} className="text-[#E5B84B] mx-auto opacity-85" />
            <h2 className="font-display font-bold text-3xl text-white">
              Teams Will Be Published in the Future
            </h2>
            <p className="text-sm text-neutral-400 max-w-lg mx-auto">
              Participating teams for {season.label} ({season.year}) have not been announced yet. Switch to <span className="text-white font-semibold">2026 · S1</span> in the season bar above to view the 4 Season 1 teams.
            </p>
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {teams.map((team) => {
            const purse = getTeamPurseInfo(
              team.id,
              players,
              season.year,
              season.pursePerTeam
            );
            const titlesCount = seasons.filter((s) => s.championTeamId === team.id).length;
            const spentPct = Math.min(100, Math.round((purse.spent / season.pursePerTeam) * 100));

            const isDQ = Boolean(season.disqualifiedTeamIds?.includes(team.id));

            return (
              <div
                key={team.id}
                onClick={() => onSelectTeam(team.id)}
                className={`rounded-2xl bg-[#0B100B] border p-6 flex flex-col justify-between gap-6 transition-all cursor-pointer group ${
                  isDQ
                    ? 'border-rose-500/30 opacity-80 hover:border-rose-400/50'
                    : 'border-white/[0.08] hover:border-[#A3E635]/40'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <TeamCrest crest={team.crest} color={team.accentColor} logoUrl={team.logoUrl} logoBg={team.logoBg} alt={team.name} size={60} />
                      <div className="min-w-0">
                        <h2 className="font-display font-bold text-2xl text-white leading-tight truncate group-hover:text-[#A3E635] transition-colors">
                          {team.name}
                        </h2>
                        <div className="text-xs text-neutral-400 mt-0.5">
                          {team.city} · {team.shortName}
                        </div>
                      </div>
                    </div>
                    {isDQ ? (
                      <span className="text-xs font-semibold text-rose-400 shrink-0">
                        Disqualified
                      </span>
                    ) : titlesCount > 0 ? (
                      <span className="text-xs font-semibold text-[#E5B84B] shrink-0">
                        {titlesCount}× Champ
                      </span>
                    ) : season.disqualifiedTeamIds?.length ? (
                      <span className="text-xs font-semibold text-[#A3E635] shrink-0">
                        Finalist
                      </span>
                    ) : null}
                  </div>

                  <p className={`text-xs leading-relaxed ${isDQ ? 'text-rose-300/90' : 'text-neutral-300'}`}>
                    {isDQ
                      ? 'Disqualified from Season 1 (2026) for violating tournament rules. Participation terminated with immediate effect.'
                      : team.tagline}
                  </p>

                  <div className="space-y-1.5 text-xs text-neutral-400 pt-2 border-t border-white/[0.06]">
                    <div className="flex justify-between gap-2">
                      <span>Home Ground</span>
                      <span className="text-neutral-200 truncate">{team.homeGround}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span>Head Coach</span>
                      <span className="text-neutral-200">{team.coach}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span>Squad Signed</span>
                      <span className="font-mono tabular-nums text-white">
                        {purse.squadCount} / {team.maxSquadSize}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Purse Progress */}
                <div className="space-y-2 pt-3 border-t border-white/[0.06]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-neutral-400">Remaining Purse</span>
                    <span className="font-mono font-bold tabular-nums text-[#A3E635]">
                      {formatLakhs(purse.remaining)}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${spentPct}%`, backgroundColor: team.accentColor }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-neutral-500 font-mono tabular-nums">
                    <span>Spent {formatLakhs(purse.spent)}</span>
                    <span>Cap {formatLakhs(season.pursePerTeam)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        )
      )}

      {/* PLAYERS DIRECTORY */}
      {subView === 'players' && (
        <div className="space-y-6">
          <div className="flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search player, city, role, or team..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0B100B] border border-white/[0.1] text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#A3E635]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#0B100B] border border-white/[0.08] overflow-x-auto">
                {ROLES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRoleFilter(r)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      roleFilter === r
                        ? 'bg-[#A3E635] text-[#050805]'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'All' | AuctionStatus)}
                className="px-3 py-2 rounded-lg bg-[#0B100B] border border-white/[0.1] text-xs font-medium text-neutral-200 focus:outline-none focus:border-[#A3E635]"
                aria-label="Filter by auction status"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s} className="bg-[#0B100B]">
                    {s === 'All' ? 'All Statuses' : formatStatusLabel(s)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredPlayers.length === 0 ? (
            <div className="rounded-2xl bg-[#0B100B] border border-white/[0.08] p-12 text-center space-y-3">
              <p className="text-neutral-300 font-medium">
                {seasonPlayers.length === 0
                  ? `No players published yet for Season ${season.year}.`
                  : `No players match these filters for Season ${season.year}.`}
              </p>
            </div>
          ) : (
            <div className="rounded-2xl bg-[#0B100B] border border-white/[0.08] overflow-x-auto">
              <table className="w-full text-sm min-w-[780px]">
                <thead>
                  <tr className="border-b border-white/[0.08] text-xs text-neutral-400">
                    <th className="py-3.5 pl-5 pr-3 text-left font-medium">Player</th>
                    <th className="py-3.5 px-3 text-left font-medium">Role</th>
                    <th className="py-3.5 px-3 text-left font-medium">Team</th>
                    <th className="py-3.5 px-3 text-right font-medium">Runs / Wkts</th>
                    <th className="py-3.5 px-3 text-right font-medium">SR / Econ</th>
                    <th className="py-3.5 px-3 text-right font-medium">Base / Sold</th>
                    <th className="py-3.5 pl-3 pr-5 text-right font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05]">
                  {filteredPlayers.map((player) => {
                    const team = player.teamId ? teamMap.get(player.teamId) : undefined;
                    return (
                      <tr
                        key={player.id}
                        onClick={() => setActivePlayer(player)}
                        className="hover:bg-white/[0.03] transition-colors cursor-pointer"
                      >
                        <td className="py-3.5 pl-5 pr-3">
                          <div className={`font-semibold ${player.replacedBy ? 'text-neutral-400 line-through decoration-rose-400/60' : 'text-white'}`}>
                            {player.name}
                          </div>
                          <div className="text-xs text-neutral-500">
                            {player.replacementFor
                              ? `Replacement for ${player.replacementFor}`
                              : player.replacedBy
                              ? `Replaced by ${player.replacedBy} (injury)`
                              : `#${player.jerseyNumber} · ${player.city}`}
                          </div>
                        </td>
                        <td className="py-3.5 px-3 text-neutral-300 text-xs">{player.role}</td>
                        <td className="py-3.5 px-3">
                          {team ? (
                            <div className="flex items-center gap-2">
                              <TeamCrest crest={team.crest} color={team.accentColor} logoUrl={team.logoUrl} logoBg={team.logoBg} alt={team.name} size={26} />
                              <span className="text-xs text-white font-medium">{team.name}</span>
                            </div>
                          ) : (
                            <span className="text-xs text-neutral-500">Unassigned</span>
                          )}
                        </td>
                        <td className="py-3.5 px-3 text-right font-mono text-xs tabular-nums text-neutral-200">
                          {player.stats.runs} / {player.stats.wickets}
                        </td>
                        <td className="py-3.5 px-3 text-right font-mono text-xs tabular-nums text-neutral-400">
                          {player.stats.strikeRate.toFixed(1)} / {player.stats.economy > 0 ? player.stats.economy.toFixed(2) : '—'}
                        </td>
                        <td className="py-3.5 px-3 text-right font-mono text-xs tabular-nums">
                          {player.experience === 'Retained' ? (
                            <span className="text-[#E5B84B] font-semibold">Retained</span>
                          ) : player.replacementFor ? (
                            <span className="text-sky-400 font-semibold">Replacement</span>
                          ) : player.soldPrice ? (
                            <span className="text-[#A3E635] font-semibold">
                              {formatLakhs(player.soldPrice)}
                            </span>
                          ) : (
                            <span className="text-neutral-400">
                              Base {formatLakhs(player.basePrice)}
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 pl-3 pr-5 text-right text-xs font-medium">
                          <span
                            className={
                              player.replacedBy
                                ? 'text-rose-400'
                                : player.replacementFor
                                ? 'text-sky-400'
                                : player.auctionStatus === 'sold'
                                ? 'text-[#A3E635]'
                                : player.auctionStatus === 'in_pool'
                                ? 'text-[#E5B84B]'
                                : player.auctionStatus === 'unsold'
                                ? 'text-rose-400'
                                : 'text-sky-400'
                            }
                          >
                            {player.replacedBy
                              ? 'Injured'
                              : player.replacementFor
                              ? 'Replaced In'
                              : formatStatusLabel(player.auctionStatus)}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Selected Team Squad Modal/Drawer */}
      {selectedTeam && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => onSelectTeam(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#0B100B] border border-white/[0.12] p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <TeamCrest crest={selectedTeam.crest} color={selectedTeam.accentColor} logoUrl={selectedTeam.logoUrl} logoBg={selectedTeam.logoBg} alt={selectedTeam.name} size={64} />
                <div>
                  <p className="text-xs text-[#A3E635] font-medium">
                    Season {season.year} Squad
                  </p>
                  <h3 className="font-display font-bold text-3xl text-white">
                    {selectedTeam.name}
                  </h3>
                  <p className="text-xs text-neutral-400">
                    {selectedTeam.homeGround} · Coach {selectedTeam.coach}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectTeam(null)}
                className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 cursor-pointer"
                aria-label="Close team details"
              >
                <X size={20} />
              </button>
            </div>

            {(() => {
              const info = getTeamPurseInfo(
                selectedTeam.id,
                players,
                season.year,
                season.pursePerTeam
              );
              return (
                <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/[0.08]">
                  <div>
                    <div className="text-xs text-neutral-400">Players Signed</div>
                    <div className="font-mono font-bold text-xl text-white tabular-nums mt-0.5">
                      {info.squadCount} / {selectedTeam.maxSquadSize}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-neutral-400">Purse Spent</div>
                    <div className="font-mono font-bold text-xl text-white tabular-nums mt-0.5">
                      {formatLakhs(info.spent)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-neutral-400">Remaining Purse</div>
                    <div className="font-mono font-bold text-xl text-[#A3E635] tabular-nums mt-0.5">
                      {formatLakhs(info.remaining)}
                    </div>
                  </div>
                </div>
              );
            })()}

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-400">
                <Shield size={14} className="text-[#A3E635]" />
                <span>
                  {(() => {
                    const replacedCount = selectedTeamSquad.filter((p) => p.replacedBy).length;
                    const activeCount = selectedTeamSquad.length - replacedCount;
                    return replacedCount > 0
                      ? `Signed Roster (${activeCount} active · ${replacedCount} replaced)`
                      : `Signed Roster (${selectedTeamSquad.length})`;
                  })()}
                </span>
              </div>
              {selectedTeamSquad.length === 0 ? (
                <p className="text-sm text-neutral-400 py-6 text-center rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  No players signed yet for Season {season.year}. Head to the Grand Auction to bid for talent.
                </p>
              ) : (
                <div className="divide-y divide-white/[0.06] rounded-xl bg-[#070B07] border border-white/[0.07]">
                  {selectedTeamSquad.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActivePlayer(p)}
                      className="w-full px-4 py-3.5 flex items-center justify-between gap-4 hover:bg-white/[0.03] text-left transition-colors cursor-pointer"
                    >
                      <div>
                        <div className={`text-sm font-semibold ${p.replacedBy ? 'text-neutral-400 line-through decoration-rose-400/60' : 'text-white'}`}>
                          {p.name}{' '}
                          <span className="font-mono text-xs text-neutral-500">
                            #{p.jerseyNumber}
                          </span>
                        </div>
                        <div className="text-xs text-neutral-400">
                          {p.role}
                          {p.replacementFor
                            ? ` · Replacement for ${p.replacementFor}`
                            : p.replacedBy
                            ? ` · Injured (Replaced by ${p.replacedBy})`
                            : ` · ${p.battingStyle} · ${p.city}`}
                        </div>
                      </div>
                      <div
                        className={`font-mono text-xs font-bold tabular-nums shrink-0 ${
                          p.replacedBy
                            ? 'text-rose-400'
                            : p.replacementFor
                            ? 'text-sky-400'
                            : p.experience === 'Retained'
                            ? 'text-[#E5B84B]'
                            : 'text-[#A3E635]'
                        }`}
                      >
                        {p.replacedBy
                          ? 'Injured'
                          : p.replacementFor
                          ? 'Replacement'
                          : p.experience === 'Retained'
                          ? 'Retained'
                          : formatLakhs(p.soldPrice ?? p.basePrice)}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Player Detail Modal */}
      {activePlayer && (
        <div
          className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActivePlayer(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#0B100B] border border-white/[0.12] p-6 sm:p-7 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-medium text-[#A3E635]">
                  {activePlayer.role} · Season {activePlayer.seasonYear} · {activePlayer.registrationId ?? 'BCL Entry'}
                </div>
                <h3 className="font-display font-bold text-3xl text-white mt-0.5">
                  {activePlayer.name}
                </h3>
                <p className="text-xs text-neutral-400 mt-0.5">
                  {activePlayer.city}
                  {activePlayer.age > 0 ? ` · Age ${activePlayer.age}` : ''} · Jersey #{activePlayer.jerseyNumber}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivePlayer(null)}
                className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 cursor-pointer"
                aria-label="Close player profile"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-sm text-neutral-300 leading-relaxed">{activePlayer.bio}</p>

            <div className="grid grid-cols-2 gap-3 text-xs py-3 border-y border-white/[0.08]">
              <div>
                <span className="text-neutral-500">Batting</span>
                <div className="text-white font-medium mt-0.5">{activePlayer.battingStyle}</div>
              </div>
              <div>
                <span className="text-neutral-500">Bowling</span>
                <div className="text-white font-medium mt-0.5">{activePlayer.bowlingStyle}</div>
              </div>
              <div>
                <span className="text-neutral-500">Experience</span>
                <div className="text-white font-medium mt-0.5">{activePlayer.experience}</div>
              </div>
              <div>
                <span className="text-neutral-500">Valuation</span>
                <div className="text-[#A3E635] font-mono font-semibold mt-0.5">
                  {activePlayer.experience === 'Retained' ? (
                    <span className="text-[#E5B84B]">Retained</span>
                  ) : activePlayer.replacementFor ? (
                    <span className="text-sky-400">Replacement</span>
                  ) : activePlayer.soldPrice ? (
                    `Sold · ${formatLakhs(activePlayer.soldPrice)}`
                  ) : (
                    `Base · ${formatLakhs(activePlayer.basePrice)}`
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3 text-center">
              {[
                { label: 'Matches', val: activePlayer.stats.matches },
                { label: 'Runs', val: activePlayer.stats.runs },
                { label: 'SR', val: activePlayer.stats.strikeRate.toFixed(1) },
                { label: 'Wickets', val: activePlayer.stats.wickets },
                { label: 'Average', val: activePlayer.stats.average.toFixed(1) },
                { label: 'Economy', val: activePlayer.stats.economy > 0 ? activePlayer.stats.economy.toFixed(2) : '—' },
                { label: 'High Score', val: activePlayer.stats.highestScore },
                { label: 'Best Bowl', val: activePlayer.stats.bestBowling },
              ].map((stat) => (
                <div key={stat.label} className="rounded-lg bg-white/[0.03] border border-white/[0.06] py-2.5 px-2">
                  <div className="font-mono font-bold text-sm text-white tabular-nums">
                    {stat.val}
                  </div>
                  <div className="text-[11px] text-neutral-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="inline-flex items-center gap-1.5 text-xs text-neutral-400">
                <UserCheck size={14} className="text-[#A3E635]" />
                <span>
                  {activePlayer.replacedBy
                    ? `Injured · Replaced by ${activePlayer.replacedBy}`
                    : activePlayer.replacementFor
                    ? `Injury Replacement for ${activePlayer.replacementFor}`
                    : formatStatusLabel(activePlayer.auctionStatus)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
