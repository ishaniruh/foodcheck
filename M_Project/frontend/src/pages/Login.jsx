import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await login(email, password);
        if (res.success) {
            if (res.user.role === 'admin') {
                navigate('/admin/dashboard');
            } else {
                navigate('/');
            }
        }
    };

    return (
        <div className="flex-grow flex items-center justify-center p-4 min-h-[80vh]">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-dark p-10 rounded-[3rem] w-full max-w-md border border-white/10 relative overflow-hidden"
            >
                <div className="text-center mb-10 relative z-10">
                    <h1 className="text-4xl lg:text-5xl font-black text-white tracking-tight">Welcome <span className="text-gradient">Back</span></h1>
                    <p className="text-slate-400 mt-4 font-medium">Log in to order from the finest elite kitchens.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    <div>
                        <label className="block text-sm font-black text-slate-300 mb-3 ml-1 uppercase tracking-widest">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-primary/40 transition-all text-white font-medium"
                                placeholder="john@example.com"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-black text-slate-300 mb-3 ml-1 uppercase tracking-widest">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-primary/40 transition-all text-white font-medium"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <a href="#" className="text-xs font-black text-primary hover:underline uppercase tracking-widest">Forgot password?</a>
                    </div>

                    <button type="submit" className="w-full py-5 btn-primary text-xl font-black shadow-2xl shadow-primary/20 mt-4 group">
                        Enter Establishment <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>

                <div className="mt-12 pt-8 border-t border-white/5 text-center relative z-10">
                    <p className="text-slate-400 font-medium">
                        New to the collection? {' '}
                        <Link to="/register" className="text-primary font-black hover:underline underline-offset-4">
                            Join Now
                        </Link>
                    </p>
                </div>

                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-[100px] pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full -ml-32 -mb-32 blur-[100px] pointer-events-none"></div>
            </motion.div>
        </div>
    );
};

export default Login;
