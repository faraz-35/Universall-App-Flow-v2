
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 p-3 shadow-sm flex items-center justify-between z-20">
      <div className="flex items-center space-x-4">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
          L
        </div>
        <div>
          <h1 className="text-lg font-semibold text-gray-800">My SaaS Platform</h1>
          <p className="text-sm text-gray-500">Module: User Onboarding</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <button className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">Share</button>
        <button className="px-3 py-1.5 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">Export</button>
      </div>
    </header>
  );
};

export default Header;
