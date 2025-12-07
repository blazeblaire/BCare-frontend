import React from 'react';
import { Users } from 'lucide-react';

export default function FamilyProfile () {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Family Profile</h1>
        <p className="text-gray-600">View and manage all family members</p>
      </div>
      <div className="bg-white rounded-xl shadow-md p-12 text-center">
        <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
      </div>
    </div>
  );
};

