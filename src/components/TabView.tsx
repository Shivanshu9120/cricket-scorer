import React, { useState } from 'react';
import { FiActivity, FiList } from 'react-icons/fi';
import LiveScoring from './LiveScoring';
import Scorecard from './Scorecard';

const TabView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'live' | 'scorecard'>('live');

  return (
    <div className="mb-6">
      {/* Tab Navigation */}
      <div className="flex mb-4 bg-gray-900 rounded-lg p-1 backdrop-blur-sm border border-gray-800">
        <button
          onClick={() => setActiveTab('live')}
          className={`flex-1 flex items-center justify-center py-3 px-4 rounded-md font-semibold transition-all duration-200 ${
            activeTab === 'live'
              ? 'bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-lg'
              : 'text-gray-400 hover:text-white hover:bg-gray-800'
          }`}
        >
          <FiActivity className="mr-2" />
          Live Scoring
        </button>
        <button
          onClick={() => setActiveTab('scorecard')}
          className={`flex-1 flex items-center justify-center py-3 px-4 rounded-md font-semibold transition-all duration-200 ${
            activeTab === 'scorecard'
              ? 'bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-lg'
              : 'text-gray-400 hover:text-white hover:bg-gray-800'
          }`}
        >
          <FiList className="mr-2" />
          Scorecard
        </button>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'live' && <LiveScoring />}
        {activeTab === 'scorecard' && <Scorecard />}
      </div>
    </div>
  );
};

export default TabView; 