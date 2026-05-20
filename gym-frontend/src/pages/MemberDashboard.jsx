



// import { jsPDF } from "jspdf";
// import autoTable from "jspdf-autotable"; 
// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom'; // NEW: Navigation ke liye

// const MemberDashboard = () => {
//     const [classes, setClasses] = useState([]);
//     const [myBookings, setMyBookings] = useState([]); 
//     const [notifications, setNotifications] = useState([]); 
//     const [loading, setLoading] = useState(false);
//     const navigate = useNavigate(); // NEW: Hook initialize kiya
    
//     const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
    
//     const config = { 
//         auth: { 
//             username: user?.email, 
//             password: user?.password 
//         } 
//     };

//     const fetchNotifications = async () => {
//         try {
//             const res = await axios.get('http://localhost:8081/notifications/all', config);
//             setNotifications(res.data);
//         } catch (err) { console.error("Notification Error:", err); }
//     };

//     const fetchData = async () => {
//         if (!user) return;
//         try {
//             const [classRes, bookingRes] = await Promise.all([
//                 axios.get('http://localhost:8081/classes/all', config),
//                 axios.get(`http://localhost:8081/bookings/user/${user.id}`, config)
//             ]);
//             setClasses(classRes.data);
//             setMyBookings(bookingRes.data);
//         } catch (err) {
//             console.error("Fetch Error:", err);
//         }
//     };

//     useEffect(() => {
//         fetchData();
//         fetchNotifications();
//     }, []);

//     const handleBuyPlan = async (planName) => {
//         try {
//             setLoading(true);
//             const response = await axios.put(`http://localhost:8081/users/${user.id}/buy-plan?planName=${planName}`, {}, config);
//             alert(`🎉 Badhai ho! Ab aap ${planName} member hain.`);
            
//             // Backend se updated user data milta hai, use hi save karein
//             const updatedUser = { 
//                 ...user, 
//                 ...response.data, // Isme status aur expiryDate dono honge
//                 password: user.password // Password preserve karein auth ke liye
//             };
            
