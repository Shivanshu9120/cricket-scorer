import React from 'react';
import { useScoreStore } from '../store/useScoreStore';
import { FiUser, FiTarget, FiTrendingUp, FiZap } from 'react-icons/fi';

const LiveScoring: React.FC = () => {
  const match = useScoreStore(state => state.match);
  const currentInnings = useScoreStore(state => state.currentInnings);
  const totalRuns = useScoreStore(state => state.totalRuns);
  const totalWickets = useScoreStore(state => state.totalWickets);
  const extras = useScoreStore(state => state.extras);
  const currentOver = useScoreStore(state => state.currentOver);
  const currentBall = useScoreStore(state => state.currentBall);
  const striker = useScoreStore(state => state.striker);
  const nonStriker = useScoreStore(state => state.nonStriker);
  const currentBowler = useScoreStore(state => state.currentBowler);

  if (!match) return null;

  const getCurrentOverDisplay = () => {
    return `${currentOver}.${currentBall}`;
  };

  const getTotalExtras = () => {
    return extras.wides + extras.noBalls + extras.byes + extras.legByes;
  };

  const getCurrentRunRate = () => {
    const totalOvers = currentOver + currentBall / 6;
    if (totalOvers === 0) return 0;
    return Math.round((totalRuns / totalOvers) * 10) / 10;
  };

  return (
    <div className="bg-gray-900 backdrop-blur-md rounded-xl p-6 border border-gray-800 mb-6">
      {/* Live Score Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">
          {match.currentInnings === 1 ? match.team1 : match.team2} - {currentInnings === 1 ? '1st' : '2nd'} Innings
        </h2>
        <div className="text-3xl font-bold text-white mb-2">
          {totalRuns}/{totalWickets}
        </div>
        <div className="text-lg text-gray-400 mb-2">
          ({getCurrentOverDisplay()} overs)
        </div>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>CRR: {getCurrentRunRate()}</span>
          <span>Extras: {getTotalExtras()}</span>
        </div>
      </div>

      {/* Current Players - Tabular Format */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Current Batsmen */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
            <FiUser className="mr-2 text-teal-400" />
            Current Batsmen
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-white">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-2 px-3">Batsman</th>
                  <th className="text-center py-2 px-3">R</th>
                  <th className="text-center py-2 px-3">B</th>
                  <th className="text-center py-2 px-3">SR</th>
                </tr>
              </thead>
              <tbody>
                {striker && (
                  <tr className="border-b border-gray-800">
                    <td className="py-2 px-3">
                      <div className="flex items-center">
                        <span className="font-medium">{striker.name}</span>
                        <span className="ml-2 text-teal-400 text-xs">*</span>
                      </div>
                    </td>
                    <td className="text-center py-2 px-3">{striker.battingStats.runs}</td>
                    <td className="text-center py-2 px-3">{striker.battingStats.balls}</td>
                    <td className="text-center py-2 px-3">{striker.battingStats.strikeRate}</td>
                  </tr>
                )}
                {nonStriker && (
                  <tr className="border-b border-gray-800">
                    <td className="py-2 px-3">
                      <div className="flex items-center">
                        <span className="font-medium">{nonStriker.name}</span>
                      </div>
                    </td>
                    <td className="text-center py-2 px-3">{nonStriker.battingStats.runs}</td>
                    <td className="text-center py-2 px-3">{nonStriker.battingStats.balls}</td>
                    <td className="text-center py-2 px-3">{nonStriker.battingStats.strikeRate}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Current Bowler */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
            <FiTarget className="mr-2 text-teal-400" />
            Current Bowler
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-white">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-2 px-3">Bowler</th>
                  <th className="text-center py-2 px-3">O</th>
                  <th className="text-center py-2 px-3">R</th>
                  <th className="text-center py-2 px-3">W</th>
                  <th className="text-center py-2 px-3">ECO</th>
                </tr>
              </thead>
              <tbody>
                {currentBowler && (
                  <tr className="border-b border-gray-800">
                    <td className="py-2 px-3">
                      <div className="flex items-center">
                        <span className="font-medium">{currentBowler.name}</span>
                        <span className="ml-2 text-teal-400 text-xs">*</span>
                      </div>
                    </td>
                    <td className="text-center py-2 px-3">
                      {Math.floor(currentBowler.bowlingStats.overs)}.{currentBowler.bowlingStats.balls}
                    </td>
                    <td className="text-center py-2 px-3">{currentBowler.bowlingStats.runs}</td>
                    <td className="text-center py-2 px-3">{currentBowler.bowlingStats.wickets}</td>
                    <td className="text-center py-2 px-3">{currentBowler.bowlingStats.economy}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recent Balls with Highlighted Wickets */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
          <FiTrendingUp className="mr-2 text-teal-400" />
          Recent Balls
        </h3>
        <div className="flex flex-wrap gap-2">
          {useScoreStore.getState().currentOverBalls.slice(-6).map((ball, index) => (
            <div 
              key={index} 
              className={`rounded-lg px-3 py-2 text-white text-sm font-semibold ${
                ball.dismissal 
                  ? 'bg-gradient-to-r from-red-600 to-red-500 shadow-lg animate-pulse' 
                  : ball.runs === 6 
                    ? 'bg-gradient-to-r from-teal-600 to-teal-500' 
                    : ball.runs === 4 
                      ? 'bg-gradient-to-r from-teal-500 to-teal-400' 
                      : ball.runs > 0 
                        ? 'bg-gradient-to-r from-gray-700 to-gray-600' 
                        : 'bg-gray-800'
              }`}
            >
              {ball.dismissal ? 'W' : ball.runs === 0 ? '0' : ball.runs}
              {ball.extras && `+${ball.extras.runs}`}
            </div>
          ))}
        </div>
      </div>

      {/* Extras Summary */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
          <FiZap className="mr-2 text-teal-400" />
          Extras
        </h3>
        <div className="grid grid-cols-4 gap-4 text-center">
          <div className="bg-gray-800 rounded-lg p-3 border border-gray-700">
            <div className="text-white font-bold text-lg">{extras.wides}</div>
            <div className="text-gray-400 text-xs">Wides</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-3 border border-gray-700">
            <div className="text-white font-bold text-lg">{extras.noBalls}</div>
            <div className="text-gray-400 text-xs">No Balls</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-3 border border-gray-700">
            <div className="text-white font-bold text-lg">{extras.byes}</div>
            <div className="text-gray-400 text-xs">Byes</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-3 border border-gray-700">
            <div className="text-white font-bold text-lg">{extras.legByes}</div>
            <div className="text-gray-400 text-xs">Leg Byes</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveScoring; 