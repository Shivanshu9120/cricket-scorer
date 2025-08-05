import React from 'react';
import { useScoreStore } from '../store/useScoreStore';
import { FiUser, FiTarget, FiX } from 'react-icons/fi';
import toast from 'react-hot-toast';

const PlayerSelection: React.FC = () => {
  const showPlayerSelection = useScoreStore(state => state.showPlayerSelection);
  const selectionType = useScoreStore(state => state.selectionType);
  const hidePlayerSelectionModal = useScoreStore(state => state.hidePlayerSelectionModal);
  const selectPlayer = useScoreStore(state => state.selectPlayer);
  const getAvailableBatsmen = useScoreStore(state => state.getAvailableBatsmen);
  const getAvailableBowlers = useScoreStore(state => state.getAvailableBowlers);

  if (!showPlayerSelection) return null;

  const availablePlayers = selectionType === 'batsman' ? getAvailableBatsmen() : getAvailableBowlers();
  const title = selectionType === 'batsman' ? 'Select Next Batsman' : 'Select Bowler';
  const icon = selectionType === 'batsman' ? FiUser : FiTarget;
  const iconColor = selectionType === 'batsman' ? 'text-green-400' : 'text-purple-400';

  const handlePlayerSelect = (player: any) => {
    selectPlayer(player);
    toast.success(`${player.name} selected as ${selectionType}`);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 max-w-md w-full shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-white font-bold text-xl flex items-center">
            {React.createElement(icon, { className: `mr-3 ${iconColor}` })}
            {title}
          </h3>
          <button
            onClick={hidePlayerSelectionModal}
            className="text-white/60 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg"
          >
            <FiX className="text-xl" />
          </button>
        </div>
        
        {availablePlayers.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-white/60 text-lg">No available players to select</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {availablePlayers.map((player) => (
              <button
                key={player.id}
                onClick={() => handlePlayerSelect(player)}
                className="w-full p-4 bg-white/10 hover:bg-white/20 rounded-lg text-left transition-all duration-200 border border-white/20 hover:border-white/40 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-semibold text-lg">{player.name}</div>
                  </div>
                  <div className="text-white/40 text-xs bg-white/10 px-2 py-1 rounded">
                    {selectionType === 'batsman' ? 'Batsman' : 'Bowler'}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
        
        <div className="mt-6 text-center">
          <button
            onClick={hidePlayerSelectionModal}
            className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerSelection; 