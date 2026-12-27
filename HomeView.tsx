import React from 'react';
import {
  ArrowRight,
  Calendar,
  Gavel,
  MapPin,
  Trophy,
  Users,
  BarChart3,
  Award,
} from 'lucide-react';
import { Match, NavTab, PointsRow, Season, Team } from '../types/league';
import {
  BCL_LOGO_PATH,
  HERO_IMAGE_PATH,
  TROPHY_IMAGE_PATH,
} from '../data/seedData';
import { formatDateShort, formatLakhs } from '../utils/standings';
import { TeamCrest } from './TeamCrest';

interface HomeViewProps {
  season: Season;
  teams: Team[];
  seasonMatches: Match[];
  pointsTable: PointsRow[];
  totalPlayersInSeason: number;
  inPoolCount: number;
  onNavigate: (tab: NavTab) => void;
  onOpenMatch: (matchId: string) => void;
  onOpenTeam: (teamId: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  season,
  teams,
  seasonMatches,
  pointsTable,
  totalPlayersInSeason,
  inPoolCount,
  onNavigate,
  onOpenMatch,
  onOpenTeam,
}) => {
  const teamMap = new Map(teams.map((t) => [t.id, t]));
  const upcomingMatches = seasonMatches
    .filter((m) => m.status !== 'completed')
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);

  const displayedMatches =
    upcomingMatches.length > 0
      ? upcomingMatches
      : seasonMatches.slice(-3).reverse();

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section echoing Screenshot 1 */}
      <section className="relative overflow-hidden border-b border-white/[0.06] bg-[#050805]">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={HERO_IMAGE_PATH}
            alt="Cricket ball, willow bat, and dark helmet under stadium floodlights"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-right opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050805] via-[#050805]/85 to-[#050805]/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050805] via-transparent to-[#050805]/40" />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 pt-16 pb-20 lg:pt-24 lg:pb-24">
          <div className="max-w-2xl space-y-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-[#A3E635]">
              <span>{season.label}</span>
              <span aria-hidden="true">·</span>
              <span>Circle Cricket</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#E5B84B]">Hit a 6 = Out</span>
              <span aria-hidden="true">·</span>
              <span className="text-neutral-300">Held Every 3 Years</span>
            </div>

            <div className="flex items-center gap-4">
              <img
                src={BCL_LOGO_PATH}
                alt="Official BCL Cricket League Logo"
                referrerPolicy="no-referrer"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover border border-white/20 shadow-lg shrink-0"
              />
              <h1 className="font-display font-extrabold text-[clamp(3rem,6vw,5.25rem)] leading-[0.92] tracking-tight text-white uppercase text-balance">
                BCL Cricket{' '}
                <span className="inline-block relative text-[#A3E635] italic pr-2">
                  {season.year}
                  <svg
                    viewBox="0 0 180 14"
                    fill="none"
                    className="w-full h-3 mt-0.5 text-[#A3E635]"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10C48 2 126 1 177 8"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-neutral-300 max-w-xl leading-relaxed">
              {season.year === 2026
                ? 'Season 1 (2026) is complete with 4 founding teams, official auction records, injury replacements, and full match scorecards.'
                : season.year === 2029
                ? 'Season 2 (2029) registration will open anytime — please wait patiently. The Season 2 Grand Auction will be held in the future.'
                : `Upcoming triennial BCL edition held every three years. Check back for registration dates, fixtures, and auction announcements.`}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('register')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#A3E635] hover:bg-[#B8F74D] text-[#050805] text-sm font-bold transition-all lime-glow-btn cursor-pointer"
              >
                <span>
                  {season.year === 2029 ? 'Registration Status' : 'Season Info'}
                </span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('teams')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0E140E]/90 hover:bg-[#172117] text-white border border-white/15 text-sm font-semibold transition-colors cursor-pointer"
              >
                {season.year === 2026 ? 'View 4 Teams' : 'Explore Teams'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('auction')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#191408]/90 hover:bg-[#261E0B] text-[#E5B84B] border border-[#E5B84B]/35 text-sm font-semibold transition-colors cursor-pointer"
              >
                <Gavel size={15} />
                <span>
                  {season.auctionScheduled === 'future' ? 'Future Auction' : 'Auction Ledger'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Full-Width KPI Bar directly beneath Hero */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 -mt-8 relative z-10">
        <div className="rounded-2xl bg-[#0B110B]/95 backdrop-blur-md border border-white/[0.09] lime-ambient p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="flex flex-col items-center text-center gap-1.5">
            <Trophy size={22} className="text-[#A3E635]" />
            <div className="font-display font-bold text-3xl sm:text-4xl text-white tabular-nums">
              {teams.length > 0 ? teams.length : 'TBD'}
            </div>
            <div className="text-xs text-neutral-400">
              {season.year === 2026
                ? 'Season 1 Teams'
                : teams.length === 0
                ? 'Teams Published Soon'
                : 'Franchise Slots'}
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-1.5">
            <Calendar size={22} className="text-[#A3E635]" />
            <div className="font-display font-bold text-3xl sm:text-4xl text-white tabular-nums">
              {seasonMatches.length}
            </div>
            <div className="text-xs text-neutral-400">
              {seasonMatches.length === 0 ? 'Matches Pending' : 'Season Matches'}
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-1.5">
            <Users size={22} className="text-[#A3E635]" />
            <div className="font-display font-bold text-3xl sm:text-4xl text-white tabular-nums">
              {totalPlayersInSeason}
            </div>
            <div className="text-xs text-neutral-400">
              {season.year === 2029 && totalPlayersInSeason === 0
                ? 'Registration Opens Soon'
                : `Players (${inPoolCount} in pool)`}
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-1.5">
            <Award size={22} className="text-[#A3E635]" />
            <div className="font-display font-bold text-2xl sm:text-3xl text-white tabular-nums capitalize">
              {season.year === 2026 ? 'Completed' : 'Upcoming'}
            </div>
            <div className="text-xs text-neutral-400">
              {season.auctionScheduled === 'future'
                ? 'Auction in Future'
                : 'Purse ' + formatLakhs(season.pursePerTeam)}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid: Matches & Spotlight on Left, Teams & Points Table on Right */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column */}
        <div className="lg:col-span-8 space-y-12">
          {/* Season Status Banner */}
          {season.year === 2029 && (
            <div className="rounded-2xl bg-[#10180F] border border-[#A3E635]/35 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#A3E635] uppercase tracking-wider">
                  Official Season 2 Announcement
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                  Season 2 Registration Will Open Anytime — Please Wait Patiently
                </h2>
                <p className="text-xs sm:text-sm text-neutral-300">
                  The Season 2 (2029) Grand Auction will be held in the future once registrations open and players are finalized.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('auction')}
                className="px-5 py-2.5 rounded-full bg-[#E5B84B] text-[#050805] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
              >
                Auction Updates
              </button>
            </div>
          )}

          {season.year === 2026 && (
            <div className="rounded-2xl bg-[#14120B] border border-[#E5B84B]/45 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#E5B84B] uppercase tracking-wider flex items-center gap-1.5">
                  <Trophy size={13} />
                  <span>Season 1 (2026) Champions · Final Result</span>
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                  RDX WARRIORS Won the BCL Season 1 Title
                </h2>
                <p className="text-xs sm:text-sm text-neutral-300">
                  After THUNDER ELEVEN and PANTHER ELEVEN were disqualified for rule violations, RDX WARRIORS defeated SUBHAM ELEVEN by 8 wickets in the Final (POM: Soubhagya Sahoo).
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenMatch('m-2026-9')}
                className="px-5 py-2.5 rounded-full bg-[#E5B84B] text-[#050805] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
              >
                Final Scorecard
              </button>
            </div>
          )}

          {/* Next Big Battles */}
          <div>
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-medium text-[#A3E635] mb-1">
                  {season.status === 'completed' ? 'Completed Archive' : 'Upcoming Fixtures'} · {season.year}
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
                  {season.status === 'completed' ? 'Season 1 Matches' : 'Next Big Battles'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('matches')}
                className="text-xs font-semibold text-neutral-300 hover:text-[#A3E635] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                All Matches →
              </button>
            </div>

            {displayedMatches.length === 0 ? (
              <div className="rounded-2xl bg-[#0B100B] border border-white/[0.08] p-8 text-center space-y-3">
                <Calendar size={28} className="text-[#A3E635] mx-auto opacity-80" />
                <h3 className="font-display font-bold text-2xl text-white">
                  {season.year === 2026
                    ? 'Awaiting Season 1 (2026) Match Details'
                    : `Season ${season.number} (${season.year}) Fixtures Coming Soon`}
                </h3>
                <p className="text-sm text-neutral-400 max-w-md mx-auto">
                  {season.year === 2026
                    ? 'Official Season 1 match scores and the 2026 Points Table will appear here once published.'
                    : 'Fixtures will be announced after player registration opens and the Grand Auction is held in the future.'}
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('matches')}
                    className="px-5 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-semibold text-white cursor-pointer"
                  >
                    View Matches
                  </button>
                </div>
              </div>
            ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {displayedMatches.map((match) => {
                const teamA = teamMap.get(match.teamAId);
                const teamB = teamMap.get(match.teamBId);
                if (!teamA || !teamB) return null;
                return (
                  <div
                    key={match.id}
                    className="rounded-xl bg-[#0B100B] border border-white/[0.08] hover:border-[#A3E635]/40 p-5 flex flex-col justify-between gap-5 transition-colors"
                  >
                    <div>
                      <div className="text-xs text-neutral-400 mb-4 flex items-center justify-between">
                        <span>Match {match.matchNumber} · {match.stage}</span>
                        <span className="text-[#A3E635] font-medium capitalize">
                          {match.status}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-col items-center text-center gap-2 flex-1 min-w-0">
                          <TeamCrest crest={teamA.crest} color={teamA.accentColor} logoUrl={teamA.logoUrl} logoBg={teamA.logoBg} alt={teamA.name} size={52} />
                          <span className="text-xs font-semibold text-white leading-tight truncate max-w-full">
                            {teamA.name}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-neutral-500 uppercase">vs</span>
                        <div className="flex flex-col items-center text-center gap-2 flex-1 min-w-0">
                          <TeamCrest crest={teamB.crest} color={teamB.accentColor} logoUrl={teamB.logoUrl} logoBg={teamB.logoBg} alt={teamB.name} size={52} />
                          <span className="text-xs font-semibold text-white leading-tight truncate max-w-full">
                            {teamB.name}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-3 border-t border-white/[0.06]">
                      <div className="flex items-center gap-2 text-xs text-neutral-400">
                        <Calendar size={13} className="text-neutral-500 shrink-0" />
                        <span className="truncate">
                          {formatDateShort(match.date)} · {match.time}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-neutral-400">
                        <MapPin size={13} className="text-neutral-500 shrink-0" />
                        <span className="truncate">{match.venue}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenMatch(match.id)}
                        className="w-full mt-1 py-2 px-3 rounded-full bg-[#131C13] hover:bg-[#1E2B1E] text-[#A3E635] border border-[#A3E635]/25 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        View Scorecard
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            )}
          </div>

          {/* Feel the Excitement — Tournament Spotlight */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div className="md:col-span-6 relative rounded-2xl overflow-hidden border border-white/[0.08] min-h-[280px] bg-[#0B100B]">
              <img
                src={TROPHY_IMAGE_PATH}
                alt="Golden championship trophy held aloft in a packed night stadium"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex flex-col justify-end p-6">
                <p className="text-xs font-medium text-[#E5B84B]">BCL Championship Cup</p>
                <p className="font-display font-bold text-2xl text-white mt-0.5">
                  Contested Every Three Years
                </p>
              </div>
            </div>

            <div className="md:col-span-6 rounded-2xl bg-[#0B100B] border border-white/[0.08] p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-[#A3E635] mb-1">The Tournament</p>
                <h2 className="font-display font-bold text-3xl text-white mb-2">
                  Feel the Excitement
                </h2>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  From packed floodlight nights to strategic grand auctions — BCL kicked off with Season 1 (2026) featuring 4 teams and returns every three years starting with Season 2 (2029).
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#A3E635]/10 text-[#A3E635] flex items-center justify-center shrink-0">
                    <Gavel size={17} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Grand Auction Stage</div>
                    <div className="text-xs text-neutral-400">
                      Season 2 auction will be held in the future with live purse tracking and gavel calls.
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#A3E635]/10 text-[#A3E635] flex items-center justify-center shrink-0">
                    <BarChart3 size={17} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Automated Points & NRR</div>
                    <div className="text-xs text-neutral-400">
                      Official match innings calculate standings, NRR, and form automatically.
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#E5B84B]/12 text-[#E5B84B] flex items-center justify-center shrink-0">
                    <Award size={17} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Circle Cricket Rules · Six = Out</div>
                    <div className="text-xs text-neutral-400">
                      Strict circle tournament format — no sixes allowed. Any batter who hits a 6 is declared out.
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-[#A3E635]/10 text-[#A3E635] flex items-center justify-center shrink-0">
                    <Calendar size={17} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">Triennial Heritage Cycle</div>
                    <div className="text-xs text-neutral-400">
                      Season 1 (2026 completed), Season 2 (2029), 2032, 2035, and beyond.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Featured Teams 2x3 + Compact Points Table */}
        <aside className="lg:col-span-4 space-y-10">
          {/* Featured Teams Grid */}
          <div>
            <div className="flex items-end justify-between gap-2 mb-4">
              <div>
                <p className="text-xs font-medium text-[#A3E635] mb-1">Featured Teams</p>
                <h2 className="font-display font-bold text-2xl text-white">
                  League Lineup {season.year}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('teams')}
                className="text-xs font-semibold text-neutral-400 hover:text-[#A3E635] transition-colors cursor-pointer"
              >
                All →
              </button>
            </div>

            {teams.length === 0 ? (
              <div className="rounded-xl bg-[#0B100B] border border-white/[0.08] p-6 text-center space-y-2">
                <Trophy size={24} className="text-[#E5B84B] mx-auto opacity-80" />
                <div className="text-sm font-semibold text-white">
                  Teams Will Be Published in the Future
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Season 1 (2026) teams are archived exclusively under 2026. The lineup for {season.label} ({season.year}) will be announced in the future.
                </p>
              </div>
            ) : (
            <div className="grid grid-cols-2 gap-3">
              {teams.map((team) => (
                <button
                  key={team.id}
                  type="button"
                  onClick={() => onOpenTeam(team.id)}
                  className="rounded-xl bg-[#0B100B] border border-white/[0.08] hover:border-white/25 p-4 flex flex-col items-center text-center gap-2 transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <TeamCrest crest={team.crest} color={team.accentColor} logoUrl={team.logoUrl} logoBg={team.logoBg} alt={team.name} size={64} />
                  <div>
                    <div className="text-xs font-bold text-white leading-tight">{team.name}</div>
                    <div className="text-[11px] text-neutral-400 mt-0.5">{team.city}</div>
                  </div>
                </button>
              ))}
            </div>
            )}
          </div>

          {/* Live Leaderboard Points Table Preview */}
          <div>
            <div className="flex items-end justify-between gap-2 mb-4">
              <div>
                <p className="text-xs font-medium text-[#A3E635] mb-1">
                  Season {season.number} Standings
                </p>
                <h2 className="font-display font-bold text-2xl text-white">Points Table</h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('points')}
                className="text-xs font-semibold text-neutral-400 hover:text-[#A3E635] transition-colors cursor-pointer"
              >
                Full Table →
              </button>
            </div>

            <div className="rounded-xl bg-[#0B100B] border border-white/[0.08] overflow-hidden">
              {pointsTable.length === 0 ? (
                <div className="p-6 text-center space-y-1.5">
                  <div className="text-sm font-semibold text-white">
                    Points Table Not Published Yet
                  </div>
                  <p className="text-xs text-neutral-400">
                    Teams and standings for {season.label} ({season.year}) will be published in the future.
                  </p>
                </div>
              ) : (
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-white/[0.07] text-neutral-400">
                    <th className="py-3 pl-4 pr-2 text-left font-medium">Team</th>
                    <th className="py-3 px-2 text-center font-medium">M</th>
                    <th className="py-3 px-2 text-center font-medium">W</th>
                    <th className="py-3 px-2 text-center font-medium">L</th>
                    <th className="py-3 pl-2 pr-4 text-right font-medium">Pts</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05]">
                  {pointsTable.map((row, idx) => (
                    <tr
                      key={row.teamId}
                      onClick={() => onOpenTeam(row.teamId)}
                      className={`hover:bg-white/[0.03] transition-colors cursor-pointer ${
                        row.disqualified ? 'opacity-65' : ''
                      }`}
                    >
                      <td className="py-3 pl-4 pr-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="font-mono text-neutral-500 tabular-nums w-5 shrink-0">
                            {row.disqualified ? 'DQ' : idx + 1}
                          </span>
                          <TeamCrest crest={row.crest} color={row.accentColor} logoUrl={row.logoUrl} logoBg={row.logoBg} alt={row.teamName} size={28} />
                          <span className="font-medium text-white truncate">
                            {row.teamName}
                          </span>
                          {row.disqualified && (
                            <span className="text-[10px] font-semibold text-rose-400 shrink-0">
                              DQ
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-2 text-center font-mono tabular-nums text-neutral-300">
                        {row.played}
                      </td>
                      <td className="py-3 px-2 text-center font-mono tabular-nums text-neutral-300">
                        {row.won}
                      </td>
                      <td className="py-3 px-2 text-center font-mono tabular-nums text-neutral-400">
                        {row.lost}
                      </td>
                      <td className="py-3 pl-2 pr-4 text-right font-mono font-bold tabular-nums text-[#A3E635]">
                        {row.points}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              )}
            </div>
          </div>

          {/* Ready for the Challenge CTA Card */}
          <div className="rounded-2xl bg-[#0B100B] border border-[#A3E635]/20 lime-ambient p-6 space-y-4">
            <h3 className="font-display font-bold text-3xl text-white leading-tight">
              Ready for the{' '}
              <span className="text-[#A3E635] italic">Challenge?</span>
            </h3>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Follow official announcements, fixtures, squad purses, and registration updates for the {season.year} season.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('register')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#A3E635] hover:bg-[#B8F74D] text-[#050805] text-xs font-bold transition-colors cursor-pointer"
              >
                <span>Registration Info</span>
                <ArrowRight size={14} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('matches')}
                className="px-4 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                View Schedule
              </button>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
};
