import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Match, Player, Innings, Over, Ball, DismissalType, ExtraType, MatchType } from '../types/cricket';
import { 
  calculateCurrentRunRate, 
  calculateRequiredRunRate,
  getOverDisplay,
  isInningsComplete,
  shouldRotateStrike,
  getNextBatsman,
  updatePlayerStats,
  generateMockPlayers,
  getMaxOvers,
  generateMatchSummary,
  isTargetChased
} from '../utils/cricketLogic';

interface ScoreStore {
  // Match state
  match: Match | null;
  isMatchSetup: boolean;
  isMatchComplete: boolean;
  
  // Current state
  currentInnings: number;
  currentOver: number;
  currentBall: number;
  totalRuns: number;
  totalWickets: number;
  extras: {
    wides: number;
    noBalls: number;
    byes: number;
    legByes: number;
  };
  
  // Current players
  striker: Player | null;
  nonStriker: Player | null;
  currentBowler: Player | null;
  lastBowler: Player | null; // For bowling rotation
  
  // Over history
  currentOverBalls: Ball[];
  overHistory: Over[];
  
  // Player selection state
  showPlayerSelection: boolean;
  selectionType: 'batsman' | 'bowler' | null;
  
  // Match start state
  isMatchStarted: boolean;
  showOpenerSelection: boolean;
  showBowlerSelection: boolean;
  
  // Actions
  setupMatch: (matchData: {
    type: MatchType;
    team1: string;
    team2: string;
    tossWinner: string;
    battingFirst: string;
    customOvers?: number;
    teamSize?: number;
    team1Players?: Player[];
    team2Players?: Player[];
  }) => void;
  
  startMatch: () => void;
  selectOpeners: (striker: Player, nonStriker: Player) => void;
  selectBowler: (bowler: Player) => void;
  
  addRun: (runs: number) => void;
  addWicket: (dismissalType: DismissalType, dismissedPlayer: Player) => void;
  addExtra: (extraType: ExtraType, runs: number, dismissal?: { type: DismissalType; dismissedPlayer: Player }) => void;
  rotateStrike: () => void;
  nextOver: () => void;
  undoLastBall: () => void;
  editLastBall: (newRuns: number, newExtras?: { type: ExtraType; runs: number }) => void;
  
  // Player selection actions
  showPlayerSelectionModal: (type: 'batsman' | 'bowler') => void;
  hidePlayerSelectionModal: () => void;
  selectPlayer: (player: Player) => void;
  
  // Getters
  getCurrentOverDisplay: () => string;
  getCurrentRunRate: () => number;
  getRequiredRunRate: () => number;
  getCurrentInnings: () => Innings | null;
  getBattingTeam: () => Player[];
  getBowlingTeam: () => Player[];
  getAvailableBatsmen: () => Player[];
  getAvailableBowlers: () => Player[];
  getActiveBatsmen: () => Player[];
  getActiveBowlers: () => Player[];
  getYetToBat: () => Player[];
  
  // Reset
  resetMatch: () => void;
}

