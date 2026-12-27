import React, { useEffect, useMemo, useState } from 'react';
import { NavTab, Season } from './types/league';
import { BCL_LOGO_PATH, initialLeagueState } from './data/seedData';
import { computePointsTable, getTeamsForSeason } from './utils/standings';
import { applyRouteSeo, resolveTabFromPath, TAB_TO_PATH } from './utils/seo';
import { Header } from './components/Header';
import { SeasonBar } from './components/SeasonBar';
import { HomeView } from './components/HomeView';
import { TeamsView } from './components/TeamsView';
import { MatchesView } from './components/MatchesView';
import { PointsTableView } from './components/PointsTableView';
import { AuctionView } from './components/AuctionView';
import { RegisterView } from './components/RegisterView';

export default function App() {
  // Read-only official league data: updates are published strictly through official code updates.
  const state = initialLeagueState;
  const [activeSeasonYear, setActiveSeasonYear] = useState<number>(
    initialLeagueState.activeSeasonYear
  );
  const [activeTab, setActiveTab] = useState<NavTab>(() =>
    typeof window !== 'undefined' ? resolveTabFromPath(window.location.pathname) : 'home'
  );
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);

  useEffect(() => {
    applyRouteSeo(activeTab);
  }, [activeTab]);

  useEffect(() => {
    const handlePopState = () => {
      setActiveTab(resolveTabFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const activeSeason: Season = useMemo(() => {
    return (
      state.seasons.find((s) => s.year === activeSeasonYear) ?? state.seasons[0]
    );
  }, [state.seasons, activeSeasonYear]);

  const seasonTeams = useMemo(
    () => getTeamsForSeason(state.teams, activeSeason),
    [state.teams, activeSeason]
  );

  const seasonMatches = useMemo(
    () => state.matches.filter((m) => m.seasonYear === activeSeason.year),
    [state.matches, activeSeason.year]
  );

  const seasonPlayers = useMemo(
    () => state.players.filter((p) => p.seasonYear === activeSeason.year),
    [state.players, activeSeason.year]
  );

  const pointsTable = useMemo(
    () =>
      computePointsTable(
        seasonTeams,
        state.matches,
        activeSeason.year,
        activeSeason.disqualifiedTeamIds
      ),
    [seasonTeams, state.matches, activeSeason.year, activeSeason.disqualifiedTeamIds]
  );

  const handleSelectSeason = (year: number) => {
    setActiveSeasonYear(year);
    setSelectedMatchId(null);
    setSelectedTeamId(null);
  };

  const navigateToTab = (tab: NavTab) => {
    const nextPath = TAB_TO_PATH[tab];
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenMatch = (matchId: string) => {
    setSelectedMatchId(matchId);
    navigateToTab('matches');
  };

  const handleOpenTeam = (teamId: string) => {
    setSelectedTeamId(teamId);
    navigateToTab('teams');
  };

  const handleNavigate = (tab: NavTab) => {
    navigateToTab(tab);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050805] text-[#F3F6F1]">
      <Header activeTab={activeTab} onNavigate={handleNavigate} />

      <SeasonBar
        seasons={state.seasons}
        activeSeasonYear={activeSeason.year}
        onSelectSeason={handleSelectSeason}
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeView
            season={activeSeason}
            teams={seasonTeams}
            seasonMatches={seasonMatches}
            pointsTable={pointsTable}
            totalPlayersInSeason={seasonPlayers.length}
            inPoolCount={seasonPlayers.filter((p) => p.auctionStatus === 'in_pool').length}
            onNavigate={handleNavigate}
            onOpenMatch={handleOpenMatch}
            onOpenTeam={handleOpenTeam}
          />
        )}

        {activeTab === 'teams' && (
          <TeamsView
            season={activeSeason}
            seasons={state.seasons}
            teams={seasonTeams}
            players={state.players}
            selectedTeamId={selectedTeamId}
            onSelectTeam={setSelectedTeamId}
          />
        )}

        {activeTab === 'matches' && (
          <MatchesView
            season={activeSeason}
            teams={seasonTeams}
            matches={state.matches}
            selectedMatchId={selectedMatchId}
            onSelectMatch={setSelectedMatchId}
          />
        )}

        {activeTab === 'points' && (
          <PointsTableView
            season={activeSeason}
            seasons={state.seasons}
            teams={seasonTeams}
            allTeams={state.teams}
            matches={state.matches}
            pointsTable={pointsTable}
            onSelectSeason={handleSelectSeason}
            onOpenTeam={handleOpenTeam}
          />
        )}

        {activeTab === 'auction' && (
          <AuctionView
            season={activeSeason}
            teams={seasonTeams}
            players={state.players}
            auctionHistory={state.auctionHistory}
            onGoToRegister={() => handleNavigate('register')}
          />
        )}

        {activeTab === 'register' && (
          <RegisterView
            seasons={state.seasons}
            activeSeasonYear={activeSeason.year}
            onGoToAuction={() => handleNavigate('auction')}
            onGoToTeams={() => handleNavigate('teams')}
          />
        )}
      </main>

      {/* Clean Quiet Footer */}
      <footer className="bg-[#050805] border-t border-white/[0.07] py-8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex items-center justify-center gap-3">
          <img
            src={BCL_LOGO_PATH}
            alt="BCL Cricket League Logo"
            referrerPolicy="no-referrer"
            className="w-7 h-7 rounded-lg object-cover border border-white/15"
          />
          <div className="text-xs text-neutral-400 text-center">
            <span className="font-semibold text-white">BCL Cricket League</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Official Record · Circle Cricket (Six = Out) · Every 3 Years</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
