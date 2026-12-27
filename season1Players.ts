import { AuctionSaleRecord, Player, PlayerRole } from '../types/league';

interface RawAuctionEntry {
  teamId: string;
  teamName: string;
  name: string;
  role: PlayerRole;
  basePrice: number; // INR Lakhs
  soldPrice: number; // INR Lakhs (0 = Retained / Replacement)
  retained?: boolean;
  replacedBy?: string;
  replacementFor?: string;
}

const RAW_SEASON1_ROSTER: RawAuctionEntry[] = [
  // RDX WARRIORS (14 players — Spent ₹29.20 Cr / ₹30 Cr)
  { teamId: 'rdx-warriors', teamName: 'RDX WARRIORS', name: 'Ashirbad Biswal', role: 'All-Rounder', basePrice: 0, soldPrice: 0, retained: true },
  { teamId: 'rdx-warriors', teamName: 'RDX WARRIORS', name: 'Soubhagya Sahoo', role: 'All-Rounder', basePrice: 0, soldPrice: 0, retained: true },
  { teamId: 'rdx-warriors', teamName: 'RDX WARRIORS', name: 'Baijayanta Swain', role: 'All-Rounder', basePrice: 50, soldPrice: 600 },
  { teamId: 'rdx-warriors', teamName: 'RDX WARRIORS', name: 'Ashutosh Rout', role: 'All-Rounder', basePrice: 50, soldPrice: 1370 },
  { teamId: 'rdx-warriors', teamName: 'RDX WARRIORS', name: 'Santosh Bhuya', role: 'All-Rounder', basePrice: 50, soldPrice: 50 },
  { teamId: 'rdx-warriors', teamName: 'RDX WARRIORS', name: 'Chittaranjan Rout', role: 'All-Rounder', basePrice: 50, soldPrice: 70 },
  { teamId: 'rdx-warriors', teamName: 'RDX WARRIORS', name: 'Anuja Swain', role: 'Bowler', basePrice: 50, soldPrice: 60, replacedBy: 'Nalu' },
  { teamId: 'rdx-warriors', teamName: 'RDX WARRIORS', name: 'Dipti Ranjan', role: 'Batter', basePrice: 50, soldPrice: 50 },
  { teamId: 'rdx-warriors', teamName: 'RDX WARRIORS', name: 'Kamalakanta', role: 'Bowler', basePrice: 50, soldPrice: 50 },
  { teamId: 'rdx-warriors', teamName: 'RDX WARRIORS', name: 'Mb Biswoprakash', role: 'Batter', basePrice: 50, soldPrice: 50, replacedBy: 'Meghua' },
  { teamId: 'rdx-warriors', teamName: 'RDX WARRIORS', name: 'Padmalochan Bhola', role: 'All-Rounder', basePrice: 50, soldPrice: 230 },
  { teamId: 'rdx-warriors', teamName: 'RDX WARRIORS', name: 'Subham Biswal', role: 'Bowler', basePrice: 50, soldPrice: 50 },
  { teamId: 'rdx-warriors', teamName: 'RDX WARRIORS', name: 'Satya Prakash Rout', role: 'All-Rounder', basePrice: 50, soldPrice: 290 },
  { teamId: 'rdx-warriors', teamName: 'RDX WARRIORS', name: 'Soumya Ranjan Palai', role: 'All-Rounder', basePrice: 50, soldPrice: 50 },

  // SUBHAM ELEVEN (14 players — Spent ₹27.40 Cr / ₹30 Cr)
  { teamId: 'subham-eleven', teamName: 'SUBHAM ELEVEN', name: 'Suman Biswal (C)', role: 'All-Rounder', basePrice: 0, soldPrice: 0, retained: true },
  { teamId: 'subham-eleven', teamName: 'SUBHAM ELEVEN', name: 'Rasmi Ranjan', role: 'All-Rounder', basePrice: 0, soldPrice: 0, retained: true },
  { teamId: 'subham-eleven', teamName: 'SUBHAM ELEVEN', name: 'Om Sethy', role: 'All-Rounder', basePrice: 50, soldPrice: 310 },
  { teamId: 'subham-eleven', teamName: 'SUBHAM ELEVEN', name: 'Muna', role: 'All-Rounder', basePrice: 50, soldPrice: 50 },
  { teamId: 'subham-eleven', teamName: 'SUBHAM ELEVEN', name: 'Mrutyunjay Sahoo', role: 'Batter', basePrice: 50, soldPrice: 270 },
  { teamId: 'subham-eleven', teamName: 'SUBHAM ELEVEN', name: 'Abhinash Swain', role: 'All-Rounder', basePrice: 50, soldPrice: 50 },
  { teamId: 'subham-eleven', teamName: 'SUBHAM ELEVEN', name: 'Sagar Sethy', role: 'Bowler', basePrice: 50, soldPrice: 160 },
  { teamId: 'subham-eleven', teamName: 'SUBHAM ELEVEN', name: 'Sanjay Barik', role: 'All-Rounder', basePrice: 50, soldPrice: 160 },
  { teamId: 'subham-eleven', teamName: 'SUBHAM ELEVEN', name: 'Sangram Samantray', role: 'Bowler', basePrice: 50, soldPrice: 50 },
  { teamId: 'subham-eleven', teamName: 'SUBHAM ELEVEN', name: 'Soubhagya Swain', role: 'Batter', basePrice: 50, soldPrice: 50, replacedBy: 'Chanda' },
  { teamId: 'subham-eleven', teamName: 'SUBHAM ELEVEN', name: 'Satya Ranjan Rout', role: 'All-Rounder', basePrice: 50, soldPrice: 220 },
  { teamId: 'subham-eleven', teamName: 'SUBHAM ELEVEN', name: 'Sudarshan Palai', role: 'Batter', basePrice: 50, soldPrice: 150 },
  { teamId: 'subham-eleven', teamName: 'SUBHAM ELEVEN', name: 'Sukant Rout', role: 'All-Rounder', basePrice: 50, soldPrice: 1160 },
  { teamId: 'subham-eleven', teamName: 'SUBHAM ELEVEN', name: 'Sunil Patra', role: 'All-Rounder', basePrice: 50, soldPrice: 110 },

  // THUNDER ELEVEN (14 players — Spent ₹25.70 Cr / ₹30 Cr)
  { teamId: 'thunder-eleven', teamName: 'THUNDER ELEVEN', name: 'Chandan Rout (C)', role: 'All-Rounder', basePrice: 0, soldPrice: 0, retained: true },
  { teamId: 'thunder-eleven', teamName: 'THUNDER ELEVEN', name: 'Raja', role: 'All-Rounder', basePrice: 0, soldPrice: 0, retained: true },
  { teamId: 'thunder-eleven', teamName: 'THUNDER ELEVEN', name: 'Omm Prakash Rout', role: 'All-Rounder', basePrice: 50, soldPrice: 200 },
  { teamId: 'thunder-eleven', teamName: 'THUNDER ELEVEN', name: 'Aju Swain', role: 'All-Rounder', basePrice: 50, soldPrice: 50 },
  { teamId: 'thunder-eleven', teamName: 'THUNDER ELEVEN', name: 'Ashutosh Behera', role: 'All-Rounder', basePrice: 50, soldPrice: 140 },
  { teamId: 'thunder-eleven', teamName: 'THUNDER ELEVEN', name: 'Ayush Das', role: 'All-Rounder', basePrice: 50, soldPrice: 400 },
  { teamId: 'thunder-eleven', teamName: 'THUNDER ELEVEN', name: 'Chandan Behera', role: 'All-Rounder', basePrice: 50, soldPrice: 290 },
  { teamId: 'thunder-eleven', teamName: 'THUNDER ELEVEN', name: 'Ganesh Patra', role: 'All-Rounder', basePrice: 50, soldPrice: 450 },
  { teamId: 'thunder-eleven', teamName: 'THUNDER ELEVEN', name: 'Goutam Samal', role: 'Bowler', basePrice: 50, soldPrice: 90 },
  { teamId: 'thunder-eleven', teamName: 'THUNDER ELEVEN', name: 'Sibu', role: 'All-Rounder', basePrice: 50, soldPrice: 360 },
  { teamId: 'thunder-eleven', teamName: 'THUNDER ELEVEN', name: 'Sipu Rout', role: 'Batter', basePrice: 50, soldPrice: 210 },
  { teamId: 'thunder-eleven', teamName: 'THUNDER ELEVEN', name: 'Subham Palai', role: 'Batter', basePrice: 50, soldPrice: 50 },
  { teamId: 'thunder-eleven', teamName: 'THUNDER ELEVEN', name: 'Subham Rout', role: 'All-Rounder', basePrice: 50, soldPrice: 200 },
  { teamId: 'thunder-eleven', teamName: 'THUNDER ELEVEN', name: 'Trinath Swain', role: 'Bowler', basePrice: 50, soldPrice: 130 },

  // PANTHER ELEVEN (14 players — Spent ₹28.80 Cr / ₹30 Cr)
  { teamId: 'panther-eleven', teamName: 'PANTHER ELEVEN', name: 'Sahil (C)', role: 'All-Rounder', basePrice: 0, soldPrice: 0, retained: true },
  { teamId: 'panther-eleven', teamName: 'PANTHER ELEVEN', name: 'Raman Biswal', role: 'All-Rounder', basePrice: 0, soldPrice: 0, retained: true },
  { teamId: 'panther-eleven', teamName: 'PANTHER ELEVEN', name: 'Anil Patra', role: 'All-Rounder', basePrice: 50, soldPrice: 150 },
  { teamId: 'panther-eleven', teamName: 'PANTHER ELEVEN', name: 'Badal Das', role: 'Batter', basePrice: 50, soldPrice: 50 },
  { teamId: 'panther-eleven', teamName: 'PANTHER ELEVEN', name: 'Sandip Sahoo', role: 'All-Rounder', basePrice: 50, soldPrice: 400, replacedBy: 'Cha' },
  { teamId: 'panther-eleven', teamName: 'PANTHER ELEVEN', name: 'Dipak Rout', role: 'All-Rounder', basePrice: 50, soldPrice: 330 },
  { teamId: 'panther-eleven', teamName: 'PANTHER ELEVEN', name: 'Jeet Palai', role: 'Batter', basePrice: 50, soldPrice: 50 },
  { teamId: 'panther-eleven', teamName: 'PANTHER ELEVEN', name: 'Pritam Palai', role: 'All-Rounder', basePrice: 50, soldPrice: 50 },
  { teamId: 'panther-eleven', teamName: 'PANTHER ELEVEN', name: 'Rajesh Swain', role: 'All-Rounder', basePrice: 50, soldPrice: 150 },
  { teamId: 'panther-eleven', teamName: 'PANTHER ELEVEN', name: 'Satya Ranjan Sethy', role: 'Batter', basePrice: 50, soldPrice: 400 },
  { teamId: 'panther-eleven', teamName: 'PANTHER ELEVEN', name: 'Soumya Ranjan Rout', role: 'All-Rounder', basePrice: 50, soldPrice: 50 },
  { teamId: 'panther-eleven', teamName: 'PANTHER ELEVEN', name: 'Subham Sethy', role: 'All-Rounder', basePrice: 50, soldPrice: 400 },
  { teamId: 'panther-eleven', teamName: 'PANTHER ELEVEN', name: 'Suryakant Swain', role: 'All-Rounder', basePrice: 50, soldPrice: 450 },
  { teamId: 'panther-eleven', teamName: 'PANTHER ELEVEN', name: 'Uday Rout', role: 'All-Rounder', basePrice: 50, soldPrice: 400 },

  // Mid-league Injury Replacements (do not affect team auction purse)
  { teamId: 'rdx-warriors', teamName: 'RDX WARRIORS', name: 'Meghua', role: 'Batter', basePrice: 0, soldPrice: 0, replacementFor: 'Mb Biswoprakash' },
  { teamId: 'rdx-warriors', teamName: 'RDX WARRIORS', name: 'Nalu', role: 'Batter', basePrice: 0, soldPrice: 0, replacementFor: 'Anuja Swain' },
  { teamId: 'subham-eleven', teamName: 'SUBHAM ELEVEN', name: 'Chanda', role: 'All-Rounder', basePrice: 0, soldPrice: 0, replacementFor: 'Soubhagya Swain' },
  { teamId: 'panther-eleven', teamName: 'PANTHER ELEVEN', name: 'Cha', role: 'All-Rounder', basePrice: 0, soldPrice: 0, replacementFor: 'Sandip Sahoo' },
];

