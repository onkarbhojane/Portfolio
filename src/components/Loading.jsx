import React from 'react';

const Loading = () => {
  return (
    <div className="fixed inset-0 bg-gray-900 flex items-center justify-center z-50">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
          Onkar Bhojane
        </div>
        <p className="text-gray-400 mt-2">Loading Portfolio...</p>
      </div>
    </div>
  );
};

export default Loading;