export const useScoreStore = create<ScoreStore>()(
  persist(
    (set, get) => ({
      // Initial state
      match: null,
      isMatchSetup: false,
      isMatchComplete: false,
      isMatchStarted: false,
      showOpenerSelection: false,
      showBowlerSelection: false,
      currentInnings: 1,
      currentOver: 0,
      currentBall: 0,
      totalRuns: 0,
      totalWickets: 0,
      extras: {
        wides: 0,
        noBalls: 0,
        byes: 0,
        legByes: 0
      },
      striker: null,
      nonStriker: null,
      currentBowler: null,
      lastBowler: null,
      currentOverBalls: [],
      overHistory: [],
      showPlayerSelection: false,
      selectionType: null,
      
      // Actions
      setupMatch: (matchData) => {
        const { type, team1, team2, tossWinner, battingFirst, customOvers, teamSize = 11, team1Players, team2Players } = matchData;
        
        const team1PlayersFinal = team1Players || generateMockPlayers(team1, teamSize);
        const team2PlayersFinal = team2Players || generateMockPlayers(team2, teamSize);
        
        const battingTeam = battingFirst === team1 ? team1PlayersFinal : team2PlayersFinal;
        const bowlingTeam = battingFirst === team1 ? team2PlayersFinal : team1PlayersFinal;
        
        const match: Match = {
          id: Date.now().toString(),
          type,
          team1,
          team2,
          tossWinner,
          battingFirst,
          customOvers,
          teamSize,
          playingXI: {
            team1: team1PlayersFinal,
            team2: team2PlayersFinal
          },
          innings: [],
          currentInnings: 1,
          currentOver: 0,
          currentBall: 0,
          striker: battingTeam[0],
          nonStriker: battingTeam[1],
          currentBowler: bowlingTeam[0], // Use first player instead of role-based selection
          lastBowler: null,
          isMatchComplete: false
        };
        
        set({
          match,
          striker: battingTeam[0],
          nonStriker: battingTeam[1],
          currentBowler: bowlingTeam[0],
          isMatchSetup: true,
          isMatchStarted: false,
          showOpenerSelection: false,
          showBowlerSelection: false
        });
      },
      
      startMatch: () => {
        set({
          isMatchStarted: true,
          showOpenerSelection: true
        });
      },
      
      selectOpeners: (striker, nonStriker) => {
        const { match } = get();
        if (!match) return;
        
        set({
          striker,
          nonStriker,
          showOpenerSelection: false,
          showBowlerSelection: true,
          match: {
            ...match,
            striker,
            nonStriker
          }
        });
      },
      
      selectBowler: (bowler) => {
        const { match, currentBowler } = get();
        if (!match) return;

        set({
          currentBowler: bowler,
          lastBowler: currentBowler, // Track the previous bowler
          showBowlerSelection: false,
          match: {
            ...match,
            currentBowler: bowler,
            lastBowler: currentBowler // Also update in match object
          }
        });
      },
      
      addRun: (runs) => {
        const { match, striker, nonStriker, currentBowler, currentOverBalls, totalRuns, isMatchComplete } = get();
        if (!match || isMatchComplete) return;
        
        // If match is started but players aren't selected yet, use default players
        const currentStriker = striker || match.striker;
        const currentNonStriker = nonStriker || match.nonStriker;
        const currentBowlerPlayer = currentBowler || match.currentBowler;
        
        if (!currentStriker || !currentNonStriker || !currentBowlerPlayer) return;
        
        // Update player stats
        const updatedPlayers = updatePlayerStats(currentStriker, currentNonStriker, currentBowlerPlayer, runs);
        
        // Create ball record
        const ball: Ball = {
          ballNumber: currentOverBalls.length + 1,
          runs,
          striker: updatedPlayers.striker,
          nonStriker: updatedPlayers.nonStriker,
          bowler: updatedPlayers.bowler
        };
        
        // Update state
        set({
          striker: updatedPlayers.striker,
          nonStriker: updatedPlayers.nonStriker,
          currentBowler: updatedPlayers.bowler,
          totalRuns: totalRuns + runs,
          currentOverBalls: [...currentOverBalls, ball],
          match: {
            ...match,
            striker: updatedPlayers.striker,
            nonStriker: updatedPlayers.nonStriker,
            currentBowler: updatedPlayers.bowler
          }
        });
        
        // Check if target has been chased (second innings)
        if (match.currentInnings === 2 && match.innings.length > 0) {
          const target = match.innings[0].totalRuns + 1;
          if (isTargetChased(totalRuns + runs, target)) {
            // End match - target chased
            const currentInnings = get().getCurrentInnings();
            if (currentInnings) {
              // First save the current innings to the match
              const updatedMatch = {
                ...match,
                innings: [...match.innings, currentInnings],
                winner: match.team2
              };
              
              // Then generate summary with complete data
              const summary = generateMatchSummary(updatedMatch);
              
              set({
                isMatchComplete: true,
                match: {
                  ...updatedMatch,
                  matchSummary: summary
                }
              });
              
              // Clear localStorage after match completion
              setTimeout(() => {
                localStorage.removeItem('cricket-scorer-storage');
              }, 1000);
            }
            return;
          }
        }
        
        // Check if over is complete
        const newOverBalls = [...currentOverBalls, ball];
        const legalBalls = newOverBalls.filter(b => !b.extras || b.extras.type === 'Bye' || b.extras.type === 'Leg Bye');
        if (legalBalls.length >= 6) {
          get().nextOver();
        }
        
        // Rotate strike for odd runs
        if (shouldRotateStrike(runs)) {
          get().rotateStrike();
        }
      },
      
      addWicket: (dismissalType, dismissedPlayer) => {
        const { match, striker, nonStriker, currentBowler, currentOverBalls, totalWickets, isMatchComplete } = get();
        if (!match || isMatchComplete) return;
        
        // If match is started but players aren't selected yet, use default players
        const currentStriker = striker || match.striker;
        const currentNonStriker = nonStriker || match.nonStriker;
        const currentBowlerPlayer = currentBowler || match.currentBowler;
        
        if (!currentStriker || !currentNonStriker || !currentBowlerPlayer) return;
        
        // Update player stats
        const updatedPlayers = updatePlayerStats(
          currentStriker, 
          currentNonStriker, 
          currentBowlerPlayer, 
          0, 
          undefined, 
          { type: dismissalType, dismissedPlayer }
        );
        
        // Create ball record
        const ball: Ball = {
          ballNumber: currentOverBalls.length + 1,
          runs: 0,
          dismissal: {
            type: dismissalType,
            dismissedPlayer
          },
          striker: updatedPlayers.striker,
          nonStriker: updatedPlayers.nonStriker,
          bowler: updatedPlayers.bowler
        };
        
        // Get next batsman
        const battingTeam = get().getBattingTeam();
        const nextBatsman = getNextBatsman(battingTeam, currentStriker, currentNonStriker);
        
        // Update state
        const newStriker = dismissedPlayer.id === currentStriker.id ? (nextBatsman || currentNonStriker) : currentStriker;
        const newNonStriker = dismissedPlayer.id === currentNonStriker.id ? (nextBatsman || currentStriker) : currentNonStriker;
        
        set({
          striker: newStriker,
          nonStriker: newNonStriker,
          currentBowler: updatedPlayers.bowler,
          totalWickets: totalWickets + 1,
          currentOverBalls: [...currentOverBalls, ball],
          match: {
            ...match,
            striker: newStriker,
            nonStriker: newNonStriker,
            currentBowler: updatedPlayers.bowler
          }
        });
        
        // Show player selection for next batsman if needed
        if (nextBatsman) {
          get().showPlayerSelectionModal('batsman');
        }
        
        // Check if over is complete after wicket
        const newOverBalls = [...currentOverBalls, ball];
        const legalBalls = newOverBalls.filter(b => !b.extras || b.extras.type === 'Bye' || b.extras.type === 'Leg Bye');
        if (legalBalls.length >= 6) {
          get().nextOver();
        }
        
        // Check if innings is complete (all out)
        if (totalWickets + 1 >= match.teamSize - 1) {
          get().nextOver(); // This will end the innings
        }
      },
      
      addExtra: (extraType, runs, dismissal) => {
        const { match, striker, nonStriker, currentBowler, currentOverBalls, totalRuns, extras, isMatchComplete } = get();
        if (!match || isMatchComplete) return;
        
        // If match is started but players aren't selected yet, use default players
        const currentStriker = striker || match.striker;
        const currentNonStriker = nonStriker || match.nonStriker;
        const currentBowlerPlayer = currentBowler || match.currentBowler;
        
        if (!currentStriker || !currentNonStriker || !currentBowlerPlayer) return;
        
        // Update extras count
        const newExtras = { ...extras };
        switch (extraType) {
          case 'Wide':
            newExtras.wides += 1;
            break;
          case 'No-Ball':
            newExtras.noBalls += 1;
            break;
          case 'Bye':
            newExtras.byes += 1;
            break;
          case 'Leg Bye':
            newExtras.legByes += 1;
            break;
        }
        
        // Update player stats (only for Bye and Leg Bye)
        const updatedPlayers = updatePlayerStats(
          currentStriker, 
          currentNonStriker, 
          currentBowlerPlayer, 
          extraType === 'Bye' || extraType === 'Leg Bye' ? runs : 0,
          { type: extraType, runs },
          dismissal
        );
        
        // Create ball record
        const ball: Ball = {
          ballNumber: currentOverBalls.length + 1,
          runs: extraType === 'Bye' || extraType === 'Leg Bye' ? runs : 0,
          extras: { type: extraType, runs },
          dismissal,
          striker: updatedPlayers.striker,
          nonStriker: updatedPlayers.nonStriker,
          bowler: updatedPlayers.bowler
        };
        
        // Update state
        set({
          striker: updatedPlayers.striker,
          nonStriker: updatedPlayers.nonStriker,
          currentBowler: updatedPlayers.bowler,
          totalRuns: totalRuns + runs,
          extras: newExtras,
          currentOverBalls: [...currentOverBalls, ball],
          match: {
            ...match,
            striker: updatedPlayers.striker,
            nonStriker: updatedPlayers.nonStriker,
            currentBowler: updatedPlayers.bowler
          }
        });
        
        // Check if target has been chased (second innings)
        if (match.currentInnings === 2 && match.innings.length > 0) {
          const target = match.innings[0].totalRuns + 1;
          if (isTargetChased(totalRuns + runs, target)) {
            // End match - target chased
            const currentInnings = get().getCurrentInnings();
            if (currentInnings) {
              // First save the current innings to the match
              const updatedMatch = {
                ...match,
                innings: [...match.innings, currentInnings],
                winner: match.team2
              };
              
              // Then generate summary with complete data
              const summary = generateMatchSummary(updatedMatch);
              
              set({
                isMatchComplete: true,
                match: {
                  ...updatedMatch,
                  matchSummary: summary
                }
              });
              
              // Clear localStorage after match completion
              setTimeout(() => {
                localStorage.removeItem('cricket-scorer-storage');
              }, 1000);
            }
            return;
          }
        }
        
        // Check if over is complete (extras don't count as legal balls except Bye/Leg Bye)
        const newOverBalls = [...currentOverBalls, ball];
        const legalBalls = newOverBalls.filter(b => !b.extras || b.extras.type === 'Bye' || b.extras.type === 'Leg Bye');
        if (legalBalls.length >= 6) {
          get().nextOver();
        }
      },
      
      rotateStrike: () => {
        const { striker, nonStriker, match } = get();
        if (!striker || !nonStriker || !match) return;
        
        set({
          striker: nonStriker,
          nonStriker: striker,
          match: {
            ...match,
            striker: nonStriker,
            nonStriker: striker
          }
        });
      },
      
      nextOver: () => {
        const { match, currentOver, currentOverBalls, overHistory, currentBowler } = get();
        if (!match) return;
        
        // Complete current over
        if (currentOverBalls.length > 0) {
          const over: Over = {
            overNumber: currentOver + 1,
            balls: currentOverBalls,
            totalRuns: currentOverBalls.reduce((sum, ball) => sum + ball.runs, 0),
            totalWickets: currentOverBalls.filter(ball => ball.dismissal).length,
            totalExtras: currentOverBalls.filter(ball => ball.extras).length
          };
          
          set({
            overHistory: [...overHistory, over],
            currentOver: currentOver + 1,
            currentBall: 0,
            currentOverBalls: [],
            lastBowler: currentBowler,
            match: {
              ...match,
              lastBowler: currentBowler
            }
          });
        }
        
        // Rotate strike at end of over
        get().rotateStrike();
        
        // Show bowler selection for next over
        set({
          showBowlerSelection: true
        });
        
        // Check if innings is complete
        const currentInningsData = get().getCurrentInnings();
        if (currentInningsData && isInningsComplete(currentInningsData, match.type, match.customOvers, match.teamSize)) {
          // End innings and start next or end match
          if (match.currentInnings === 1) {
            // Start second innings
            set({
              match: {
                ...match,
                innings: [...match.innings, currentInningsData],
                currentInnings: 2
              },
              currentInnings: 2,
              currentOver: 0,
              currentBall: 0,
              totalRuns: 0,
              totalWickets: 0,
              extras: { wides: 0, noBalls: 0, byes: 0, legByes: 0 },
              overHistory: [],
              striker: get().getBattingTeam()[0],
              nonStriker: get().getBattingTeam()[1],
              currentBowler: get().getBowlingTeam()[0],
              lastBowler: null,
              showOpenerSelection: true
            });
          } else {
            // End match
            const summary = generateMatchSummary(match);
            set({
              isMatchComplete: true,
              match: {
                ...match,
                matchSummary: summary
              }
            });
          }
        }
      },
      
      undoLastBall: () => {
        const { currentOverBalls, totalRuns, totalWickets, extras, isMatchComplete } = get();
        if (currentOverBalls.length === 0 || isMatchComplete) return;
        
        const lastBall = currentOverBalls[currentOverBalls.length - 1];
        const newOverBalls = currentOverBalls.slice(0, -1);
        
        // Recalculate totals
        const newTotalRuns = totalRuns - lastBall.runs;
        const newTotalWickets = totalWickets - (lastBall.dismissal ? 1 : 0);
        
        // Recalculate extras
        const newExtras = { ...extras };
        if (lastBall.extras) {
          switch (lastBall.extras.type) {
            case 'Wide':
              newExtras.wides -= 1;
              break;
            case 'No-Ball':
              newExtras.noBalls -= 1;
              break;
            case 'Bye':
              newExtras.byes -= 1;
              break;
            case 'Leg Bye':
              newExtras.legByes -= 1;
              break;
          }
        }
        
        set({
          currentOverBalls: newOverBalls,
          totalRuns: newTotalRuns,
          totalWickets: newTotalWickets,
          extras: newExtras
        });
      },
      
      editLastBall: (newRuns, newExtras) => {
        // First undo the last ball, then add the new one
        get().undoLastBall();
        
        if (newExtras) {
          get().addExtra(newExtras.type, newExtras.runs);
        } else {
          get().addRun(newRuns);
        }
      },
      
      // Player selection actions
      showPlayerSelectionModal: (type) => {
        set({
          showPlayerSelection: true,
          selectionType: type
        });
      },
      
      hidePlayerSelectionModal: () => {
        set({
          showPlayerSelection: false,
          selectionType: null
        });
      },
      
      selectPlayer: (player) => {
        const { selectionType, match } = get();
        if (!match) return;
        
        if (selectionType === 'batsman') {
          set({
            striker: player,
            showPlayerSelection: false,
            selectionType: null,
            match: {
              ...match,
              striker: player
            }
          });
        } else if (selectionType === 'bowler') {
          set({
            currentBowler: player,
            showPlayerSelection: false,
            selectionType: null,
            match: {
              ...match,
              currentBowler: player
            }
          });
        }
      },
      
      // Getters
      getCurrentOverDisplay: () => {
        const { currentOver, currentBall } = get();
        return getOverDisplay(currentOver, currentBall);
      },
      
      getCurrentRunRate: () => {
        const { totalRuns, currentOver, currentBall } = get();
        const totalOvers = currentOver + currentBall / 6;
        return calculateCurrentRunRate(totalRuns, totalOvers);
      },
      
      getRequiredRunRate: () => {
        const { match, totalRuns, currentOver, currentBall } = get();
        if (!match || match.currentInnings !== 2) return 0;
        
        const firstInnings = match.innings[0];
        if (!firstInnings) return 0;
        
        const target = firstInnings.totalRuns + 1;
        const totalOvers = currentOver + currentBall / 6;
        const maxOvers = getMaxOvers(match.type, match.customOvers);
        
        return calculateRequiredRunRate(target, totalRuns, totalOvers, maxOvers);
      },
      
      getCurrentInnings: () => {
        const { match, overHistory, totalRuns, totalWickets, extras } = get();
        if (!match) return null;
        
        return {
          battingTeam: match.currentInnings === 1 ? match.team1 : match.team2,
          bowlingTeam: match.currentInnings === 1 ? match.team2 : match.team1,
          overs: overHistory,
          totalRuns,
          totalWickets,
          totalExtras: extras,
          target: match.currentInnings === 2 ? match.innings[0]?.totalRuns + 1 : undefined
        };
      },
      
      getBattingTeam: () => {
        const { match } = get();
        if (!match) return [];
        
        return match.currentInnings === 1 
          ? match.playingXI.team1 
          : match.playingXI.team2;
      },
      
      getBowlingTeam: () => {
        const { match } = get();
        if (!match) return [];
        
        return match.currentInnings === 1 
          ? match.playingXI.team2 
          : match.playingXI.team1;
      },
      
      getAvailableBatsmen: () => {
        const { match, striker, nonStriker } = get();
        if (!match) return [];
        
        const battingTeam = get().getBattingTeam();
        return battingTeam.filter(player => 
          !player.battingStats.isOut && 
          player.battingStats.balls === 0 && // Only players who haven't batted yet
          player.id !== striker?.id && 
          player.id !== nonStriker?.id
        );
      },
      
      getAvailableBowlers: () => {
        const { match, currentBowler, lastBowler } = get();
        if (!match) return [];
        
        const bowlingTeam = get().getBowlingTeam();
        return bowlingTeam.filter(player => 
          player.id !== currentBowler?.id && 
          player.id !== lastBowler?.id // Prevent consecutive overs
        );
      },
      
      getActiveBatsmen: () => {
        const { match } = get();
        if (!match) return [];
        
        const battingTeam = get().getBattingTeam();
        return battingTeam.filter(player => 
          player.battingStats.balls > 0 || player.battingStats.isOut
        );
      },
      
      getActiveBowlers: () => {
        const { match } = get();
        if (!match) return [];
        
        const bowlingTeam = get().getBowlingTeam();
        return bowlingTeam.filter(player => 
          player.bowlingStats.overs > 0 || player.bowlingStats.balls > 0
        );
      },
      
      getYetToBat: () => {
        const { match } = get();
        if (!match) return [];
        
        const battingTeam = get().getBattingTeam();
        return battingTeam.filter(player => 
          player.battingStats.balls === 0 && !player.battingStats.isOut
        );
      },
      
      resetMatch: () => {
        // Clear localStorage manually
        localStorage.removeItem('cricket-scorer-storage');
        
        // Force a clean state reset
        set({
          match: null,
          isMatchSetup: false,
          isMatchComplete: false,
          isMatchStarted: false,
          showOpenerSelection: false,
          showBowlerSelection: false,
          currentInnings: 1,
          currentOver: 0,
          currentBall: 0,
          totalRuns: 0,
          totalWickets: 0,
          extras: { wides: 0, noBalls: 0, byes: 0, legByes: 0 },
          striker: null,
          nonStriker: null,
          currentBowler: null,
          lastBowler: null,
          currentOverBalls: [],
          overHistory: [],
          showPlayerSelection: false,
          selectionType: null
        });
      }
    }),
    {
      name: 'cricket-scorer-storage'
    }
  )
); 