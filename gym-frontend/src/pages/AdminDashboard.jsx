// import React, { useEffect, useState, useRef } from 'react';
// import axios from 'axios';
// import * as XLSX from 'xlsx';
// import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// const AdminDashboard = () => {
//     // 1. All States
//     const [allBookings, setAllBookings] = useState([]);
//     const [trainers, setTrainers] = useState([]);
//     const [allUsers, setAllUsers] = useState([]);
//     const [allClasses, setAllClasses] = useState([]);
//     const [notifications, setNotifications] = useState([]);
//     const [stats, setStats] = useState({ activeMembers: 0, totalRevenue: 0, totalClasses: 0, totalBookings: 0 });
//     const [activeTab, setActiveTab] = useState('bookings');
//     const [searchTerm, setSearchTerm] = useState('');
    
//     // NEW: Editing State to handle Updates
//     const [editingItem, setEditingItem] = useState(null); 

//     const [newTrainer, setNewTrainer] = useState({ name: '', specialty: '', contact: '' });
//     const [newClass, setNewClass] = useState({ className: '', scheduleTime: '', capacity: '', trainerId: '' });

//     // Auth Config
//     const user = JSON.parse(localStorage.getItem('user'));
//     const config = { auth: { username: user?.email, password: user?.password } };

//     // 2. Fetch Data
//     const fetchData = async () => {
//         try {
//             const results = await Promise.allSettled([
//                 axios.get('http://localhost:8081/bookings/all', config),
//                 axios.get('http://localhost:8081/trainers/all', config),
//                 axios.get('http://localhost:8081/users/admin/stats', config),
//                 axios.get('http://localhost:8081/users/admin/all-users', config),
//                 axios.get('http://localhost:8081/classes/all', config),
//                 axios.get('http://localhost:8081/notifications/all', config)
//             ]);

//             if (results[0].status === 'fulfilled') setAllBookings(results[0].value.data);
//             if (results[1].status === 'fulfilled') setTrainers(results[1].value.data);
//             if (results[2].status === 'fulfilled') setStats(results[2].value.data);
//             if (results[3].status === 'fulfilled') setAllUsers(results[3].value.data);
//             if (results[4].status === 'fulfilled') setAllClasses(results[4].value.data);
//             if (results[5].status === 'fulfilled') setNotifications(results[5].value.data);
//         } catch (err) { console.error("Fetch Error:", err); }
//     };

//     useEffect(() => { if (user) fetchData(); }, []);

//     // 3. Action Handlers (Delete & Toggle)
//     const handleDeleteUser = async (id) => {
//         if (!window.confirm("Bhai, pakka is member ko nikalna hai?")) return;
//         try {
//             await axios.delete(`http://localhost:8081/users/admin/delete/${id}`, config);
//             fetchData();
//         } catch (err) { alert("Delete fail!"); }
//     };

//     const handleDeleteTrainer = async (id) => {
//         if (!window.confirm("Trainer delete karne se classes affect ho sakti hain. Karein?")) return;
//         try {
//             await axios.delete(`http://localhost:8081/trainers/delete/${id}`, config);
//             fetchData();
//         } catch (err) { alert("Trainer delete fail!"); }
//     };

//     const handleDeleteClass = async (id) => {
//         if (!window.confirm("Bhai, ye session permanent delete kar dein?")) return;
//         try {
//             await axios.delete(`http://localhost:8081/classes/delete/${id}`, config);
//             fetchData();
//         } catch (err) { alert("Class delete fail!"); }
//     };

//     const handleToggleStatus = async (id, currentStatus) => {
//         const newStatus = currentStatus === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
//         try {
//             await axios.put(`http://localhost:8081/users/admin/update-status/${id}`, { status: newStatus }, config);
//             fetchData();
//         } catch (err) { alert("Status change fail!"); }
//     };

//     // 4. Edit Logic
//     const startEditTrainer = (t) => {
//         setEditingItem({ type: 'trainer', id: t.id });
//         setNewTrainer({ name: t.name, specialty: t.specialty, contact: t.contact });
//         setActiveTab('add_trainer');
//     };

//     const startEditClass = (c) => {
//         setEditingItem({ type: 'class', id: c.id });
//         setNewClass({ className: c.className, scheduleTime: c.scheduleTime, capacity: c.capacity, trainerId: c.trainerId });
//         setActiveTab('add_class');
//     };

