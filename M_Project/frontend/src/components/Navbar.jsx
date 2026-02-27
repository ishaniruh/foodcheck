import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, User, LogOut, Menu, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const { user, logout, isAdmin } = useAuth();
    const { cart } = useCart();

    return (
        <nav className="glass sticky top-0 z-50 py-4 transition-all duration-300">
            <div className="container mx-auto px-4 flex justify-between items-center">
                <Link to="/" className="text-3xl font-black tracking-tight flex items-center gap-2">
                    <motion.div
                        whileHover={{ rotate: 10 }}
                        className="bg-primary text-secondary p-2 rounded-2xl shadow-lg shadow-primary/30"
                    >
                        <ShoppingCart size={24} />
                    </motion.div>
                    <span className="text-white tracking-tighter">Food<span className="text-primary">Dash</span></span>
                </Link>

                <div className="flex items-center gap-8">
                    <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-2xl text-slate-300">
                        <MapPin size={16} className="text-primary" />
                        <span className="text-sm font-bold">Across India</span>
                    </div>

                    <div className="flex items-center gap-6">
                        <Link to="/cart" className="relative group p-2 rounded-xl hover:bg-white/10 transition-all">
                            <ShoppingCart size={24} className="text-white group-hover:text-primary transition-colors" />
                            {cart.items?.length > 0 && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute -top-1 -right-1 bg-primary text-secondary text-[10px] font-black h-5 w-5 rounded-full flex items-center justify-center border-2 border-secondary shadow-lg"
                                >
                                    {cart.items.length}
                                </motion.span>
                            )}
                        </Link>
                        {user ? (
                            <div className="flex items-center gap-6">
                                {isAdmin ? (
                                    <Link to="/admin/dashboard" className="hidden sm:block text-sm font-black text-primary hover:text-white transition-all uppercase tracking-widest">
                                        Admin Dashboard
                                    </Link>
                                ) : (
                                    <Link to="/orders" className="hidden sm:block text-sm font-bold text-slate-300 hover:text-primary transition-all">
                                        Orders
                                    </Link>
                                )}
                                <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                                    <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-primary to-primary-dark text-secondary flex items-center justify-center text-sm font-black shadow-lg shadow-primary/20">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <button
                                        onClick={logout}
                                        className="p-2 hover:bg-white/5 text-slate-400 hover:text-red-500 rounded-xl transition-all"
                                        title="Logout"
                                    >
                                        <LogOut size={20} />
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link to="/login" className="text-sm font-black text-slate-300 hover:text-primary transition-all uppercase tracking-widest">
                                    Sign In
                                </Link>
                                <Link to="/register" className="btn-primary">
                                    Join Now
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
