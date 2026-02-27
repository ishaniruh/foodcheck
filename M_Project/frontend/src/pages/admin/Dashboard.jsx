import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { LayoutDashboard, Utensils, ShoppingBag, Users, Plus, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        restaurants: 0,
        orders: 0,
        users: 0
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [resRes, orderRes] = await Promise.all([
                    api.get('/restaurants'),
                    api.get('/orders/admin')
                ]);
                setStats({
                    restaurants: resRes.data.count,
                    orders: orderRes.data.count,
                    users: 5 // Mock for now
                });
            } catch (err) {
                console.error('Error fetching stats', err);
            }
        };
        fetchStats();
    }, []);

    const cards = [
        { title: 'Signature Establishments', value: stats.restaurants, icon: <Utensils className="text-primary" />, link: '/admin/restaurants', color: 'glass-dark' },
        { title: 'Executive Orders', value: stats.orders, icon: <ShoppingBag className="text-primary" />, link: '/admin/orders', color: 'glass-dark' },
        { title: 'Distinguished Guests', value: stats.users, icon: <Users className="text-primary" />, link: '#', color: 'glass-dark' },
    ];

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16 px-4">
                <div>
                    <h1 className="text-4xl lg:text-5xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
                        <LayoutDashboard className="text-primary" size={40} />
                        Admin <span className="text-gradient italic">Dashboard</span>
                    </h1>
                    <p className="text-slate-500 mt-2 font-black uppercase tracking-[0.3em] text-[10px]">Strategic Oversight & Insights</p>
                </div>
                <Link to="/admin/restaurants" className="btn-primary w-full md:w-auto px-10 py-5 text-xs font-black uppercase tracking-[0.2em] shadow-2xl shadow-primary/20 flex items-center justify-center gap-3">
                    <Plus size={20} /> Manage Collection
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {cards.map((card, idx) => (
                    <motion.div
                        whileHover={{ y: -10 }}
                        key={idx}
                        className={`p-10 rounded-[3.5rem] ${card.color} border border-white/5 relative overflow-hidden group hover:border-primary/40 transition-all`}
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors"></div>
                        <div className="flex justify-between items-start mb-10 relative z-10">
                            <div className="p-5 bg-white/5 rounded-3xl border border-white/10 group-hover:border-primary/40 transition-all">
                                {card.icon}
                            </div>
                            <span className="text-5xl font-black text-white tracking-tighter">{card.value}</span>
                        </div>
                        <h3 className="text-slate-400 font-black uppercase tracking-widest text-xs mb-8">{card.title}</h3>
                        <Link to={card.link} className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-primary hover:text-white transition-all group/link">
                            Audit Details <ArrowRight size={14} className="group-hover/link:translate-x-2 transition-transform" />
                        </Link>
                    </motion.div>
                ))}
            </div>

            <div className="mt-20 glass-dark rounded-[4rem] p-12 border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-primary/5 to-transparent pointer-events-none"></div>
                <h2 className="text-2xl font-black text-white mb-10 uppercase tracking-tighter flex items-center gap-3 relative z-10">
                    <span className="h-2 w-2 bg-primary rounded-full animate-pulse"></span>
                    Immediate Operations
                </h2>
                <div className="flex flex-wrap gap-6 relative z-10">
                    <Link to="/admin/restaurants" className="px-10 py-5 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 hover:bg-white/10 hover:border-primary/40 transition-all">Expand Collection</Link>
                    <Link to="/admin/orders" className="px-10 py-5 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 hover:bg-white/10 hover:border-primary/40 transition-all">Review Global Orders</Link>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
