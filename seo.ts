import { NavTab } from '../types/league';

export const SITE_URL = 'https://bclt08-cricket-league.vercel.app';
export const SITE_NAME = 'BCL Cricket League';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/aistudio/958340072_17920095831663850_1442786401784059060_n_e447153e.jpg`;

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
}

export const TAB_TO_PATH: Record<NavTab, string> = {
  home: '/',
  teams: '/teams',
  matches: '/matches',
  points: '/points-table',
  auction: '/auction',
  register: '/registration',
};

const PATH_TO_TAB: Record<string, NavTab> = {
  '/': 'home',
  '/teams': 'teams',
  '/matches': 'matches',
  '/points-table': 'points',
  '/auction': 'auction',
  '/registration': 'register',
};

export const ROUTE_SEO: Record<NavTab, RouteSeoMeta> = {
  home: {
    path: '/',
    title: 'BCL Cricket League — Official Portal & Season 1 Archive',
    description:
      'Official BCL Cricket League portal. Explore Season 1 (2026) match results, RDX Warriors title win, Circle Cricket rules, squads, and Season 2 (2029) updates.',
  },
  teams: {
    path: '/teams',
    title: 'Teams & Player Squads — BCL Cricket League',
    description:
      'View BCL Cricket League founding franchises, Season 1 (2026) squads, player roles, remaining purses, and official mid-league injury replacements.',
  },
  matches: {
    path: '/matches',
    title: 'Matches & Scorecards — BCL Cricket League',
    description:
      'Browse all official BCL Cricket League Season 1 (2026) Circle Cricket fixtures, innings scorecards, fall of wickets, and the Final result at Bachheswari Ground.',
  },
  points: {
    path: '/points-table',
    title: 'Points Table & Standings — BCL Cricket League',
    description:
      'Official BCL Cricket League points table, Net Run Rate (NRR), recent form, Season 1 (2026) disqualification notice, and triennial seasons archive from 2026.',
  },
  auction: {
    path: '/auction',
    title: 'Grand Auction Ledger — BCL Cricket League',
    description:
      'Official BCL Cricket League Season 1 (2026) Grand Auction ledger showing all 56 signed and retained players, ₹30 Cr team purses, and Season 2 auction notice.',
  },
  register: {
    path: '/registration',
    title: 'Registration & League Info — BCL Cricket League',
    description:
      'Official BCL Cricket League registration status and league guide. Check Circle Cricket rules (hit a 6 = out), triennial schedule, and Season 2 (2029) notice.',
  },
};

export function resolveTabFromPath(pathname: string): NavTab {
  const normalized = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  return PATH_TO_TAB[normalized] ?? 'home';
}

export function getCanonicalUrl(tab: NavTab): string {
  const path = ROUTE_SEO[tab].path;
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonicalLink(href: string): void {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyRouteSeo(tab: NavTab): void {
  const meta = ROUTE_SEO[tab];
  const canonical = getCanonicalUrl(tab);

  document.title = meta.title;
  setCanonicalLink(canonical);
  setMetaTag('name', 'description', meta.description);
  setMetaTag('name', 'robots', 'index, follow');
  setMetaTag('property', 'og:site_name', SITE_NAME);
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:url', canonical);
  setMetaTag('property', 'og:image', DEFAULT_OG_IMAGE);
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
  setMetaTag('name', 'twitter:image', DEFAULT_OG_IMAGE);
}
