import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Tasks from '../components/Tasks';
import { db } from '../firebase';
import toast from 'react-hot-toast';
import EmployeeAssets from '../components/EmployeeAssets';
import EmployeeAnnouncements from '../components/EmployeeAnnouncements';
import Chat from '../components/Chat';
import { collection, addDoc, serverTimestamp, query, where, getDocs, onSnapshot, orderBy } from 'firebase/firestore';

export default function EmployeeDashboard({ tasks, employees, onRefresh }) {
    const [activeTab, setActiveTab] = useState('tasks');
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [activeEmployee, setActiveEmployee] = useState(null);
    const [isMarked, setIsMarked] = useState(false);
    const [announcements, setAnnouncements] = useState([]);
    const [emailInput, setEmailInput] = useState('');
    const [passInput, setPassInput] = useState('');

    // Logout Function
    const handleLogout = () => {
        setIsLoggedIn(false);
        setActiveEmployee(null);
        setEmailInput('');
        setPassInput('');
        toast.success("Logged out successfully");
    };

    useEffect(() => {
        const q = query(collection(db, "announcements"), orderBy("createdAt", "desc"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            setAnnouncements(snapshot.docs.map(doc => doc.data().text));
        });
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        const checkAttendance = async () => {
            if (!activeEmployee) return;
            const today = new Date().toISOString().split('T')[0];
            const q = query(
                collection(db, "attendance"),
                where("employeeId", "==", activeEmployee.id),
                where("date", "==", today)
            );
            const querySnapshot = await getDocs(q);
            if (!querySnapshot.empty) {
                setIsMarked(true);
            }
        };
        checkAttendance();
    }, [activeEmployee]);

    const markAttendance = async () => {
        try {
            const today = new Date().toISOString().split('T')[0];
            await addDoc(collection(db, "attendance"), {
                employeeId: activeEmployee.id,
                employeeName: activeEmployee.name,
                date: today,
                status: "Present",
                timestamp: serverTimestamp()
            });
            setIsMarked(true);
            toast.success("Attendance marked successfully!");
        } catch (error) {
            toast.error("Failed to mark attendance.");
        }
    };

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
            <div className="min-h-screen bg-[#070A12] flex items-center justify-center p-4">
                <div className="w-full max-w-sm bg-[#141B2D] border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
                    <h2 className="text-xl font-bold text-center text-slate-100">OMS.LOGIN</h2>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <input type="email" placeholder="Email" value={emailInput} onChange={e => setEmailInput(e.target.value)} className="w-full bg-[#090D16] border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-100" required />
                        <input type="password" placeholder="Password" value={passInput} onChange={e => setPassInput(e.target.value)} className="w-full bg-[#090D16] border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-100" required />
                        <button type="submit" className="w-full bg-indigo-600 py-3 rounded-xl text-xs font-bold text-white">Sign In</button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-[#070A12] text-slate-100">
            <Sidebar 
                role="employee" 
                activeTab={activeTab} 
                setActiveTab={setActiveTab} 
                userName={activeEmployee?.name} 
                onLogout={handleLogout} 
            />

            <main className="flex-1 p-5 sm:p-8 max-w-6xl w-full mx-auto">
                {announcements.length > 0 && (
                    <div className="bg-indigo-900/20 border border-indigo-500/20 p-2 rounded-lg mb-6 overflow-hidden">
                        <marquee className="text-indigo-300 font-medium text-sm">
                            📢 {announcements.join(" | ")}
                        </marquee>
                    </div>
                )}

                <div className="w-full">
                    {activeTab === 'tasks' && (
                        <Tasks tasks={tasks} employees={employees} role="employee" contextEmployeeId={activeEmployee.id} onRefresh={onRefresh} />
                    )}

                    {activeTab === 'attendance' && (
                        <div className="bg-[#141B2D] border border-slate-800 p-8 rounded-2xl text-center shadow-lg">
                            <h2 className="text-xl font-bold mb-4">Daily Attendance</h2>
                            <p className="text-slate-400 mb-6">Confirm your presence for today ({new Date().toLocaleDateString()})</p>
                            {isMarked ? (
                                <div className="bg-green-900/30 border border-green-500/30 text-green-400 py-3 rounded-xl font-bold text-sm">PRESENT</div>
                            ) : (
                                <button onClick={markAttendance} className="bg-indigo-600 hover:bg-indigo-500 px-8 py-3 rounded-xl font-bold text-sm transition-all">Mark Attendance</button>
                            )}
                        </div>
                    )}

                    {activeTab === 'assets' && <EmployeeAssets employeeName={activeEmployee.name} />}
                    {activeTab === 'announcements' && <EmployeeAnnouncements />}
                    {activeTab === 'chat' && (
                        <Chat
                            currentUser={activeEmployee.name}
                            currentUserId={activeEmployee.id}
                        />
                    )}
                </div>
            </main>
        </div>
    );
}