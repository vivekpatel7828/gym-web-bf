// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const Home = () => {
//     const navigate = useNavigate();
//     const [scrolled, setScrolled] = useState(false);

//     useEffect(() => {
//         const handleScroll = () => setScrolled(window.scrollY > 50);
//         window.addEventListener('scroll', handleScroll);
//         return () => window.removeEventListener('scroll', handleScroll);
//     }, []);

//     return (
//         <div className="font-sans text-slate-900 bg-white">
//             {/* 1. NAVBAR */}
//             <nav className={`fixed w-full flex justify-between items-center px-6 md:px-12 py-5 z-[100] transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-md py-4 shadow-2xl' : 'bg-transparent'}`}>
//                 <div className="text-3xl font-black italic text-white tracking-tighter">
//                     GYM<span className="text-purple-600">CORE</span>
//                 </div>
                
//                 <div className="hidden md:flex space-x-10 text-xs font-black uppercase tracking-widest text-white/80">
//                     <a href="#features" className="hover:text-purple-500 transition">Features</a>
//                     <a href="#workouts" className="hover:text-purple-500 transition">Workouts</a>
//                     <a href="#plans" className="hover:text-purple-500 transition">Membership</a>
//                 </div>

//                 <div className="flex items-center gap-4">
//                     <button onClick={() => navigate('/login')} className="text-white text-xs font-black uppercase tracking-widest hover:text-purple-500 transition px-4">Login</button>
//                     <button onClick={() => navigate('/register')} className="bg-purple-600 text-white text-[10px] font-black uppercase tracking-widest px-6 py-3 rounded-full hover:bg-white hover:text-black transition-all shadow-lg shadow-purple-500/20">Join Now</button>
//                 </div>
//             </nav>

//             {/* 2. HERO SECTION */}
//             <div className="relative h-screen flex items-center justify-start bg-black overflow-hidden">
//                 <div className="absolute inset-0">
//                     <img 
//                         src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
//                         alt="Hero" 
//                         className="w-full h-full object-cover opacity-60 scale-105 animate-pulse-slow"
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
//                 </div>

//                 <div className="relative z-10 px-6 md:px-20 max-w-4xl">
//                     <span className="text-purple-500 font-black tracking-[0.3em] text-[10px] uppercase mb-4 block animate-bounce">Evolution Starts Here</span>
//                     <h1 className="text-6xl md:text-9xl font-black text-white leading-[0.9] uppercase italic mb-6">
//                         Build Your <span className="text-transparent stroke-text">Legacy</span>
//                     </h1>
//                     <p className="text-lg text-slate-300 mb-10 max-w-lg font-medium leading-relaxed">
//                         High-performance training facility designed to push your limits. Join the elite community today and redefine your possible.
//                     </p>
//                     <div className="flex flex-col sm:flex-row gap-4">
//                         <button onClick={() => navigate('/register')} className="bg-white text-black px-12 py-5 text-xs font-black uppercase tracking-widest rounded-full hover:bg-purple-600 hover:text-white transition-all duration-300">Get Started Now</button>
//                     </div>
//                 </div>
//             </div>

//             {/* 3. WORKOUTS SECTION (NEW) */}
//             <section id="workouts" className="py-24 px-6 md:px-20 bg-black text-white">
//                 <div className="text-center mb-16">
//                     <h2 className="text-5xl font-black uppercase italic tracking-tighter mb-4">Popular <span className="text-purple-600">Workouts</span></h2>
//                     <p className="text-slate-400 font-medium">Expertly crafted programs for every goal.</p>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//                     <WorkoutCard img="https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=2070" title="Body Building" />
//                     <WorkoutCard img="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070" title="CrossFit" />
//                     <WorkoutCard img="https://images.unsplash.com/photo-1518611012118-2969c6390ecb?q=80&w=2070" title="Yoga & Zen" />
//                     <WorkoutCard img="https://images.unsplash.com/photo-1544033527-b192daee1f5b?q=80&w=2070" title="Powerlifting" />
//                 </div>
//             </section>

