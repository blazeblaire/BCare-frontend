import React, { useState, useEffect } from 'react';
import { Calendar, Plus, Clock, MapPin } from 'lucide-react';
import { appointmentsAPI, membersAPI } from '../services/api';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [appointmentsRes, membersRes] = await Promise.all([
        appointmentsAPI.getAll(),
        membersAPI.getAll()
      ]);
      setAppointments(appointmentsRes.data);
      setMembers(membersRes.data);
    } catch (error) {
      console.error('Error loading appointments:', error);
      setAppointments([]);
      setMembers([]);
    } finally {
      setLoading(false);
    }
  };

  const getMemberName = (memberId) => {
    const member = members.find(m => m.id === memberId);
    return member ? member.name : 'Unknown';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'upcoming': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Appointments</h1>
        <p className="text-gray-600">Manage and track all family appointments</p>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">Upcoming Appointments</h2>
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-indigo-700 transition">
            <Plus className="w-5 h-5" />
            Add Appointment
          </button>
        </div>

        {appointments.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg mb-4">No appointments scheduled</p>
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition">
              Schedule Your First Appointment
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {appointments.map((appointment) => (
              <div
                key={appointment.id}
                className="border-2 border-gray-200 rounded-lg p-6 hover:border-indigo-300 transition"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl font-bold text-gray-800">{appointment.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                        {appointment.status}
                      </span>
                    </div>

                    <div className="space-y-2 text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(appointment.appointment_date).toLocaleDateString()}</span>
                        <Clock className="w-4 h-4 ml-4" />
                        <span>{new Date(appointment.appointment_date).toLocaleTimeString()}</span>
                      </div>

                      {appointment.doctor && (
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">Doctor:</span>
                          <span>{appointment.doctor}</span>
                        </div>
                      )}

                      {appointment.location && (
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{appointment.location}</span>
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        <span className="font-semibold">For:</span>
                        <span>{getMemberName(appointment.member_id)}</span>
                      </div>

                      {appointment.notes && (
                        <p className="text-sm mt-2 p-3 bg-gray-50 rounded">{appointment.notes}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Appointments;