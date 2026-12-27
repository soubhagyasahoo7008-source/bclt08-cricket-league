import React from 'react';
import { AlertTriangle, Calendar, Trophy } from 'lucide-react';
import { Match, PointsRow, Season, Team } from '../types/league';
import { computePointsTable } from '../utils/standings';
import { TeamCrest } from './TeamCrest';

interface PointsTableViewProps {
  season: Season;
  seasons: Season[];
  teams: Team[];
  allTeams?: Team[];
  matches: Match[];
  pointsTable: PointsRow[];
  onSelectSeason: (year: number) => void;
  onOpenTeam: (teamId: string) => void;
}

export const PointsTableView: React.FC<PointsTableViewProps> = ({
  season,
  seasons,
  teams,
  allTeams,
  matches,
  pointsTable,
  onSelectSeason,
  onOpenTeam,
}) => {
  const archiveTeams = allTeams ?? teams;
  const teamMap = new Map(archiveTeams.map((t) => [t.id, t]));

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 space-y-14 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#A3E635] mb-1">
            Official Standings · {season.label} ({season.year})
          </p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
            Points Table
          </h1>
          <p className="text-sm text-neutral-400 mt-2 max-w-2xl">
            Ranked by Points (Win = 2, Tie / No Result = 1, Loss = 0), then Net Run Rate (NRR). Top 4 franchises advance to the {season.year} playoffs.
          </p>
        </div>

        {season.championTeamId && (() => {
          const champTeam = teamMap.get(season.championTeamId);
          if (!champTeam) return null;
          return (
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#14120B] border border-[#E5B84B]/35 self-start">
              <Trophy size={16} className="text-[#E5B84B] shrink-0" />
              <div className="leading-tight">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#E5B84B]">
                  Official Champion
                </div>
                <div className="text-sm font-bold text-white">{champTeam.name}</div>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Official Disqualification Notice */}
      {season.disqualificationNote && (
        <div className="rounded-2xl bg-[#180E0E] border border-rose-500/35 p-5 sm:p-6 flex items-start gap-4">
          <AlertTriangle size={22} className="text-rose-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-rose-400">
              Official Tournament Notice · League Stage Concluded
            </p>
            <p className="text-sm text-neutral-200 leading-relaxed">
              {season.disqualificationNote}
            </p>
          </div>
        </div>
      )}

      {/* Full Points Table */}
      <div className="rounded-2xl bg-[#0B100B] border border-white/[0.08] overflow-x-auto">
        {pointsTable.length === 0 ? (
          <div className="p-14 text-center space-y-3">
            <Trophy size={30} className="text-[#E5B84B] mx-auto opacity-85" />
            <h2 className="font-display font-bold text-3xl text-white">
              Teams & Points Table Will Be Published in the Future
            </h2>
            <p className="text-sm text-neutral-400 max-w-md mx-auto">
              Standings for {season.label} ({season.year}) will appear here once participating teams are published and matches begin.
            </p>
          </div>
        ) : (
        <table className="w-full text-sm min-w-[760px]">
          <thead>
            <tr className="border-b border-white/[0.08] text-xs text-neutral-400">
              <th className="py-4 pl-6 pr-2 text-left font-medium w-12">Pos</th>
              <th className="py-4 px-3 text-left font-medium">Team</th>
              <th className="py-4 px-3 text-center font-medium">M</th>
              <th className="py-4 px-3 text-center font-medium">W</th>
              <th className="py-4 px-3 text-center font-medium">L</th>
              <th className="py-4 px-3 text-center font-medium">T/NR</th>
              <th className="py-4 px-3 text-right font-medium">NRR</th>
              <th className="py-4 px-3 text-center font-medium">Recent Form</th>
              <th className="py-4 pl-3 pr-6 text-right font-medium">Pts</th>
            </tr>
          </thead>
          <tbody>
            {pointsTable.map((row, idx) => {
              const hasDQ = Boolean(season.disqualifiedTeamIds?.length);
              const isDQ = Boolean(row.disqualified);
              const isFinalist = hasDQ && !isDQ;
              const isCutoff = hasDQ ? idx === 1 : idx === 3;
              const isQualified = hasDQ ? isFinalist : idx < 4;
              const isChamp = season.championTeamId === row.teamId;
              return (
                <tr
                  key={row.teamId}
                  onClick={() => onOpenTeam(row.teamId)}
                  className={`hover:bg-white/[0.03] transition-colors cursor-pointer ${
                    isDQ ? 'opacity-65' : ''
                  } ${
                    isCutoff
                      ? 'border-b-2 border-[#A3E635]/40'
                      : 'border-b border-white/[0.05] last:border-b-0'
                  }`}
                >
                  <td className="py-4 pl-6 pr-2 font-mono tabular-nums text-neutral-400">
                    <span className={isQualified ? 'text-white font-semibold' : ''}>
                      {isDQ ? 'DQ' : idx + 1}
                    </span>
                  </td>
                  <td className="py-4 px-3">
                    <div className="flex items-center gap-3">
                      <TeamCrest crest={row.crest} color={row.accentColor} logoUrl={row.logoUrl} logoBg={row.logoBg} alt={row.teamName} size={36} />
                      <div>
                        <div className="font-semibold text-white flex items-center gap-2">
                          <span className={isDQ ? 'line-through decoration-rose-400/70' : ''}>
                            {row.teamName}
                          </span>
                          {isChamp && (
                            <Trophy size={13} className="text-[#E5B84B]" aria-label="Champion" />
                          )}
                          {isDQ && (
                            <span className="text-[11px] font-semibold text-rose-400">
                              Disqualified
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-neutral-500">
                          {isDQ
                            ? 'Terminated for violating rules'
                            : isFinalist
                            ? 'Finalist'
                            : isQualified
                            ? 'Playoff Zone'
                            : 'Elimination Zone'}{' '}
                          · {row.shortName}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-3 text-center font-mono tabular-nums text-neutral-300">
                    {row.played}
                  </td>
                  <td className="py-4 px-3 text-center font-mono tabular-nums text-white font-medium">
                    {row.won}
                  </td>
                  <td className="py-4 px-3 text-center font-mono tabular-nums text-neutral-400">
                    {row.lost}
                  </td>
                  <td className="py-4 px-3 text-center font-mono tabular-nums text-neutral-400">
                    {row.tied + row.noResult}
                  </td>
                  <td
                    className={`py-4 px-3 text-right font-mono tabular-nums font-medium ${
                      row.nrr > 0
                        ? 'text-[#A3E635]'
                        : row.nrr < 0
                        ? 'text-rose-400'
                        : 'text-neutral-400'
                    }`}
                  >
                    {row.nrr >= 0 ? `+${row.nrr.toFixed(3)}` : row.nrr.toFixed(3)}
                  </td>
                  <td className="py-4 px-3">
                    <div className="flex items-center justify-center gap-1.5">
                      {row.form.length === 0 ? (
                        <span className="text-xs text-neutral-500">—</span>
                      ) : (
                        row.form.map((res, i) => (
                          <span
                            key={`${row.teamId}-f-${i}`}
                            className={`w-6 h-6 rounded-md text-[11px] font-bold flex items-center justify-center ${
                              res === 'W'
                                ? 'bg-[#A3E635]/15 text-[#A3E635]'
                                : res === 'L'
                                ? 'bg-rose-500/15 text-rose-400'
                                : 'bg-white/[0.08] text-neutral-300'
                            }`}
                          >
                            {res}
                          </span>
                        ))
                      )}
                    </div>
                  </td>
                  <td className="py-4 pl-3 pr-6 text-right font-mono text-base font-bold tabular-nums text-[#A3E635]">
                    {row.points}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        )}
      </div>

      {/* Triennial Season Archive (Every 3 Years starting 2026) */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#E5B84B] mb-1">
              Season 1 (2026 Completed) · Every 3 Years Thereafter
            </p>
            <h2 className="font-display font-bold text-3xl text-white">
              Triennial Seasons Archive
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {seasons.map((s) => {
            const seasonTeamsCount = Array.isArray(s.teamIds) ? s.teamIds.length : 0;
            const sTable = computePointsTable(
              Array.isArray(s.teamIds) ? archiveTeams.filter((t) => s.teamIds!.includes(t.id)) : [],
              matches,
              s.year,
              s.disqualifiedTeamIds
            );
            const leader = sTable[0];
            const completedCount = matches.filter(
              (m) => m.seasonYear === s.year && m.status === 'completed'
            ).length;
            const totalCount = matches.filter((m) => m.seasonYear === s.year).length;
            const champ = s.championTeamId ? teamMap.get(s.championTeamId) : undefined;
            const isActive = s.year === season.year;

            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onSelectSeason(s.year)}
                className={`rounded-2xl p-5 text-left border transition-all cursor-pointer space-y-4 ${
                  isActive
                    ? 'bg-[#101810] border-[#A3E635]/50'
                    : 'bg-[#0B100B] border-white/[0.08] hover:border-white/25'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-display font-extrabold text-3xl text-white tabular-nums leading-none">
                      {s.year}
                    </div>
                    <div className="text-xs text-neutral-400 mt-1">
                      {s.label} · {seasonTeamsCount > 0 ? `${seasonTeamsCount} Teams` : 'Teams in Future'}
                    </div>
                  </div>
                  <Calendar size={16} className={isActive ? 'text-[#A3E635]' : 'text-neutral-500'} />
                </div>

                <div className="space-y-1.5 pt-3 border-t border-white/[0.06] text-xs">
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Status</span>
                    <span
                      className={`font-medium ${
                        s.status === 'completed'
                          ? 'text-[#E5B84B]'
                          : s.year === 2029
                          ? 'text-[#A3E635]'
                          : 'text-neutral-300'
                      }`}
                    >
                      {s.status === 'completed'
                        ? 'Completed'
                        : s.year === 2029
                        ? 'Reg. Opens Soon'
                        : 'Upcoming'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Matches</span>
                    <span className="font-mono tabular-nums text-neutral-200">
                      {completedCount} / {totalCount}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">
                      {champ ? 'Champion' : 'Leader'}
                    </span>
                    <span className="text-[#E5B84B] font-medium truncate max-w-[130px]">
                      {champ
                        ? champ.name
                        : completedCount > 0 && leader
                        ? leader.teamName
                        : 'Pending'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
