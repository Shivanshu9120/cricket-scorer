import React from 'react';
import { useScoreStore } from '../store/useScoreStore';
import { FiAward, FiUser, FiTarget, FiRotateCcw, FiHome, FiDownload } from 'react-icons/fi';
import { exportMatchSummaryToPDF, exportMatchSummaryAsHTML } from '../utils/pdfExport';
import toast from 'react-hot-toast';

const MatchSummary: React.FC = () => {
  const match = useScoreStore(state => state.match);
  const resetMatch = useScoreStore(state => state.resetMatch);

  if (!match || !match.matchSummary) return null;

  const { winner, margin, keyPerformances } = match.matchSummary;
  
  // Add null checks for innings data
  const firstInnings = match.innings[0];
  const secondInnings = match.innings[1];
  
  // If innings data is missing, show a simple completion screen
  if (!firstInnings || !secondInnings) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center p-4">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 p-8 max-w-2xl w-full text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Match Complete!</h1>
          <p className="text-gray-300 text-lg mb-8">
            The match has finished. You can start a new match.
          </p>
          <button
            onClick={resetMatch}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center mx-auto"
          >
            <FiHome className="mr-2" />
            Start New Match
          </button>
        </div>
      </div>
    );
  }

  const handleExportPDF = async () => {
    try {
      if (match.matchSummary) {
        await exportMatchSummaryToPDF(match, match.matchSummary);
        toast.success('PDF exported successfully!');
      }
    } catch (error) {
      toast.error('Failed to export PDF');
      console.error('PDF export error:', error);
    }
  };

  const handleExportHTML = () => {
    try {
      if (match.matchSummary) {
        const htmlContent = exportMatchSummaryAsHTML(match, match.matchSummary);
        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `cricket-match-summary-${match.team1}-vs-${match.team2}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast.success('HTML exported successfully!');
      }
    } catch (error) {
      toast.error('Failed to export HTML');
      console.error('HTML export error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <FiAward className="text-6xl text-yellow-400" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">Match Complete!</h1>
            <div className="text-2xl font-bold text-green-400 mb-2">
              {winner === 'Tie' ? 'Match Tied!' : `${winner} Wins!`}
            </div>
            {winner !== 'Tie' && (
              <div className="text-lg text-white/70 mb-4">
                {margin}
              </div>
            )}
          </div>

          {/* Match Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* First Innings */}
            <div className="bg-white/5 rounded-lg p-6">
              <h3 className="text-white font-bold text-lg mb-4">First Innings</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-white/70">Team:</span>
                  <span className="text-white font-semibold">{firstInnings.battingTeam}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Score:</span>
                  <span className="text-white font-semibold">
                    {firstInnings.totalRuns}/{firstInnings.totalWickets}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Overs:</span>
                  <span className="text-white font-semibold">{firstInnings.overs.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Extras:</span>
                  <span className="text-white font-semibold">
                    {firstInnings.totalExtras.wides + firstInnings.totalExtras.noBalls + 
                     firstInnings.totalExtras.byes + firstInnings.totalExtras.legByes}
                  </span>
                </div>
              </div>
            </div>

            {/* Second Innings */}
            <div className="bg-white/5 rounded-lg p-6">
              <h3 className="text-white font-bold text-lg mb-4">Second Innings</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-white/70">Team:</span>
                  <span className="text-white font-semibold">{secondInnings.battingTeam}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Score:</span>
                  <span className="text-white font-semibold">
                    {secondInnings.totalRuns}/{secondInnings.totalWickets}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Overs:</span>
                  <span className="text-white font-semibold">{secondInnings.overs.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Extras:</span>
                  <span className="text-white font-semibold">
                    {secondInnings.totalExtras.wides + secondInnings.totalExtras.noBalls + 
                     secondInnings.totalExtras.byes + secondInnings.totalExtras.legByes}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Key Performances */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Top Batsman */}
            <div className="bg-white/5 rounded-lg p-6">
              <h3 className="text-white font-bold text-lg mb-4 flex items-center">
                <FiUser className="mr-2 text-green-400" />
                Top Batsman
              </h3>
              <div className="space-y-2">
                <div className="text-white font-semibold text-lg">
                  {keyPerformances.topBatsman.name}
                </div>
                <div className="text-white/70 text-sm">
                  {keyPerformances.topBatsman.role}
                </div>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-white/60">Runs:</span>
                    <span className="text-white">{keyPerformances.topBatsman.battingStats.runs}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Balls:</span>
                    <span className="text-white">{keyPerformances.topBatsman.battingStats.balls}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Strike Rate:</span>
                    <span className="text-white">{keyPerformances.topBatsman.battingStats.strikeRate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">4s/6s:</span>
                    <span className="text-white">
                      {keyPerformances.topBatsman.battingStats.fours}/{keyPerformances.topBatsman.battingStats.sixes}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Bowler */}
            <div className="bg-white/5 rounded-lg p-6">
              <h3 className="text-white font-bold text-lg mb-4 flex items-center">
                <FiTarget className="mr-2 text-red-400" />
                Top Bowler
              </h3>
              <div className="space-y-2">
                <div className="text-white font-semibold text-lg">
                  {keyPerformances.topBowler.name}
                </div>
                <div className="text-white/70 text-sm">
                  {keyPerformances.topBowler.role}
                </div>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-white/60">Wickets:</span>
                    <span className="text-white">{keyPerformances.topBowler.bowlingStats.wickets}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Overs:</span>
                    <span className="text-white">
                      {keyPerformances.topBowler.bowlingStats.overs}.{keyPerformances.topBowler.bowlingStats.balls}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Runs:</span>
                    <span className="text-white">{keyPerformances.topBowler.bowlingStats.runs}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Economy:</span>
                    <span className="text-white">{keyPerformances.topBowler.bowlingStats.economy}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={resetMatch}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center"
            >
              <FiHome className="mr-2" />
              New Match
            </button>
            
            <button
              onClick={handleExportPDF}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center"
            >
              <FiDownload className="mr-2" />
              Export PDF
            </button>
            
            <button
              onClick={handleExportHTML}
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center"
            >
              <FiDownload className="mr-2" />
              Export HTML
            </button>
            
            <button
              onClick={() => window.print()}
              className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center"
            >
              <FiRotateCcw className="mr-2" />
              Print Summary
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchSummary; 