//             {/* 4. MEMBERSHIP SECTION (NEW) */}
//             <section id="plans" className="py-24 px-6 md:px-20 bg-slate-50">
//                 <div className="text-center mb-16">
//                     <h2 className="text-5xl font-black uppercase italic tracking-tighter mb-4">Choose Your <span className="text-purple-600">Plan</span></h2>
//                     <p className="text-slate-500 font-medium">No hidden fees. Just results.</p>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
//                     <PlanCard 
//                         name="Starter" 
//                         price="29" 
//                         features={['Access to Gym Floor', 'Free Locker', '1 Trainer Session', 'Mobile App Access']}
//                         recommended={false}
//                     />
//                     <PlanCard 
//                         name="Pro" 
//                         price="59" 
//                         features={['Everything in Starter', 'All Group Classes', 'Sauna Access', 'Nutrition Plan']}
//                         recommended={true}
//                     />
//                     <PlanCard 
//                         name="Elite" 
//                         price="99" 
//                         features={['Everything in Pro', 'Personal Trainer', 'Ice Bath Recovery', 'Free Supplements']}
//                         recommended={false}
//                     />
//                 </div>
//             </section>

//             {/* FOOTER & STYLES (Keep existing) */}
//             <footer className="bg-black text-white pt-20 pb-10 px-6 md:px-20 border-t border-white/5">
//                 <div className="text-center">
//                     <div className="text-4xl font-black italic text-purple-600 mb-6">GYMCORE</div>
//                     <p className="text-slate-500 mb-8 max-w-md mx-auto">Elevating human performance through discipline and science.</p>
//                     <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">© 2026 GYMCORE GLOBAL.</p>
//                 </div>
//             </footer>

//             <style>{`
//                 .stroke-text { -webkit-text-stroke: 1px white; }
//                 .animate-pulse-slow { animation: pulse 8s infinite; }
//                 @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
//             `}</style>
//         </div>
//     );
// };

// // HELPER COMPONENTS
// const WorkoutCard = ({ img, title }) => (
//     <div className="relative h-96 group overflow-hidden rounded-2xl cursor-pointer">
//         <img src={img} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80" alt={title} />
//         <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
//         <div className="absolute bottom-6 left-6">
//             <h3 className="text-xl font-black uppercase italic text-white tracking-tighter">{title}</h3>
//             <div className="w-10 h-1 bg-purple-600 mt-2 transition-all group-hover:w-20"></div>
//         </div>
//     </div>
// );

// const PlanCard = ({ name, price, features, recommended }) => (
//     <div className={`p-10 rounded-[2.5rem] border-2 transition-all duration-300 ${recommended ? 'border-purple-600 bg-white scale-105 shadow-2xl relative' : 'border-slate-200 bg-white shadow-sm hover:border-purple-300'}`}>
//         {recommended && <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-[10px] font-black uppercase px-4 py-1 rounded-full">Most Popular</span>}
//         <h3 className="text-2xl font-black uppercase italic mb-2 tracking-tighter">{name}</h3>
//         <div className="flex items-baseline mb-8">
//             <span className="text-4xl font-black">${price}</span>
//             <span className="text-slate-400 text-sm font-bold ml-1">/Month</span>
//         </div>
//         <ul className="space-y-4 mb-10">
//             {features.map((f, i) => (
//                 <li key={i} className="text-sm font-bold text-slate-600 flex items-center gap-2">
//                     <span className="text-purple-600">✓</span> {f}
//                 </li>
//             ))}
//         </ul>
//         <button className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all ${recommended ? 'bg-purple-600 text-white hover:bg-black shadow-lg shadow-purple-200' : 'bg-slate-100 text-black hover:bg-black hover:text-white'}`}>
//             Get Started
//         </button>
//     </div>
// );

