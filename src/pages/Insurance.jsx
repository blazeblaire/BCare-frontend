import React from 'react';
import { FileText } from 'lucide-react';

export default function Insurance () {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Insurance Plans</h1>
        <p className="text-gray-600">Manage family insurance information</p>
      </div>
      <div className="bg-white rounded-xl shadow-md p-12 text-center">
        <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">Insurance Plans Page - Coming Soon</p>
      </div>
    </div>
  );
};