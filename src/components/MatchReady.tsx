import React from 'react';
import { useScoreStore } from '../store/useScoreStore';
import { FiPlay, FiRotateCcw } from 'react-icons/fi';
import toast from 'react-hot-toast';

const MatchReady: React.FC = () => {
  const match = useScoreStore(state => state.match);
  const startMatch = useScoreStore(state => state.startMatch);
  const resetMatch = useScoreStore(state => state.resetMatch);

  if (!match) return null;

  const handleStartMatch = () => {
    startMatch();
    toast.success('Match started! Select your openers.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Match Ready!</h1>
            <p className="text-gray-300 text-lg">Your match is set up and ready to begin</p>
          </div>

          {/* Match Details */}
          <div className="bg-white/5 rounded-lg p-6 mb-8">
            <h3 className="text-white font-bold text-lg mb-4">Match Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="text-white/70 text-sm">Match Type</div>
                <div className="text-white font-semibold">{match.type}</div>
              </div>
              <div>
                <div className="text-white/70 text-sm">Teams</div>
                <div className="text-white font-semibold">{match.team1} vs {match.team2}</div>
              </div>
              <div>
                <div className="text-white/70 text-sm">Toss Winner</div>
                <div className="text-white font-semibold">{match.tossWinner}</div>
              </div>
              <div>
                <div className="text-white/70 text-sm">Batting First</div>
                <div className="text-white font-semibold">{match.battingFirst}</div>
              </div>
              <div>
                <div className="text-white/70 text-sm">Team Size</div>
                <div className="text-white font-semibold">{match.teamSize} players per team</div>
              </div>
              {match.type === 'Custom' && match.customOvers && (
                <div>
                  <div className="text-white/70 text-sm">Overs</div>
                  <div className="text-white font-semibold">{match.customOvers} overs</div>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleStartMatch}
              className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center"
            >
              <FiPlay className="mr-2" />
              Start Match
            </button>
            
            <button
              onClick={resetMatch}
              className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-4 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center"
            >
              <FiRotateCcw className="mr-2" />
              Reset Match
            </button>
          </div>

          {/* Instructions */}
          <div className="mt-8 p-4 bg-white/5 rounded-lg">
            <h4 className="text-white font-semibold mb-2">What happens next?</h4>
            <ul className="text-gray-300 text-sm space-y-1">
              <li>• You'll select opening batsmen for the batting team</li>
              <li>• You'll select the first bowler for the bowling team</li>
              <li>• After each wicket, you'll select the next batsman</li>
              <li>• After each over, you'll select the next bowler</li>
              <li>• The match will automatically end when complete</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchReady; 