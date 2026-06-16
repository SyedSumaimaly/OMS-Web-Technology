import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Dashboard from '../components/Dashboard';
import Employees from '../components/Employees';
import Tasks from '../components/Tasks';

export default function AdminTerminal({ tasks, employees, onRefresh }) {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    // 1. Flex layout ko mobile vertical (flex-col) aur desktop horizontal (md:flex-row) kia hai.
    // 2. Selection background color add kiya hai sleek styling k liye.
    <div className="flex flex-col md:flex-row min-h-screen bg-[#070A12] text-slate-100 font-sans antialiased selection:bg-indigo-500/30">
      
      {/* Dynamic Navigation Deck (Handles desktop left-bar & mobile bottom-bar internally) */}
      <Sidebar 
        role="admin" 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        userName="System Admin" 
      />
      
      {/* Main Content View Frame */}
      {/* pb-24 ensures content mobile bottom-bar k peeche na chupe */}
      <main className="flex-1 p-5 sm:p-8 max-w-6xl w-full mx-auto overflow-x-hidden pb-24 md:pb-8">
        
        {/* Dynamic Section Rendering with Smooth State Transition */}
        <div className="w-full space-y-6">
          {activeTab === 'dashboard' && (
            <Dashboard tasks={tasks} employees={employees} />
          )}
          
          {activeTab === 'employees' && (
            <Employees employees={employees} onRefresh={onRefresh} />
          )}
          
          {activeTab === 'tasks' && (
            <Tasks tasks={tasks} employees={employees} role="admin" onRefresh={onRefresh} />
          )}
        </div>

      </main>
    </div>
  );
}