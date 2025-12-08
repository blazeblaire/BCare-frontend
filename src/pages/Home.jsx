import React from 'react';

const familyName = "the Blaire Family";

export default function HomeArea ({ navigate }) { // Assume a 'navigate' prop is passed to switch views/pages

  const navItems = [
    { id: 'profile', label: 'Family Profile', description: 'View and manage all family member records.' },
    { id: 'appointments', label: 'Appointments', description: 'See all upcoming and past health visits.' },
    { id: 'immunizations', label: 'Immunizations', description: 'Review vaccination history and log new shots.' },
    { id: 'insurance', label: 'Insurance Plan', description: 'Check policy details, co-pays, and deductible status.' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Introductory Statement */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Welcome back, {familyName}!</h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Your centralized hub for preventative care and family health management.
            Use the links below to stay on top of all your health records, appointments, and insurance details.
          </p>
        </div>

        {/* Navigation Links / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {navItems.map(item => (
            <div
              key={item.id}
              onClick={() => navigate(item.id)}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105 border border-gray-100"
            >

              <h4 className="text-xl font-semibold text-gray-800 mb-3">{item.label}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

