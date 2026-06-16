import React from 'react';

export default function Dashboard({ employees, tasks }) {
  // Analytical processing metrics calculations
  const totalEmployees = employees?.length || 0;
  const activeTasks = tasks?.length || 0;
  
  const completedTasks = tasks?.filter(t => t.status === 'completed').length || 0;
  const pendingTasks = tasks?.filter(t => t.status === 'pending').length || 0;
  const inProgressTasks = tasks?.filter(t => t.status === 'in-progress').length || 0;
  
  // Calculate system execution productivity rate
  const productivityRate = activeTasks ? Math.round((completedTasks / activeTasks) * 100) : 0;

  return (
    <div className="space-y-8 page-fade-in pb-16 md:pb-8 font-sans antialiased text-slate-100">
      
      {/* 1. Header Section */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/50 pb-5">
        <div>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-100">
            Performance Analytics
          </h2>
          <p className="text-xs text-slate-400 mt-1 font-medium">
            Real-time management system matrix overview and workspace deployment status.
          </p>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono bg-[#141B2D] border border-slate-800 px-3 py-1.5 rounded-xl text-slate-400 w-fit">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          Live Database Synced
        </div>
      </header>

      {/* 2. Analytical Statistics Cards Row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        
        {/* Card 1: Total Employees Fleet */}
        <div className="relative overflow-hidden bg-gradient-to-b from-[#141B2D] to-[#0A0E1A] p-5 rounded-2xl border border-slate-800/60 shadow-xl flex flex-col justify-between min-h-[140px]">
          <div className="flex justify-between items-start">
            <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase font-mono">
              Total Employees
            </h3>
            <span className="text-xs p-2 bg-[#090D16] border border-slate-800 rounded-xl">💼</span>
          </div>
          <div>
            <p className="text-4xl font-black text-slate-100 tracking-tight">{totalEmployees}</p>
            <p className="text-[11px] text-slate-500 mt-1 font-medium">Registered account nodes in directory</p>
          </div>
        </div>

        {/* Card 2: Active Tasks Directives Queue */}
        <div className="relative overflow-hidden bg-gradient-to-b from-[#141B2D] to-[#0A0E1A] p-5 rounded-2xl border border-slate-800/60 shadow-xl flex flex-col justify-between min-h-[140px]">
          <div className="flex justify-between items-start">
            <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase font-mono">
              Active Tasks
            </h3>
            <span className="text-xs p-2 bg-[#090D16] border border-slate-800 rounded-xl">📝</span>
          </div>
          <div>
            <p className="text-4xl font-black text-slate-100 tracking-tight">{activeTasks}</p>
            {/* Horizontal status indicators block */}
            <div className="text-[10px] text-slate-400 flex items-center gap-x-2 pt-2 mt-2 border-t border-slate-800/80 font-mono">
              <span className="text-amber-400">Prog: {inProgressTasks}</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-400">Pend: {pendingTasks}</span>
              <span className="text-slate-600">•</span>
              <span className="text-emerald-400">Done: {completedTasks}</span>
            </div>
          </div>
        </div>

        {/* Card 3: Productivity Yield Engine Rate */}
        <div className="sm:col-span-2 lg:col-span-1 relative overflow-hidden bg-gradient-to-b from-[#141B2D] to-[#0A0E1A] p-5 rounded-2xl border border-slate-800/60 shadow-xl flex flex-col justify-between min-h-[140px]">
          <div className="flex justify-between items-start">
            <h3 className="text-xs font-bold text-slate-400 tracking-wider uppercase font-mono">
              Productivity Rate
            </h3>
            <span className="text-xs p-2 bg-[#090D16] border border-slate-800 rounded-xl">📈</span>
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black text-emerald-400 tracking-tight">{productivityRate}%</span>
              <span className="text-[9px] text-slate-500 uppercase font-mono tracking-wider font-bold">Efficiency</span>
            </div>
            {/* Dynamic visual metric bar */}
            <div className="mt-3 w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800/60">
              <div 
                className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-full rounded-full transition-all duration-700 ease-out" 
                style={{ width: `${productivityRate}%` }} 
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Lower Grid: Fills empty space with functional widgets */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        
        {/* Quick Insights Panel */}
        <div className="lg:col-span-2 bg-[#141B2D] p-5 rounded-2xl border border-slate-800/60 shadow-xl space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-300 flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full" /> Workspace Operation Feed
          </h3>
          
          <div className="divide-y divide-slate-800/60 max-h-[220px] overflow-y-auto pr-1">
            {tasks && tasks.length > 0 ? (
              tasks.slice(0, 3).map((task, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between text-xs">
                  <div className="space-y-0.5 truncate pr-4">
                    <p className="text-slate-200 font-medium truncate">{task.title}</p>
                    <p className="text-[10px] text-slate-500 font-mono">Directive verification stream node</p>
                  </div>
                  <span className={`text-[9px] uppercase font-mono px-2 py-0.5 border rounded-md font-bold tracking-wider shrink-0 ${
                    task.status === 'completed' ? 'bg-emerald-950/30 text-emerald-400 border-emerald-900/30' :
                    task.status === 'in-progress' ? 'bg-amber-950/30 text-amber-400 border-amber-900/30' :
                    'bg-slate-900 text-slate-400 border-slate-800'
                  }`}>
                    {task.status}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-slate-500 text-xs italic">
                No active operational directives deployed inside the system logs queue.
              </div>
            )}
          </div>
        </div>

        {/* System Administration Shortcuts Control Box */}
        <div className="bg-[#141B2D] p-5 rounded-2xl border border-slate-800/60 shadow-xl space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-slate-300 flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full" /> System Shortcuts
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
              Quick access channels to core workspace engine operations components layout.
            </p>
          </div>

          <div className="space-y-2 pt-2">
            <div className="w-full bg-[#090D16] border border-slate-800 p-2.5 rounded-xl text-[11px] flex justify-between items-center text-slate-300">
              <span>Database Server Connection</span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-900/30 px-2 py-0.5 rounded font-bold">ONLINE</span>
            </div>
            <div className="w-full bg-[#090D16] border border-slate-800 p-2.5 rounded-xl text-[11px] flex justify-between items-center text-slate-300">
              <span>Data Core Storage Snapshots</span>
              <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950/40 border border-indigo-900/30 px-2 py-0.5 rounded font-bold">SECURE</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}