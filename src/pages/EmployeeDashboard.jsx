import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Tasks from '../components/Tasks';

export default function EmployeeDashboard({ tasks, employees, onRefresh }) {
    const [activeTab, setActiveTab] = useState('tasks');
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [activeEmployee, setActiveEmployee] = useState(null);

    const [emailInput, setEmailInput] = useState('');
    const [passInput, setPassInput] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        const cleanEmail = emailInput.toLowerCase().trim();
        const matched = employees.find(emp => emp.email === cleanEmail && emp.password === passInput);

        if (matched) {
            setActiveEmployee(matched);
            setIsLoggedIn(true);
        } else {
            alert("Invalid Email or Password!");
        }
    };

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen bg-[#070A12] flex items-center justify-center p-4 font-sans text-slate-100 antialiased">
                <div className="w-full max-w-sm bg-[#141B2D] border border-slate-800/80 rounded-2xl p-6 shadow-2xl space-y-6">
                    <div className="text-center">
                        <h2 className="text-xl font-bold tracking-wider text-slate-100 font-mono">OMS.LOGIN</h2>
                        <p className="text-xs text-slate-400 mt-1">Sign in with your corporate credentials</p>
                    </div>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <input type="email" placeholder="Email Address" value={emailInput} onChange={e => setEmailInput(e.target.value)} className="w-full bg-[#090D16] border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-xs focus:outline-none transition-all placeholder-slate-600 text-slate-100 font-medium" required />
                        <input type="password" placeholder="Password" value={passInput} onChange={e => setPassInput(e.target.value)} className="w-full bg-[#090D16] border border-slate-800 focus:border-indigo-500 rounded-xl px-4 py-3 text-xs focus:outline-none transition-all placeholder-slate-600 text-slate-100 font-medium" required />
                        <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 font-bold py-3 rounded-xl text-xs transition-all shadow-[0_4px_20px_rgba(79,70,229,0.15)] text-white">
                            Sign In to Dashboard
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-[#070A12] text-slate-100 font-sans antialiased selection:bg-indigo-500/30">
            <Sidebar
                role="employee"
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                userName={activeEmployee.name}
            />

            <main className="flex-1 p-5 sm:p-8 max-w-6xl w-full mx-auto overflow-x-hidden pb-24 md:pb-8">
                <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/60 pb-5">
                    <div>
                        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-100">Employee Workspace</h1>
                        <p className="text-xs text-indigo-400 mt-1">Role: <span className="font-medium text-slate-300">{activeEmployee.role}</span></p>
                    </div>
                    <button
                        onClick={() => { setIsLoggedIn(false); setActiveEmployee(null); }}
                        className="text-xs bg-[#141B2D] hover:bg-red-950/30 text-slate-300 hover:text-red-400 border border-slate-800 rounded-xl px-4 py-2.5 transition-all w-max font-medium"
                    >
                        Logout Account
                    </button>
                </div>

                {/* Workspace Dynamic Content Area */}
                <div className="w-full">
                    {/* Tasks View */}
                    {activeTab === 'tasks' && (
                        <Tasks
                            tasks={tasks}
                            employees={employees}
                            role="employee"
                            contextEmployeeId={activeEmployee.id}
                            onRefresh={onRefresh}
                        />
                    )}
                </div>

            </main>
        </div>
    );
}