import type { Player, Over, Innings, Match, DismissalType, ExtraType, MatchType } from '../types/cricket';

// Calculate strike rate for a batsman
export const calculateStrikeRate = (runs: number, balls: number): number => {
  if (balls === 0) return 0;
  return Math.round((runs / balls) * 100);
};

// Calculate economy rate for a bowler
export const calculateEconomy = (runs: number, overs: number): number => {
  if (overs === 0) return 0;
  return Math.round((runs / overs) * 10) / 10;
};

// Calculate current run rate
export const calculateCurrentRunRate = (runs: number, overs: number): number => {
  if (overs === 0) return 0;
  return Math.round((runs / overs) * 10) / 10;
};

// Calculate required run rate for second innings
export const calculateRequiredRunRate = (target: number, currentRuns: number, overs: number, totalOvers: number): number => {
  const remainingRuns = target - currentRuns;
  const remainingOvers = totalOvers - overs;
  if (remainingOvers <= 0) return 0;
  return Math.round((remainingRuns / remainingOvers) * 10) / 10;
};

// Check if over is complete (6 legal balls)
export const isOverComplete = (over: Over): boolean => {
  const legalBalls = over.balls.filter(ball => !ball.extras || ball.extras.type === 'Bye' || ball.extras.type === 'Leg Bye');
  return legalBalls.length >= 6;
};

// Get current over display (e.g., "10.3" for 10 overs and 3 balls)
export const getOverDisplay = (over: number, ball: number): string => {
  return `${over}.${ball}`;
};

// Get max overs for match type
export const getMaxOvers = (matchType: MatchType, customOvers?: number): number => {
  switch (matchType) {
    case 'T20':
      return 20;
    case 'ODI':
      return 50;
    case 'Test':
      return 0; // No over limit for Test matches
    case 'Custom':
      return customOvers || 20;
    default:
      return 20;
  }
};

// Check if innings is complete
export const isInningsComplete = (innings: Innings, matchType: MatchType, customOvers?: number, teamSize: number = 11): boolean => {
  const maxOvers = getMaxOvers(matchType, customOvers);
  const allOut = innings.totalWickets >= (teamSize - 1); // All out except one player
  const oversComplete = maxOvers > 0 && innings.overs.length >= maxOvers;
  
  return allOut || oversComplete;
};

// Rotate strike after runs
export const shouldRotateStrike = (runs: number): boolean => {
  return runs % 2 === 1; // Odd runs rotate strike
};

// Get next batsman from batting order
export const getNextBatsman = (players: Player[], currentStriker: Player, currentNonStriker: Player): Player | null => {
  const availablePlayers = players.filter(player => 
    !player.battingStats.isOut && 
    player.id !== currentStriker.id && 
    player.id !== currentNonStriker.id
  );
  return availablePlayers.length > 0 ? availablePlayers[0] : null;
};

// Get next bowler from bowling team (avoiding consecutive overs)
export const getNextBowler = (players: Player[], currentBowler: Player, lastBowler?: Player): Player | null => {
  const availableBowlers = players.filter(player => 
    (player.role === 'Bowler' || player.role === 'All-Rounder') &&
    player.id !== currentBowler.id &&
    player.id !== lastBowler?.id // Avoid consecutive overs
  );
  return availableBowlers.length > 0 ? availableBowlers[0] : null;
};

// Update player stats after a ball
export const updatePlayerStats = (
  striker: Player,
  nonStriker: Player,
  bowler: Player,
  runs: number,
  extras?: { type: ExtraType; runs: number },
  dismissal?: { type: DismissalType; dismissedPlayer: Player }
): { striker: Player; nonStriker: Player; bowler: Player } => {
  // Update striker stats
  const updatedStriker = { ...striker };
  if (!extras || extras.type === 'Bye' || extras.type === 'Leg Bye') {
    updatedStriker.battingStats.balls += 1;
    updatedStriker.battingStats.runs += runs;
    updatedStriker.battingStats.strikeRate = calculateStrikeRate(
      updatedStriker.battingStats.runs,
      updatedStriker.battingStats.balls
    );
    
    if (runs === 4) updatedStriker.battingStats.fours += 1;
    if (runs === 6) updatedStriker.battingStats.sixes += 1;
  }
  
  if (dismissal && dismissal.dismissedPlayer.id === striker.id) {
    updatedStriker.battingStats.isOut = true;
    updatedStriker.battingStats.dismissalType = dismissal.type;
  }
  
  // Update bowler stats
  const updatedBowler = { ...bowler };
  if (!extras || extras.type === 'Bye' || extras.type === 'Leg Bye') {
    updatedBowler.bowlingStats.balls += 1;
    if (updatedBowler.bowlingStats.balls % 6 === 0) {
      updatedBowler.bowlingStats.overs += 1;
      updatedBowler.bowlingStats.balls = 0;
    }
  }
  
  updatedBowler.bowlingStats.runs += runs;
  if (extras) {
    updatedBowler.bowlingStats.runs += extras.runs;
  }
  
  if (dismissal) {
    updatedBowler.bowlingStats.wickets += 1;
  }
  
  updatedBowler.bowlingStats.economy = calculateEconomy(
    updatedBowler.bowlingStats.runs,
    updatedBowler.bowlingStats.overs + updatedBowler.bowlingStats.balls / 6
  );
  
  return { striker: updatedStriker, nonStriker, bowler: updatedBowler };
};

