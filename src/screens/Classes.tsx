import React from 'react';
import Layout from '../components/Layout';
import { BookOpen, Users, Clock } from 'lucide-react';

const classes = [
  { id: 1, name: 'Mathematics 101', teacher: 'Sarah Connor', students: 28, time: '09:00 AM - 10:30 AM', room: 'Room 302' },
  { id: 2, name: 'Physics Advanced', teacher: 'Albert Einstein', students: 24, time: '11:00 AM - 12:30 PM', room: 'Lab 1' },
  { id: 3, name: 'World History', teacher: 'Indiana Jones', students: 32, time: '01:30 PM - 03:00 PM', room: 'Room 105' },
  { id: 4, name: 'English Literature', teacher: 'William Shakespeare', students: 30, time: '09:00 AM - 10:30 AM', room: 'Room 201' },
  { id: 5, name: 'Computer Science', teacher: 'Alan Turing', students: 25, time: '03:30 PM - 05:00 PM', room: 'Lab 3' },
];

export default function Classes() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Class & Subject Management</h2>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors">
            Create New Class
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((cls) => (
            <div key={cls.id} className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-5 border-b border-gray-100 bg-gray-50">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{cls.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">{cls.teacher}</p>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {cls.room}
                  </span>
                </div>
              </div>
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span>{cls.students} Students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>{cls.time}</span>
                  </div>
                </div>
                <div className="pt-4 flex gap-3">
                  <button className="flex-1 bg-white border border-gray-300 text-gray-700 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors">
                    View Roster
                  </button>
                  <button className="flex-1 bg-white border border-gray-300 text-gray-700 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors">
                    Edit Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
