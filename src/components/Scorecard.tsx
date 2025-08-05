import React from 'react';
import { useScoreStore } from '../store/useScoreStore';
import { FiUser, FiTarget } from 'react-icons/fi';

const Scorecard: React.FC = () => {
  const match = useScoreStore(state => state.match);
  const currentInnings = useScoreStore(state => state.currentInnings);
  const totalRuns = useScoreStore(state => state.totalRuns);
  const totalWickets = useScoreStore(state => state.totalWickets);
  const extras = useScoreStore(state => state.extras);
  const currentOver = useScoreStore(state => state.currentOver);
  const currentBall = useScoreStore(state => state.currentBall);

  if (!match) return null;

  const activeBatsmen = useScoreStore(state => state.getActiveBatsmen)();
  const activeBowlers = useScoreStore(state => state.getActiveBowlers)();
  const yetToBat = useScoreStore(state => state.getYetToBat)();

  const getCurrentOverDisplay = () => {
    return `${currentOver}.${currentBall}`;
  };

  const getTotalExtras = () => {
    return extras.wides + extras.noBalls + extras.byes + extras.legByes;
  };

  return (
    <div className="bg-gray-900 backdrop-blur-md rounded-xl p-6 border border-gray-800 mb-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">
          {match.currentInnings === 1 ? match.team1 : match.team2} - {currentInnings === 1 ? '1st' : '2nd'} Innings
        </h2>
        <div className="text-lg text-gray-400">
          {totalRuns}/{totalWickets} ({getCurrentOverDisplay()} overs)
        </div>
        <div className="text-sm text-gray-500">
          Extras: {getTotalExtras()} (W: {extras.wides}, NB: {extras.noBalls}, B: {extras.byes}, LB: {extras.legByes})
        </div>
      </div>

      {/* Batting Scorecard */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
          <FiUser className="mr-2 text-teal-400" />
          Batting
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-white">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-2 px-3">Batsman</th>
                <th className="text-center py-2 px-3">R</th>
                <th className="text-center py-2 px-3">B</th>
                <th className="text-center py-2 px-3">4s</th>
                <th className="text-center py-2 px-3">6s</th>
                <th className="text-center py-2 px-3">SR</th>
              </tr>
            </thead>
            <tbody>
              {activeBatsmen.map((player) => (
                <tr key={player.id} className="border-b border-gray-800">
                  <td className="py-2 px-3">
                    <div className="flex items-center">
                      <span className="font-medium">{player.name}</span>
                      {player.battingStats.isOut && (
                        <span className="ml-2 text-red-400 text-xs">out</span>
                      )}
                      {!player.battingStats.isOut && (player.id === useScoreStore.getState().striker?.id || player.id === useScoreStore.getState().nonStriker?.id) && (
                        <span className="ml-2 text-teal-400 text-xs">*</span>
                      )}
                    </div>
                  </td>
                  <td className="text-center py-2 px-3">{player.battingStats.runs}</td>
                  <td className="text-center py-2 px-3">{player.battingStats.balls}</td>
                  <td className="text-center py-2 px-3">{player.battingStats.fours}</td>
                  <td className="text-center py-2 px-3">{player.battingStats.sixes}</td>
                  <td className="text-center py-2 px-3">{player.battingStats.strikeRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bowling Scorecard */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
          <FiTarget className="mr-2 text-teal-400" />
          Bowling
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-white">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-2 px-3">Bowler</th>
                <th className="text-center py-2 px-3">O</th>
                <th className="text-center py-2 px-3">M</th>
                <th className="text-center py-2 px-3">R</th>
                <th className="text-center py-2 px-3">W</th>
                <th className="text-center py-2 px-3">ECO</th>
              </tr>
            </thead>
            <tbody>
              {activeBowlers.map((player) => (
                <tr key={player.id} className="border-b border-gray-800">
                  <td className="py-2 px-3">
                    <div className="flex items-center">
                      <span className="font-medium">{player.name}</span>
                      {player.id === useScoreStore.getState().currentBowler?.id && (
                        <span className="ml-2 text-teal-400 text-xs">*</span>
                      )}
                    </div>
                  </td>
                  <td className="text-center py-2 px-3">
                    {Math.floor(player.bowlingStats.overs)}.{player.bowlingStats.balls}
                  </td>
                  <td className="text-center py-2 px-3">{player.bowlingStats.maidens}</td>
                  <td className="text-center py-2 px-3">{player.bowlingStats.runs}</td>
                  <td className="text-center py-2 px-3">{player.bowlingStats.wickets}</td>
                  <td className="text-center py-2 px-3">{player.bowlingStats.economy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Yet to Bat */}
      {yetToBat.length > 0 && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
            <FiUser className="mr-2 text-gray-400" />
            Yet to Bat
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {yetToBat.map((player) => (
              <div key={player.id} className="text-gray-400 text-sm">
                {player.name}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Scorecard; 