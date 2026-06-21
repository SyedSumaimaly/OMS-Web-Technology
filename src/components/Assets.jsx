import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import toast from 'react-hot-toast'; 
import Swal from 'sweetalert2'; 

export default function AssetsAdmin({ employees }) { 
    const [assets, setAssets] = useState([]);
    const [name, setName] = useState('');
    const [selectedEmployee, setSelectedEmployee] = useState('');

    useEffect(() => {
        fetchAssets();
    }, []);

    const fetchAssets = async () => {
        try {
            const querySnapshot = await getDocs(collection(db, "assets"));
            setAssets(querySnapshot.docs.map(d => ({...d.data(), id: d.id})));
        } catch (error) {
            toast.error("Failed to load assets.");
        }
    };

    const addAsset = async () => {
        if (!name || !selectedEmployee) {
            toast.error("Please fill all fields!");
            return;
        }

        try {
            await addDoc(collection(db, "assets"), { 
                name, 
                assignedTo: selectedEmployee, 
                status: "Assigned", 
                condition: "Working" 
            });
            
            toast.success("Asset assigned successfully!");
            setName('');
            setSelectedEmployee('');
            fetchAssets();
        } catch (error) {
            toast.error("Error assigning asset.");
        }
    };

    const deleteAsset = async (id) => {
        // SweetAlert2 Confirmation Dialog
        const result = await Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#4f46e5',
            cancelButtonColor: '#374151',
            confirmButtonText: 'Yes, delete it!',
            background: '#111827',
            color: '#fff'
        });

        if (result.isConfirmed) {
            try {
                await deleteDoc(doc(db, "assets", id));
                toast.success("Asset deleted successfully!");
                fetchAssets();
            } catch (error) {
                toast.error("Failed to delete asset.");
            }
        }
    };

    return (
        <div className="bg-[#111827] p-6 rounded-xl border border-slate-800">
            <h2 className="text-xl font-bold mb-4">Asset Management</h2>
            
            <div className="flex flex-col gap-3 mb-6">
                <input 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    placeholder="Asset Name (e.g. Laptop)" 
                    className="bg-slate-900 p-2 rounded w-full border border-slate-700 text-sm" 
                />
                
                <select 
                    value={selectedEmployee} 
                    onChange={(e) => setSelectedEmployee(e.target.value)}
                    className="bg-slate-900 p-2 rounded w-full border border-slate-700 text-sm text-slate-300"
                >
                    <option value="">Select Employee</option>
                    {employees && employees.map((emp) => (
                        <option key={emp.id} value={emp.name}>{emp.name}</option>
                    ))}
                </select>

                <button onClick={addAsset} className="bg-indigo-600 hover:bg-indigo-500 py-2 rounded text-sm font-bold">
                    Assign Asset
                </button>
            </div>

            <div className="grid gap-2">
                {assets.map(asset => (
                    <div key={asset.id} className="flex justify-between bg-slate-900 p-3 rounded items-center">
                        <div>
                            <p className="font-bold text-sm">{asset.name}</p>
                            <p className="text-xs text-slate-400">Assigned to: {asset.assignedTo}</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-emerald-400 text-xs bg-emerald-900/20 px-2 py-1 rounded">
                                {asset.status}
                            </span>
                            <button 
                                onClick={() => deleteAsset(asset.id)}
                                className="text-red-400 hover:text-red-300 text-xs font-bold"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}