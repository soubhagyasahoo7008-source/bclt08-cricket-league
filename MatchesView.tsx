import React, { useMemo, useState } from 'react';
import { Calendar, MapPin, Trophy } from 'lucide-react';
import { Match, MatchStatus, Season, Team } from '../types/league';
import { formatDateShort, formatOvers } from '../utils/standings';
import { TeamCrest } from './TeamCrest';
import { MatchScorecardModal } from './MatchScorecardModal';

interface MatchesViewProps {
  season: Season;
  teams: Team[];
  matches: Match[];
  selectedMatchId: string | null;
  onSelectMatch: (matchId: string | null) => void;
}

export const MatchesView: React.FC<MatchesViewProps> = ({
  season,
  teams,
  matches,
  selectedMatchId,
  onSelectMatch,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | MatchStatus>('all');

  const selectedMatch = matches.find((m) => m.id === selectedMatchId) ?? null;

  const teamMap = useMemo(() => new Map(teams.map((t) => [t.id, t])), [teams]);
  const seasonMatches = useMemo(
    () =>
      matches
        .filter((m) => m.seasonYear === season.year)
        .filter((m) => statusFilter === 'all' || m.status === statusFilter)
        .sort((a, b) => a.matchNumber - b.matchNumber),
    [matches, season.year, statusFilter]
  );

  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 space-y-10 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div>
          <p className="text-xs font-medium text-[#A3E635] mb-1">
            Season {season.number} · {season.year} Schedule
          </p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
            Matches & Scorecards
          </h1>
          <p className="text-sm text-neutral-400 mt-2 max-w-xl">
            Circle Cricket format — hitting a 6 is OUT (no sixes counted). Browse every official fixture and full scorecard across {season.year}.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#0D130D] border border-white/[0.08] self-start">
          {(['all', 'upcoming', 'live', 'completed'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                statusFilter === st
                  ? 'bg-[#A3E635] text-[#050805]'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Matches List */}
      {seasonMatches.length === 0 ? (
        <div className="rounded-2xl bg-[#0B100B] border border-white/[0.08] p-12 text-center space-y-3">
          {teams.length < 2 ? (
            <>
              <Calendar size={30} className="text-[#E5B84B] mx-auto opacity-85" />
              <h2 className="font-display font-bold text-3xl text-white">
                Teams & Matches Will Be Published in the Future
              </h2>
              <p className="text-sm text-neutral-400 max-w-md mx-auto">
                Participating teams for {season.label} ({season.year}) will be announced in the future. Match schedules will be posted after the auction.
              </p>
            </>
          ) : (
            <p className="text-neutral-300 font-medium">
              No {statusFilter === 'all' ? '' : statusFilter} matches scheduled for {season.year}.
            </p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {seasonMatches.map((match) => {
            const teamA = teamMap.get(match.teamAId);
            const teamB = teamMap.get(match.teamBId);
            if (!teamA || !teamB) return null;

            return (
              <div
                key={match.id}
                onClick={() => onSelectMatch(match.id)}
                className="rounded-2xl bg-[#0B100B] border border-white/[0.08] hover:border-[#A3E635]/40 p-5 sm:p-6 flex flex-col gap-5 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="text-neutral-400">
                    Match {match.matchNumber} · {match.stage}
                  </span>
                  <span
                    className={`font-semibold capitalize ${
                      match.status === 'completed'
                        ? 'text-[#A3E635]'
                        : match.status === 'live'
                        ? 'text-amber-400'
                        : 'text-neutral-300'
                    }`}
                  >
                    {match.status}
                  </span>
                </div>

                {/* Teams & Scores */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <TeamCrest
                        crest={teamA.crest}
                        color={teamA.accentColor}
                        logoUrl={teamA.logoUrl}
                        logoBg={teamA.logoBg}
                        alt={teamA.name}
                        size={40}
                      />
                      <span
                        className={`font-semibold text-base truncate ${
                          match.winnerTeamId === teamA.id ? 'text-[#A3E635]' : 'text-white'
                        }`}
                      >
                        {teamA.name}
                      </span>
                    </div>
                    <div className="font-mono text-sm font-bold tabular-nums text-white shrink-0">
                      {match.inningsA
                        ? `${match.inningsA.runs}/${match.inningsA.wickets} (${formatOvers(match.inningsA.overs)})`
                        : '—'}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <TeamCrest
                        crest={teamB.crest}
                        color={teamB.accentColor}
                        logoUrl={teamB.logoUrl}
                        logoBg={teamB.logoBg}
                        alt={teamB.name}
                        size={40}
                      />
                      <span
                        className={`font-semibold text-base truncate ${
                          match.winnerTeamId === teamB.id ? 'text-[#A3E635]' : 'text-white'
                        }`}
                      >
                        {teamB.name}
                      </span>
                    </div>
                    <div className="font-mono text-sm font-bold tabular-nums text-white shrink-0">
                      {match.inningsB
                        ? `${match.inningsB.runs}/${match.inningsB.wickets} (${formatOvers(match.inningsB.overs)})`
                        : '—'}
                    </div>
                  </div>
                </div>

                {/* Footer Info */}
                <div className="pt-3.5 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="space-y-1 text-neutral-400">
                    {match.resultNote ? (
                      <div className="text-[#A3E635] font-medium flex items-center gap-1.5">
                        <Trophy size={13} />
                        <span>{match.resultNote}</span>
                        {match.playerOfMatch && (
                          <span className="text-neutral-400">· POM: {match.playerOfMatch}</span>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar size={13} />
                          {formatDateShort(match.date)} · {match.time}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={13} />
                          {match.venue}
                        </span>
                      </div>
                    )}
                  </div>
                  <span className="text-xs font-semibold text-neutral-300 hover:text-[#A3E635]">
                    View Full Scorecard →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Read-Only Full Scorecard Modal */}
      {selectedMatch && (() => {
        const teamA = teamMap.get(selectedMatch.teamAId);
        const teamB = teamMap.get(selectedMatch.teamBId);
        if (!teamA || !teamB) return null;
        return (
          <MatchScorecardModal
            match={selectedMatch}
            teamA={teamA}
            teamB={teamB}
            onClose={() => onSelectMatch(null)}
          />
        );
      })()}
    </div>
  );
};