// export default Home;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleJoinClick = () => {
        alert("Bhai, Membership lene ke liye pehle Login/Register karo! 😉");
        navigate('/login');
    };

    return (
        <div className="font-sans text-slate-900 bg-white scroll-smooth">
            {/* 1. NAVBAR */}
            <nav className={`fixed w-full flex justify-between items-center px-6 md:px-12 py-5 z-[100] transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-md py-4 shadow-2xl' : 'bg-transparent'}`}>
                <div className="text-3xl font-black italic text-white tracking-tighter cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
                    GYM<span className="text-purple-600">CORE</span>
                </div>
                
                <div className="hidden md:flex space-x-10 text-xs font-black uppercase tracking-widest text-white/80">
                    <a href="#features" className="hover:text-purple-500 transition-colors">Equipment</a>
                    <a href="#workouts" className="hover:text-purple-500 transition-colors">Workouts</a>
                    <a href="#plans" className="hover:text-purple-500 transition-colors">Membership</a>
                </div>

                <div className="flex items-center gap-4">
                    <button onClick={() => navigate('/login')} className="text-white text-xs font-black uppercase tracking-widest hover:text-purple-500 transition px-4">Login</button>
                    <button onClick={() => navigate('/register')} className="bg-purple-600 text-white text-[10px] font-black uppercase tracking-widest px-6 py-3 rounded-full hover:bg-white hover:text-black transition-all shadow-lg shadow-purple-500/20">Join Now</button>
                </div>
            </nav>

            {/* 2. HERO SECTION */}
            <div className="relative h-screen flex items-center justify-start bg-black overflow-hidden">
                <div className="absolute inset-0">
                    <img 
                        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
                        alt="Hero" 
                        className="w-full h-full object-cover opacity-60 scale-105 animate-pulse-slow"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
                </div>

                <div className="relative z-10 px-6 md:px-20 max-w-4xl">
                    <span className="text-purple-500 font-black tracking-[0.3em] text-[10px] uppercase mb-4 block animate-bounce">Evolution Starts Here</span>
                    <h1 className="text-6xl md:text-9xl font-black text-white leading-[0.9] uppercase italic mb-6">
                        Build Your <span className="text-transparent stroke-text">Legacy</span>
                    </h1>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button onClick={() => navigate('/register')} className="bg-white text-black px-12 py-5 text-xs font-black uppercase tracking-widest rounded-full hover:bg-purple-600 hover:text-white transition-all duration-300 shadow-xl">Start Transformation</button>
                    </div>
                </div>
            </div>

            {/* 3. UPDATED FEATURES (GYM FUNCTIONALITIES) */}
            <section id="features" className="py-24 px-6 md:px-20 bg-white">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-black uppercase italic tracking-tighter mb-4">Elite <span className="text-purple-600">Facilities</span></h2>
                    <p className="text-slate-500 font-medium">Equipped with the world's most advanced training gear.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <FeatureCard 
                        title="Pro Strength Area" 
                        desc="Olympic-standard barbells, 100kg+ Dumbbell sets, and multi-rack Power Cages." 
                        img="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069"
                    />
                    <FeatureCard 
                        title="Cardio Zone" 
                        desc="Matrix® Interactive treadmills, Concept2 Rowers, and Assault AirBikes for peak endurance." 
                        img="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975"
                    />
                    <FeatureCard 
                        title="Iso-Lateral Machines" 
                        desc="Hammer Strength® specialized machines for targeted muscle hypertrophy and safety." 
                        img="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069"
                    />
                </div>
            </section>

            {/* 4. WORKOUTS SECTION */}
            <section id="workouts" className="py-24 px-6 md:px-20 bg-black text-white">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-black uppercase italic tracking-tighter mb-4">Popular <span className="text-purple-600">Workouts</span></h2>
                    <p className="text-slate-400 font-medium tracking-widest uppercase text-[10px]">Expertly crafted programs</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <WorkoutCard img="https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=2070" title="Body Building" />
                    <WorkoutCard img="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070" title="CrossFit" />
                    <WorkoutCard img="https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg" title="Yoga & Zen" />
                    <WorkoutCard img="https://images.unsplash.com/photo-1544033527-b192daee1f5b?q=80&w=2070" title="Powerlifting" />
                </div>
            </section>

            {/* 5. MEMBERSHIP SECTION */}
            <section id="plans" className="py-24 px-6 md:px-20 bg-slate-50">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-black uppercase italic tracking-tighter mb-4">Choose Your <span className="text-purple-600">Plan</span></h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <PlanCard name="Starter" price="29" features={['Gym Floor Access', 'Free Locker', '1 Session']} recommended={false} onAction={handleJoinClick} />
                    <PlanCard name="Pro" price="59" features={['All Classes', 'Sauna Access', 'Nutrition Plan']} recommended={true} onAction={handleJoinClick} />
                    <PlanCard name="Elite" price="99" features={['Personal Trainer', 'Cryo Recovery', 'Supplements']} recommended={false} onAction={handleJoinClick} />
                </div>
            </section>

            <footer className="bg-black text-white py-10 text-center border-t border-white/5">
                <div className="text-4xl font-black italic text-purple-600 mb-4">GYMCORE</div>
                <p className="text-slate-500 text-[10px] uppercase tracking-widest">© 2026 GYMCORE GLOBAL.</p>
            </footer>

            <style>{`
                html { scroll-behavior: smooth; }
                .stroke-text { -webkit-text-stroke: 1px white; }
                .animate-pulse-slow { animation: pulse 8s infinite; }
                @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
            `}</style>
        </div>
    );
};

