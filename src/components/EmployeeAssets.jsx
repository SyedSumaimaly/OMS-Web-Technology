import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

export default function EmployeeAssets({ employeeName }) {
    const [myAssets, setMyAssets] = useState([]);

    useEffect(() => {
        const fetchMyAssets = async () => {
            const q = query(collection(db, "assets"), where("assignedTo", "==", employeeName));
            const querySnapshot = await getDocs(q);
            setMyAssets(querySnapshot.docs.map(d => d.data()));
        };
        fetchMyAssets();
    }, [employeeName]);

    return (
        <div className="bg-[#141B2D] p-6 rounded-2xl border border-slate-800">
            <h2 className="text-xl font-bold mb-4">My Assigned Assets</h2>
            {myAssets.length > 0 ? myAssets.map((a, i) => (
                <div key={i} className="p-3 bg-slate-900 rounded-xl mb-2">
                    {a.name} ({a.condition})
                </div>
            )) : <p className="text-slate-500">No assets assigned to you.</p>}
        </div>
    );
}