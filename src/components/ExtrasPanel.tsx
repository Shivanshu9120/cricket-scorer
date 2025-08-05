import React, { useState } from 'react';
import { useScoreStore } from '../store/useScoreStore';
import type { ExtraType, DismissalType } from '../types/cricket';
import { FiPlus, FiAlertCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';

const ExtrasPanel: React.FC = () => {
  const addExtra = useScoreStore(state => state.addExtra);
  const striker = useScoreStore(state => state.striker);
  const nonStriker = useScoreStore(state => state.nonStriker);
  
  const [showExtrasModal, setShowExtrasModal] = useState(false);
  const [selectedExtra, setSelectedExtra] = useState<ExtraType>('Wide');
  const [extraRuns, setExtraRuns] = useState(0);
  const [showDismissal, setShowDismissal] = useState(false);
  const [dismissalType, setDismissalType] = useState<DismissalType>('Bowled');
  const [dismissedPlayer, setDismissedPlayer] = useState<string>('');

  const extraTypes: { type: ExtraType; label: string; description: string }[] = [
    { type: 'Wide', label: 'Wide', description: 'Ball bowled too wide' },
    { type: 'No-Ball', label: 'No-Ball', description: 'Illegal delivery' },
    { type: 'Bye', label: 'Bye', description: 'Runs without bat contact' },
    { type: 'Leg Bye', label: 'Leg Bye', description: 'Runs off body/leg' }
  ];

  const dismissalTypes: DismissalType[] = [
    'Bowled', 'Caught', 'LBW', 'Run Out', 'Stumped', 
    'Hit Wicket', 'Obstructing the Field', 'Handled the Ball', 
    'Timed Out', 'Retired Out'
  ];

  const handleExtra = () => {
    if (!striker || !nonStriker) return;

    let dismissal = undefined;
    if (showDismissal && dismissedPlayer) {
      const dismissed = dismissedPlayer === striker.id ? striker : nonStriker;
      dismissal = {
        type: dismissalType,
        dismissedPlayer: dismissed
      };
    }

    addExtra(selectedExtra, extraRuns, dismissal);
    
    const extraText = `${selectedExtra}${extraRuns > 0 ? ` + ${extraRuns} runs` : ''}`;
    if (dismissal) {
      toast.success(`${extraText} + Wicket! ${dismissal.dismissedPlayer.name} dismissed`);
    } else {
      toast.success(extraText);
    }
    
    setShowExtrasModal(false);
    setExtraRuns(0);
    setShowDismissal(false);
    setDismissedPlayer('');
  };

  return (
    <div className="space-y-6">
      {/* Extras Button */}
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
        <h3 className="text-white font-bold text-lg mb-4 flex items-center">
          <FiAlertCircle className="mr-2" />
          Extras
        </h3>
        
        <button
          onClick={() => setShowExtrasModal(true)}
          className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center"
        >
          <FiPlus className="mr-2" />
          Add Extras
        </button>
      </div>

      {/* Extras Modal */}
      {showExtrasModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 max-w-md w-full">
            <h3 className="text-white font-bold text-lg mb-4">Add Extras</h3>
            
            {/* Extra Type */}
            <div className="mb-4">
              <label className="block text-white font-semibold mb-2">Extra Type</label>
              <div className="grid grid-cols-2 gap-2">
                {extraTypes.map((extra) => (
                  <button
                    key={extra.type}
                    onClick={() => setSelectedExtra(extra.type)}
                    className={`p-3 rounded-lg font-medium transition-all duration-200 ${
                      selectedExtra === extra.type
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    <div className="text-sm font-bold">{extra.label}</div>
                    <div className="text-xs opacity-75">{extra.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Extra Runs */}
            <div className="mb-4">
              <label className="block text-white font-semibold mb-2">Additional Runs</label>
              <div className="grid grid-cols-4 gap-2">
                {[0, 1, 2, 3, 4, 5, 6].map((runs) => (
                  <button
                    key={runs}
                    onClick={() => setExtraRuns(runs)}
                    className={`p-3 rounded-lg font-medium transition-all duration-200 ${
                      extraRuns === runs
                        ? 'bg-green-600 text-white shadow-lg'
                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    {runs}
                  </button>
                ))}
              </div>
            </div>

            {/* Dismissal Option */}
            <div className="mb-6">
              <label className="flex items-center space-x-2 text-white font-semibold mb-2">
                <input
                  type="checkbox"
                  checked={showDismissal}
                  onChange={(e) => setShowDismissal(e.target.checked)}
                  className="rounded"
                />
                <span>Include dismissal</span>
              </label>
              
              {showDismissal && (
                <div className="space-y-3 mt-3">
                  <div>
                    <label className="block text-white font-semibold mb-2">Dismissal Type</label>
                    <select
                      value={dismissalType}
                      onChange={(e) => setDismissalType(e.target.value as DismissalType)}
                      className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {dismissalTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-white font-semibold mb-2">Dismissed Player</label>
                    <select
                      value={dismissedPlayer}
                      onChange={(e) => setDismissedPlayer(e.target.value)}
                      className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select player</option>
                      <option value={striker?.id}>{striker?.name} (Striker)</option>
                      <option value={nonStriker?.id}>{nonStriker?.name} (Non-Striker)</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={handleExtra}
                className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200"
              >
                Add Extra
              </button>
              <button
                onClick={() => setShowExtrasModal(false)}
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

export default ExtrasPanel; 