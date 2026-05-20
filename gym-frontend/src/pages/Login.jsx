import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const handleLogin = async (e) => {
    e.preventDefault();
    try {
        const response = await axios.post('http://localhost:8081/users/login', { email, password });
        
        // UPDATE: Hum response.data ko spread kar rahe hain. 
        // Ab isme backend wala updated membershipStatus aur membershipPlan dono honge.
        const userData = { 
            ...response.data, 
            password: password,
            // Agar backend se status na aaye toh by default 'INACTIVE' maan lo
            membershipStatus: response.data.membershipStatus || 'INACTIVE' 
        };
        
        localStorage.setItem('user', JSON.stringify(userData));
        
        alert("🚀 Welcome back, " + response.data.firstName);
        
        if (response.data.role === 'ADMIN') {
            navigate('/admin-dashboard');
        } else {
            navigate('/member-dashboard');
        }
    } catch (error) {
        console.error(error); // Error details console pe dekhne ke liye
        alert("❌ Invalid Credentials!");
    }
};

    // const handleLogin = async (e) => {
    //     e.preventDefault();
    //     try {
    //         const response = await axios.post('http://localhost:8081/users/login', { email, password });
            
    //         // Password ko temporary save kar rahe hain taaki Booking ke waqt Auth kaam kare
    //         const userData = { ...response.data, password: password };
    //         localStorage.setItem('user', JSON.stringify(userData));
            
    //         alert("🚀 Welcome back, " + response.data.firstName);
            
    //         if (response.data.role === 'ADMIN') {
    //             navigate('/admin-dashboard');
    //         } else {
    //             navigate('/member-dashboard');
    //         }
    //     } catch (error) {
    //         alert("❌ Invalid Credentials!");
    //     }
    // };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl overflow-hidden">
                <div className="bg-purple-600 p-6 text-center">
                    <h2 className="text-3xl font-bold text-white uppercase tracking-wider">GymFlow Login</h2>
                    <p className="text-purple-100 mt-2">Get back to your hustle</p>
                </div>
                <form onSubmit={handleLogin} className="p-8 space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700">Email Address</label>
                        <input type="email" placeholder="you@example.com" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition" onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700">Password</label>
                        <input type="password" placeholder="••••••••" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition" onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-lg shadow-lg transform hover:scale-[1.02] transition duration-200">
                        Sign In
                    </button>
                    <p className="text-center text-gray-500 text-sm">
                        New member? <span className="text-purple-600 font-bold cursor-pointer hover:underline" onClick={() => navigate('/register')}>Join Now</span>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;