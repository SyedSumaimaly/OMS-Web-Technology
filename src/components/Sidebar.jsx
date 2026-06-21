import React from 'react';

// 'onLogout' prop yahan add kiya hai
export default function Sidebar({ role, activeTab, setActiveTab, userName, onLogout }) {
  const adminTabs = ['dashboard', 'employees', 'tasks', 'attendance', 'assets', 'announcements', 'chat'];
  const employeeTabs = ['tasks', 'attendance', 'assets', 'announcements', 'chat'];
  const tabs = role === 'admin' ? adminTabs : employeeTabs;

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 bg-[#090D16] border-r border-slate-800/60 flex-col justify-between p-6 h-screen sticky top-0">
        <div className="space-y-8">
          <div className="flex items-center gap-2 px-2">
            <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
            <span className="tracking-wider font-bold text-base text-slate-100 font-mono">OMS.PANEL</span>
          </div>

          <nav className="space-y-1.5">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 capitalize group flex items-center justify-between ${
                  activeTab === tab
                    ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.05)]'
                    : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                }`}
              >
                <span>{tab}</span>
                <span className={`h-1 w-1 rounded-full bg-indigo-400 transition-all ${activeTab === tab ? 'opacity-100' : 'opacity-0'}`} />
              </button>
            ))}
          </nav>
        </div>

        {/* Profile and Logout Section */}
        <div className="space-y-4">
          <div className="bg-[#111827]/40 border border-slate-800/40 rounded-xl p-4 backdrop-blur-sm">
            <p className="text-[10px] text-slate-500 font-mono tracking-wider uppercase">Profile</p>
            <p className="text-sm font-bold text-slate-200 truncate mt-0.5">{userName}</p>
            <span className="inline-block text-[9px] bg-indigo-950 text-indigo-300 px-2 py-0.5 rounded-md font-mono uppercase tracking-wider mt-2 border border-indigo-900/50">
              {role}
            </span>
          </div>

          {/* Logout Button Added */}
          <button 
            onClick={onLogout}
            className="w-full text-left px-4 py-3 rounded-xl text-xs font-bold text-red-400 hover:bg-red-900/10 hover:text-red-300 transition-all border border-transparent hover:border-red-900/20"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#090D16]/90 border-t border-slate-800/80 backdrop-blur-md z-50 px-4 py-2 flex justify-around items-center overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex flex-col items-center py-1 px-3 rounded-lg text-[10px] font-medium capitalize transition-all ${
              activeTab === tab ? 'text-indigo-400 font-bold' : 'text-slate-500'
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full mb-1 ${activeTab === tab ? 'bg-indigo-400' : 'bg-transparent'}`} />
            {tab}
          </button>
        ))}
      </nav>
    </>
  );
}