import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'user'
    });
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await register(formData);
        if (res.success) {
            navigate('/');
        }
    };

    return (
        <div className="flex-grow flex items-center justify-center p-4 min-h-[80vh]">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-dark p-10 rounded-[3rem] w-full max-w-xl border border-white/10 relative overflow-hidden"
            >
                <div className="text-center mb-12 relative z-10">
                    <h1 className="text-4xl lg:text-5xl font-black text-white tracking-tight">Join the <span className="text-gradient">Elite</span></h1>
                    <p className="text-slate-400 mt-4 font-medium">Experience the pinnacle of food delivery across India.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-black text-slate-200 mb-3 ml-1 uppercase tracking-widest">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-primary/40 transition-all text-white font-medium"
                                    placeholder="John Doe"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-black text-slate-200 mb-3 ml-1 uppercase tracking-widest">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-primary/40 transition-all text-white font-medium"
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-black text-slate-200 mb-3 ml-1 uppercase tracking-widest">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
                            <input
                                type="password"
                                required
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-primary/40 transition-all text-white font-medium"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-black text-slate-200 mb-3 ml-1 uppercase tracking-widest">Your Role</label>
                        <div className="relative">
                            <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
                            <select
                                value={formData.role}
                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                className="w-full pl-12 pr-10 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-primary/40 transition-all text-white font-black appearance-none"
                            >
                                <option value="user" className="text-black font-semibold">Hungry Connoisseur</option>
                                <option value="admin" className="text-black font-semibold">Restaurant Partner</option>
                            </select>
                        </div>
                    </div>

                    <button type="submit" className="w-full py-5 btn-primary text-xl font-black shadow-2xl shadow-primary/20 mt-8 group">
                        Begin Your Journey
                    </button>
                </form>

                <div className="mt-12 pt-8 border-t border-white/5 text-center relative z-10">
                    <p className="text-slate-400 font-medium">
                        Already part of the elite? {' '}
                        <Link to="/login" className="text-primary font-black hover:underline underline-offset-4">
                            Login Here
                        </Link>
                    </p>
                </div>

                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-[100px] pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full -ml-32 -mb-32 blur-[100px] pointer-events-none"></div>
            </motion.div>
        </div>
    );
};

export default Register;
