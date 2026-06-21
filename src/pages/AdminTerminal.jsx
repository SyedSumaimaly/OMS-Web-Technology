import React, { useState } from 'react';
import { getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth'; // signOut import kiya
import Sidebar from '../components/Sidebar';
import Dashboard from '../components/Dashboard';
import Employees from '../components/Employees';
import Tasks from '../components/Tasks';
import AttendanceReport from '../components/AttendanceReport';
import AssetsAdmin from '../components/Assets';
import AdminAnnouncements from '../components/AdminAnnouncements';
import Chat from '../components/Chat';

export default function AdminTerminal({ tasks, employees, onRefresh }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const auth = getAuth();

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setIsLoggedIn(true);
    } catch (error) {
      alert("Unauthorized: Invalid Admin Credentials");
    }
  };

  // Logout Functionality
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsLoggedIn(false);
      setActiveTab('dashboard'); 
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#070A12] flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-[#141B2D] border border-slate-800 rounded-2xl p-8 shadow-2xl">
          <h2 className="text-xl font-bold text-white mb-6 text-center">ADMIN ACCESS</h2>
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <input
              type="email" placeholder="Admin Email"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#090D16] p-3 rounded-xl text-white border border-slate-800 text-xs"
            />
            <input
              type="password" placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#090D16] p-3 rounded-xl text-white border border-slate-800 text-xs"
            />
            <button className="w-full bg-indigo-600 hover:bg-indigo-500 py-3 rounded-xl font-bold text-white text-xs">Login</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#070A12] text-slate-100 font-sans antialiased">
      <Sidebar
        role="admin"
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userName="Admin"
        onLogout={handleLogout} // Yahan pass kiya
      />

      <main className="flex-1 p-5 sm:p-8 max-w-6xl w-full mx-auto overflow-x-hidden pb-24 md:pb-8">
        <div className="w-full space-y-6">
          {activeTab === 'dashboard' && <Dashboard tasks={tasks} employees={employees} />}
          {activeTab === 'employees' && <Employees employees={employees} onRefresh={onRefresh} />}
          {activeTab === 'tasks' && <Tasks tasks={tasks} employees={employees} role="admin" onRefresh={onRefresh} />}
          {activeTab === 'attendance' && <AttendanceReport />}
          {activeTab === 'assets' && <AssetsAdmin employees={employees} />}
          {activeTab === 'announcements' && <AdminAnnouncements />}
          {activeTab === 'chat' && (
            <Chat currentUser="Admin" currentUserId="admin-user-id" />
          )}
        </div>
      </main>
    </div>
  );
}