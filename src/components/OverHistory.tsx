import React from 'react';
import { useScoreStore } from '../store/useScoreStore';
import { FiClock, FiRotateCcw } from 'react-icons/fi';

const OverHistory: React.FC = () => {
  const currentOverBalls = useScoreStore(state => state.currentOverBalls);
  const overHistory = useScoreStore(state => state.overHistory);

  const undoLastBall = useScoreStore(state => state.undoLastBall);

  const getBallDisplay = (ball: any) => {
    if (ball.dismissal) {
      return 'W';
    }
    if (ball.extras) {
      const extraSymbol = ball.extras.type === 'Wide' ? 'Wd' : 
                         ball.extras.type === 'No-Ball' ? 'Nb' : 
                         ball.extras.type === 'Bye' ? 'B' : 'Lb';
      return ball.extras.runs > 0 ? `${extraSymbol}+${ball.extras.runs}` : extraSymbol;
    }
    return ball.runs.toString();
  };

  const getBallColor = (ball: any) => {
    if (ball.dismissal) return 'bg-red-500';
    if (ball.runs === 4) return 'bg-green-500';
    if (ball.runs === 6) return 'bg-purple-500';
    if (ball.extras) return 'bg-orange-500';
    if (ball.runs === 0) return 'bg-gray-500';
    return 'bg-blue-500';
  };

  return (
    <div className="space-y-6">
      {/* Current Over */}
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-bold text-lg flex items-center">
            <FiClock className="mr-2" />
            Current Over
          </h3>
          <div className="flex space-x-2">
            <button
              onClick={undoLastBall}
              disabled={currentOverBalls.length === 0}
              className="bg-gray-600 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-2 px-3 rounded-lg transition-all duration-200 flex items-center"
            >
              <FiRotateCcw className="mr-1" />
              Undo
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-6 gap-2 mb-4">
          {Array.from({ length: 6 }, (_, i) => {
            const ball = currentOverBalls[i];
            return (
              <div
                key={i}
                className={`aspect-square rounded-lg flex items-center justify-center text-white font-bold text-sm ${
                  ball ? getBallColor(ball) : 'bg-white/10 border border-white/20'
                }`}
              >
                {ball ? getBallDisplay(ball) : i + 1}
              </div>
            );
          })}
        </div>
        
        {currentOverBalls.length > 0 && (
          <div className="text-center">
            <span className="text-white/70 text-sm">
              Over total: {currentOverBalls.reduce((sum, ball) => sum + ball.runs, 0)} runs
            </span>
          </div>
        )}
      </div>

      {/* Over History */}
      {overHistory.length > 0 && (
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
          <h3 className="text-white font-bold text-lg mb-4">Over History</h3>
          
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {overHistory.map((over) => (
              <div key={over.overNumber} className="bg-white/5 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-white font-semibold">Over {over.overNumber}</h4>
                  <div className="flex items-center space-x-2">
                    <span className="text-white/60 text-sm">
                      {over.totalRuns} runs, {over.totalWickets} wkts
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-6 gap-2">
                  {over.balls.map((ball, ballIndex) => (
                    <div
                      key={ballIndex}
                      className={`aspect-square rounded-lg flex items-center justify-center text-white font-bold text-xs ${getBallColor(ball)}`}
                      title={`Ball ${ballIndex + 1}: ${getBallDisplay(ball)}`}
                    >
                      {getBallDisplay(ball)}
                    </div>
                  ))}
                </div>
                
                {over.totalExtras > 0 && (
                  <div className="mt-2 text-center">
                    <span className="text-white/60 text-xs">
                      {over.totalExtras} extra{over.totalExtras !== 1 ? 's' : ''}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default OverHistory; 