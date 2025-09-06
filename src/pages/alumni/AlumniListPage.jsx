import React, { useState } from 'react';
import { UserPlusIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom'; // <-- Change 1: Naya Import
import AllAlumniView from './AllAlumniView';
import DistinguishedAlumniView from './DistinguishedAlumniView';

const AlumniListPage = () => {
  const [activeTab, setActiveTab] = useState('distinguished');

  const tabStyle = "px-6 py-2 rounded-md text-sm font-medium transition-colors";
  const activeTabStyle = "bg-teal-600 text-white";
  const inactiveTabStyle = "text-gray-600 hover:bg-gray-200";

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Alumni</h1>
          <p className="mt-1 text-gray-500">Manage distinguished and all registered alumni.</p>
        </div>
        {/* <-- Change 2: Button ko Link se wrap kiya gaya hai --> */}
        <Link to="/alumni/new">
          <button className="mt-4 sm:mt-0 flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700">
            <UserPlusIcon className="w-5 h-5" />
            <span>Add New</span>
          </button>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 p-1 bg-gray-100 rounded-lg mb-6 self-start">
        <button onClick={() => setActiveTab('distinguished')} className={`${tabStyle} ${activeTab === 'distinguished' ? activeTabStyle : inactiveTabStyle}`}>
          Distinguished Alumni
        </button>
        <button onClick={() => setActiveTab('all')} className={`${tabStyle} ${activeTab === 'all' ? activeTabStyle : inactiveTabStyle}`}>
          All Alumni
        </button>
      </div>

      {/* Content based on Active Tab */}
      <div>
        {activeTab === 'all' && <AllAlumniView />}
        {activeTab === 'distinguished' && <DistinguishedAlumniView />}
      </div>
    </div>
  );
};

export default AlumniListPage;