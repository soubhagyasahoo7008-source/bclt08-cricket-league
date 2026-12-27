export type NavTab = 'home' | 'teams' | 'matches' | 'points' | 'auction' | 'register';

export type PlayerRole = 'Batter' | 'Bowler' | 'All-Rounder' | 'Wicketkeeper';

export type BattingStyle = 'Right-hand bat' | 'Left-hand bat';

export type BowlingStyle =
  | 'Right-arm fast'
  | 'Right-arm medium'
  | 'Right-arm off-spin'
  | 'Right-arm leg-spin'
  | 'Left-arm fast'
  | 'Left-arm orthodox'
  | 'Left-arm wrist-spin'
  | 'Does not bowl';

export type AuctionStatus = 'sold' | 'unsold' | 'in_pool' | 'registered';

export type MatchStatus = 'upcoming' | 'live' | 'completed';

export type CrestType = 'lion' | 'bull' | 'flame' | 'tiger' | 'hawk' | 'crown';

export interface Season {
  id: string;
  number: number;
  year: number;
  label: string;
  startDate: string;
  endDate: string;
  hostCity: string;
  prizePool: string;
  pursePerTeam: number; // in INR Lakhs
  oversPerSide: number;
  status: 'upcoming' | 'active' | 'completed';
  championTeamId?: string;
  teamIds?: string[];
  disqualifiedTeamIds?: string[];
  disqualificationNote?: string;
  registrationOpen?: boolean;
  auctionScheduled?: 'completed' | 'future' | 'live';
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  city: string;
  homeGround: string;
  coach: string;
  owner: string;
  accentColor: string;
  crest: CrestType;
  logoUrl?: string;
  logoBg?: 'dark' | 'light';
  tagline: string;
  foundedSeason: number;
  maxSquadSize: number;
}

export interface PlayerStats {
  matches: number;
  runs: number;
  strikeRate: number;
  average: number;
  wickets: number;
  economy: number;
  highestScore: string;
  bestBowling: string;
}

export interface Player {
  id: string;
  registrationId?: string;
  seasonYear: number;
  name: string;
  age: number;
  city: string;
  role: PlayerRole;
  battingStyle: BattingStyle;
  bowlingStyle: BowlingStyle;
  jerseyNumber: number;
  basePrice: number; // INR Lakhs
  soldPrice?: number; // INR Lakhs
  teamId?: string;
  auctionStatus: AuctionStatus;
  experience: string;
  bio: string;
  stats: PlayerStats;
  registeredAt: string;
  replacementFor?: string;
  replacedBy?: string;
}

export interface BatterEntry {
  name: string;
  dismissal: string; // e.g. "not out", "out (hit a 6)", "c X b Y", "b Y", "run out (Z)"
  runs: number;
  balls: number;
  fours: number;
  sixes?: number;
}

export interface BowlerEntry {
  name: string;
  overs: number; // Cricket notation e.g. 4.0 or 3.4
  maidens: number;
  runs: number;
  wickets: number;
  wides?: number;
  noBalls?: number;
  dots?: number;
  fours?: number;
}

export interface ExtrasBreakdown {
  total: number;
  byes?: number;
  legByes?: number;
  wides?: number;
  noBalls?: number;
}

export interface FallOfWicket {
  wicketNumber: number;
  score: number;
  batter: string;
  over: string; // e.g. "3.2"
}

export interface MatchInnings {
  teamId?: string;
  runs: number;
  wickets: number;
  overs: number; // Cricket notation e.g. 19.4
  extras?: ExtrasBreakdown;
  batting?: BatterEntry[];
  didNotBat?: string[];
  bowling?: BowlerEntry[];
  fallOfWickets?: FallOfWicket[];
}

export interface Match {
  id: string;
  seasonYear: number;
  matchNumber: number;
  stage: 'League' | 'Qualifier 1' | 'Eliminator' | 'Qualifier 2' | 'Semi-Final' | 'Final';
  teamAId: string;
  teamBId: string;
  date: string; // ISO date e.g. 2026-04-12
  time: string; // e.g. 7:30 PM
  venue: string;
  oversPerSide?: number;
  toss?: string; // e.g. "SUBHAM ELEVEN won the toss and elected to bat"
  status: MatchStatus;
  inningsA?: MatchInnings;
  inningsB?: MatchInnings;
  winnerTeamId?: string; // 'tie' | 'nr' | teamId
  resultNote?: string;
  playerOfMatch?: string;
}

export interface AuctionSaleRecord {
  id: string;
  seasonYear: number;
  playerId: string;
  playerName: string;
  role: PlayerRole;
  teamId?: string;
  teamName?: string;
  amount: number; // 0 if unsold
  outcome: 'sold' | 'unsold';
  timestamp: string;
}

export interface PointsRow {
  teamId: string;
  teamName: string;
  shortName: string;
  accentColor: string;
  crest: CrestType;
  logoUrl?: string;
  logoBg?: 'dark' | 'light';
  played: number;
  won: number;
  lost: number;
  tied: number;
  noResult: number;
  points: number;
  nrr: number;
  runsFor: number;
  oversFor: number;
  runsAgainst: number;
  oversAgainst: number;
  form: Array<'W' | 'L' | 'T' | 'N'>;
  disqualified?: boolean;
}

export interface LeagueState {
  seasons: Season[];
  teams: Team[];
  players: Player[];
  matches: Match[];
  auctionHistory: AuctionSaleRecord[];
  activeSeasonYear: number;
}
