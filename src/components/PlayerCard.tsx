import React from 'react';
import { useScoreStore } from '../store/useScoreStore';
import { FiUser, FiTarget, FiTrendingUp, FiZap } from 'react-icons/fi';

const PlayerCard: React.FC = () => {
  const striker = useScoreStore(state => state.striker);
  const nonStriker = useScoreStore(state => state.nonStriker);
  const currentBowler = useScoreStore(state => state.currentBowler);
  const match = useScoreStore(state => state.match);

  // Use match players as fallback if store players are not set
  const currentStriker = striker || match?.striker;
  const currentNonStriker = nonStriker || match?.nonStriker;
  const currentBowlerPlayer = currentBowler || match?.currentBowler;

  if (!currentStriker || !currentNonStriker || !currentBowlerPlayer) return null;

  const PlayerStats: React.FC<{ player: any; isBowler?: boolean }> = ({ 
    player, 
    isBowler = false 
  }) => {
    if (isBowler) {
      return (
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-white/60">Overs:</span>
            <span className="text-white font-medium">
              {player.bowlingStats.overs}.{player.bowlingStats.balls}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/60">Runs:</span>
            <span className="text-white font-medium">{player.bowlingStats.runs}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/60">Wickets:</span>
            <span className="text-white font-medium">{player.bowlingStats.wickets}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-white/60">Economy:</span>
            <span className="text-white font-medium">{player.bowlingStats.economy}</span>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-white/60">Runs:</span>
          <span className="text-white font-medium">{player.battingStats.runs}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-white/60">Balls:</span>
          <span className="text-white font-medium">{player.battingStats.balls}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-white/60">SR:</span>
          <span className="text-white font-medium">{player.battingStats.strikeRate}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-white/60">4s/6s:</span>
          <span className="text-white font-medium">
            {player.battingStats.fours}/{player.battingStats.sixes}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {/* Striker */}
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <FiUser className="text-blue-400" />
            <span className="text-white font-semibold">Striker</span>
          </div>
          <div className="flex items-center space-x-1">
            <FiZap className="text-yellow-400 text-sm" />
            <span className="text-yellow-400 text-xs">ON STRIKE</span>
          </div>
        </div>
        <div className="mb-3">
          <h3 className="text-white font-bold text-lg">{currentStriker.name}</h3>
        </div>
        <PlayerStats player={currentStriker} />
      </div>

      {/* Non-Striker */}
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <FiUser className="text-green-400" />
            <span className="text-white font-semibold">Non-Striker</span>
          </div>
        </div>
        <div className="mb-3">
          <h3 className="text-white font-bold text-lg">{currentNonStriker.name}</h3>
        </div>
        <PlayerStats player={currentNonStriker} />
      </div>

      {/* Bowler */}
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <FiTarget className="text-red-400" />
            <span className="text-white font-semibold">Bowler</span>
          </div>
          <div className="flex items-center space-x-1">
            <FiTrendingUp className="text-red-400 text-sm" />
            <span className="text-red-400 text-xs">BOWLING</span>
          </div>
        </div>
        <div className="mb-3">
          <h3 className="text-white font-bold text-lg">{currentBowlerPlayer.name}</h3>
        </div>
        <PlayerStats player={currentBowlerPlayer} isBowler={true} />
      </div>
    </div>
  );
};

export default PlayerCard; 