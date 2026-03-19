import React from 'react';
import Layout from '../components/Layout';
import { Search, Plus, Filter, Mail, Phone } from 'lucide-react';

const teachers = [
  { id: 'TCH001', name: 'Sarah Connor', subject: 'Mathematics', department: 'Science', status: 'Active' },
  { id: 'TCH002', name: 'Michael Scott', subject: 'English', department: 'Arts', status: 'Active' },
  { id: 'TCH003', name: 'Jim Halpert', subject: 'Physical Education', department: 'Sports', status: 'On Leave' },
  { id: 'TCH004', name: 'Pam Beesly', subject: 'Art', department: 'Arts', status: 'Active' },
  { id: 'TCH005', name: 'Dwight Schrute', subject: 'Agriculture', department: 'Science', status: 'Active' },
];

export default function Teachers() {
  return (
    <Layout>
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
          <h2 className="text-xl font-semibold text-gray-800">Teacher Management</h2>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Search teachers..."
              />
            </div>
            <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <Plus className="h-4 w-4 mr-2" />
              Add Teacher
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {teachers.map((teacher) => (
            <div key={teacher.id} className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <img className="h-12 w-12 rounded-full" src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${teacher.name}`} alt="" />
                  <span className={`px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    teacher.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {teacher.status}
                  </span>
                </div>
                <h3 className="text-lg font-medium text-gray-900 truncate">{teacher.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{teacher.subject} • {teacher.department}</p>
                
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    <span className="truncate">{teacher.name.split(' ')[0].toLowerCase()}@school.edu</span>
                  </div>
                </div>
                
                <div className="mt-4 flex gap-2">
                  <button className="flex-1 bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors">
                    View Profile
                  </button>
                  <button className="flex-1 bg-blue-50 text-blue-700 border border-blue-100 px-3 py-1.5 rounded-md text-sm font-medium hover:bg-blue-100 transition-colors">
                    Message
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
