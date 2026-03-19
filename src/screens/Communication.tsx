import React from 'react';
import Layout from '../components/Layout';
import { Send, Paperclip, Image as ImageIcon, Smile } from 'lucide-react';

const messages = [
  { id: 1, sender: 'Principal Office', time: '10:30 AM', text: 'Reminder: Staff meeting at 3 PM today in the main hall.', isMe: false },
  { id: 2, sender: 'You', time: '10:35 AM', text: 'Noted. I will be there.', isMe: true },
  { id: 3, sender: 'Sarah Connor (Math Dept)', time: '11:15 AM', text: 'Has anyone seen the new curriculum guidelines for grade 10?', isMe: false },
  { id: 4, sender: 'You', time: '11:20 AM', text: 'Yes, I have a copy. I can share it with you after lunch.', isMe: true },
];

export default function Communication() {
  return (
    <Layout>
      <div className="bg-white shadow rounded-lg h-[calc(100vh-8rem)] flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-1/3 border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200 bg-gray-50">
            <h3 className="text-lg font-semibold text-gray-900">Conversations</h3>
            <div className="mt-4">
              <input
                type="text"
                placeholder="Search messages..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            <div className="p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer bg-blue-50">
              <div className="flex justify-between items-start">
                <h4 className="text-sm font-semibold text-gray-900">Staff Announcements</h4>
                <span className="text-xs text-gray-500">10:30 AM</span>
              </div>
              <p className="text-sm text-gray-600 truncate mt-1">Reminder: Staff meeting at 3 PM...</p>
            </div>
            <div className="p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
              <div className="flex justify-between items-start">
                <h4 className="text-sm font-semibold text-gray-900">Math Department</h4>
                <span className="text-xs text-gray-500">Yesterday</span>
              </div>
              <p className="text-sm text-gray-600 truncate mt-1">Sarah: Has anyone seen the new...</p>
            </div>
            <div className="p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
              <div className="flex justify-between items-start">
                <h4 className="text-sm font-semibold text-gray-900">Parent: John Doe</h4>
                <span className="text-xs text-gray-500">Mon</span>
              </div>
              <p className="text-sm text-gray-600 truncate mt-1">Thank you for the update on Alice's...</p>
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          <div className="p-4 border-b border-gray-200 bg-white flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Staff Announcements</h3>
              <p className="text-sm text-gray-500">42 members</p>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] rounded-lg p-3 ${
                  msg.isMe ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white border border-gray-200 text-gray-900 rounded-bl-none'
                }`}>
                  {!msg.isMe && <p className="text-xs font-semibold mb-1 text-blue-600">{msg.sender}</p>}
                  <p className="text-sm">{msg.text}</p>
                  <p className={`text-xs mt-1 text-right ${msg.isMe ? 'text-blue-200' : 'text-gray-400'}`}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex items-center gap-2">
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                <Paperclip className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                <ImageIcon className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                <Smile className="w-5 h-5" />
              </button>
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              />
              <button className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
