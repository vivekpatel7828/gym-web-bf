// import React, { useState } from 'react';

// const Profile = () => {
//     const [user] = useState(JSON.parse(localStorage.getItem('user')));

//     return (
//         <div className="min-h-screen bg-slate-50 py-12 px-4">
//             <div className="max-w-3xl mx-auto">
//                 <h1 className="text-3xl font-black text-slate-900 mb-8">MY PROFILE</h1>
                
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                     {/* Sidebar Info */}
//                     <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center">
//                         <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center text-3xl mb-4">
//                             👤
//                         </div>
//                         <h2 className="font-bold text-xl">{user?.firstName}</h2>
//                         <p className="text-slate-500 text-sm">{user?.email}</p>
//                         <span className="mt-4 px-4 py-1 bg-slate-900 text-white text-[10px] font-bold rounded-full uppercase tracking-widest">
//                             {user?.role}
//                         </span>
//                     </div>

//                     {/* Membership Card */}
//                     <div className="md:col-span-2 bg-gradient-to-br from-purple-600 to-indigo-700 p-8 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden">
//                         <div className="relative z-10">
//                             <p className="text-purple-200 font-bold text-xs uppercase tracking-[0.2em] mb-2">GymCore Membership</p>
//                             <h3 className="text-4xl font-black mb-8 italic">
//                                 {user?.membershipPlan?.planName || 'NO PLAN'}
//                             </h3>
                            
//                             <div className="flex justify-between items-end">
//                                 <div>
//                                     <p className="text-purple-200 text-[10px] uppercase font-bold">Status</p>
//                                     <p className="font-bold">{user?.membershipStatus}</p>
//                                 </div>
//                                 <div className="text-right">
//                                     <p className="text-purple-200 text-[10px] uppercase font-bold">Expires On</p>
//                                     <p className="font-bold text-lg">
//                                         {user?.expiryDate ? new Date(user.expiryDate).toLocaleDateString() : 'N/A'}
//                                     </p>
//                                 </div>
//                             </div>
//                         </div>
//                         {/* Background Decor */}
//                         <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
//                     </div>
//                 </div>

