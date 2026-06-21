import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';

export default function AttendanceReport() {
  const [logs, setLogs] = useState([]);
  const [month, setMonth] = useState(new Date().getMonth());

  useEffect(() => {
    const fetchLogs = async () => {
      const querySnapshot = await getDocs(collection(db, "attendance"));
      setLogs(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    fetchLogs();
  }, []);

  const todayStr = new Date().toISOString().split('T')[0];
  const todayPresent = logs.filter(log => log.date === todayStr);

  const filteredLogs = logs.filter(log => {
    const logDate = new Date(log.date);
    return logDate.getMonth() === month;
  }).sort((a, b) => new Date(b.date) - new Date(a.date)); // Newest first

  return (
    <div className="p-6 space-y-8 bg-[#0B0F19] min-h-screen text-slate-200">
      
      {/* Aaj ka status - Glassmorphism Card */}
      <div className="bg-gradient-to-r from-indigo-900/40 to-slate-900/40 p-6 rounded-2xl border border-indigo-500/20 backdrop-blur-md">
        <h2 className="text-lg font-semibold mb-4 text-indigo-300">Present Today ({todayStr})</h2>
        <div className="flex gap-3 flex-wrap">
          {todayPresent.length > 0 ? (
            todayPresent.map((log) => (
              <div key={log.id} className="flex items-center gap-2 bg-indigo-600/20 border border-indigo-500/30 text-indigo-100 px-4 py-2 rounded-xl text-sm font-medium">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                {log.employeeName}
              </div>
            ))
          ) : (
            <p className="text-slate-500 italic">No attendance marked yet for today.</p>
          )}
        </div>
      </div>

      {/* Monthly Report - Modern Table */}
      <div className="bg-[#111827] p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">Monthly Attendance History</h2>
          <select 
            value={month} 
            onChange={(e) => setMonth(parseInt(e.target.value))}
            className="bg-slate-800 border border-slate-700 text-white p-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m, i) => (
              <option key={i} value={i}>{m}</option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-xs uppercase tracking-wider">
                <th className="pb-4 font-medium">Employee</th>
                <th className="pb-4 font-medium">Date</th>
                <th className="pb-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredLogs.length > 0 ? filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-900/50 transition-colors">
                  <td className="py-4 font-medium text-white">{log.employeeName}</td>
                  <td className="py-4 text-slate-400">{log.date}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                      log.status === 'PRESENT' ? 'bg-green-900/30 text-green-400 border border-green-500/20' : 'bg-red-900/30 text-red-400 border border-red-500/20'
                    }`}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="3" className="py-8 text-center text-slate-500">No logs found for this month.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}