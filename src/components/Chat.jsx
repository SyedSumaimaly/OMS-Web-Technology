import React, { useState, useEffect, useRef } from 'react';
import { db } from '../firebase';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp, updateDoc, doc, arrayUnion } from 'firebase/firestore';
import { IoCheckmark, IoCheckmarkDone, IoSend } from "react-icons/io5";

export default function Chat({ currentUser, currentUserId }) {
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState('');
    const scrollRef = useRef();

    useEffect(() => {
        const q = query(collection(db, "messages"), orderBy("timestamp", "asc"));
        return onSnapshot(q, (snapshot) => {
            setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        });
    }, []);

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = async () => {
        if (!text.trim()) return;
        await addDoc(collection(db, "messages"), {
            text,
            senderName: currentUser,
            senderId: currentUserId,
            timestamp: serverTimestamp(),
            readBy: [currentUserId],
        });
        setText('');
    };

    return (
        <div className="bg-[#111827] border border-slate-800 rounded-3xl p-6 h-[calc(100vh-140px)] flex flex-col shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Team Chat</h2>
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-6 pr-4 custom-scrollbar">
                {messages.map(msg => {
                    const isMyMessage = msg.senderId === currentUserId;
                    const isRead = msg.readBy && msg.readBy.length > 1;
                    const time = msg.timestamp?.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                    return (
                        <div key={msg.id} className={`flex flex-col ${isMyMessage ? 'items-end' : 'items-start'}`}>
                            {!isMyMessage && (
                                <span className="text-[11px] font-semibold text-slate-500 mb-1 ml-1">{msg.senderName}</span>
                            )}
                            <div className={`group relative p-4 rounded-2xl max-w-[80%] text-sm shadow-sm transition-all ${
                                isMyMessage 
                                ? 'bg-indigo-600 text-white rounded-br-none' 
                                : 'bg-slate-800 text-slate-200 rounded-bl-none'
                            }`}>
                                <p className="leading-relaxed">{msg.text}</p>
                                <div className="flex items-center justify-end gap-1 mt-1 opacity-70">
                                    <span className="text-[10px]">{time}</span>
                                    {isMyMessage && (
                                        <span className={`text-[14px] ${isRead ? 'text-green-300' : 'text-slate-300'}`}>
                                            {isRead ? <IoCheckmarkDone /> : <IoCheckmark />}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
                <div ref={scrollRef} />
            </div>

            <div className="mt-4 flex gap-3 pt-4 border-t border-slate-800">
                <input 
                    value={text} 
                    onChange={e => setText(e.target.value)} 
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    className="flex-1 bg-[#090D16] p-4 rounded-2xl border border-slate-700 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-slate-200" 
                    placeholder="Type a message..." 
                />
                <button 
                    onClick={sendMessage} 
                    className="bg-indigo-600 hover:bg-indigo-500 text-white p-4 rounded-2xl transition-all shadow-lg hover:shadow-indigo-500/20"
                >
                    <IoSend size={20} />
                </button>
            </div>
        </div>
    );
}