// Check if match is complete
export const isMatchComplete = (match: Match): boolean => {
  if (match.innings.length < 2) return false;
  
  const firstInnings = match.innings[0];
  const secondInnings = match.innings[1];
  
  // Check if second innings is complete
  if (!isInningsComplete(secondInnings, match.type, match.customOvers, match.teamSize)) return false;
  
  // Determine winner
  if (secondInnings.totalRuns > firstInnings.totalRuns) {
    match.winner = secondInnings.battingTeam;
  } else if (secondInnings.totalRuns < firstInnings.totalRuns) {
    match.winner = firstInnings.battingTeam;
  } else {
    match.winner = 'Tie';
  }
  
  return true;
};

// Check if target has been chased (for second innings)
export const isTargetChased = (currentRuns: number, target: number): boolean => {
  return currentRuns >= target;
};

// Generate mock players for testing
export const generateMockPlayers = (teamName: string, teamSize: number = 11): Player[] => {
  const players: Player[] = [];
  const roles: ('Batsman' | 'Bowler' | 'All-Rounder')[] = [
    'Batsman', 'Batsman', 'Batsman', 'Batsman', 'Batsman', 
    'All-Rounder', 'All-Rounder', 'Bowler', 'Bowler', 'Bowler', 'Bowler'
  ];
  
  for (let i = 1; i <= teamSize; i++) {
    players.push({
      id: `${teamName}-${i}`,
      name: `${teamName} Player ${i}`,
      role: roles[i - 1] || 'Batsman',
      battingStats: {
        runs: 0,
        balls: 0,
        fours: 0,
        sixes: 0,
        strikeRate: 0,
        isOut: false
      },
      bowlingStats: {
        overs: 0,
        balls: 0,
        maidens: 0,
        runs: 0,
        wickets: 0,
        economy: 0
      }
    });
  }
  
  return players;
};

// Generate match summary
export const generateMatchSummary = (match: Match): any => {
  if (!match.winner) return null;
  
  // For target chasing, we might have only one completed innings
  if (match.innings.length < 1) return null;
  
  const firstInnings = match.innings[0];
  const secondInnings = match.innings[1];
  
  // Find top performers
  const allPlayers = [...match.playingXI.team1, ...match.playingXI.team2];
  const topBatsman = allPlayers.reduce((best, player) => 
    player.battingStats.runs > best.battingStats.runs ? player : best
  );
  
  const topBowler = allPlayers.reduce((best, player) => 
    player.bowlingStats.wickets > best.bowlingStats.wickets ? player : best
  );
  
  // Calculate margin
  let margin = '';
  if (match.winner === 'Tie') {
    margin = 'Match Tied';
  } else if (secondInnings && secondInnings.totalRuns > firstInnings.totalRuns) {
    // Chasing team won by wickets
    const wicketsInHand = 10 - secondInnings.totalWickets;
    margin = `${wicketsInHand} wickets`;
  } else if (secondInnings && secondInnings.totalRuns < firstInnings.totalRuns) {
    // Defending team won by runs
    margin = `${firstInnings.totalRuns - secondInnings.totalRuns} runs`;
  } else if (match.winner === match.team2 && secondInnings) {
    // Target chased scenario
    const wicketsInHand = 10 - secondInnings.totalWickets;
    margin = `${wicketsInHand} wickets`;
  } else if (match.winner === match.team1) {
    // First innings team won (all out scenario)
    margin = `${firstInnings.totalRuns - (secondInnings?.totalRuns || 0)} runs`;
  }
  
  return {
    winner: match.winner,
    margin,
    keyPerformances: {
      topBatsman,
      topBowler
    }
  };
}; 