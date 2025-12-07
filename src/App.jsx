import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Sidebar from './components/Layout/sidebar';
import Home from './pages/Home';
import FamilyProfile from './pages/FamilyProfile';
import Appointments from './pages/Appointment';
import Immunizations from './pages/immunization';
import Insurance from './pages/Insurance';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/family-profile" element={<FamilyProfile />} />
              <Route path="/appointments" element={<Appointments />} />
              <Route path="/immunizations" element={<Immunizations />} />
              <Route path="/insurance" element={<Insurance />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;