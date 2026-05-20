import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    // 1. Yahan planId: 1 add kar diya default mein
    const [formData, setFormData] = useState({ 
        firstName: '', 
        lastName: '', 
        email: '', 
        password: '', 
        role: 'MEMBER',
        planId: 1 
    });
    const navigate = useNavigate();

    const validateEmail = (email) => {
        return String(email)
            .toLowerCase()
            .match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        
        if (!validateEmail(formData.email)) {
            return alert("❌ Bhai, sahi email ID toh daalo!");
        }

        if (formData.password.length < 6) {
            return alert("❌ Password kam se kam 6 characters ka hona chahiye.");
        }

        try {
            // 2. Spread karke check karo ki saara data ja raha hai
            await axios.post('http://localhost:8081/users/register', formData);
            alert("✅ Account Created! Welcome to the family.");
            navigate('/login');
        } catch (error) {
            // 3. Error detail console mein dekho
            console.error("Backend Error:", error.response?.data);
            alert("❌ Registration Failed! Console check karo detail ke liye.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0f172a] px-4 py-12 relative overflow-hidden">
            {/* Background Decor (Same as before) */}
            <div className="absolute top-0 -left-20 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 -right-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>

            <div className="max-w-md w-full bg-white/10 backdrop-blur-lg rounded-[2.5rem] shadow-2xl p-10 border border-white/10 relative z-10">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-black text-white italic tracking-tighter">JOIN GYMCORE</h2>
                    <p className="text-slate-400 text-sm mt-2">Start your 30-day transformation today.</p>
                </div>

                <form onSubmit={handleRegister} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <input className="p-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-purple-500 transition-all text-sm" placeholder="First Name" onChange={(e) => setFormData({...formData, firstName: e.target.value})} required />
                        <input className="p-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-purple-500 transition-all text-sm" placeholder="Last Name" onChange={(e) => setFormData({...formData, lastName: e.target.value})} required />
                    </div>
                    <input type="email" placeholder="Email Address" className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-purple-500 transition-all text-sm" onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                    <input type="password" placeholder="Create Password" className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-purple-500 transition-all text-sm" onChange={(e) => setFormData({...formData, password: e.target.value})} required />
                    
                    <div className="bg-blue-500/10 p-4 rounded-2xl border border-blue-500/20 mb-4 text-center">
                        <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Selected Plan</p>
                        <p className="text-white font-bold text-sm italic">Standard Membership (Free Trial)</p>
                    </div>

                    <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-black py-4 rounded-2xl shadow-xl transition transform hover:scale-[1.02] active:scale-[0.98] uppercase tracking-wider text-sm">
                        Create My Account
                    </button>
                </form>

                <p className="text-center mt-6 text-slate-400 text-xs">
                    Already a member? <button onClick={() => navigate('/login')} className="text-purple-400 font-bold hover:underline">Login here</button>
                </p>
            </div>
        </div>
    );
};

export default Register;