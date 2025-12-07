import React from 'react';
import { Syringe } from 'lucide-react';

export default function Immunizations() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Immunizations</h1>
        <p className="text-gray-600">Track vaccination records for all family members</p>
      </div>
      <div className="bg-white rounded-xl shadow-md p-12 text-center">
        <Syringe className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">Immunizations Page - Coming Soon</p>
      </div>
    </div>
  );
};
