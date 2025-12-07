import React from 'react';
import { User } from 'lucide-react';

export default function MemberCard ({ member, onClick, isSelected }) {
  return (
    <div
      onClick={() => onClick(member)}
      className={`p-6 rounded-xl border-2 cursor-pointer transition ${
        isSelected
          ? 'border-indigo-600 bg-indigo-50 shadow-md'
          : 'border-gray-200 hover:border-indigo-300 bg-white'
      }`}
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center">
          <User className="w-8 h-8 text-indigo-600" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">{member.name}</h3>
          <p className="text-sm text-gray-600">{member.age} years old</p>
        </div>
      </div>
      
      <div className="space-y-2 text-sm">
        {member.blood_group && (
          <div className="flex justify-between">
            <span className="text-gray-600">Blood Group:</span>
            <span className="font-semibold text-gray-800">{member.blood_group}</span>
          </div>
        )}
        {member.date_of_birth && (
          <div className="flex justify-between">
            <span className="text-gray-600">DOB:</span>
            <span className="font-semibold text-gray-800">
              {new Date(member.date_of_birth).toLocaleDateString()}
            </span>
          </div>
        )}
        {member.primary_physician && (
          <div className="flex justify-between">
            <span className="text-gray-600">Physician:</span>
            <span className="font-semibold text-gray-800">{member.primary_physician}</span>
          </div>
        )}
      </div>
    </div>
  );
};

