import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, doc, updateDoc } from 'firebase/firestore';

export default function Tasks({ tasks, employees, role, contextEmployeeId, onRefresh }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [dueDate, setDueDate] = useState('');

  // Filtering Logic
  const filteredTasks = role === 'admin' 
    ? tasks 
    : tasks.filter(t => t.employeeId === contextEmployeeId);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    // Admin check backend pe bhi hona chahiye, lekin frontend pe humne button hata diya
    if (role !== 'admin') return; 
    
    await addDoc(collection(db, "tasks"), { title, employeeId: assignedTo, dueDate, status: 'pending', createdAt: new Date() });
    setIsModalOpen(false);
    onRefresh();
  };

  const handleUpdate = async (id, currentStatus) => {
    const nextStatus = currentStatus === 'pending' ? 'in-progress' : 'completed';
    await updateDoc(doc(db, "tasks", id), { status: nextStatus });
    onRefresh();
  };

  return (
    <div className="p-8 space-y-8 bg-[#070A12] min-h-screen text-slate-200">
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total', count: filteredTasks.length, color: 'text-blue-400' },
          { label: 'Pending', count: filteredTasks.filter(t => t.status === 'pending').length, color: 'text-slate-400' },
          { label: 'In-Progress', count: filteredTasks.filter(t => t.status === 'in-progress').length, color: 'text-amber-400' },
          { label: 'Completed', count: filteredTasks.filter(t => t.status === 'completed').length, color: 'text-emerald-400' }
        ].map((stat, i) => (
          <div key={i} className="bg-[#141B2D] p-6 rounded-3xl border border-slate-800 shadow-xl">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{stat.label}</p>
            <p className={`text-3xl font-black mt-2 ${stat.color}`}>{stat.count}</p>
          </div>
        ))}
      </div>

      {/* Registry */}
      <div className="bg-[#141B2D] rounded-3xl border border-slate-800 shadow-2xl">
        <div className="p-6 border-b border-slate-800/50 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold">Task Registry</h2>
            <p className="text-xs text-slate-500">Monitor {role === 'admin' ? 'all' : 'your'} tasks</p>
          </div>
          
          {/* SIRF ADMIN KO BUTTON DIKHAYEGA */}
          {role === 'admin' && (
            <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 hover:bg-indigo-500 px-6 py-3 rounded-2xl text-xs font-bold transition-all shadow-lg shadow-indigo-500/20">
              + Assign Task
            </button>
          )}
        </div>

        <div className="p-2">
          {filteredTasks.map((task) => (
            <div key={task.id} className="grid grid-cols-12 gap-4 p-4 hover:bg-[#1C2538] rounded-2xl items-center transition-all">
              <div className="col-span-6">
                <p className="text-sm font-semibold">{task.title}</p>
                <p className="text-[10px] text-slate-500 font-mono mt-1">DUE: {task.dueDate}</p>
              </div>
              <div className="col-span-3">
                <span className={`text-[10px] px-3 py-1 rounded-full uppercase font-bold border ${task.status === 'completed' ? 'border-emerald-900 bg-emerald-950/30 text-emerald-400' : 'border-slate-700 bg-slate-900 text-slate-400'}`}>
                  {task.status}
                </span>
              </div>
              <div className="col-span-3 flex justify-end gap-2">
                {/* Employee sirf status update kar sakta hai */}
                <button onClick={() => handleUpdate(task.id, task.status)} className="text-[10px] bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-xl transition-all">
                  Update Status
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal - Sirf Admin ke liye hai, lekin security ke liye yahan bhi condition lga di */}
      {role === 'admin' && isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <form onSubmit={handleCreateTask} className="bg-[#141B2D] p-8 rounded-3xl w-full max-w-sm border border-slate-700 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold">Assign New Task</h3>
            <input type="text" placeholder="Task Title" onChange={e => setTitle(e.target.value)} className="w-full bg-[#090D16] p-4 rounded-xl border border-slate-800 text-xs" required />
            <select onChange={e => setAssignedTo(e.target.value)} className="w-full bg-[#090D16] p-4 rounded-xl border border-slate-800 text-xs" required>
              <option value="">Select Employee</option>
              {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
            <input type="date" onChange={e => setDueDate(e.target.value)} className="w-full bg-[#090D16] p-4 rounded-xl border border-slate-800 text-xs" required />
            <div className="flex gap-3 pt-4">
              <button type="submit" className="flex-1 bg-indigo-600 py-3 rounded-xl text-xs font-bold">Assign</button>
              <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 bg-slate-800 rounded-xl text-xs">Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}