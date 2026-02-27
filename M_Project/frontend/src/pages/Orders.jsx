import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Package, Clock, MapPin, ChevronRight, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await api.get('/orders/user');
                setOrders(res.data.data);
            } catch (err) {
                console.error('Error fetching orders', err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const getStatusStyles = (status) => {
        switch (status) {
            case 'Delivered': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
            case 'Preparing': return 'bg-primary/10 text-primary border-primary/20';
            case 'Out for Delivery': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
            case 'Cancelled': return 'bg-red-500/10 text-red-500 border-red-500/20';
            default: return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[70vh]">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-20 min-h-screen">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-16"
            >
                <h1 className="text-4xl lg:text-6xl font-black text-white uppercase tracking-tighter italic mb-4 flex items-center gap-6">
                    <Package className="text-primary" size={48} />
                    My <span className="text-gradient">Selection</span>
                </h1>
                <p className="text-slate-500 font-black uppercase tracking-[0.3em] text-xs">A record of your culinary journeys</p>
            </motion.div>

            {orders.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-32 glass-dark rounded-[4rem] border border-white/5 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
                    <ShoppingBag className="mx-auto text-slate-700 mb-8" size={64} />
                    <p className="text-slate-400 text-xl font-medium mb-10 max-w-sm mx-auto">Your collection is currently empty. The finest kitchens await your command.</p>
                    <Link to="/" className="btn-primary px-12 py-5 text-sm font-black uppercase tracking-[0.2em] shadow-2xl shadow-primary/20 hover:scale-105 transition-all">Start Curating</Link>
                </motion.div>
            ) : (
                <div className="space-y-10">
                    <AnimatePresence>
                        {orders.map((order, index) => (
                            <motion.div
                                key={order._id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-dark rounded-[3.5rem] border border-white/5 overflow-hidden hover:border-primary/20 transition-all group"
                            >
                                <div className="p-10 md:p-14">
                                    <div className="flex flex-col md:flex-row justify-between md:items-center gap-8 mb-12">
                                        <div className="flex items-center gap-6">
                                            <div className="p-5 bg-white/5 rounded-3xl border border-white/10 group-hover:border-primary/30 transition-all">
                                                <Package className="text-primary" size={24} />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-1">Authorization</p>
                                                <p className="text-lg font-black text-white italic tracking-tighter uppercase">#{order._id.slice(-8)}</p>
                                            </div>
                                        </div>
                                        <div className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border self-start ${getStatusStyles(order.status)}`}>
                                            {order.status}
                                        </div>
                                    </div>

                                    <div className="space-y-6 mb-12">
                                        {order.items.map((item, idx) => (
                                            <div key={idx} className="flex justify-between items-center group/item border-b border-white/5 pb-6 last:border-0 last:pb-0">
                                                <div className="flex items-center gap-4">
                                                    <span className="h-2 w-2 bg-primary rounded-full group-hover/item:scale-150 transition-transform"></span>
                                                    <span className="text-slate-300 font-black uppercase text-xs tracking-widest">{item.name} <span className="text-primary ml-2">x{item.quantity}</span></span>
                                                </div>
                                                <span className="text-white font-black italic tracking-tighter">₹{item.price * item.quantity}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                                        <div className="flex items-center gap-10">
                                            <div className="flex items-center gap-3 text-slate-500">
                                                <Clock size={16} className="text-primary" />
                                                <span className="text-[10px] font-black uppercase tracking-widest">{new Date(order.createdAt).toLocaleDateString()}</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-slate-500">
                                                <MapPin size={16} className="text-primary" />
                                                <span className="text-[10px] font-black uppercase tracking-widest max-w-[150px] truncate">{order.deliveryAddress}</span>
                                            </div>
                                        </div>
                                        <div className="text-2xl font-black text-white italic tracking-tighter flex items-end gap-3">
                                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 pb-1">Investment</span>
                                            <span className="text-primary text-4xl">₹{order.totalAmount}</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
};

export default Orders;
