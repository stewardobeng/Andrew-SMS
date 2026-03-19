import React from 'react';
import Layout from '../components/Layout';
import { FileText, Download, Printer } from 'lucide-react';

const grades = [
  { subject: 'Mathematics', grade: 'A', score: 95 },
  { subject: 'Science', grade: 'B+', score: 88 },
  { subject: 'English', grade: 'A-', score: 92 },
  { subject: 'History', grade: 'B', score: 85 },
  { subject: 'Physical Education', grade: 'A', score: 98 },
];

export default function Grading() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Grading & Report Cards</h2>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-md font-medium hover:bg-gray-50 transition-colors">
              <Printer className="w-4 h-4" />
              Print
            </button>
            <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors">
              <Download className="w-4 h-4" />
              Download PDF
            </button>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200 bg-gray-50">
            <div className="flex items-center gap-4">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alice" alt="Student" className="w-16 h-16 rounded-full border-2 border-white shadow-sm" />
              <div>
                <h3 className="text-xl font-bold text-gray-900">Alice Smith</h3>
                <p className="text-sm text-gray-500">Grade 10 • Section A • Student ID: STU001</p>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Term 1 Performance</h4>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                    <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
                    <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {grades.map((item) => (
                    <tr key={item.subject}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.subject}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">{item.score}%</td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          item.grade.startsWith('A') ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                          {item.grade}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="mt-8 bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h4 className="text-sm font-semibold text-gray-800 mb-2">Teacher's Comments</h4>
              <p className="text-sm text-gray-600 italic">
                "Alice has shown exceptional dedication to her studies this term. She participates actively in class discussions and consistently produces high-quality work. Keep up the excellent effort!"
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
