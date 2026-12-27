import { Match, Player, PointsRow, Season, Team } from '../types/league';

export function getTeamsForSeason(teams: Team[], season: Season): Team[] {
  if (Array.isArray(season.teamIds)) {
    const allowed = new Set(season.teamIds);
    return teams.filter((t) => allowed.has(t.id));
  }
  return [];
}

/**
 * Convert cricket overs notation (e.g. 19.4 = 19 overs 4 balls) to decimal overs.
 */
export function oversToDecimal(overs: number): number {
  const whole = Math.floor(overs);
  const balls = Math.round((overs - whole) * 10);
  const clampedBalls = Math.max(0, Math.min(5, balls));
  return whole + clampedBalls / 6;
}

export function formatOvers(overs: number): string {
  const whole = Math.floor(overs);
  const balls = Math.round((overs - whole) * 10);
  return `${whole}.${Math.max(0, Math.min(5, balls))}`;
}

export function formatLakhs(amountInLakhs: number): string {
  if (amountInLakhs >= 100) {
    const cr = amountInLakhs / 100;
    return `₹${cr % 1 === 0 ? cr.toFixed(0) : cr.toFixed(2)} Cr`;
  }
  return `₹${amountInLakhs} L`;
}

export function formatDateShort(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (Number.isNaN(dateObj.getTime())) return isoDate;
  return dateObj.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function computePointsTable(
  teams: Team[],
  matches: Match[],
  seasonYear: number,
  disqualifiedTeamIds: string[] = []
): PointsRow[] {
  const dqSet = new Set(disqualifiedTeamIds);
  const seasonMatches = matches
    .filter(
      (m) =>
        m.seasonYear === seasonYear &&
        m.status === 'completed' &&
        m.stage === 'League'
    )
    .sort((a, b) => a.date.localeCompare(b.date) || a.matchNumber - b.matchNumber);

  const map = new Map<string, PointsRow>();
  for (const team of teams) {
    map.set(team.id, {
      teamId: team.id,
      teamName: team.name,
      shortName: team.shortName,
      accentColor: team.accentColor,
      crest: team.crest,
      logoUrl: team.logoUrl,
      logoBg: team.logoBg,
      played: 0,
      won: 0,
      lost: 0,
      tied: 0,
      noResult: 0,
      points: 0,
      nrr: 0,
      runsFor: 0,
      oversFor: 0,
      runsAgainst: 0,
      oversAgainst: 0,
      form: [],
      disqualified: dqSet.has(team.id),
    });
  }

  for (const match of seasonMatches) {
    const rowA = map.get(match.teamAId);
    const rowB = map.get(match.teamBId);
    if (!rowA || !rowB) continue;

    rowA.played += 1;
    rowB.played += 1;

    if (match.inningsA && match.inningsB) {
      const ovA = oversToDecimal(match.inningsA.overs);
      const ovB = oversToDecimal(match.inningsB.overs);
      // All-out teams count as full match overs quota per standard cricket NRR rule
      const maxOvers = match.oversPerSide ?? 20;
      const effOvA = match.inningsA.wickets >= 10 ? maxOvers : ovA;
      const effOvB = match.inningsB.wickets >= 10 ? maxOvers : ovB;

      rowA.runsFor += match.inningsA.runs;
      rowA.oversFor += effOvA;
      rowA.runsAgainst += match.inningsB.runs;
      rowA.oversAgainst += effOvB;

      rowB.runsFor += match.inningsB.runs;
      rowB.oversFor += effOvB;
      rowB.runsAgainst += match.inningsA.runs;
      rowB.oversAgainst += effOvA;
    }

    if (match.winnerTeamId === 'tie') {
      rowA.tied += 1;
      rowB.tied += 1;
      rowA.points += 1;
      rowB.points += 1;
      rowA.form.push('T');
      rowB.form.push('T');
    } else if (match.winnerTeamId === 'nr') {
      rowA.noResult += 1;
      rowB.noResult += 1;
      rowA.points += 1;
      rowB.points += 1;
      rowA.form.push('N');
      rowB.form.push('N');
    } else if (match.winnerTeamId === match.teamAId) {
      rowA.won += 1;
      rowB.lost += 1;
      rowA.points += 2;
      rowA.form.push('W');
      rowB.form.push('L');
    } else if (match.winnerTeamId === match.teamBId) {
      rowB.won += 1;
      rowA.lost += 1;
      rowB.points += 2;
      rowB.form.push('W');
      rowA.form.push('L');
    }
  }

  const rows = Array.from(map.values()).map((row) => {
    const rateFor = row.oversFor > 0 ? row.runsFor / row.oversFor : 0;
    const rateAgainst = row.oversAgainst > 0 ? row.runsAgainst / row.oversAgainst : 0;
    row.nrr = row.oversFor > 0 && row.oversAgainst > 0 ? rateFor - rateAgainst : 0;
    row.form = row.form.slice(-5);
    return row;
  });

  rows.sort((a, b) => {
    if (Boolean(a.disqualified) !== Boolean(b.disqualified)) {
      return a.disqualified ? 1 : -1;
    }
    if (b.points !== a.points) return b.points - a.points;
    if (Math.abs(b.nrr - a.nrr) > 0.0001) return b.nrr - a.nrr;
    if (b.won !== a.won) return b.won - a.won;
    return a.teamName.localeCompare(b.teamName);
  });

  return rows;
}

export function getTeamPurseInfo(
  teamId: string,
  players: Player[],
  seasonYear: number,
  totalPurse: number
): { spent: number; remaining: number; squadCount: number } {
  const squad = players.filter(
    (p) => p.seasonYear === seasonYear && p.teamId === teamId && p.auctionStatus === 'sold'
  );
  const spent = squad.reduce((sum, p) => sum + (p.soldPrice ?? 0), 0);
  const activeCount = squad.filter((p) => !p.replacedBy).length;
  return {
    spent,
    remaining: Math.max(0, totalPurse - spent),
    squadCount: activeCount,
  };
}

/**
 * Play a crisp subtle gavel strike sound via Web Audio API when a player is sold.
 */
export function playGavelSound(kind: 'bid' | 'sold' | 'unsold'): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    if (kind === 'bid') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.06);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    } else if (kind === 'sold') {
      // Wooden gavel knock + bright chime
      [0, 0.16].forEach((offset, idx) => {
        const knock = ctx.createOscillator();
        const kGain = ctx.createGain();
        knock.type = 'sine';
        knock.frequency.setValueAtTime(idx === 0 ? 190 : 165, now + offset);
        knock.frequency.exponentialRampToValueAtTime(65, now + offset + 0.08);
        kGain.gain.setValueAtTime(0.22, now + offset);
        kGain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.1);
        knock.connect(kGain);
        kGain.connect(ctx.destination);
        knock.start(now + offset);
        knock.stop(now + offset + 0.11);
      });
      const chime = ctx.createOscillator();
      const cGain = ctx.createGain();
      chime.type = 'triangle';
      chime.frequency.setValueAtTime(587.33, now + 0.28);
      chime.frequency.setValueAtTime(880, now + 0.4);
      cGain.gain.setValueAtTime(0.11, now + 0.28);
      cGain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
      chime.connect(cGain);
      cGain.connect(ctx.destination);
      chime.start(now + 0.28);
      chime.stop(now + 0.75);
    } else {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.18);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
    }
  } catch {
    // Ignore audio context failures silently
  }
}
