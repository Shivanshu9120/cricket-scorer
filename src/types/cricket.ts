export type MatchType = 'T20' | 'ODI' | 'Test' | 'Custom';
export type DismissalType = 'Bowled' | 'Caught' | 'LBW' | 'Run Out' | 'Stumped' | 'Hit Wicket' | 'Obstructing the Field' | 'Handled the Ball' | 'Timed Out' | 'Retired Out';
export type ExtraType = 'Wide' | 'No-Ball' | 'Bye' | 'Leg Bye';

export interface Player {
  id: string;
  name: string;
  role: 'Batsman' | 'Bowler' | 'All-Rounder';
  battingStats: {
    runs: number;
    balls: number;
    fours: number;
    sixes: number;
    strikeRate: number;
    isOut: boolean;
    dismissalType?: DismissalType;
    dismissedBy?: string;
  };
  bowlingStats: {
    overs: number;
    balls: number;
    maidens: number;
    runs: number;
    wickets: number;
    economy: number;
  };
}

export interface Ball {
  ballNumber: number;
  runs: number;
  extras?: {
    type: ExtraType;
    runs: number;
  };
  dismissal?: {
    type: DismissalType;
    dismissedPlayer: Player;
    dismissedBy?: Player;
  };
  striker: Player;
  nonStriker: Player;
  bowler: Player;
}

export interface Over {
  overNumber: number;
  balls: Ball[];
  totalRuns: number;
  totalWickets: number;
  totalExtras: number;
}

export interface Innings {
  battingTeam: string;
  bowlingTeam: string;
  overs: Over[];
  totalRuns: number;
  totalWickets: number;
  totalExtras: {
    wides: number;
    noBalls: number;
    byes: number;
    legByes: number;
  };
  target?: number; // For second innings
  result?: 'Win' | 'Loss' | 'Draw' | 'Tie';
}

export interface MatchSummary {
  winner: string;
  margin: string;
  keyPerformances: {
    topBatsman: Player;
    topBowler: Player;
  };
}

export interface Match {
  id: string;
  type: MatchType;
  team1: string;
  team2: string;
  tossWinner: string;
  battingFirst: string;
  customOvers?: number; // For custom match type
  teamSize: number; // Number of players per team
  playingXI: {
    team1: Player[];
    team2: Player[];
  };
  innings: Innings[];
  currentInnings: number;
  currentOver: number;
  currentBall: number;
  striker: Player;
  nonStriker: Player;
  currentBowler: Player;
  lastBowler: Player | null; // For bowling rotation
  isMatchComplete: boolean;
  winner?: string;
  matchSummary?: MatchSummary;
} 