export const season1Players: Player[] = RAW_SEASON1_ROSTER.map((entry, idx) => ({
  id: `p-2026-${idx + 1}`,
  registrationId: `BCL-26-${String(idx + 1).padStart(3, '0')}`,
  seasonYear: 2026,
  name: entry.name,
  age: 0,
  city: 'BCL Season 1',
  role: entry.role,
  battingStyle: 'Right-hand bat',
  bowlingStyle: entry.role === 'Batter' ? 'Does not bowl' : 'Right-arm medium',
  jerseyNumber: idx + 1,
  basePrice: entry.basePrice,
  soldPrice: entry.soldPrice,
  teamId: entry.teamId,
  auctionStatus: 'sold',
  replacementFor: entry.replacementFor,
  replacedBy: entry.replacedBy,
  experience: entry.retained
    ? 'Retained'
    : entry.replacementFor
    ? 'Injury Replacement'
    : 'Season 1 Auction',
  bio: entry.retained
    ? `${entry.name} was retained by ${entry.teamName} for BCL Season 1 (2026).`
    : entry.replacementFor
    ? `${entry.name} joined ${entry.teamName} mid-league as an injury replacement for ${entry.replacementFor}.`
    : entry.replacedBy
    ? `${entry.name} was signed by ${entry.teamName} in the Season 1 auction and later replaced due to injury by ${entry.replacedBy}.`
    : `${entry.name} was signed by ${entry.teamName} in the BCL Season 1 (2026) Grand Auction.`,
  stats: {
    matches: 0,
    runs: 0,
    strikeRate: 0,
    average: 0,
    wickets: 0,
    economy: 0,
    highestScore: '—',
    bestBowling: '—',
  },
  registeredAt: '2026-04-01',
}));

export const season1AuctionHistory: AuctionSaleRecord[] = RAW_SEASON1_ROSTER.filter(
  (entry) => !entry.replacementFor
).map((entry, idx) => ({
  id: `ah-2026-${idx + 1}`,
  seasonYear: 2026,
  playerId: `p-2026-${idx + 1}`,
  playerName: entry.name,
  role: entry.role,
  teamId: entry.teamId,
  teamName: entry.teamName,
  amount: entry.soldPrice,
  outcome: 'sold',
  timestamp: entry.retained ? 'Retained · Season 1' : 'Season 1 Auction',
}));
