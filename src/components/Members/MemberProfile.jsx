import React, { useState, useEffect } from 'react';
import { Activity, Calendar, Plus, Trash2, Syringe } from 'lucide-react';
import { recordsAPI, appointmentsAPI, immunizationsAPI } from '../../services/api';

export default function MemberProfile ({ member, onUpdate }) {
  const [activeTab, setActiveTab] = useState('records');
  const [records, setRecords] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [immunizations, setImmunizations] = useState([]);

  useEffect(() => {
    if (member) {
      loadData();
    }
  }, [member]);

  const loadData = async () => {
    try {
      const [recordsRes, appointmentsRes, immunizationsRes] = await Promise.all([
        recordsAPI.getByMember(member.id),
        appointmentsAPI.getByMember(member.id),
        immunizationsAPI.getByMember(member.id)
      ]);
      setRecords(recordsRes.data);
      setAppointments(appointmentsRes.data);
      setImmunizations(immunizationsRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
      // Demo data
      setRecords([
        {
          id: 1,
          record_type: 'checkup',
          description: 'Annual Physical',
          date: '2024-11-15',
          notes: 'All vitals normal'
        }
      ]);
      setAppointments([]);
      setImmunizations([]);
    }
  };

  const TabButton = ({ id, label, icon: Icon }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-2 px-6 py-3 font-medium transition border-b-2 ${
        activeTab === id
          ? 'border-indigo-600 text-indigo-600'
          : 'border-transparent text-gray-600 hover:text-gray-800'
      }`}
    >
      <Icon className="w-5 h-5" />
      {label}
    </button>
  );

  const deleteRecord = async (recordId) => {
    try {
      await recordsAPI.delete(recordId);
      setRecords(records.filter(r => r.id !== recordId));
    } catch (error) {
      console.error('Error deleting record:', error);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      {/* Profile Header */}
      <div className="bg-linear-to-r from-indigo-500 to-purple-600 p-8 text-white">
        <h2 className="text-3xl font-bold mb-2">{member.name}</h2>
        <div className="flex gap-6 text-sm">
          <div>
            <span className="opacity-90">Age:</span> <span className="font-semibold">{member.age}</span>
          </div>
          {member.blood_group && (
            <div>
              <span className="opacity-90">Blood Group:</span> <span className="font-semibold">{member.blood_group}</span>
            </div>
          )}
          {member.date_of_birth && (
            <div>
              <span className="opacity-90">DOB:</span> <span className="font-semibold">{new Date(member.date_of_birth).toLocaleDateString()}</span>
            </div>
          )}
        </div>
        {member.primary_physician && (
          <p className="mt-3 text-sm opacity-90">Primary Physician: {member.primary_physician}</p>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b">
        <TabButton id="records" label="Reports" icon={Activity} />
        <TabButton id="appointments" label="Appointments" icon={Calendar} />
        <TabButton id="immunizations" label="Immunizations" icon={Syringe} />
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'records' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Health Records</h3>
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700 transition">
                <Plus className="w-4 h-4" />
                Add Record
              </button>
            </div>

            <div className="space-y-4">
              {records.map((record) => (
                <div key={record.id} className="border-2 border-gray-200 rounded-lg p-4 hover:border-indigo-300 transition">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-lg font-bold text-gray-800">{record.description}</h4>
                        <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-xs font-medium">
                          {record.record_type}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-2">{record.notes}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="w-4 h-4" />
                        {new Date(record.date).toLocaleDateString()}
                      </div>
                    </div>
                    <button
                      onClick={() => deleteRecord(record.id)}
                      className="text-red-500 hover:text-red-700 ml-4"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
              {records.length === 0 && (
                <p className="text-center text-gray-500 py-8">No records yet</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'appointments' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Upcoming Appointments</h3>
              <button className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 transition">
                <Plus className="w-4 h-4" />
                Add Appointment
              </button>
            </div>

            <div className="space-y-4">
              {appointments.length === 0 && (
                <p className="text-center text-gray-500 py-8">No appointments scheduled</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'immunizations' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-800">Immunization Records</h3>
              <button className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-purple-700 transition">
                <Plus className="w-4 h-4" />
                Add Record
              </button>
            </div>

            <div className="space-y-4">
              {immunizations.length === 0 && (
                <p className="text-center text-gray-500 py-8">No immunization records</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