//     // 5. Submit Handlers (Create & Update)
//     const handleTrainerSubmit = async (e) => {
//         e.preventDefault();
//         try {
//             if (editingItem?.type === 'trainer') {
//                 await axios.put(`http://localhost:8081/trainers/update/${editingItem.id}`, newTrainer, config);
//                 alert("✅ Trainer Updated!");
//             } else {
//                 await axios.post('http://localhost:8081/trainers/add', newTrainer, config);
//                 alert("✅ Trainer Added!");
//             }
//             setNewTrainer({ name: '', specialty: '', contact: '' });
//             setEditingItem(null);
//             fetchData();
//         } catch (err) { alert("Error in Trainer operation!"); }
//     };

//     const handleClassSubmit = async (e) => {
//         e.preventDefault();
//         const payload = { ...newClass, capacity: parseInt(newClass.capacity), trainerId: parseInt(newClass.trainerId) };
//         try {
//             if (editingItem?.type === 'class') {
//                 await axios.put(`http://localhost:8081/classes/update/${editingItem.id}`, payload, config);
//                 alert("✅ Class Updated!");
//             } else {
//                 await axios.post(`http://localhost:8081/classes/create`, payload, config);
//                 alert("✅ Class Published!");
//             }
//             setNewClass({ className: '', scheduleTime: '', capacity: '', trainerId: '' });
//             setEditingItem(null);
//             fetchData();
//         } catch (err) { alert("Error in Class operation!"); }
//     };

//     const downloadExcelReport = () => {
//         if (allBookings.length === 0) return alert("Bhai, data hi nahi hai!");
//         const worksheet = XLSX.utils.json_to_sheet(allBookings);
//         const workbook = XLSX.utils.book_new();
//         XLSX.utils.book_append_sheet(workbook, worksheet, "GymBookings");
//         XLSX.writeFile(workbook, "Gym_Report.xlsx");
//     };

//     const filteredUsers = allUsers.filter(u => 
//         u.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
//         u.email?.toLowerCase().includes(searchTerm.toLowerCase())
//     );

//     return (
//         <div className="bg-slate-50 min-h-screen font-sans text-slate-900 pb-20">
//             {/* NAV BAR */}
//             <nav className="bg-slate-900 text-white p-5 px-10 flex justify-between items-center shadow-xl sticky top-0 z-50">
//                 <h1 className="text-2xl font-black italic text-blue-400 tracking-tighter">GYMCORE ADMIN</h1>
//                 <div className="flex items-center gap-6">
//                     <div className="relative group cursor-pointer">
//                         <span className="text-xl">🔔</span>
//                         {notifications.length > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-[8px] w-4 h-4 rounded-full flex items-center justify-center border-2 border-slate-900">{notifications.length}</span>}
//                     </div>
//                     <button onClick={() => { localStorage.clear(); window.location.href = '/login' }} className="text-xs font-black bg-red-500/10 text-red-400 px-4 py-2 rounded-lg hover:bg-red-500 hover:text-white transition-all">LOGOUT</button>
//                 </div>
//             </nav>

//             <main className="max-w-7xl mx-auto p-6 md:p-10">
//                 <div className="flex justify-between items-center mb-8">
//                     <h2 className="text-4xl font-black text-slate-900">Dashboard</h2>
//                     <button onClick={downloadExcelReport} className="bg-green-600/10 text-green-600 px-4 py-2 rounded-xl font-black text-[10px] border border-green-600/20 hover:bg-green-600 hover:text-white transition-all flex items-center gap-2">📊 EXPORT EXCEL</button>
//                 </div>

//                 {/* STATS */}
//                 <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
//                     <StatCard title="Revenue" value={`₹${stats.totalRevenue}`} subtitle="Total Earnings 💸" color="border-green-500" />
//                     <StatCard title="Active Members" value={stats.activeMembers} subtitle="Paid Users 👥" color="border-blue-500" />
//                     <StatCard title="Classes" value={stats.totalClasses} subtitle="Sessions 🏋️" color="border-purple-500" />
//                     <StatCard title="Bookings" value={stats.totalBookings} subtitle="Crowd 📈" color="border-orange-500" />
//                 </div>

//                 {/* TABS */}
//                 <div className="flex flex-wrap gap-2 mb-8">
//                     {['bookings', 'members', 'trainers_list', 'classes_list', 'add_trainer', 'add_class'].map(tab => (
//                         <button key={tab} onClick={() => { setActiveTab(tab); setEditingItem(null); }} className={`px-5 py-2.5 rounded-2xl font-bold capitalize transition-all text-xs ${activeTab === tab ? 'bg-slate-900 text-white shadow-lg' : 'bg-white text-slate-500 border border-slate-200'}`}>
//                             {tab.replace('_', ' ')}
//                         </button>
//                     ))}
//                     <input type="text" placeholder="🔍 Search members..." className="ml-auto p-3 px-6 rounded-2xl border border-slate-200 bg-white text-sm w-full md:w-64" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
//                 </div>