// IMPROVED FEATURE CARD WITH IMAGES
const FeatureCard = ({ title, desc, img }) => (
    <div className="bg-white overflow-hidden rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-slate-100 group">
        <div className="h-64 overflow-hidden">
            <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        </div>
        <div className="p-10">
            <h3 className="text-2xl font-black mb-4 uppercase italic tracking-tighter">{title}</h3>
            <p className="text-slate-500 text-sm leading-loose font-medium">{desc}</p>
        </div>
    </div>
);

const WorkoutCard = ({ img, title }) => (
    <div className="relative h-96 group overflow-hidden rounded-2xl cursor-pointer">
        <img src={img} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80" alt={title} />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        <div className="absolute bottom-6 left-6">
            <h3 className="text-xl font-black uppercase italic text-white tracking-tighter">{title}</h3>
            <div className="w-10 h-1 bg-purple-600 mt-2 transition-all group-hover:w-20"></div>
        </div>
    </div>
);

const PlanCard = ({ name, price, features, recommended, onAction }) => (
    <div className={`p-10 rounded-[2.5rem] border-2 transition-all duration-300 ${recommended ? 'border-purple-600 bg-white scale-105 shadow-2xl relative' : 'border-slate-200 bg-white shadow-sm hover:border-purple-300'}`}>
        {recommended && <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-[10px] font-black uppercase px-4 py-1 rounded-full shadow-lg">Most Popular</span>}
        <h3 className="text-2xl font-black uppercase italic mb-2 tracking-tighter">{name}</h3>
        <div className="flex items-baseline mb-8">
            <span className="text-4xl font-black">${price}</span>
            <span className="text-slate-400 text-sm font-bold ml-1">/Month</span>
        </div>
        <ul className="space-y-4 mb-10">
            {features.map((f, i) => (
                <li key={i} className="text-sm font-bold text-slate-600 flex items-center gap-2">
                    <span className="text-purple-600">✓</span> {f}
                </li>
            ))}
        </ul>
        <button onClick={onAction} className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all ${recommended ? 'bg-purple-600 text-white hover:bg-black shadow-lg shadow-purple-200' : 'bg-slate-100 text-black hover:bg-black hover:text-white'}`}>
            Get Started
        </button>
    </div>
);

export default Home;