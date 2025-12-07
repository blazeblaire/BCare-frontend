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
    <div className="home-area-container">
      
      {/* Introductory Statement */}
      <div className="welcome-box">
        <h2 className="welcome-title">Welcome back, {familyName}!</h2>
        <p className="welcome-text">
          Your centralized hub for preventative care and family health management. 
          Use the links below to stay on top of all your health records, appointments, and insurance details.
        </p>
      </div>

      {/* Navigation Links / Cards */}
      <div className="nav-grid">
        {navItems.map(item => (
          <div 
            key={item.id} 
            onClick={() => navigate(item.id)}
            className="nav-card"
          >
        
            <h4 className="nav-label">{item.label}</h4>
            <p className="nav-description">{item.description}</p>
          </div>
        ))}
      </div>
      
    </div>
  );
};

