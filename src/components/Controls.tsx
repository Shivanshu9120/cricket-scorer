import React, { useState } from 'react';
import { useScoreStore } from '../store/useScoreStore';
import type { DismissalType } from '../types/cricket';
import { 
  FiRotateCcw, 
  FiArrowRight, 
  FiX, 
  FiZap,
  FiTarget
} from 'react-icons/fi';
import toast from 'react-hot-toast';

const Controls: React.FC = () => {
  const addRun = useScoreStore(state => state.addRun);
  const addWicket = useScoreStore(state => state.addWicket);
  const rotateStrike = useScoreStore(state => state.rotateStrike);
  const undoLastBall = useScoreStore(state => state.undoLastBall);
  const nextOver = useScoreStore(state => state.nextOver);
  const striker = useScoreStore(state => state.striker);
  const nonStriker = useScoreStore(state => state.nonStriker);
  const currentOverBalls = useScoreStore(state => state.currentOverBalls);

  const [showWicketModal, setShowWicketModal] = useState(false);
  const [selectedDismissal, setSelectedDismissal] = useState<DismissalType>('Bowled');
  const [dismissedPlayer, setDismissedPlayer] = useState<string>('');

  const runButtons = [0, 1, 2, 3, 4, 5, 6];
  const dismissalTypes: DismissalType[] = [
    'Bowled', 'Caught', 'LBW', 'Run Out', 'Stumped', 
    'Hit Wicket', 'Obstructing the Field', 'Handled the Ball', 
    'Timed Out', 'Retired Out'
  ];

  const handleRun = (runs: number) => {
    addRun(runs);
    toast.success(`${runs} run${runs !== 1 ? 's' : ''} scored!`);
  };

  const handleWicket = () => {
    if (!striker || !nonStriker) return;
    
    // For simplicity, assume striker is dismissed
    const dismissed = dismissedPlayer === striker.id ? striker : nonStriker;
    addWicket(selectedDismissal, dismissed);
    toast.success(`Wicket! ${dismissed.name} dismissed - ${selectedDismissal}`);
    setShowWicketModal(false);
    setDismissedPlayer('');
  };

  const handleRotateStrike = () => {
    rotateStrike();
    toast.success('Strike rotated!');
  };

  const handleUndo = () => {
    if (currentOverBalls.length === 0) {
      toast.error('No balls to undo');
      return;
    }
    undoLastBall();
    toast.success('Last ball undone');
  };

  const handleNextOver = () => {
    nextOver();
    toast.success('Over completed!');
  };

  return (
    <div className="space-y-6">
      {/* Main Scoring Controls */}
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
        <h3 className="text-white font-bold text-lg mb-4 flex items-center">
          <FiTarget className="mr-2" />
          Scoring Controls
        </h3>
        
        {/* Run Buttons */}
        <div className="grid grid-cols-4 md:grid-cols-7 gap-3 mb-6">
          {runButtons.map((runs) => (
            <button
              key={runs}
              onClick={() => handleRun(runs)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-2 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              {runs}
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button
            onClick={() => setShowWicketModal(true)}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center"
          >
            <FiX className="mr-2" />
            Wicket
          </button>
          
          <button
            onClick={handleRotateStrike}
            className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center"
          >
            <FiZap className="mr-2" />
            Rotate Strike
          </button>
          
          <button
            onClick={handleUndo}
            className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center"
          >
            <FiRotateCcw className="mr-2" />
            Undo
          </button>
          
          <button
            onClick={handleNextOver}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center"
          >
            <FiArrowRight className="mr-2" />
            Next Over
          </button>
        </div>
      </div>

      {/* Wicket Modal */}
      {showWicketModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 max-w-md w-full">
            <h3 className="text-white font-bold text-lg mb-4">Dismissal Details</h3>
            
            {/* Dismissal Type */}
            <div className="mb-4">
              <label className="block text-white font-semibold mb-2">Dismissal Type</label>
              <select
                value={selectedDismissal}
                onChange={(e) => setSelectedDismissal(e.target.value as DismissalType)}
                className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 backdrop-blur-sm appearance-none cursor-pointer"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23ffffff' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                  backgroundPosition: 'right 0.5rem center',
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: '1.5em 1.5em',
                  paddingRight: '2.5rem'
                }}
              >
                {dismissalTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Dismissed Player */}
            <div className="mb-6">
              <label className="block text-white font-semibold mb-2">Dismissed Player</label>
              <select
                value={dismissedPlayer}
                onChange={(e) => setDismissedPlayer(e.target.value)}
                className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 backdrop-blur-sm appearance-none cursor-pointer"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23ffffff' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                  backgroundPosition: 'right 0.5rem center',
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: '1.5em 1.5em',
                  paddingRight: '2.5rem'
                }}
              >
                <option value="">Select player</option>
                <option value={striker?.id}>{striker?.name} (Striker)</option>
                <option value={nonStriker?.id}>{nonStriker?.name} (Non-Striker)</option>
              </select>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={handleWicket}
                disabled={!dismissedPlayer}
                className="flex-1 bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-200"
              >
                Confirm Wicket
              </button>
              <button
                onClick={() => setShowWicketModal(false)}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Controls; 