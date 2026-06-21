import { useEffect, useState } from 'react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

export default function EmployeeAnnouncements() {
    const [announcements, setAnnouncements] = useState([]);

    useEffect(() => {
        const q = query(collection(db, "announcements"), orderBy("createdAt", "desc"));
        return onSnapshot(q, (snapshot) => {
            setAnnouncements(snapshot.docs.map(doc => doc.data().text));
        });
    }, []);

    return (
        <div className="space-y-4">
            {/* Top Marquee Bar */}
            <div className="bg-indigo-900/30 border border-indigo-500/30 p-2 rounded-lg overflow-hidden">
                <marquee className="text-indigo-200 font-semibold text-sm">
                    {announcements.join(" | ")}
                </marquee>
            </div>

            {/* Announcements List */}
            <div className="bg-[#141B2D] p-6 rounded-xl border border-slate-800">
                <h2 className="text-xl font-bold mb-4">Recent Announcements</h2>
                {announcements.map((text, i) => (
                    <div key={i} className="p-3 border-b border-slate-800 text-sm">{text}</div>
                ))}
            </div>
        </div>
    );
}