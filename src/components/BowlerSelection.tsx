import React, { useState } from 'react';
import { useScoreStore } from '../store/useScoreStore';
import { FiTarget, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const BowlerSelection: React.FC = () => {
  const showBowlerSelection = useScoreStore(state => state.showBowlerSelection);
  const selectBowler = useScoreStore(state => state.selectBowler);
  const getBowlingTeam = useScoreStore(state => state.getBowlingTeam);

  const [selectedBowler, setSelectedBowler] = useState<string>('');

  if (!showBowlerSelection) return null;

  const availableBowlers = getBowlingTeam(); // Remove role filter - allow any player

  const handleConfirm = () => {
    if (!selectedBowler) {
      toast.error('Please select a bowler');
      return;
    }

    const bowler = availableBowlers.find(p => p.id === selectedBowler);

    if (bowler) {
      selectBowler(bowler);
      toast.success(`${bowler.name} selected as bowler!`);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 max-w-md w-full shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-white font-bold text-xl flex items-center">
            <FiTarget className="mr-3 text-purple-400" />
            Select Bowler
          </h3>
          <button
            onClick={() => selectBowler(availableBowlers[0])}
            className="text-white/60 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg"
          >
            <FiX className="text-xl" />
          </button>
        </div>
        
        <div className="space-y-6">
          <div>
            <label className="block text-white font-semibold mb-3 text-lg">Bowler</label>
            <select
              value={selectedBowler}
              onChange={(e) => setSelectedBowler(e.target.value)}
              className="w-full p-4 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 backdrop-blur-sm text-lg appearance-none cursor-pointer"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23ffffff' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                backgroundPosition: 'right 0.5rem center',
                backgroundRepeat: 'no-repeat',
                backgroundSize: '1.5em 1.5em',
                paddingRight: '2.5rem'
              }}
            >
              <option value="">Select bowler</option>
              {availableBowlers.map((player) => (
                <option key={player.id} value={player.id}>
                  {player.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="mt-8 flex space-x-4">
          <button
            onClick={handleConfirm}
            disabled={!selectedBowler}
            className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-lg"
          >
            Confirm Selection
          </button>
          <button
            onClick={() => selectBowler(availableBowlers[0])}
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-lg"
          >
            Auto Select
          </button>
        </div>
      </div>
    </div>
  );
};

export default BowlerSelection; 