//                 {/* CONTENT AREA */}
//                 <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden min-h-[400px]">
//                     {activeTab === 'bookings' && <BookingTable data={allBookings} />}
//                     {activeTab === 'members' && <MemberTable data={filteredUsers} onDelete={handleDeleteUser} onToggleStatus={handleToggleStatus} />}
//                     {activeTab === 'trainers_list' && <TrainerListTable trainers={trainers} onEdit={startEditTrainer} onDelete={handleDeleteTrainer} />}
//                     {activeTab === 'classes_list' && <ClassListTable classes={allClasses} onEdit={startEditClass} onDelete={handleDeleteClass} />}
//                     {activeTab === 'add_trainer' && <TrainerForm onSubmit={handleTrainerSubmit} state={newTrainer} setState={setNewTrainer} isEditing={!!editingItem} />}
//                     {activeTab === 'add_class' && <ClassForm onSubmit={handleClassSubmit} state={newClass} setState={setNewClass} trainers={trainers} isEditing={!!editingItem} />}
//                 </div>
//             </main>
//         </div>
//     );
// };

// // --- SUB-COMPONENTS ---

// const StatCard = ({ title, value, subtitle, color }) => (
//     <div className={`bg-white p-6 rounded-[2.5rem] shadow-xl border-b-8 ${color} transition-all hover:-translate-y-1`}>
//         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{title}</p>
//         <h2 className="text-3xl font-black">{value || 0}</h2>
//         <p className="text-[10px] font-bold mt-1 text-slate-500">{subtitle}</p>
//     </div>
// );

// const MemberTable = ({ data, onDelete, onToggleStatus }) => (
//     <table className="w-full text-left">
//         <thead className="bg-slate-50 text-[10px] text-slate-400 font-black uppercase">
//             <tr><th className="px-8 py-5">Member</th><th className="px-8 py-5">Plan</th><th className="px-8 py-5">Status</th><th className="px-8 py-5 text-right">Actions</th></tr>
//         </thead>
//         <tbody className="divide-y divide-slate-100">
//             {data.map(u => (
//                 <tr key={u.id} className="hover:bg-slate-50 group">
//                     <td className="px-8 py-4 font-bold text-sm">{u.firstName} {u.lastName}<br/><span className="text-[10px] font-normal text-slate-400">{u.email}</span></td>
//                     <td className="px-8 py-4 font-black text-blue-600 text-xs uppercase">{u.membershipPlan?.planName || 'NONE'}</td>
//                     <td className="px-8 py-4">
//                         <button onClick={() => onToggleStatus(u.id, u.membershipStatus)} className={`px-4 py-1 rounded-full text-[9px] font-black ${u.membershipStatus === 'ACTIVE' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>{u.membershipStatus || 'INACTIVE'}</button>
//                     </td>
//                     <td className="px-8 py-4 text-right">
//                         <button onClick={() => onDelete(u.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">🗑️</button>
//                     </td>
//                 </tr>
//             ))}
//         </tbody>
//     </table>
// );

// const TrainerListTable = ({ trainers, onEdit, onDelete }) => (
//     <table className="w-full text-left">
//         <thead className="bg-slate-50 text-[10px] text-slate-400 font-black uppercase">
//             <tr><th className="px-8 py-5">Trainer Name</th><th className="px-8 py-5">Specialty</th><th className="px-8 py-5 text-right">Actions</th></tr>
//         </thead>
//         <tbody className="divide-y divide-slate-100">
//             {trainers.map(t => (
//                 <tr key={t.id} className="hover:bg-slate-50">
//                     <td className="px-8 py-6 font-black text-sm">{t.name}</td>
//                     <td className="px-8 py-6 font-bold text-purple-600 text-[10px] uppercase">{t.specialty}</td>
//                     <td className="px-8 py-6 text-right space-x-2">
//                         <button onClick={() => onEdit(t)} className="p-2 text-blue-500 bg-blue-50 rounded-lg">✏️ Edit</button>
//                         <button onClick={() => onDelete(t.id)} className="p-2 text-red-500 bg-red-50 rounded-lg">🗑️ Delete</button>
//                     </td>
//                 </tr>
//             ))}
//         </tbody>
//     </table>
// );

