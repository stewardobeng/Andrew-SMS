import React from 'react';
import Layout from '../components/Layout';
import { Users, GraduationCap, BookOpen, DollarSign } from 'lucide-react';

const stats = [
  { name: 'Total Students', stat: '71,897', icon: Users, change: '12%', changeType: 'increase' },
  { name: 'Total Teachers', stat: '58.16%', icon: GraduationCap, change: '2.02%', changeType: 'increase' },
  { name: 'Total Classes', stat: '24.57%', icon: BookOpen, change: '4.05%', changeType: 'decrease' },
  { name: 'Revenue', stat: '$2.4M', icon: DollarSign, change: '10%', changeType: 'increase' },
];

export default function Dashboard() {
  return (
    <Layout>
      <div className="space-y-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Overview</h3>
        <dl className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.name}
              className="relative bg-white pt-5 px-4 pb-12 sm:pt-6 sm:px-6 shadow rounded-lg overflow-hidden"
            >
              <dt>
                <div className="absolute bg-blue-500 rounded-md p-3">
                  <item.icon className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                <p className="ml-16 text-sm font-medium text-gray-500 truncate">{item.name}</p>
              </dt>
              <dd className="ml-16 pb-6 flex items-baseline sm:pb-7">
                <p className="text-2xl font-semibold text-gray-900">{item.stat}</p>
                <p
                  className={`ml-2 flex items-baseline text-sm font-semibold ${
                    item.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {item.changeType === 'increase' ? '+' : '-'}
                  {item.change}
                </p>
              </dd>
            </div>
          ))}
        </dl>

        {/* Placeholder for charts or recent activity */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
            <ul className="divide-y divide-gray-200">
              {[1, 2, 3, 4, 5].map((i) => (
                <li key={i} className="py-4 flex">
                  <img className="h-10 w-10 rounded-full" src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="" />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">New student enrolled</p>
                    <p className="text-sm text-gray-500">2 hours ago</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Upcoming Events</h3>
            <ul className="divide-y divide-gray-200">
              {[1, 2, 3].map((i) => (
                <li key={i} className="py-4">
                  <div className="flex space-x-3">
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium">Parent-Teacher Meeting</h3>
                        <p className="text-sm text-gray-500">1h</p>
                      </div>
                      <p className="text-sm text-gray-500">
                        Discuss student progress and upcoming exams.
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
}