//             localStorage.setItem('user', JSON.stringify(updatedUser));
//             setUser(updatedUser);
//         } catch (err) {
//             alert("❌ Plan activate nahi ho paya.");
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleBook = async (classId) => {
//         if (user.membershipStatus !== 'ACTIVE') {
//             alert("⚠️ Bhai, pehle membership plan toh le lo!");
//             return;
//         }
//         setLoading(true);
//         try {
//             await axios.post(`http://localhost:8081/bookings/${user.id}/${classId}`, {}, config);
//             alert("💪 Boom! Class Booked Successfully.");
//             await fetchData();
//         } catch (error) {
//             const errorData = error.response?.data;
//             const finalMsg = typeof errorData === 'object' ? (errorData.message || "Already Booked!") : errorData;
//             alert(`❌ Error: ${finalMsg}`);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleCancel = async (bookingId) => {
//         if (window.confirm("Bhai, pakka cancel karna hai?")) {
//             try {
//                 await axios.delete(`http://localhost:8081/bookings/cancel/${bookingId}`, config);
//                 alert("🗑️ Booking Cancelled!");
//                 await fetchData();
//             } catch (error) {
//                 alert("❌ Cancellation Failed");
//             }
//         }
//     };

//     const downloadReceipt = (booking) => {
//         const doc = new jsPDF();
//         doc.setFontSize(22);
//         doc.setTextColor(126, 34, 206); 
//         doc.text("GYMCORE - OFFICIAL RECEIPT", 105, 20, { align: "center" });
        
//         doc.setFontSize(12);
//         doc.setTextColor(100);
//         doc.text(`Receipt No: #GC-${booking.bookingId}`, 20, 40);
//         doc.text(`Date: ${new Date().toLocaleDateString()}`, 160, 40);

//         autoTable(doc, {
//             startY: 50,
//             head: [['Field', 'Details']],
//             body: [
//                 ['Member Name', `${user.firstName} ${user.lastName}`],
//                 ['Class Booked', booking.className],
//                 ['Trainer', booking.trainerName],
//                 ['Schedule Time', booking.scheduleTime],
//                 ['Plan Status', user.membershipStatus],
//                 ['Amount Paid', 'Included in Plan']
//             ],
//             theme: 'striped',
//             headStyles: { fillColor: [126, 34, 206] }
//         });

//         doc.setFontSize(10);
//         doc.text("Thank you for training with GYMCORE! Stay Strong.", 105, 120, { align: "center" });
//         doc.save(`Receipt_Booking_${booking.bookingId}.pdf`);
//     };

//     return (
//         <div className="bg-slate-50 min-h-screen font-sans">
//             {/* NAV BAR */}
//             <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center border-b sticky top-0 z-50">
//                 <div className="text-2xl font-black text-purple-700 italic tracking-tighter cursor-pointer" onClick={() => navigate('/')}>GYMCORE</div>
                
//                 <div className="flex items-center gap-6">
//                     {/* NOTIFICATION SECTION */}
//                     <div className="relative group cursor-pointer mr-2">
//                         <span className="text-2xl">🔔</span>
//                         {notifications.length > 0 && (
//                             <span className="absolute -top-1 -right-1 bg-red-500 text-[8px] w-4 h-4 rounded-full flex items-center justify-center text-white font-bold border-2 border-white animate-bounce">
//                                 {notifications.length}
//                             </span>
//                         )}
//                         <div className="absolute right-0 mt-3 w-80 bg-white shadow-2xl rounded-2xl p-4 hidden group-hover:block border border-slate-100 z-[100]">
//                             <h4 className="text-xs font-black text-slate-900 mb-3 border-b pb-2 uppercase tracking-wider">Gym Announcements 📢</h4>
//                             <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
//                                 {notifications.length > 0 ? (
//                                     notifications.slice(0, 5).map(n => (
//                                         <div key={n.id} className="p-3 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors">
//                                             <p className="text-[11px] font-bold text-slate-700 leading-tight">{n.message}</p>
//                                             <p className="text-[9px] text-purple-400 mt-1 font-black">Just Now</p>
//                                         </div>
//                                     ))
//                                 ) : (
//                                     <p className="text-center py-4 text-xs text-slate-400 italic">No new updates from gym.</p>
//                                 )}
//                             </div>
//                         </div>
//                     </div>

//                     {/* USER PROFILE SECTION - UPDATED FOR NAVIGATION */}
//                     <div className="flex items-center gap-4 border-l pl-6">
//                         <div 
//                             className="text-right hidden sm:block cursor-pointer group relative"
//                             onClick={() => navigate('/profile')}
//                         >
//                             <p className="text-sm font-bold text-gray-900 group-hover:text-purple-600 transition-colors italic">
//                                 {user?.firstName} 👤
//                             </p>
//                             <p className={`text-[10px] font-black px-2 py-0.5 rounded-full inline-block ${user?.membershipStatus === 'ACTIVE' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
//                                 {user?.membershipStatus === 'ACTIVE' ? 'VIEW PROFILE' : 'INACTIVE'}
//                             </p>
//                         </div>
//                         <button onClick={() => {localStorage.clear(); window.location.href='/login'}} className="text-red-500 font-black text-xs uppercase tracking-widest hover:bg-red-50 p-2 rounded-lg transition-all">Logout</button>
//                     </div>
//                 </div>
//             </nav>

//             <main className="max-w-7xl mx-auto py-10 px-6">
//                 {/* Profile Quick Link Button */}
//                 <div className="mb-8 flex justify-end">
//                     <button 
//                         onClick={() => navigate('/profile')}
//                         className="bg-white border border-slate-200 px-5 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-wider hover:shadow-md transition-all flex items-center gap-2"
//                     >
//                         💳 Membership Card & Profile
//                     </button>
//                 </div>

//                 {/* --- MEMBERSHIP UPGRADE SECTION --- */}
//                 {user?.membershipStatus !== 'ACTIVE' && (
//                     <section className="mb-16">
//                         <div className="text-center mb-10">
//                             <h2 className="text-3xl font-black text-slate-900">UPGRADE YOUR GAME</h2>
//                             <p className="text-slate-500">Choose a plan to start booking classes</p>
//                         </div>
//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                             {[
//                                 { name: 'Silver', price: '999', features: ['All Gym Equipment', 'Locker Room'] },
//                                 { name: 'Gold', price: '4999', features: ['All Equipment', 'Trainer Support', 'Steam Bath'] },
//                                 { name: 'Platinum', price: '8999', features: ['Pro Access', 'Personal Coach', 'Diet Plan', 'Sauna'] }
//                             ].map((plan) => (
//                                 <div key={plan.name} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col hover:border-purple-400 transition-all">
//                                     <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
//                                     <div className="text-4xl font-black mb-6">₹{plan.price}</div>
//                                     <ul className="space-y-3 mb-8 flex-1">
//                                         {plan.features.map(f => <li key={f} className="text-sm text-slate-600">✅ {f}</li>)}
//                                     </ul>
//                                     <button onClick={() => handleBuyPlan(plan.name)} disabled={loading} className="w-full py-4 bg-purple-600 text-white rounded-2xl font-bold hover:bg-purple-700 shadow-lg">
//                                         Buy {plan.name}
//                                     </button>
//                                 </div>
//                             ))}
//                         </div>
//                     </section>
//                 )}

//                 {/* --- MY WORKOUTS SECTION --- */}
//                 <section className="mb-12">
//                     <h2 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-3">
//                         <span className="bg-purple-600 w-2 h-8 rounded-full"></span>
//                         MY SCHEDULED WORKOUTS
//                     </h2>
//                     {myBookings.length > 0 ? (
//                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                             {myBookings.map((b) => (
//                                 <div key={b.bookingId} className="bg-white p-6 rounded-3xl border border-purple-100 shadow-sm flex justify-between items-center group hover:shadow-md transition-all">
//                                     <div>
//                                         <h3 className="font-bold text-slate-900">{b.className}</h3>
//                                         <p className="text-xs text-slate-500 font-medium">{b.scheduleTime} • Coach {b.trainerName}</p>
//                                     </div>
//                                     <div className="flex flex-col items-end gap-1">
//                                         <button onClick={() => downloadReceipt(b)} className="text-blue-600 text-[10px] font-black uppercase hover:bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100 transition-all">
//                                             📄 Receipt
//                                         </button>
//                                         <button onClick={() => handleCancel(b.bookingId)} className="text-red-400 text-[9px] font-bold hover:text-red-600 px-2 py-1">
//                                             Cancel Booking
//                                         </button>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     ) : (
//                         <div className="bg-slate-100 border-2 border-dashed border-slate-300 p-12 rounded-[2.5rem] text-center text-slate-500 font-bold">
//                             No active bookings. Start exploring classes below!
//                         </div>
//                     )}
//                 </section>

//                 <hr className="mb-12 border-slate-200" />

//                 {/* --- EXPLORE CLASSES SECTION --- */}
//                 <section>
//                     <h2 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
//                         <span className="bg-blue-500 w-2 h-8 rounded-full"></span>
//                         EXPLORE CLASSES
//                     </h2>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//                         {classes.map((cls) => (
//                             <div key={cls.id} className="bg-white rounded-[2rem] shadow-xl border border-transparent hover:border-blue-400 transition-all p-8 flex flex-col group">
//                                 <div className="flex justify-between items-start mb-6">
//                                     <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">{cls.className}</h3>
//                                     <span className="bg-blue-50 text-blue-700 text-[10px] font-black px-3 py-1 rounded-full">{cls.scheduleTime}</span>
//                                 </div>
//                                 <div className="space-y-3 mb-8 text-sm">
//                                     <div className="flex justify-between items-center"><span className="text-slate-400 font-medium">Coach</span><span className="font-bold text-slate-700">{cls.trainerName}</span></div>
//                                     <div className="flex justify-between items-center"><span className="text-slate-400 font-medium">Available Spots</span><span className={`font-black ${cls.capacity < 5 ? 'text-red-500' : 'text-green-600'}`}>{cls.capacity} Left</span></div>
//                                 </div>
//                                 <button 
//                                     onClick={() => handleBook(cls.id)} 
//                                     disabled={cls.capacity <= 0 || loading}
//                                     className={`w-full py-4 rounded-2xl font-black transition-all uppercase tracking-wider text-xs
//                                         ${cls.capacity > 0 ? 'bg-slate-900 text-white hover:bg-blue-600 shadow-xl' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
//                                 >
//                                     {cls.capacity > 0 ? "Reserve My Spot" : "Fully Booked"}
//                                 </button>
//                             </div>
//                         ))}
//                     </div>
//                 </section>
//             </main>
//         </div>
//     );
// };

// export default MemberDashboard;


// import { jsPDF } from "jspdf";
// import autoTable from "jspdf-autotable"; 
// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const MemberDashboard = () => {
//     const [classes, setClasses] = useState([]);
//     const [myBookings, setMyBookings] = useState([]); 
//     const [notifications, setNotifications] = useState([]); 
//     const [loading, setLoading] = useState(false);
//     const [showNotifs, setShowNotifs] = useState(false); // Dropdown control ke liye
//     const navigate = useNavigate();
    
//     const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
    
//     const config = { 
//         auth: { 
//             username: user?.email, 
//             password: user?.password 
//         } 
//     };

//     // 1. Fetch Notifications
//     const fetchNotifications = async () => {
//         try {
//             const res = await axios.get('http://localhost:8081/notifications/all', config);
//             setNotifications(res.data);
//         } catch (err) { console.error("Notification Error:", err); }
//     };

//     // 2. Notification Toggle & Mark Read Logic
//     const handleNotificationToggle = async () => {
//         const nextState = !showNotifs;
//         setShowNotifs(nextState);

//         // Agar dropdown open ho raha hai aur unread notifications hain
//         const hasUnread = notifications.some(n => !n.isRead);
//         if (nextState && hasUnread) {
//             try {
//                 // Backend ko bolo ki sab read ho gaye hain
//                 await axios.put('http://localhost:8081/notifications/mark-all-read', {}, config);
//                 // Local state update taaki UI turant update ho jaye (unread badge hat jaye)
//                 setNotifications(notifications.map(n => ({ ...n, isRead: true })));
//             } catch (err) {
//                 console.error("Failed to mark read:", err);
//             }
//         }
//     };

//     const fetchData = async () => {
//         if (!user) return;
//         try {
//             const [classRes, bookingRes] = await Promise.all([
//                 axios.get('http://localhost:8081/classes/all', config),
//                 axios.get(`http://localhost:8081/bookings/user/${user.id}`, config)
//             ]);
//             setClasses(classRes.data);
//             setMyBookings(bookingRes.data);
//         } catch (err) {
//             console.error("Fetch Error:", err);
//         }
//     };

//     useEffect(() => {
//         fetchData();
//         fetchNotifications();
//     }, []);

//     const handleBuyPlan = async (planName) => {
//         try {
//             setLoading(true);
//             const response = await axios.put(`http://localhost:8081/users/${user.id}/buy-plan?planName=${planName}`, {}, config);
//             alert(`🎉 Badhai ho! Ab aap ${planName} member hain.`);
//             const updatedUser = { ...user, ...response.data, password: user.password };
//             localStorage.setItem('user', JSON.stringify(updatedUser));
//             setUser(updatedUser);
//         } catch (err) {
//             alert("❌ Plan activate nahi ho paya.");
//         } finally { setLoading(false); }
//     };

//     const handleBook = async (classId) => {
//         if (user.membershipStatus !== 'ACTIVE') {
//             alert("⚠️ Bhai, pehle membership plan toh le lo!");
//             return;
//         }
//         setLoading(true);
//         try {
//             await axios.post(`http://localhost:8081/bookings/${user.id}/${classId}`, {}, config);
//             alert("💪 Boom! Class Booked Successfully.");
//             await fetchData();
//         } catch (error) {
//             const errorData = error.response?.data;
//             const finalMsg = typeof errorData === 'object' ? (errorData.message || "Already Booked!") : errorData;
//             alert(`❌ Error: ${finalMsg}`);
//         } finally { setLoading(false); }
//     };

//     const handleCancel = async (bookingId) => {
//         if (window.confirm("Bhai, pakka cancel karna hai?")) {
//             try {
//                 await axios.delete(`http://localhost:8081/bookings/cancel/${bookingId}`, config);
//                 alert("🗑️ Booking Cancelled!");
//                 await fetchData();
//             } catch (error) { alert("❌ Cancellation Failed"); }
//         }
//     };

//     const downloadReceipt = (booking) => {
//         const doc = new jsPDF();
//         doc.setFontSize(22);
//         doc.setTextColor(126, 34, 206); 
//         doc.text("GYMCORE - OFFICIAL RECEIPT", 105, 20, { align: "center" });
//         autoTable(doc, {
//             startY: 50,
//             head: [['Field', 'Details']],
//             body: [
//                 ['Member Name', `${user.firstName} ${user.lastName}`],
//                 ['Class Booked', booking.className],
//                 ['Trainer', booking.trainerName],
//                 ['Schedule Time', booking.scheduleTime],
//                 ['Plan Status', user.membershipStatus]
//             ],
//             theme: 'striped',
//             headStyles: { fillColor: [126, 34, 206] }
//         });
//         doc.save(`Receipt_Booking_${booking.bookingId}.pdf`);
//     };

//     return (
//         <div className="bg-slate-50 min-h-screen font-sans">
//             <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center border-b sticky top-0 z-50">
//                 <div className="text-2xl font-black text-purple-700 italic tracking-tighter cursor-pointer" onClick={() => navigate('/')}>GYMCORE</div>
                
//                 <div className="flex items-center gap-6">
//                     {/* NOTIFICATION SECTION - UPDATED LOGIC */}
//                     <div className="relative">
//                         <button 
//                             onClick={handleNotificationToggle}
//                             className="relative p-2 focus:outline-none"
//                         >
//                             <span className="text-2xl">🔔</span>
//                             {/* Unread badge logic: Ab filter karke unread ka count dikhayega */}
//                             {notifications.filter(n => !n.isRead).length > 0 && (
//                                 <span className="absolute top-1 right-1 bg-red-500 text-[8px] w-4 h-4 rounded-full flex items-center justify-center text-white font-bold border-2 border-white animate-pulse">
//                                     {notifications.filter(n => !n.isRead).length}
//                                 </span>
//                             )}
//                         </button>

//                         {showNotifs && (
//                             <div className="absolute right-0 mt-3 w-80 bg-white shadow-2xl rounded-2xl p-4 border border-slate-100 z-[100]">
//                                 <h4 className="text-xs font-black text-slate-900 mb-3 border-b pb-2 uppercase tracking-wider flex justify-between">
//                                     Gym Announcements
//                                     <span className="text-purple-500 font-normal lowercase">{notifications.filter(n => !n.isRead).length} new</span>
//                                 </h4>
//                                 <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
//                                     {notifications.length > 0 ? (
//                                         notifications.map(n => (
//                                             <div 
//                                                 key={n.id} 
//                                                 className={`p-3 rounded-xl transition-all ${n.isRead ? 'bg-slate-50 opacity-60' : 'bg-purple-50 border-l-4 border-purple-500 shadow-sm'}`}
//                                             >
//                                                 <p className={`text-[11px] leading-tight ${n.isRead ? 'text-slate-500' : 'text-slate-900 font-bold'}`}>
//                                                     {n.message}
//                                                 </p>
//                                                 <p className="text-[8px] text-slate-400 mt-1 uppercase font-bold">Recent Update</p>
//                                             </div>
//                                         ))
//                                     ) : <p className="text-center py-4 text-xs text-slate-400 italic">No updates available.</p>}
//                                 </div>
//                             </div>
//                         )}
//                     </div>

//                     <div className="flex items-center gap-4 border-l pl-6">
//                         <div className="text-right hidden sm:block cursor-pointer" onClick={() => navigate('/profile')}>
//                             <p className="text-sm font-bold text-gray-900">{user?.firstName} 👤</p>
//                             <p className={`text-[10px] font-black px-2 py-0.5 rounded-full inline-block ${user?.membershipStatus === 'ACTIVE' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
//                                 {user?.membershipStatus === 'ACTIVE' ? 'VIEW PROFILE' : 'INACTIVE'}
//                             </p>
//                         </div>
//                         <button onClick={() => {localStorage.clear(); window.location.href='/login'}} className="text-red-500 font-black text-xs uppercase p-2 hover:bg-red-50 rounded-lg">Logout</button>
//                     </div>
//                 </div>
//             </nav>

//             <main className="max-w-7xl mx-auto py-10 px-6">
//                 <div className="mb-8 flex justify-end">
//                     <button onClick={() => navigate('/profile')} className="bg-white border border-slate-200 px-5 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-wider hover:shadow-md transition-all flex items-center gap-2">
//                         💳 Membership Card & Profile
//                     </button>
//                 </div>

//                 {/* --- SECTIONS (MEMBERSHIP / WORKOUTS / CLASSES) --- */}
//                 {user?.membershipStatus !== 'ACTIVE' && (
//                     <section className="mb-16">
//                         <div className="text-center mb-10"><h2 className="text-3xl font-black text-slate-900">UPGRADE YOUR GAME</h2></div>
//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                             {[{ name: 'Silver', price: '999', f: ['Equipment'] }, { name: 'Gold', price: '4999', f: ['Trainer'] }, { name: 'Platinum', price: '8999', f: ['Pro'] }].map((plan) => (
//                                 <div key={plan.name} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col">
//                                     <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
//                                     <div className="text-4xl font-black mb-6">₹{plan.price}</div>
//                                     <button onClick={() => handleBuyPlan(plan.name)} className="w-full py-4 bg-purple-600 text-white rounded-2xl font-bold">Buy {plan.name}</button>
//                                 </div>
//                             ))}
//                         </div>
//                     </section>
//                 )}

//                 <section className="mb-12">
//                     <h2 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-3">
//                         <span className="bg-purple-600 w-2 h-8 rounded-full"></span> MY SCHEDULED WORKOUTS
//                     </h2>
//                     {myBookings.length > 0 ? (
//                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                             {myBookings.map((b) => (
//                                 <div key={b.bookingId} className="bg-white p-6 rounded-3xl border border-purple-100 shadow-sm flex justify-between items-center group">
//                                     <div><h3 className="font-bold text-slate-900">{b.className}</h3><p className="text-xs text-slate-500">{b.scheduleTime}</p></div>
//                                     <div className="flex flex-col gap-1">
//                                         <button onClick={() => downloadReceipt(b)} className="text-blue-600 text-[10px] font-black border px-3 py-1.5 rounded-lg">Receipt</button>
//                                         <button onClick={() => handleCancel(b.bookingId)} className="text-red-400 text-[9px]">Cancel</button>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     ) : <p className="text-center text-slate-400 font-bold p-10 bg-slate-100 rounded-[2rem]">No active bookings.</p>}
//                 </section>

//                 <hr className="mb-12 border-slate-200" />

//                 <section>
//                     <h2 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
//                         <span className="bg-blue-500 w-2 h-8 rounded-full"></span> EXPLORE CLASSES
//                     </h2>
//                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//                         {classes.map((cls) => (
//                             <div key={cls.id} className="bg-white rounded-[2rem] shadow-xl p-8 border hover:border-blue-400 transition-all">
//                                 <div className="flex justify-between items-start mb-6">
//                                     <h3 className="text-xl font-black text-slate-900">{cls.className}</h3>
//                                     <span className="bg-blue-50 text-blue-700 text-[10px] font-black px-3 py-1 rounded-full">{cls.scheduleTime}</span>
//                                 </div>
//                                 <button onClick={() => handleBook(cls.id)} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-xs">Reserve My Spot</button>
//                             </div>
//                         ))}
//                     </div>
//                 </section>
//             </main>
//         </div>
//     );
// };

// export default MemberDashboard;

import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable"; 
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const MemberDashboard = () => {
    const [classes, setClasses] = useState([]);
    const [myBookings, setMyBookings] = useState([]); 
    const [notifications, setNotifications] = useState([]); 
    const [loading, setLoading] = useState(false);
    const [showNotifs, setShowNotifs] = useState(false); 
    const navigate = useNavigate();
    
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
    
    const config = { 
        auth: { 
            username: user?.email, 
            password: user?.password 
        } 
    };

    // --- FIX: Backend naming check function ---
    const isUnread = (n) => {
        // Agar n.isRead nahi mil raha toh n.read check karega (Spring Boot naming fix)
        return n.isRead === false || n.read === false;
    };

    const fetchNotifications = async () => {
        try {
            const res = await axios.get('http://localhost:8081/notifications/all', config);
            setNotifications(res.data);
        } catch (err) { console.error("Notification Error:", err); }
    };

    const handleNotificationToggle = async () => {
        const nextState = !showNotifs;
        setShowNotifs(nextState);

        const hasUnread = notifications.some(n => isUnread(n));
        if (nextState && hasUnread) {
            try {
                await axios.put('http://localhost:8081/notifications/mark-all-read', {}, config);
                // State update taaki badge turant hat jaye
                setNotifications(notifications.map(n => ({ ...n, isRead: true, read: true })));
            } catch (err) {
                console.error("Failed to mark read:", err);
            }
        }
    };

    const fetchData = async () => {
        if (!user) return;
        try {
            const [classRes, bookingRes] = await Promise.all([
                axios.get('http://localhost:8081/classes/all', config),
                axios.get(`http://localhost:8081/bookings/user/${user.id}`, config)
            ]);
            setClasses(classRes.data);
            setMyBookings(bookingRes.data);
        } catch (err) {
            console.error("Fetch Error:", err);
        }
    };

    useEffect(() => {
        fetchData();
        fetchNotifications();
    }, []);

    const handleBuyPlan = async (planName) => {
        try {
            setLoading(true);
            const response = await axios.put(`http://localhost:8081/users/${user.id}/buy-plan?planName=${planName}`, {}, config);
            alert(`🎉 Badhai ho! Ab aap ${planName} member hain.`);
            const updatedUser = { ...user, ...response.data, password: user.password };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            setUser(updatedUser);
        } catch (err) {
            alert("❌ Plan activate nahi ho paya.");
        } finally { setLoading(false); }
    };

    const handleBook = async (classId) => {
        if (user.membershipStatus !== 'ACTIVE') {
            alert("⚠️ Bhai, pehle membership plan toh le lo!");
            return;
        }
        setLoading(true);
        try {
            await axios.post(`http://localhost:8081/bookings/${user.id}/${classId}`, {}, config);
            alert("💪 Boom! Class Booked Successfully.");
            await fetchData();
        } catch (error) {
            const errorData = error.response?.data;
            const finalMsg = typeof errorData === 'object' ? (errorData.message || "Already Booked!") : errorData;
            alert(`❌ Error: ${finalMsg}`);
        } finally { setLoading(false); }
    };

    const handleCancel = async (bookingId) => {
        if (window.confirm("Bhai, pakka cancel karna hai?")) {
            try {
                await axios.delete(`http://localhost:8081/bookings/cancel/${bookingId}`, config);
                alert("🗑️ Booking Cancelled!");
                await fetchData();
            } catch (error) { alert("❌ Cancellation Failed"); }
        }
    };

    const downloadReceipt = (booking) => {
        const doc = new jsPDF();
        doc.setFontSize(22);
        doc.setTextColor(126, 34, 206); 
        doc.text("GYMCORE - OFFICIAL RECEIPT", 105, 20, { align: "center" });
        autoTable(doc, {
            startY: 50,
            head: [['Field', 'Details']],
            body: [
                ['Member Name', `${user.firstName} ${user.lastName}`],
                ['Class Booked', booking.className],
                ['Trainer', booking.trainerName],
                ['Schedule Time', booking.scheduleTime],
                ['Plan Status', user.membershipStatus]
            ],
            theme: 'striped',
            headStyles: { fillColor: [126, 34, 206] }
        });
        doc.save(`Receipt_Booking_${booking.bookingId}.pdf`);
    };

    return (
        <div className="bg-slate-50 min-h-screen font-sans">
            <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center border-b sticky top-0 z-50">
                <div className="text-2xl font-black text-purple-700 italic tracking-tighter cursor-pointer" onClick={() => navigate('/')}>GYMCORE</div>
                
                <div className="flex items-center gap-6">
                    <div className="relative">
                        <button 
                            onClick={handleNotificationToggle}
                            className="relative p-2 focus:outline-none"
                        >
                            <span className="text-2xl">🔔</span>
                            {/* FIX: Badge count check */}
                            {notifications.filter(n => isUnread(n)).length > 0 && (
                                <span className="absolute top-1 right-1 bg-red-500 text-[8px] w-4 h-4 rounded-full flex items-center justify-center text-white font-bold border-2 border-white animate-pulse">
                                    {notifications.filter(n => isUnread(n)).length}
                                </span>
                            )}
                        </button>

                        {showNotifs && (
                            <div className="absolute right-0 mt-3 w-80 bg-white shadow-2xl rounded-2xl p-4 border border-slate-100 z-[100]">
                                <h4 className="text-xs font-black text-slate-900 mb-3 border-b pb-2 uppercase tracking-wider flex justify-between">
                                    Gym Announcements
                                    <span className="text-purple-500 font-normal lowercase">{notifications.filter(n => isUnread(n)).length} new</span>
                                </h4>
                                <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                                    {notifications.length > 0 ? (
                                        notifications.map(n => {
                                            const statusRead = !isUnread(n);
                                            return (
                                                <div 
                                                    key={n.id} 
                                                    className={`p-3 rounded-xl transition-all ${statusRead ? 'bg-slate-50 opacity-60' : 'bg-purple-50 border-l-4 border-purple-500 shadow-sm'}`}
                                                >
                                                    <p className={`text-[11px] leading-tight ${statusRead ? 'text-slate-500' : 'text-slate-900 font-bold'}`}>
                                                        {n.message}
                                                    </p>
                                                    <p className="text-[8px] text-slate-400 mt-1 uppercase font-bold">Recent Update</p>
                                                </div>
                                            );
                                        })
                                    ) : <p className="text-center py-4 text-xs text-slate-400 italic">No updates available.</p>}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-4 border-l pl-6">
                        <div className="text-right hidden sm:block cursor-pointer" onClick={() => navigate('/profile')}>
                            <p className="text-sm font-bold text-gray-900">{user?.firstName} 👤</p>
                            <p className={`text-[10px] font-black px-2 py-0.5 rounded-full inline-block ${user?.membershipStatus === 'ACTIVE' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                {user?.membershipStatus === 'ACTIVE' ? 'VIEW PROFILE' : 'INACTIVE'}
                            </p>
                        </div>
                        <button onClick={() => {localStorage.clear(); window.location.href='/login'}} className="text-red-500 font-black text-xs uppercase p-2 hover:bg-red-50 rounded-lg">Logout</button>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto py-10 px-6">
                <div className="mb-8 flex justify-end">
                    <button onClick={() => navigate('/profile')} className="bg-white border border-slate-200 px-5 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-wider hover:shadow-md transition-all flex items-center gap-2">
                        💳 Membership Card & Profile
                    </button>
                </div>

                {user?.membershipStatus !== 'ACTIVE' && (
                    <section className="mb-16">
                        <div className="text-center mb-10"><h2 className="text-3xl font-black text-slate-900">UPGRADE YOUR GAME</h2></div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[{ name: 'Silver', price: '999' }, { name: 'Gold', price: '4999' }, { name: 'Platinum', price: '8999' }].map((plan) => (
                                <div key={plan.name} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col">
                                    <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                                    <div className="text-4xl font-black mb-6">₹{plan.price}</div>
                                    <button onClick={() => handleBuyPlan(plan.name)} className="w-full py-4 bg-purple-600 text-white rounded-2xl font-bold">Buy {plan.name}</button>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <section className="mb-12">
                    <h2 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-3">
                        <span className="bg-purple-600 w-2 h-8 rounded-full"></span> MY SCHEDULED WORKOUTS
                    </h2>
                    {myBookings.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {myBookings.map((b) => (
                                <div key={b.bookingId} className="bg-white p-6 rounded-3xl border border-purple-100 shadow-sm flex justify-between items-center group">
                                    <div><h3 className="font-bold text-slate-900">{b.className}</h3><p className="text-xs text-slate-500">{b.scheduleTime}</p></div>
                                    <div className="flex flex-col gap-1">
                                        <button onClick={() => downloadReceipt(b)} className="text-blue-600 text-[10px] font-black border px-3 py-1.5 rounded-lg">Receipt</button>
                                        <button onClick={() => handleCancel(b.bookingId)} className="text-red-400 text-[9px]">Cancel</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : <p className="text-center text-slate-400 font-bold p-10 bg-slate-100 rounded-[2rem]">No active bookings.</p>}
                </section>

                <hr className="mb-12 border-slate-200" />

                <section>
                    <h2 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
                        <span className="bg-blue-500 w-2 h-8 rounded-full"></span> EXPLORE CLASSES
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {classes.map((cls) => (
                            <div key={cls.id} className="bg-white rounded-[2rem] shadow-xl p-8 border hover:border-blue-400 transition-all">
                                <div className="flex justify-between items-start mb-6">
                                    <h3 className="text-xl font-black text-slate-900">{cls.className}</h3>
                                    <span className="bg-blue-50 text-blue-700 text-[10px] font-black px-3 py-1 rounded-full">{cls.scheduleTime}</span>
                                </div>
                                <button onClick={() => handleBook(cls.id)} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-xs">Reserve My Spot</button>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default MemberDashboard;