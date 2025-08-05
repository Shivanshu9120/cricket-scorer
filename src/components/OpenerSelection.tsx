import React, { useState } from 'react';
import { useScoreStore } from '../store/useScoreStore';
import { FiUser, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const OpenerSelection: React.FC = () => {
  const showOpenerSelection = useScoreStore(state => state.showOpenerSelection);
  const selectOpeners = useScoreStore(state => state.selectOpeners);
  const getBattingTeam = useScoreStore(state => state.getBattingTeam);

  const [selectedStriker, setSelectedStriker] = useState<string>('');
  const [selectedNonStriker, setSelectedNonStriker] = useState<string>('');

  if (!showOpenerSelection) return null;

  const availablePlayers = getBattingTeam();

  const handleConfirm = () => {
    if (!selectedStriker || !selectedNonStriker) {
      toast.error('Please select both openers');
      return;
    }

    if (selectedStriker === selectedNonStriker) {
      toast.error('Striker and non-striker must be different players');
      return;
    }

    const striker = availablePlayers.find(p => p.id === selectedStriker);
    const nonStriker = availablePlayers.find(p => p.id === selectedNonStriker);

    if (striker && nonStriker) {
      selectOpeners(striker, nonStriker);
      toast.success('Openers selected!');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 max-w-md w-full shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-white font-bold text-xl flex items-center">
            <FiUser className="mr-3 text-blue-400" />
            Select Opening Batsmen
          </h3>
          <button
            onClick={() => selectOpeners(availablePlayers[0], availablePlayers[1])}
            className="text-white/60 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg"
          >
            <FiX className="text-xl" />
          </button>
        </div>
        
        <div className="space-y-6">
          {/* Striker Selection */}
          <div>
            <label className="block text-white font-semibold mb-3 text-lg">Striker</label>
            <select
              value={selectedStriker}
              onChange={(e) => setSelectedStriker(e.target.value)}
              className="w-full p-4 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 backdrop-blur-sm text-lg appearance-none cursor-pointer"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23ffffff' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                backgroundPosition: 'right 0.5rem center',
                backgroundRepeat: 'no-repeat',
                backgroundSize: '1.5em 1.5em',
                paddingRight: '2.5rem'
              }}
            >
              <option value="">Select striker</option>
              {availablePlayers.map((player) => (
                <option key={player.id} value={player.id}>
                  {player.name}
                </option>
              ))}
            </select>
          </div>

          {/* Non-Striker Selection */}
          <div>
            <label className="block text-white font-semibold mb-3 text-lg">Non-Striker</label>
            <select
              value={selectedNonStriker}
              onChange={(e) => setSelectedNonStriker(e.target.value)}
              className="w-full p-4 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 backdrop-blur-sm text-lg appearance-none cursor-pointer"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23ffffff' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                backgroundPosition: 'right 0.5rem center',
                backgroundRepeat: 'no-repeat',
                backgroundSize: '1.5em 1.5em',
                paddingRight: '2.5rem'
              }}
            >
              <option value="">Select non-striker</option>
              {availablePlayers.map((player) => (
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
            disabled={!selectedStriker || !selectedNonStriker}
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-lg"
          >
            Confirm Selection
          </button>
          <button
            onClick={() => selectOpeners(availablePlayers[0], availablePlayers[1])}
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-lg"
          >
            Auto Select
          </button>
        </div>
      </div>
    </div>
  );
};

export default OpenerSelection; 