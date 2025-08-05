import React from 'react';
import { useScoreStore } from '../store/useScoreStore';
import { FiTarget, FiTrendingUp, FiClock, FiUsers } from 'react-icons/fi';
import { getMaxOvers } from '../utils/cricketLogic';

const Scoreboard: React.FC = () => {
  const match = useScoreStore(state => state.match);
  const currentInnings = useScoreStore(state => state.currentInnings);
  const totalRuns = useScoreStore(state => state.totalRuns);
  const totalWickets = useScoreStore(state => state.totalWickets);
  const getCurrentOverDisplay = useScoreStore(state => state.getCurrentOverDisplay);
  const getCurrentRunRate = useScoreStore(state => state.getCurrentRunRate);
  const getRequiredRunRate = useScoreStore(state => state.getRequiredRunRate);
  const getCurrentInnings = useScoreStore(state => state.getCurrentInnings);

  if (!match) return null;

  const currentInningsData = getCurrentInnings();
  const currentRunRate = getCurrentRunRate();
  const requiredRunRate = getRequiredRunRate();
  const overDisplay = getCurrentOverDisplay();
  const maxOvers = getMaxOvers(match.type, match.customOvers);

  return (
    <div className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-gray-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-2 py-0.5 md:px-4 md:py-1">
        {/* Ultra-Compact Multi-Row Layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0.5 md:gap-1">
          {/* Row 1: Teams and Match Info */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center space-x-1 md:space-x-2">
              <FiUsers className="text-gray-400 text-xs" />
              <span className="text-gray-300 text-xs truncate">
                {match.team1} vs {match.team2}
              </span>
            </div>
          </div>
          
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center justify-center space-x-1 md:space-x-2">
              <FiClock className="text-gray-400 text-xs" />
              <span className="text-gray-300 text-xs">
                Innings {currentInnings}/2
              </span>
              {currentInnings === 2 && currentInningsData?.target && (
                <span className="text-gray-500 text-xs">•</span>
              )}
              {currentInnings === 2 && currentInningsData?.target && (
                <span className="text-gray-300 text-xs">
                  Target: {currentInningsData.target}
                </span>
              )}
            </div>
          </div>

          {/* Row 2: Score and Overs */}
          <div className="col-span-2 md:col-span-1">
            <div className="text-center">
              <div className="text-sm md:text-xl lg:text-2xl font-bold text-white leading-tight">
                {totalRuns}/{totalWickets}
              </div>
              <div className="text-xs text-gray-400">
                in {overDisplay} overs
              </div>
            </div>
          </div>

          {/* Row 3: Run Rates */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex flex-col justify-center space-y-0.5">
              <div className="flex items-center justify-center space-x-1">
                <FiTrendingUp className="text-teal-400 text-xs" />
                <span className="text-gray-400 text-xs">CRR:</span>
                <span className="text-white font-semibold text-xs">
                  {currentRunRate.toFixed(1)}
                </span>
              </div>
              {currentInnings === 2 && requiredRunRate > 0 && (
                <div className="flex items-center justify-center space-x-1">
                  <FiTarget className="text-teal-400 text-xs" />
                  <span className="text-gray-400 text-xs">RRR:</span>
                  <span className="text-white font-semibold text-xs">
                    {requiredRunRate.toFixed(1)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Progress Bar for Overs - Ultra Compact */}
        <div className="mt-0.5 md:mt-1">
          <div className="flex justify-between text-xs text-gray-500 mb-0.5">
            <span>Overs</span>
            <span>{overDisplay} / {maxOvers > 0 ? maxOvers : '∞'}</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-0.5">
            <div 
              className="bg-gradient-to-r from-teal-500 to-teal-400 h-0.5 rounded-full transition-all duration-300"
              style={{ 
                width: `${Math.min((currentInningsData?.overs.length || 0) / (maxOvers > 0 ? maxOvers : 100) * 100, 100)}%` 
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scoreboard; 