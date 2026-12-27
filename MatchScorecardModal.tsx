import React, { useState } from 'react';
import { Award, Calendar, MapPin, Trophy, X } from 'lucide-react';
import { Match, MatchInnings, Team } from '../types/league';
import { formatDateShort, formatOvers, oversToDecimal } from '../utils/standings';
import { TeamCrest } from './TeamCrest';

interface MatchScorecardModalProps {
  match: Match;
  teamA: Team;
  teamB: Team;
  onClose: () => void;
}

type ScorecardTab = 'summary' | 'inningsA' | 'inningsB';

function calcRunRate(innings?: MatchInnings): string {
  if (!innings) return '—';
  const ov = oversToDecimal(innings.overs);
  if (ov <= 0) return '—';
  return (innings.runs / ov).toFixed(2);
}

function calcSR(runs: number, balls: number): string {
  if (balls <= 0) return '0.0';
  return ((runs / balls) * 100).toFixed(1);
}

function calcEcon(runs: number, overs: number): string {
  const dec = oversToDecimal(overs);
  if (dec <= 0) return '0.00';
  return (runs / dec).toFixed(2);
}

const InningsDetail: React.FC<{
  battingTeam: Team;
  bowlingTeam: Team;
  innings?: MatchInnings;
}> = ({ battingTeam, bowlingTeam, innings }) => {
  if (!innings) {
    return (
      <div className="rounded-xl bg-[#070B07] border border-white/[0.07] p-8 text-center text-sm text-neutral-400">
        No innings scorecard published yet for {battingTeam.name}.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Innings Header Total */}
      <div className="rounded-xl bg-[#070B07] border border-white/[0.08] p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <TeamCrest
            crest={battingTeam.crest}
            color={battingTeam.accentColor}
            logoUrl={battingTeam.logoUrl}
            logoBg={battingTeam.logoBg}
            alt={battingTeam.name}
            size={40}
          />
          <div>
            <div className="text-xs text-neutral-400">Batting Innings</div>
            <div className="font-display font-bold text-2xl text-white leading-none">
              {battingTeam.name}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="font-mono font-bold text-2xl text-[#A3E635] tabular-nums">
            {innings.runs}/{innings.wickets}
          </div>
          <div className="text-xs text-neutral-400 font-mono tabular-nums">
            {formatOvers(innings.overs)} ov · RR {calcRunRate(innings)}
          </div>
        </div>
      </div>

      {/* Batting Table */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Batting · {battingTeam.name}
          </h4>
          <span className="text-[11px] font-medium text-[#E5B84B]">
            Circle Rule: Hitting a 6 = Out
          </span>
        </div>
        {innings.batting && innings.batting.length > 0 ? (
          <div className="rounded-xl bg-[#070B07] border border-white/[0.07] overflow-x-auto">
            <table className="w-full text-xs min-w-[460px]">
              <thead>
                <tr className="border-b border-white/[0.07] text-neutral-400">
                  <th className="py-2.5 pl-4 pr-2 text-left font-medium">Batter</th>
                  <th className="py-2.5 px-2 text-right font-medium">R</th>
                  <th className="py-2.5 px-2 text-right font-medium">B</th>
                  <th className="py-2.5 px-2 text-right font-medium">4s</th>
                  <th className="py-2.5 pl-2 pr-4 text-right font-medium">SR</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {innings.batting.map((b, i) => {
                  const isSixOut = /\b(6|six)\b/i.test(b.dismissal);
                  return (
                    <tr key={`${b.name}-${i}`}>
                      <td className="py-2.5 pl-4 pr-2">
                        <div className="font-semibold text-white">{b.name}</div>
                        <div
                          className={`text-[11px] ${
                            isSixOut ? 'text-rose-400 font-medium' : 'text-neutral-500'
                          }`}
                        >
                          {b.dismissal}
                        </div>
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono font-bold tabular-nums text-white">
                        {b.runs}
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono tabular-nums text-neutral-400">
                        {b.balls}
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono tabular-nums text-neutral-300">
                        {b.fours}
                      </td>
                      <td className="py-2.5 pl-2 pr-4 text-right font-mono tabular-nums text-neutral-400">
                        {calcSR(b.runs, b.balls)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {innings.extras && (
              <div className="px-4 py-2.5 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
                <span>Extras</span>
                <span className="font-mono tabular-nums text-neutral-200">
                  {innings.extras.total}
                  {(innings.extras.byes !== undefined ||
                    innings.extras.legByes !== undefined ||
                    innings.extras.wides !== undefined ||
                    innings.extras.noBalls !== undefined) && (
                    <span className="text-neutral-500 ml-1.5">
                      (b {innings.extras.byes ?? 0}, lb {innings.extras.legByes ?? 0}, w{' '}
                      {innings.extras.wides ?? 0}, nb {innings.extras.noBalls ?? 0})
                    </span>
                  )}
                </span>
              </div>
            )}

            {innings.didNotBat && innings.didNotBat.length > 0 && (
              <div className="px-4 py-2.5 border-t border-white/[0.06] flex flex-wrap items-baseline justify-between gap-2 text-xs">
                <span className="text-neutral-400 shrink-0">Did Not Bat</span>
                <span className="text-neutral-200 text-right">
                  {innings.didNotBat.join(', ')}
                </span>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-xl bg-[#070B07] border border-white/[0.07] p-5 text-xs text-neutral-400">
            Individual batting figures not published yet for this innings.
          </div>
        )}
      </div>

      {/* Fall of Wickets */}
      {innings.fallOfWickets && innings.fallOfWickets.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Fall of Wickets
          </h4>
          <div className="rounded-xl bg-[#070B07] border border-white/[0.07] p-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-mono tabular-nums text-neutral-300">
            {innings.fallOfWickets.map((fow) => (
              <span key={`${fow.wicketNumber}-${fow.over}`}>
                <span className="text-[#A3E635] font-semibold">
                  {fow.wicketNumber}-{fow.score}
                </span>{' '}
                <span className="text-neutral-400 font-sans">
                  ({fow.batter}, {fow.over} ov)
                </span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Bowling Table */}
      <div className="space-y-2">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
          Bowling · {bowlingTeam.name}
        </h4>
        {innings.bowling && innings.bowling.length > 0 ? (() => {
          const hasExtrasDetail = innings.bowling.some(
            (bw) =>
              bw.dots !== undefined ||
              bw.fours !== undefined ||
              bw.wides !== undefined ||
              bw.noBalls !== undefined
          );
          return (
            <div className="rounded-xl bg-[#070B07] border border-white/[0.07] overflow-x-auto">
              <table className={`w-full text-xs ${hasExtrasDetail ? 'min-w-[600px]' : 'min-w-[480px]'}`}>
                <thead>
                  <tr className="border-b border-white/[0.07] text-neutral-400">
                    <th className="py-2.5 pl-4 pr-2 text-left font-medium">Bowler</th>
                    <th className="py-2.5 px-2 text-right font-medium">O</th>
                    <th className="py-2.5 px-2 text-right font-medium">M</th>
                    <th className="py-2.5 px-2 text-right font-medium">R</th>
                    <th className="py-2.5 px-2 text-right font-medium">W</th>
                    {hasExtrasDetail && (
                      <>
                        <th className="py-2.5 px-2 text-right font-medium">0s</th>
                        <th className="py-2.5 px-2 text-right font-medium">4s</th>
                        <th className="py-2.5 px-2 text-right font-medium">WD</th>
                        <th className="py-2.5 px-2 text-right font-medium">NB</th>
                      </>
                    )}
                    <th className="py-2.5 pl-2 pr-4 text-right font-medium">ECON</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05]">
                  {innings.bowling.map((bw, i) => (
                    <tr key={`${bw.name}-${i}`}>
                      <td className="py-2.5 pl-4 pr-2 font-semibold text-white">{bw.name}</td>
                      <td className="py-2.5 px-2 text-right font-mono tabular-nums text-neutral-300">
                        {formatOvers(bw.overs)}
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono tabular-nums text-neutral-400">
                        {bw.maidens}
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono tabular-nums text-neutral-300">
                        {bw.runs}
                      </td>
                      <td className="py-2.5 px-2 text-right font-mono font-bold tabular-nums text-[#A3E635]">
                        {bw.wickets}
                      </td>
                      {hasExtrasDetail && (
                        <>
                          <td className="py-2.5 px-2 text-right font-mono tabular-nums text-neutral-400">
                            {bw.dots ?? 0}
                          </td>
                          <td className="py-2.5 px-2 text-right font-mono tabular-nums text-neutral-400">
                            {bw.fours ?? 0}
                          </td>
                          <td className="py-2.5 px-2 text-right font-mono tabular-nums text-neutral-400">
                            {bw.wides ?? 0}
                          </td>
                          <td className="py-2.5 px-2 text-right font-mono tabular-nums text-neutral-400">
                            {bw.noBalls ?? 0}
                          </td>
                        </>
                      )}
                      <td className="py-2.5 pl-2 pr-4 text-right font-mono tabular-nums text-neutral-400">
                        {calcEcon(bw.runs, bw.overs)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })() : (
          <div className="rounded-xl bg-[#070B07] border border-white/[0.07] p-5 text-xs text-neutral-400">
            Individual bowling figures not published yet for this innings.
          </div>
        )}
      </div>
    </div>
  );
};

export const MatchScorecardModal: React.FC<MatchScorecardModalProps> = ({
  match,
  teamA,
  teamB,
  onClose,
}) => {
  const [tab, setTab] = useState<ScorecardTab>('summary');

  return (
    <div
      className="fixed inset-0 z-50 bg-black/82 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0B100B] border border-white/[0.12] p-6 sm:p-7 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#A3E635]">
              Match {match.matchNumber} · {match.stage} · Season {match.seasonYear}
            </p>
            <h3 className="font-display font-bold text-3xl text-white leading-tight">
              {teamA.name} vs {teamB.name}
            </h3>
            <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-400">
              <span className="inline-flex items-center gap-1">
                <Calendar size={12} />
                {formatDateShort(match.date)} · {match.time}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={12} />
                {match.venue}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 cursor-pointer"
            aria-label="Close scorecard"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#060906] border border-white/[0.08] overflow-x-auto">
          {(
            [
              { key: 'summary', label: 'Summary' },
              { key: 'inningsA', label: `${teamA.shortName} Innings` },
              { key: 'inningsB', label: `${teamB.shortName} Innings` },
            ] as Array<{ key: ScorecardTab; label: string }>
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                tab === item.key
                  ? 'bg-[#A3E635] text-[#050805]'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* SUMMARY TAB */}
        {tab === 'summary' && (
          <div className="space-y-5">
            {match.toss && (
              <div className="text-xs text-neutral-300 px-4 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                Toss: {match.toss}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { team: teamA, inn: match.inningsA, isWinner: match.winnerTeamId === teamA.id },
                { team: teamB, inn: match.inningsB, isWinner: match.winnerTeamId === teamB.id },
              ].map(({ team, inn, isWinner }) => (
                <div
                  key={team.id}
                  className={`rounded-xl p-5 border space-y-3 ${
                    isWinner
                      ? 'bg-[#10180F] border-[#A3E635]/40'
                      : 'bg-[#070B07] border-white/[0.07]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <TeamCrest
                      crest={team.crest}
                      color={team.accentColor}
                      logoUrl={team.logoUrl}
                      logoBg={team.logoBg}
                      alt={team.name}
                      size={44}
                    />
                    <div>
                      <div className="font-display font-bold text-2xl text-white leading-tight">
                        {team.name}
                      </div>
                      <div className="text-[11px] text-neutral-400">{team.shortName}</div>
                    </div>
                  </div>
                  <div className="font-mono font-bold text-3xl text-white tabular-nums">
                    {inn ? `${inn.runs}/${inn.wickets}` : '—'}
                  </div>
                  <div className="text-xs font-mono tabular-nums text-neutral-400">
                    {inn ? `${formatOvers(inn.overs)} overs · RR ${calcRunRate(inn)}` : 'Not played yet'}
                  </div>
                </div>
              ))}
            </div>

            {match.resultNote && (
              <div className="rounded-xl bg-[#A3E635]/10 border border-[#A3E635]/30 px-4 py-3 flex items-center gap-2.5 text-sm font-semibold text-[#A3E635]">
                <Trophy size={16} />
                <span>{match.resultNote}</span>
              </div>
            )}

            {match.playerOfMatch && (
              <div className="rounded-xl bg-[#14120B] border border-[#E5B84B]/30 px-4 py-3 flex items-center gap-2.5 text-sm text-[#E5B84B]">
                <Award size={16} />
                <span>
                  Player of the Match:{' '}
                  <span className="font-bold text-white">{match.playerOfMatch}</span>
                </span>
              </div>
            )}

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => setTab('inningsA')}
                className="px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-xs font-semibold text-white cursor-pointer"
              >
                View {teamA.name} Batting & Bowling
              </button>
              <button
                type="button"
                onClick={() => setTab('inningsB')}
                className="px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-xs font-semibold text-white cursor-pointer"
              >
                View {teamB.name} Batting & Bowling
              </button>
            </div>
          </div>
        )}

        {/* INNINGS A */}
        {tab === 'inningsA' && (
          <InningsDetail battingTeam={teamA} bowlingTeam={teamB} innings={match.inningsA} />
        )}

        {/* INNINGS B */}
        {tab === 'inningsB' && (
          <InningsDetail battingTeam={teamB} bowlingTeam={teamA} innings={match.inningsB} />
        )}
      </div>
    </div>
  );
};
