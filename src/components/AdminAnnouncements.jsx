import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp, query, orderBy, onSnapshot } from 'firebase/firestore';
import toast from 'react-hot-toast';

export default function AdminAnnouncements() {
    const [msg, setMsg] = useState('');
    const [history, setHistory] = useState([]);

    // Real-time list fetch karne ke liye
    useEffect(() => {
        const q = query(collection(db, "announcements"), orderBy("createdAt", "desc"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            setHistory(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        });
        return () => unsubscribe();
    }, []);

    const postAnnouncement = async () => {
        if (!msg) return;
        try {
            await addDoc(collection(db, "announcements"), {
                text: msg,
                createdAt: serverTimestamp()
            });
            setMsg('');
            toast.success("Announcement broadcasted!");
        } catch (error) {
            toast.error("Failed to post.");
        }
    };

    return (
        <div className="space-y-6">
            {/* Input Section */}
            <div className="bg-[#141B2D] p-6 rounded-xl border border-slate-800">
                <h2 className="text-lg font-bold mb-4">Post Announcement</h2>
                <input value={msg} onChange={e => setMsg(e.target.value)} className="w-full bg-[#090D16] p-3 rounded-lg mb-3 border border-slate-700" placeholder="Enter message..." />
                <button onClick={postAnnouncement} className="bg-indigo-600 px-6 py-2 rounded-lg text-sm font-bold">Broadcast</button>
            </div>

            {/* History List */}
            <div className="bg-[#141B2D] p-6 rounded-xl border border-slate-800">
                <h2 className="text-lg font-bold mb-4">History</h2>
                <div className="space-y-2">
                    {history.map((item) => (
                        <div key={item.id} className="p-3 bg-[#090D16] rounded-lg flex justify-between items-center text-sm">
                            <span className="text-slate-300">{item.text}</span>
                            <span className="text-slate-500 text-xs">
                                {item.createdAt?.toDate().toLocaleString()}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}