// const ClassListTable = ({ classes, onEdit, onDelete }) => (
//     <table className="w-full text-left">
//         <thead className="bg-slate-50 text-[10px] text-slate-400 font-black uppercase">
//             <tr><th className="px-8 py-5">Session</th><th className="px-8 py-5">Time</th><th className="px-8 py-5">Capacity</th><th className="px-8 py-5 text-right">Actions</th></tr>
//         </thead>
//         <tbody className="divide-y divide-slate-100">
//             {classes.map(c => (
//                 <tr key={c.id} className="hover:bg-slate-50">
//                     <td className="px-8 py-4 font-bold text-sm">{c.className}</td>
//                     <td className="px-8 py-4 text-xs font-bold text-slate-400">{c.scheduleTime}</td>
//                     <td className="px-8 py-4 font-black text-blue-600">{c.capacity}</td>
//                     <td className="px-8 py-4 text-right space-x-2">
//                         <button onClick={() => onEdit(c)} className="p-2 text-blue-500 bg-blue-50 rounded-lg">✏️ Edit</button>
//                         <button onClick={() => onDelete(c.id)} className="p-2 text-red-500 bg-red-50 rounded-lg">🗑️ Delete</button>
//                     </td>
//                 </tr>
//             ))}
//         </tbody>
//     </table>
// );

// const TrainerForm = ({ onSubmit, state, setState, isEditing }) => (
//     <div className="p-10 max-w-4xl">
//         <h3 className="text-xl font-black mb-6 uppercase text-slate-800">{isEditing ? 'Update Trainer ✏️' : 'Register New Trainer 🦾'}</h3>
//         <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <input type="text" placeholder="Full Name" className="p-4 bg-slate-50 rounded-2xl border border-slate-200 focus:border-blue-400 outline-none" value={state.name} onChange={(e) => setState({ ...state, name: e.target.value })} required />
//             <input type="text" placeholder="Specialty" className="p-4 bg-slate-50 rounded-2xl border border-slate-200 focus:border-blue-400 outline-none" value={state.specialty} onChange={(e) => setState({ ...state, specialty: e.target.value })} required />
//             <input type="text" placeholder="Contact" className="p-4 bg-slate-50 rounded-2xl border border-slate-200 focus:border-blue-400 outline-none" value={state.contact} onChange={(e) => setState({ ...state, contact: e.target.value })} required />
//             <button type="submit" className={`p-5 rounded-2xl font-black text-white transition-all ${isEditing ? 'bg-blue-600' : 'bg-slate-900'}`}>{isEditing ? 'UPDATE TRAINER' : 'SAVE TRAINER'}</button>
//         </form>
//     </div>
// );

// const ClassForm = ({ onSubmit, state, setState, trainers, isEditing }) => (
//     <div className="p-10">
//         <h3 className="text-xl font-black mb-6 uppercase text-slate-800">{isEditing ? 'Update Session ✏️' : 'Publish New Session 🏋️'}</h3>
//         <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//             <input type="text" placeholder="Class Name" className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none" value={state.className} onChange={(e) => setState({ ...state, className: e.target.value })} required />
//             <input type="text" placeholder="Time" className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none" value={state.scheduleTime} onChange={(e) => setState({ ...state, scheduleTime: e.target.value })} required />
//             <input type="number" placeholder="Capacity" className="p-4 bg-slate-50 rounded-2xl border border-slate-200 outline-none" value={state.capacity} onChange={(e) => setState({ ...state, capacity: e.target.value })} required />
//             <select className="p-4 bg-slate-50 rounded-2xl border border-slate-200 font-bold" value={state.trainerId} onChange={(e) => setState({ ...state, trainerId: e.target.value })} required>
//                 <option value="">Select Trainer</option>
//                 {trainers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
//             </select>
//             <button type="submit" className={`lg:col-span-4 p-5 rounded-2xl font-black text-white transition-all ${isEditing ? 'bg-orange-600' : 'bg-blue-600'}`}>{isEditing ? 'UPDATE SESSION' : 'CREATE SESSION'}</button>
//         </form>
//     </div>
// );

// const BookingTable = ({ data }) => (
//     <table className="w-full text-left">
//         <thead className="bg-slate-50 text-[10px] text-slate-400 font-black uppercase">
//             <tr><th className="px-8 py-5">Member</th><th className="px-8 py-5">Class Details</th><th className="px-8 py-5">Time</th></tr>
//         </thead>
//         <tbody className="divide-y divide-slate-100">
//             {data.map(b => (
//                 <tr key={b.bookingId} className="hover:bg-slate-50">
//                     <td className="px-8 py-4 font-bold text-sm">{b.userName}</td>
//                     <td className="px-8 py-4 text-blue-600 font-bold text-sm">{b.className} <span className="block text-[9px] text-slate-400 font-normal">by {b.trainerName}</span></td>
//                     <td className="px-8 py-4 text-slate-400 text-xs font-bold">{b.scheduleTime}</td>
//                 </tr>
//             ))}
//         </tbody>
//     </table>
// );

// export default AdminDashboard;

