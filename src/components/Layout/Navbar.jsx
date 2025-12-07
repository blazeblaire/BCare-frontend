import React from 'react';
import { Heart, User, Calendar } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Heart className="w-8 h-8" />
            <h1 className="text-2xl font-bold">B-Care</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-indigo-700 px-4 py-2 rounded-lg">
              <Calendar className="w-5 h-5" />
              <span className="text-sm">{new Date().toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2 bg-indigo-700 px-4 py-2 rounded-lg cursor-pointer hover:bg-indigo-800 transition">
              <User className="w-5 h-5" />
              <span className="text-sm">User</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;