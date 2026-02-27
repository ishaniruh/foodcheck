import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Utensils, ShoppingBag, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminLayout = ({ children }) => {
    const location = useLocation();

    const menuItems = [
        { path: '/admin/dashboard', icon: <LayoutDashboard size={20} />, label: 'Overview' },
        { path: '/admin/restaurants', icon: <Utensils size={20} />, label: 'Collection' },
        { path: '/admin/orders', icon: <ShoppingBag size={20} />, label: 'Logistics' },
    ];

    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-[#020617] relative overflow-hidden">
            {/* Background Decorative Element */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 animate-pulse"></div>

            {/* Admin Sidebar */}
            <aside className="w-full md:w-80 bg-black/40 backdrop-blur-3xl border-r border-white/5 p-10 flex flex-col z-20">
                <div className="mb-16 flex items-center gap-4 px-2">
                    <div className="h-10 w-1.5 bg-primary rounded-full shadow-[0_0_15px_rgba(212,175,55,0.5)]"></div>
                    <div>
                        <h2 className="text-2xl font-black text-white uppercase tracking-tighter italic">Admin <span className="text-primary">Portal</span></h2>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mt-1">Management Suite</p>
                    </div>
                </div>

                <nav className="space-y-4 flex-grow">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-4 px-6 py-5 rounded-[2rem] transition-all text-xs font-black uppercase tracking-widest group ${location.pathname === item.path ? 'bg-primary text-secondary shadow-2xl shadow-primary/20 scale-105' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                        >
                            <span className={`${location.pathname === item.path ? 'text-secondary' : 'text-primary group-hover:scale-110 transition-transform'}`}>
                                {item.icon}
                            </span>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="mt-20 pt-10 border-t border-white/5">
                    <Link to="/" className="flex items-center gap-3 text-[10px] font-black text-slate-500 hover:text-primary transition-all uppercase tracking-[0.2em] group">
                        <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" /> Exit to Boutique
                    </Link>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-grow p-6 md:p-12 lg:p-16 overflow-y-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {children}
                </motion.div>
            </main>
        </div>
    );
};

export default AdminLayout;