//                 {/* Account Settings Placeholder */}
//                 <div className="mt-8 bg-white p-8 rounded-3xl border border-slate-100">
//                     <h3 className="font-bold mb-4">Account Settings</h3>
//                     <div className="space-y-4">
//                         <button className="w-full text-left p-4 rounded-xl border border-slate-50 hover:bg-slate-50 transition-colors flex justify-between items-center">
//                             <span>Change Password</span>
//                             <span className="text-slate-300">→</span>
//                         </button>
//                         <button className="w-full text-left p-4 rounded-xl border border-slate-50 hover:bg-slate-50 transition-colors flex justify-between items-center text-red-500 font-medium">
//                             <span>Delete Account</span>
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Profile;
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [passwordData, setPasswordData] = useState({ oldPassword: '', newPassword: '' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!user) navigate('/login');
    }, [user, navigate]);

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const config = { auth: { username: user.email, password: user.password } };
            await axios.post('http://localhost:8081/users/change-password', {
                email: user.email,
                oldPassword: passwordData.oldPassword,
                newPassword: passwordData.newPassword
            }, config);
            
            alert("✅ Password successfully badal gaya! Agli baar naye password se login karein.");
            setShowPasswordModal(false);
            setPasswordData({ oldPassword: '', newPassword: '' });
        } catch (err) {
            alert("❌ Error: " + (err.response?.data?.message || "Password change nahi ho paya"));
        } finally {
            setLoading(false);
        }
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-[#f8fafc] py-12 px-4 font-sans">
            <div className="max-w-5xl mx-auto">
                
                {/* --- HEADER --- */}
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tight">MY PROFILE</h1>
                        <p className="text-slate-500 font-medium">Manage your account and membership</p>
                    </div>
                    <button onClick={() => navigate('/member-dashboard')} className="bg-white border border-slate-200 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:shadow-md transition-all">
                        ← Dashboard
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* --- LEFT COLUMN: USER INFO --- */}
                    <div className="space-y-6">
                        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col items-center text-center">
                            <div className="relative">
                                <div className="w-24 h-24 bg-gradient-to-tr from-purple-600 to-blue-500 rounded-full flex items-center justify-center text-4xl mb-4 shadow-xl text-white">
                                    {user.firstName[0]}
                                </div>
                                <span className="absolute bottom-4 right-0 bg-green-500 w-5 h-5 rounded-full border-4 border-white"></span>
                            </div>
                            <h2 className="font-black text-2xl text-slate-900">{user.firstName} {user.lastName}</h2>
                            <p className="text-slate-400 text-sm mb-6">{user.email}</p>
                            <div className="flex gap-2">
                                <span className="px-4 py-1.5 bg-slate-900 text-white text-[10px] font-black rounded-full uppercase">Member</span>
                                <span className="px-4 py-1.5 bg-purple-100 text-purple-600 text-[10px] font-black rounded-full uppercase">{user.membershipPlan?.planName || 'Guest'}</span>
                            </div>
                        </div>

                        {/* STATS SECTION (Page bharne ke liye) */}
                        <div className="bg-purple-600 p-8 rounded-[2.5rem] text-white shadow-lg shadow-purple-200">
                            <h4 className="font-bold text-sm uppercase tracking-widest opacity-70 mb-4">Training Stats</h4>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-3xl font-black italic">12</p>
                                    <p className="text-[10px] font-bold uppercase opacity-80">Workouts</p>
                                </div>
                                <div>
                                    <p className="text-3xl font-black italic">04</p>
                                    <p className="text-[10px] font-bold uppercase opacity-80">Active Goals</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* --- RIGHT COLUMN: CARD & SETTINGS --- */}
                    <div className="lg:col-span-2 space-y-8">
                        
                        {/* DIGITAL CARD */}
                        <div className="bg-slate-900 p-10 rounded-[3rem] text-white relative overflow-hidden shadow-2xl min-h-[250px] flex flex-col justify-between border-t-4 border-purple-500">
                            <div className="relative z-10 flex justify-between">
                                <div>
                                    <p className="text-purple-400 font-black text-[11px] uppercase tracking-[0.3em] mb-1">Membership Pass</p>
                                    <h3 className="text-4xl font-black tracking-tighter italic">GYMCORE <span className="text-purple-500">PRO</span></h3>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-bold opacity-50">MEMBER ID</p>
                                    <p className="font-mono font-bold tracking-widest">#{user.id}99280</p>
                                </div>
                            </div>

                            <div className="relative z-10 flex justify-between items-end">
                                <div>
                                    <p className="text-[10px] font-bold opacity-50 uppercase mb-1">Status</p>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                        <p className="font-black text-lg uppercase tracking-widest">{user.membershipStatus}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-bold opacity-50 uppercase mb-1">Expires On</p>
                                    <p className="font-black text-xl italic text-purple-400">{user.expiryDate || 'N/A'}</p>
                                </div>
                            </div>

                            {/* Decorative Elements */}
                            <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-purple-600/20 rounded-full blur-[80px]"></div>
                            <div className="absolute bottom-[-20%] left-[-10%] w-64 h-64 bg-blue-600/10 rounded-full blur-[80px]"></div>
                        </div>

                        {/* SETTINGS SECTION */}
                        <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
                            <h3 className="font-black text-slate-900 mb-6 uppercase tracking-widest text-sm">Security & Privacy</h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-all cursor-pointer group" onClick={() => setShowPasswordModal(true)}>
                                    <div className="flex items-center gap-4">
                                        <span className="text-2xl">🔑</span>
                                        <div>
                                            <p className="font-bold text-slate-900 text-sm">Change Account Password</p>
                                            <p className="text-xs text-slate-400">Keep your account secure with a strong password</p>
                                        </div>
                                    </div>
                                    <span className="text-slate-300 group-hover:text-purple-600 transition-colors">→</span>
                                </div>

                                <div className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl opacity-60">
                                    <div className="flex items-center gap-4">
                                        <span className="text-2xl">🛡️</span>
                                        <div>
                                            <p className="font-bold text-slate-900 text-sm">Two-Factor Authentication</p>
                                            <p className="text-xs text-slate-400 text-purple-500 font-bold italic">Coming Soon...</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button 
                            onClick={() => { localStorage.clear(); navigate('/login'); }}
                            className="w-full py-5 bg-red-50 text-red-600 rounded-[2rem] font-black uppercase tracking-[0.2em] text-[10px] hover:bg-red-100 transition-all border border-red-100"
                        >
                            Logout From All Devices
                        </button>
                    </div>
                </div>
            </div>

            {/* --- CHANGE PASSWORD MODAL --- */}
            {showPasswordModal && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl animate-in fade-in zoom-in duration-300">
                        <h2 className="text-2xl font-black text-slate-900 mb-2">Update Password</h2>
                        <p className="text-slate-500 text-sm mb-8">Enter your current and new password below.</p>
                        
                        <form onSubmit={handlePasswordChange} className="space-y-4">
                            <div>
                                <label className="text-[10px] font-black uppercase text-slate-400 ml-2">Old Password</label>
                                <input 
                                    type="password" required
                                    className="w-full bg-slate-50 border-none rounded-2xl p-4 mt-1 text-sm focus:ring-2 ring-purple-500 transition-all"
                                    value={passwordData.oldPassword}
                                    onChange={(e) => setPasswordData({...passwordData, oldPassword: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-black uppercase text-slate-400 ml-2">New Password</label>
                                <input 
                                    type="password" required
                                    className="w-full bg-slate-50 border-none rounded-2xl p-4 mt-1 text-sm focus:ring-2 ring-purple-500 transition-all"
                                    value={passwordData.newPassword}
                                    onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                                />
                            </div>
                            <div className="flex gap-4 mt-8">
                                <button type="button" onClick={() => setShowPasswordModal(false)} className="flex-1 py-4 font-bold text-slate-400 hover:text-slate-600 transition-colors">Cancel</button>
                                <button type="submit" disabled={loading} className="flex-1 py-4 bg-purple-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-purple-200 hover:bg-purple-700">
                                    {loading ? 'Updating...' : 'Save Password'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Profile;