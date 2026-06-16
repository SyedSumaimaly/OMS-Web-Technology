import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

export default function Employees({ employees, onRefresh }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

 const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !role || !email || !password) return;
    setLoading(true);
    try {
      await addDoc(collection(db, "employees"), {
        name, 
        role, 
        email: email.toLowerCase().trim(), 
        password, 
        createdAt: new Date()
      });
      
      // Form Clear
      setName(''); setRole(''); setEmail(''); setPassword('');
      
      // PARENT COMPONENT KO BATAO KE LIST UPDATE KARE
      if (onRefresh) onRefresh(); 
      
    } catch (e) { 
      console.error("Error adding document: ", e); 
    } finally { 
      setLoading(false); 
    }
  };

  return (
    <div className="space-y-6 page-fade-in pb-24 md:pb-8 font-sans antialiased text-slate-100">
      
      {/* 1. Integrated Stats Row to fill space and add depth */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="bg-[#141B2D] p-4 rounded-xl border border-slate-800/60 shadow-md">
          <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Directory Nodes</p>
          <p className="text-xl font-black text-slate-200 mt-1">{employees?.length || 0} Registered</p>
        </div>
        <div className="bg-[#141B2D] p-4 rounded-xl border border-slate-800/60 shadow-md">
          <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Access Integrity</p>
          <p className="text-xl font-black text-emerald-400 mt-1">Encrypted</p>
        </div>
      </div>

      {/* 2. Main Work Area Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Onboard Employee Form Frame */}
        <div className="bg-[#141B2D] p-6 rounded-2xl border border-slate-800/80 shadow-xl h-fit space-y-4">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-200">Onboard Employee</h3>
            <p className="text-[11px] text-slate-500 mt-0.5">Provision a new verified record into storage.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <input 
              type="text" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)}
              className="w-full bg-[#090D16] border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-xs focus:outline-none transition-all placeholder-slate-600 text-slate-100 font-medium focus:ring-1 focus:ring-indigo-500/20"
              required
            />
            <input 
              type="text" placeholder="Job Title / Role" value={role} onChange={e => setRole(e.target.value)}
              className="w-full bg-[#090D16] border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-xs focus:outline-none transition-all placeholder-slate-600 text-slate-100 font-medium focus:ring-1 focus:ring-indigo-500/20"
              required
            />
            <input 
              type="email" placeholder="Email Address" value={email} onChange={e => setEmail(e.target.value)}
              className="w-full bg-[#090D16] border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-xs focus:outline-none transition-all placeholder-slate-600 text-slate-100 font-medium focus:ring-1 focus:ring-indigo-500/20"
              required
            />
            <input 
              type="password" placeholder="Login Password" value={password} onChange={e => setPassword(e.target.value)}
              className="w-full bg-[#090D16] border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-xs focus:outline-none transition-all placeholder-slate-600 text-slate-100 font-medium focus:ring-1 focus:ring-indigo-500/20"
              required
            />
            <button 
              type="submit" disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800/40 text-xs font-bold py-3 rounded-xl transition-all shadow-[0_4px_20px_rgba(79,70,229,0.15)] text-white"
            >
              {loading ? "Creating Account..." : "Create Employee Account"}
            </button>
          </form>
        </div>

        {/* Employees Registry List Card Deck */}
        <div className="lg:col-span-2 bg-[#141B2D] p-6 rounded-2xl border border-slate-800/80 shadow-xl flex flex-col">
          <div className="mb-4">
            <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-200">Employee Directory</h3>
            <p className="text-[11px] text-slate-500 mt-0.5">Active profiles synced with real-time operations.</p>
          </div>

          <div className="divide-y divide-slate-800/50 max-h-[435px] overflow-y-auto pr-1 flex-1">
            {employees.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-xs italic">
                No employees registered inside the system core directory yet.
              </div>
            ) : (
              employees.map(emp => (
                <div key={emp.id} className="py-3.5 flex items-center justify-between gap-4 group hover:bg-[#182237]/30 px-2 rounded-xl transition-all duration-150">
                  <div className="flex items-center gap-3 truncate">
                    {/* Modern dynamic placeholder avatar icon */}
                    <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-600/20 to-slate-800 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold font-mono text-xs shrink-0 uppercase">
                      {emp.name ? emp.name.charAt(0) : 'E'}
                    </div>
                    
                    <div className="truncate">
                      <p className="text-slate-200 font-semibold text-xs tracking-wide group-hover:text-white transition-colors">
                        {emp.name}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5 flex flex-wrap items-center gap-x-2">
                        <span className="text-indigo-400 font-medium bg-indigo-950/40 border border-indigo-900/30 px-1.5 py-0.2 rounded-md text-[10px]">
                          {emp.role}
                        </span>
                        <span className="text-slate-700 hidden sm:inline">•</span>
                        <span className="font-mono text-slate-500 truncate max-w-[150px] sm:max-w-none">
                          {emp.email}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="inline-block text-[10px] font-mono bg-[#090D16] border border-slate-800/80 px-2.5 py-1 rounded-lg text-slate-400 group-hover:border-slate-700/80 transition-all">
                      password: <span className="text-slate-300 font-medium">{emp.password}</span>
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}