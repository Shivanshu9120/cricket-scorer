import React, { useState } from 'react';
import { useScoreStore } from '../store/useScoreStore';
import type { MatchType, Player } from '../types/cricket';
import { FiUsers, FiAward, FiSettings, FiPlay, FiEdit } from 'react-icons/fi';
import toast from 'react-hot-toast';

const MatchSetup: React.FC = () => {
  const setupMatch = useScoreStore(state => state.setupMatch);
  const [formData, setFormData] = useState({
    type: 'T20' as MatchType,
    team1: '',
    team2: '',
    tossWinner: '',
    battingFirst: '',
    customOvers: 20,
    teamSize: 11
  });

  const [showPlayerEdit, setShowPlayerEdit] = useState(false);
  const [team1Players, setTeam1Players] = useState<Player[]>([]);
  const [team2Players, setTeam2Players] = useState<Player[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.team1 || !formData.team2 || !formData.tossWinner || !formData.battingFirst) {
      toast.error('Please fill in all fields');
      return;
    }

    if (formData.type === 'Custom' && (!formData.customOvers || formData.customOvers < 1)) {
      toast.error('Please enter a valid number of overs for custom match');
      return;
    }

    if (formData.teamSize < 2 || formData.teamSize > 15) {
      toast.error('Team size must be between 2 and 15 players');
      return;
    }

    setupMatch({
      ...formData,
      team1Players: team1Players.length > 0 ? team1Players : undefined,
      team2Players: team2Players.length > 0 ? team2Players : undefined
    });
    toast.success('Match setup complete!');
  };

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const generateMockPlayers = (teamName: string, teamSize: number): Player[] => {
    const players: Player[] = [];
    const roles: ('Batsman' | 'Bowler' | 'All-Rounder')[] = [
      'Batsman', 'Batsman', 'Batsman', 'Batsman', 'Batsman', 
      'All-Rounder', 'All-Rounder', 'Bowler', 'Bowler', 'Bowler', 'Bowler'
    ];
    
    for (let i = 1; i <= teamSize; i++) {
      players.push({
        id: `${teamName}-${i}`,
        name: `${teamName} Player ${i}`,
        role: roles[i - 1] || 'Batsman',
        battingStats: {
          runs: 0,
          balls: 0,
          fours: 0,
          sixes: 0,
          strikeRate: 0,
          isOut: false
        },
        bowlingStats: {
          overs: 0,
          balls: 0,
          maidens: 0,
          runs: 0,
          wickets: 0,
          economy: 0
        }
      });
    }
    
    return players;
  };

  const handleTeamChange = (team: 'team1' | 'team2', value: string) => {
    handleInputChange(team, value);
    
    if (team === 'team1') {
      setTeam1Players(generateMockPlayers(value, formData.teamSize));
    } else {
      setTeam2Players(generateMockPlayers(value, formData.teamSize));
    }
  };

  const handleTeamSizeChange = (size: number) => {
    handleInputChange('teamSize', size);
    
    if (formData.team1) {
      setTeam1Players(generateMockPlayers(formData.team1, size));
    }
    if (formData.team2) {
      setTeam2Players(generateMockPlayers(formData.team2, size));
    }
  };

  const updatePlayerName = (team: 'team1' | 'team2', playerId: string, newName: string) => {
    if (team === 'team1') {
      setTeam1Players(prev => prev.map(p => p.id === playerId ? { ...p, name: newName } : p));
    } else {
      setTeam2Players(prev => prev.map(p => p.id === playerId ? { ...p, name: newName } : p));
    }
  };

  const updatePlayerRole = (team: 'team1' | 'team2', playerId: string, newRole: 'Batsman' | 'Bowler' | 'All-Rounder') => {
    if (team === 'team1') {
      setTeam1Players(prev => prev.map(p => p.id === playerId ? { ...p, role: newRole } : p));
    } else {
      setTeam2Players(prev => prev.map(p => p.id === playerId ? { ...p, role: newRole } : p));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <FiAward className="text-6xl text-yellow-400" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">Cricket Scorer</h1>
            <p className="text-gray-300 text-lg">Setup your match</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Match Type */}
            <div>
              <label className="block text-white font-semibold mb-2 flex items-center">
                <FiSettings className="mr-2" />
                Match Type
              </label>
              <div className="grid grid-cols-4 gap-3">
                {(['T20', 'ODI', 'Test', 'Custom'] as MatchType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => handleInputChange('type', type)}
                    className={`p-3 rounded-lg font-medium transition-all duration-200 ${
                      formData.type === type
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Team Size */}
            <div>
              <label className="block text-white font-semibold mb-2">
                Team Size
              </label>
              <select
                value={formData.teamSize}
                onChange={(e) => handleTeamSizeChange(parseInt(e.target.value))}
                className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none cursor-pointer"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23ffffff' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                  backgroundPosition: 'right 0.5rem center',
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: '1.5em 1.5em',
                  paddingRight: '2.5rem'
                }}
              >
                {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((size) => (
                  <option key={size} value={size}>
                    {size} Players
                  </option>
                ))}
              </select>
            </div>

            {/* Custom Overs */}
            {formData.type === 'Custom' && (
              <div>
                <label className="block text-white font-semibold mb-2">
                  Number of Overs
                </label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={formData.customOvers}
                  onChange={(e) => handleInputChange('customOvers', parseInt(e.target.value) || 20)}
                  className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter number of overs"
                />
              </div>
            )}

            {/* Team Names */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-semibold mb-2 flex items-center">
                  <FiUsers className="mr-2" />
                  Team 1
                </label>
                <input
                  type="text"
                  value={formData.team1}
                  onChange={(e) => handleTeamChange('team1', e.target.value)}
                  placeholder="Enter team 1 name"
                  className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2 flex items-center">
                  <FiUsers className="mr-2" />
                  Team 2
                </label>
                <input
                  type="text"
                  value={formData.team2}
                  onChange={(e) => handleTeamChange('team2', e.target.value)}
                  placeholder="Enter team 2 name"
                  className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Toss Result */}
            <div>
              <label className="block text-white font-semibold mb-2">
                Toss Winner
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleInputChange('tossWinner', formData.team1)}
                  className={`p-3 rounded-lg font-medium transition-all duration-200 ${
                    formData.tossWinner === formData.team1
                      ? 'bg-green-600 text-white shadow-lg'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }`}
                  disabled={!formData.team1}
                >
                  {formData.team1 || 'Team 1'}
                </button>
                <button
                  type="button"
                  onClick={() => handleInputChange('tossWinner', formData.team2)}
                  className={`p-3 rounded-lg font-medium transition-all duration-200 ${
                    formData.tossWinner === formData.team2
                      ? 'bg-green-600 text-white shadow-lg'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }`}
                  disabled={!formData.team2}
                >
                  {formData.team2 || 'Team 2'}
                </button>
              </div>
            </div>

            {/* Batting First */}
            {formData.tossWinner && (
              <div>
                <label className="block text-white font-semibold mb-2">
                  Batting First
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleInputChange('battingFirst', formData.team1)}
                    className={`p-3 rounded-lg font-medium transition-all duration-200 ${
                      formData.battingFirst === formData.team1
                        ? 'bg-orange-600 text-white shadow-lg'
                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                    disabled={!formData.team1}
                  >
                    {formData.team1 || 'Team 1'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleInputChange('battingFirst', formData.team2)}
                    className={`p-3 rounded-lg font-medium transition-all duration-200 ${
                      formData.battingFirst === formData.team2
                        ? 'bg-orange-600 text-white shadow-lg'
                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                    disabled={!formData.team2}
                  >
                    {formData.team2 || 'Team 2'}
                  </button>
                </div>
              </div>
            )}

            {/* Player Edit Button */}
            {(formData.team1 || formData.team2) && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setShowPlayerEdit(!showPlayerEdit)}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center mx-auto"
                >
                  <FiEdit className="mr-2" />
                  {showPlayerEdit ? 'Hide Player Names' : 'Edit Player Names'}
                </button>
              </div>
            )}

            {/* Player Names Editor */}
            {showPlayerEdit && (formData.team1 || formData.team2) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {formData.team1 && (
                  <div className="bg-white/5 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-3">{formData.team1} Players</h3>
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {team1Players.map((player) => (
                        <div key={player.id} className="space-y-2 p-2 bg-white/5 rounded">
                          <div className="flex items-center space-x-2">
                            <input
                              type="text"
                              value={player.name}
                              onChange={(e) => updatePlayerName('team1', player.id, e.target.value)}
                              className="flex-1 p-2 bg-white/10 border border-white/20 rounded text-white text-sm"
                              placeholder="Player name"
                            />
                            <select
                              value={player.role}
                              onChange={(e) => updatePlayerRole('team1', player.id, e.target.value as any)}
                              className="p-2 bg-white/10 border border-white/20 rounded text-white text-xs"
                            >
                              <option value="Batsman">Batsman</option>
                              <option value="Bowler">Bowler</option>
                              <option value="All-Rounder">All-Rounder</option>
                            </select>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {formData.team2 && (
                  <div className="bg-white/5 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-3">{formData.team2} Players</h3>
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {team2Players.map((player) => (
                        <div key={player.id} className="space-y-2 p-2 bg-white/5 rounded">
                          <div className="flex items-center space-x-2">
                            <input
                              type="text"
                              value={player.name}
                              onChange={(e) => updatePlayerName('team2', player.id, e.target.value)}
                              className="flex-1 p-2 bg-white/10 border border-white/20 rounded text-white text-sm"
                              placeholder="Player name"
                            />
                            <select
                              value={player.role}
                              onChange={(e) => updatePlayerRole('team2', player.id, e.target.value as any)}
                              className="p-2 bg-white/10 border border-white/20 rounded text-white text-xs"
                            >
                              <option value="Batsman">Batsman</option>
                              <option value="Bowler">Bowler</option>
                              <option value="All-Rounder">All-Rounder</option>
                            </select>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!formData.team1 || !formData.team2 || !formData.tossWinner || !formData.battingFirst}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              <FiPlay className="mr-2" />
              Setup Match
            </button>
          </form>

          {/* Info */}
          <div className="mt-8 p-4 bg-white/5 rounded-lg">
            <p className="text-gray-300 text-sm text-center">
              <strong>Note:</strong> You can customize player names and roles before starting the match. 
              The system will automatically handle player selection during the game.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchSetup; 