import { Toaster } from 'react-hot-toast';
import { useScoreStore } from './store/useScoreStore';
import MatchSetup from './components/MatchSetup';
import MatchReady from './components/MatchReady';
import Scoreboard from './components/Scoreboard';
import TabView from './components/TabView';
import Controls from './components/Controls';
import ExtrasPanel from './components/ExtrasPanel';
import OverHistory from './components/OverHistory';
import PlayerSelection from './components/PlayerSelection';
import OpenerSelection from './components/OpenerSelection';
import BowlerSelection from './components/BowlerSelection';
import MatchSummary from './components/MatchSummary';
import { FiRotateCcw } from 'react-icons/fi';

function App() {
  const { 
    isMatchSetup, 
    isMatchComplete, 
    isMatchStarted,
    showOpenerSelection,
    showBowlerSelection,
    showPlayerSelection,
    resetMatch 
  } = useScoreStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1a1a1a',
            color: '#e5e5e5',
            border: '1px solid #00b4d8',
          },
        }}
      />
      
      {/* Modals */}
      {showOpenerSelection && <OpenerSelection />}
      {showBowlerSelection && <BowlerSelection />}
      {showPlayerSelection && <PlayerSelection />}
      {isMatchComplete && <MatchSummary />}
      
      {/* Main Content */}
      {!isMatchSetup ? (
        <MatchSetup />
      ) : !isMatchStarted ? (
        <MatchReady />
      ) : (
        <>
          {/* Scoreboard */}
          <Scoreboard />
          
          {/* Main Content */}
          <div className="max-w-7xl mx-auto px-4 py-6">
            {/* TabView with Live Scoring and Scorecard */}
            <TabView />
            
            {/* Controls and Extras */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <Controls />
              <ExtrasPanel />
            </div>
            
            {/* Over History */}
            <OverHistory />
            
            {/* Reset Button */}
            <div className="mt-8 text-center">
              <button
                onClick={resetMatch}
                className="bg-gray-800 hover:bg-gray-700 text-gray-200 font-bold py-3 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center mx-auto border border-gray-600 hover:border-gray-500"
              >
                <FiRotateCcw className="mr-2" />
                Reset Match
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