import React, { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import * as XLSX from 'xlsx';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const AdminDashboard = () => {
    // 1. States
    const [allBookings, setAllBookings] = useState([]);
    const [trainers, setTrainers] = useState([]);
    const [allUsers, setAllUsers] = useState([]);
    const [allClasses, setAllClasses] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [stats, setStats] = useState({ activeMembers: 0, totalRevenue: 0, totalClasses: 0, totalBookings: 0 });
    const [activeTab, setActiveTab] = useState('bookings');
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(false);
    const [editingItem, setEditingItem] = useState(null); 

    const [newTrainer, setNewTrainer] = useState({ name: '', specialty: '', contact: '' });
    const [newClass, setNewClass] = useState({ className: '', scheduleTime: '', capacity: '', trainerId: '' });

    // Auth Config
    const user = JSON.parse(localStorage.getItem('user'));
    const config = { auth: { username: user?.email, password: user?.password } };

    // 2. Fetch Data with Error Handling
    const fetchData = async () => {
        setLoading(true);
        try {
            const results = await Promise.allSettled([
                axios.get('http://localhost:8081/bookings/all', config),
                axios.get('http://localhost:8081/trainers/all', config),
                axios.get('http://localhost:8081/users/admin/stats', config),
                axios.get('http://localhost:8081/users/admin/all-users', config),
                axios.get('http://localhost:8081/classes/all', config),
                axios.get('http://localhost:8081/notifications/all', config)
            ]);

            if (results[0].status === 'fulfilled') setAllBookings(results[0].value.data);
            if (results[1].status === 'fulfilled') setTrainers(results[1].value.data);
            if (results[2].status === 'fulfilled') setStats(results[2].value.data);
            if (results[3].status === 'fulfilled') setAllUsers(results[3].value.data);
            if (results[4].status === 'fulfilled') setAllClasses(results[4].value.data);
            if (results[5].status === 'fulfilled') setNotifications(results[5].value.data);
        } catch (err) { 
            console.error("Fetch Error:", err);
            alert("Bhai, data load nahi ho raha. Check karo backend chal raha hai?");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { if (user) fetchData(); }, []);

    // 3. Search Optimization
    const filteredUsers = useMemo(() => {
        return allUsers.filter(u => 
            u.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
            u.email?.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [allUsers, searchTerm]);

    // 4. Action Handlers
    const handleDeleteUser = async (id) => {
        if (!window.confirm("Bhai, pakka nikalna hai? Action wapas nahi hoga!")) return;
        try {
            await axios.delete(`http://localhost:8081/users/admin/delete/${id}`, config);
            setAllUsers(prev => prev.filter(u => u.id !== id));
            alert("✅ User Deleted!");
        } catch (err) { alert("Delete fail! User ke bookings check karo."); }
    };

    const handleToggleStatus = async (id, currentStatus) => {
        const newStatus = currentStatus === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
        try {
            await axios.put(`http://localhost:8081/users/admin/update-status/${id}`, { status: newStatus }, config);
            fetchData();
        } catch (err) { alert("Status change fail!"); }
    };

    // 5. Submit Logic (Trainer & Class)
    const handleTrainerSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingItem?.type === 'trainer') {
                await axios.put(`http://localhost:8081/trainers/update/${editingItem.id}`, newTrainer, config);
            } else {
                await axios.post('http://localhost:8081/trainers/add', newTrainer, config);
            }
            setNewTrainer({ name: '', specialty: '', contact: '' });
            setEditingItem(null);
            fetchData();
            alert("✅ Action Successful!");
        } catch (err) { alert("Trainer error!"); }
    };

    const handleClassSubmit = async (e) => {
        e.preventDefault();
        const payload = { ...newClass, capacity: parseInt(newClass.capacity), trainerId: parseInt(newClass.trainerId) };
        try {
            if (editingItem?.type === 'class') {
                await axios.put(`http://localhost:8081/classes/update/${editingItem.id}`, payload, config);
            } else {
                await axios.post(`http://localhost:8081/classes/create`, payload, config);
            }
            setNewClass({ className: '', scheduleTime: '', capacity: '', trainerId: '' });
            setEditingItem(null);
            fetchData();
            alert("✅ Session Updated!");
        } catch (err) { alert("Class error!"); }
    };

    const downloadExcelReport = () => {
        const reportData = allBookings.map(b => ({
            'Member': b.userName, 'Class': b.className, 'Trainer': b.trainerName, 'Time': b.scheduleTime
        }));
        const worksheet = XLSX.utils.json_to_sheet(reportData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "GymBookings");
        XLSX.writeFile(workbook, `Gym_Report_${new Date().toLocaleDateString()}.xlsx`);
    };

    return (
        <div className="bg-slate-50 min-h-screen font-sans text-slate-900 pb-20">
            {/* NAV BAR */}
            <nav className="bg-slate-900 text-white p-5 px-10 flex justify-between items-center shadow-xl sticky top-0 z-50">
                <h1 className="text-2xl font-black italic text-blue-400 tracking-tighter">GYMCORE <span className="text-white not-italic font-light">ADMIN</span></h1>
                <div className="flex items-center gap-6">
                    <button onClick={() => { localStorage.clear(); window.location.href = '/login' }} className="text-[10px] font-black bg-red-500/10 text-red-400 px-4 py-2 rounded-lg hover:bg-red-500 hover:text-white transition-all">LOGOUT</button>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto p-6 md:p-10">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tight">Admin Dashboard</h2>
                        <p className="text-slate-400 font-bold text-xs uppercase mt-1">Manage users, trainers and sessions</p>
                    </div>
                    <button onClick={downloadExcelReport} className="bg-green-600 text-white px-6 py-3 rounded-2xl font-black text-[10px] hover:shadow-lg hover:bg-green-700 transition-all">📊 EXPORT REPORT</button>
                </div>

                {/* STATS SECTION */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                    <StatCard title="Revenue" value={`₹${stats.totalRevenue}`} color="border-green-500" icon="💰" />
                    <StatCard title="Active Members" value={stats.activeMembers} color="border-blue-500" icon="👥" />
                    <StatCard title="Total Classes" value={stats.totalClasses} color="border-purple-500" icon="🏋️" />
                    <StatCard title="Total Bookings" value={stats.totalBookings} color="border-orange-500" icon="📈" />
                </div>

                {/* CHARTS SECTION */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                    <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 h-[400px]">
                        <h3 className="text-lg font-black mb-6 flex items-center gap-2">
                            <span className="w-2 h-6 bg-blue-500 rounded-full"></span> 
                            Class Attendance Flow
                        </h3>
                        <ResponsiveContainer width="100%" height="90%">
                            <BarChart data={allClasses.slice(0, 6).map(c => ({ name: c.className.substring(0,8), cap: c.capacity }))}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold'}} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '15px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                                <Bar dataKey="cap" fill="#3b82f6" radius={[10, 10, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    
                    <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-xl flex flex-col justify-between">
                        <div>
                            <h3 className="text-lg font-black mb-2 italic text-blue-400 underline decoration-2">LATEST UPDATES</h3>
                            <div className="space-y-4 mt-6">
                                {notifications.slice(0, 3).map((n, i) => (
                                    <div key={i} className="bg-white/5 p-4 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                                        <p className="text-[9px] font-black text-blue-300 uppercase tracking-widest">{n.type || 'Activity'}</p>
                                        <p className="text-xs text-slate-200 mt-1 leading-relaxed">{n.message}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <button className="w-full py-4 mt-4 bg-white/10 text-white rounded-2xl font-bold text-[10px] tracking-widest hover:bg-white/20">VIEW ALL ACTIVITY</button>
                    </div>
                </div>

                {/* TAB CONTROLS */}
                <div className="flex flex-wrap gap-2 mb-8 items-center">
                    {['bookings', 'members', 'trainers_list', 'classes_list', 'add_trainer', 'add_class'].map(tab => (
                        <button key={tab} onClick={() => { setActiveTab(tab); setEditingItem(null); }} className={`px-5 py-2.5 rounded-2xl font-bold capitalize transition-all text-xs ${activeTab === tab ? 'bg-slate-900 text-white shadow-lg scale-105' : 'bg-white text-slate-500 border border-slate-200 hover:border-slate-400'}`}>
                            {tab.replace('_', ' ')}
                        </button>
                    ))}
                    <div className="ml-auto w-full md:w-auto mt-4 md:mt-0 relative">
                        <input type="text" placeholder="Search members..." className="p-3 px-6 pl-10 rounded-2xl border border-slate-200 bg-white text-sm w-full md:w-64 focus:ring-2 focus:ring-blue-400 outline-none transition-all" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                        <span className="absolute left-4 top-3.5 opacity-30 text-xs">🔍</span>
                    </div>
                </div>

                {/* TABLE CONTAINER */}
                <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden min-h-[400px]">
                    {loading ? (
                        <div className="flex items-center justify-center h-64 font-black italic text-slate-300 animate-pulse">LOADING SYSTEM DATA...</div>
                    ) : (
                        <>
                            {activeTab === 'bookings' && <BookingTable data={allBookings} />}
                            {activeTab === 'members' && <MemberTable data={filteredUsers} onDelete={handleDeleteUser} onToggleStatus={handleToggleStatus} />}
                            {activeTab === 'trainers_list' && <TrainerListTable trainers={trainers} onEdit={(t) => { setEditingItem({type: 'trainer', id: t.id}); setNewTrainer(t); setActiveTab('add_trainer'); }} onDelete={fetchData} config={config} />}
                            {activeTab === 'classes_list' && <ClassListTable classes={allClasses} onEdit={(c) => { setEditingItem({type: 'class', id: c.id}); setNewClass(c); setActiveTab('add_class'); }} onDelete={fetchData} config={config} />}
                            {activeTab === 'add_trainer' && <TrainerForm onSubmit={handleTrainerSubmit} state={newTrainer} setState={setNewTrainer} isEditing={!!editingItem} />}
                            {activeTab === 'add_class' && <ClassForm onSubmit={handleClassSubmit} state={newClass} setState={setNewClass} trainers={trainers} isEditing={!!editingItem} />}
                        </>
                    )}
                </div>
            </main>
        </div>
    );
};

// --- HELPER SUB-COMPONENTS ---

const StatCard = ({ title, value, color, icon }) => (
    <div className={`bg-white p-6 rounded-[2rem] shadow-md border-l-8 ${color} transition-transform hover:-translate-y-1`}>
        <div className="flex justify-between items-start">
            <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{title}</p>
                <h2 className="text-3xl font-black text-slate-800">{value}</h2>
            </div>
            <span className="text-2xl bg-slate-50 p-2 rounded-xl">{icon}</span>
        </div>
    </div>
);

const BookingTable = ({ data }) => (
    <div className="overflow-x-auto">
        <table className="w-full text-left">
            <thead className="bg-slate-50 text-[10px] text-slate-400 font-black uppercase">
                <tr><th className="px-8 py-5">Member Name</th><th className="px-8 py-5">Session & Trainer</th><th className="px-8 py-5">Timing</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100 italic">
                {data.map(b => (
                    <tr key={b.bookingId} className="hover:bg-slate-50 group transition-colors">
                        <td className="px-8 py-5 font-bold text-slate-700">{b.userName}</td>
                        <td className="px-8 py-5">
                            <span className="text-blue-600 font-black text-sm uppercase">{b.className}</span>
                            <span className="block text-[9px] text-slate-400 font-bold not-italic tracking-tighter">COACH: {b.trainerName}</span>
                        </td>
                        <td className="px-8 py-5 text-slate-500 font-mono text-xs">{b.scheduleTime}</td>
                    </tr>
                ))}
            </tbody>
        </table>
        {data.length === 0 && <div className="p-20 text-center text-slate-300 font-bold">No bookings found yet.</div>}
    </div>
);

const MemberTable = ({ data, onDelete, onToggleStatus }) => (
    <div className="overflow-x-auto">
        <table className="w-full text-left">
            <thead className="bg-slate-50 text-[10px] text-slate-400 font-black uppercase">
                <tr><th className="px-8 py-5">Member</th><th className="px-8 py-5">Subscription</th><th className="px-8 py-5">Status</th><th className="px-8 py-5 text-right">Actions</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
                {data.map(u => (
                    <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-8 py-4">
                            <div className="font-black text-slate-800 text-sm">{u.firstName} {u.lastName}</div>
                            <div className="text-[10px] text-slate-400 font-medium">{u.email}</div>
                        </td>
                        <td className="px-8 py-4 font-black text-blue-600 text-[10px] tracking-widest uppercase">{u.membershipPlan?.planName || 'NO PLAN'}</td>
                        <td className="px-8 py-4">
                            <button onClick={() => onToggleStatus(u.id, u.membershipStatus)} className={`px-4 py-1.5 rounded-full text-[9px] font-black tracking-widest transition-all ${u.membershipStatus === 'ACTIVE' ? 'bg-green-100 text-green-600 hover:bg-green-200' : 'bg-red-100 text-red-600 hover:bg-red-200'}`}>{u.membershipStatus || 'INACTIVE'}</button>
                        </td>
                        <td className="px-8 py-4 text-right">
                            <button onClick={() => onDelete(u.id)} className="p-2.5 text-red-400 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all">🗑️</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

// Form Components
const TrainerForm = ({ onSubmit, state, setState, isEditing }) => (
    <div className="p-12 max-w-2xl mx-auto">
        <h3 className="text-2xl font-black mb-8 italic uppercase text-slate-800 border-b-4 border-blue-500 inline-block">{isEditing ? 'Modify Trainer' : 'Add New Trainer'}</h3>
        <form onSubmit={onSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Trainer Name</label>
                    <input type="text" className="w-full p-4 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-blue-400 focus:bg-white outline-none transition-all font-bold" value={state.name} onChange={(e) => setState({ ...state, name: e.target.value })} required />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Specialty</label>
                    <input type="text" className="w-full p-4 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-blue-400 focus:bg-white outline-none transition-all font-bold" value={state.specialty} onChange={(e) => setState({ ...state, specialty: e.target.value })} required />
                </div>
            </div>
            <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Contact Info</label>
                <input type="text" className="w-full p-4 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-blue-400 focus:bg-white outline-none transition-all font-bold" value={state.contact} onChange={(e) => setState({ ...state, contact: e.target.value })} required />
            </div>
            <button type="submit" className={`w-full p-5 rounded-2xl font-black text-white tracking-[0.2em] shadow-xl transition-all active:scale-95 ${isEditing ? 'bg-orange-500 hover:bg-orange-600' : 'bg-slate-900 hover:bg-slate-800'}`}>{isEditing ? 'UPDATE TRAINER RECORD' : 'SAVE TRAINER TO SYSTEM'}</button>
        </form>
    </div>
);

// Trainer List, Class List, Class Form components are similar - use consistent styling.
const TrainerListTable = ({ trainers, onEdit, onDelete, config }) => (
    <table className="w-full text-left">
        <thead className="bg-slate-50 text-[10px] text-slate-400 font-black uppercase">
            <tr><th className="px-8 py-5">Trainer Name</th><th className="px-8 py-5">Specialty</th><th className="px-8 py-5 text-right">Actions</th></tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
            {trainers.map(t => (
                <tr key={t.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-8 py-6 font-black text-slate-800 text-sm">{t.name}</td>
                    <td className="px-8 py-6 font-bold text-purple-600 text-[10px] uppercase tracking-widest">{t.specialty}</td>
                    <td className="px-8 py-6 text-right space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => onEdit(t)} className="text-[10px] font-black text-blue-500 hover:underline">EDIT</button>
                        <button onClick={async () => { if(window.confirm("Sure?")) { await axios.delete(`http://localhost:8081/trainers/delete/${t.id}`, config); onDelete(); } }} className="text-[10px] font-black text-red-500 hover:underline">DELETE</button>
                    </td>
                </tr>
            ))}
        </tbody>
    </table>
);

const ClassListTable = ({ classes, onEdit, onDelete, config }) => (
    <table className="w-full text-left">
        <thead className="bg-slate-50 text-[10px] text-slate-400 font-black uppercase">
            <tr><th className="px-8 py-5">Session</th><th className="px-8 py-5">Capacity</th><th className="px-8 py-5 text-right">Actions</th></tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
            {classes.map(c => (
                <tr key={c.id} className="hover:bg-slate-50 group">
                    <td className="px-8 py-5">
                        <span className="font-black text-slate-800 text-sm block">{c.className}</span>
                        <span className="text-[10px] font-bold text-slate-400">{c.scheduleTime}</span>
                    </td>
                    <td className="px-8 py-5 font-black text-blue-600 italic">{c.capacity} slots</td>
                    <td className="px-8 py-5 text-right space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => onEdit(c)} className="text-[10px] font-black text-blue-500 hover:underline">EDIT</button>
                        <button onClick={async () => { if(window.confirm("Sure?")) { await axios.delete(`http://localhost:8081/classes/delete/${c.id}`, config); onDelete(); } }} className="text-[10px] font-black text-red-500 hover:underline">DELETE</button>
                    </td>
                </tr>
            ))}
        </tbody>
    </table>
);

const ClassForm = ({ onSubmit, state, setState, trainers, isEditing }) => (
    <div className="p-12">
        <h3 className="text-2xl font-black mb-8 italic uppercase text-slate-800 border-b-4 border-orange-500 inline-block">{isEditing ? 'Update Session' : 'Create New Session'}</h3>
        <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <input type="text" placeholder="Class Name" className="p-4 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-blue-400 outline-none font-bold" value={state.className} onChange={(e) => setState({ ...state, className: e.target.value })} required />
            <input type="text" placeholder="Schedule (e.g. 6:00 AM)" className="p-4 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-blue-400 outline-none font-bold" value={state.scheduleTime} onChange={(e) => setState({ ...state, scheduleTime: e.target.value })} required />
            <input type="number" placeholder="Capacity" className="p-4 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-blue-400 outline-none font-bold" value={state.capacity} onChange={(e) => setState({ ...state, capacity: e.target.value })} required />
            <select className="p-4 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-blue-400 outline-none font-bold" value={state.trainerId} onChange={(e) => setState({ ...state, trainerId: e.target.value })} required>
                <option value="">Select Coach</option>
                {trainers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
            <button type="submit" className={`md:col-span-2 p-5 rounded-2xl font-black text-white tracking-[0.2em] shadow-xl ${isEditing ? 'bg-blue-600 hover:bg-blue-700' : 'bg-orange-500 hover:bg-orange-600'}`}>{isEditing ? 'UPDATE GYM SESSION' : 'PUBLISH GYM SESSION'}</button>
        </form>
    </div>
);

export default AdminDashboard;
