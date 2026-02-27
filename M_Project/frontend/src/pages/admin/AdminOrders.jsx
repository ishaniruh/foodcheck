import { useState, useEffect } from 'react';
import api from '../../services/api';
import { ShoppingBag, Check, X, Truck } from 'lucide-react';
import { toast } from 'react-hot-toast';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const res = await api.get('/orders/admin');
            setOrders(res.data.data);
        } catch (err) {
            console.error(err);
            toast.error('Failed to load orders');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();

        // Automated logistics refresh every 30 seconds
        const pollInterval = setInterval(() => {
            fetchOrders();
        }, 30000);

        return () => clearInterval(pollInterval);
    }, []);

    const updateStatus = async (id, status) => {
        try {
            await api.put(`/orders/${id}/status`, { status });
            toast.success(`Order ${status}`);
            fetchOrders();
        } catch (err) {
            toast.error('Failed to update');
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
                <div>
                    <h1 className="text-4xl lg:text-5xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
                        <ShoppingBag className="text-primary" size={40} />
                        Order <span className="text-gradient italic">Logistics</span>
                    </h1>
                    <p className="text-slate-500 mt-2 font-black uppercase tracking-[0.3em] text-[10px]">Real-time fulfillment management</p>
                </div>
            </div>

            <div className="glass-dark rounded-[3rem] border border-white/5 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-white/5 border-b border-white/10">
                            <tr>
                                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Connoisseur</th>
                                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Selection</th>
                                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Investment</th>
                                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Fulfillment</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {orders.map(order => (
                                <tr key={order._id} className="hover:bg-white/[0.02] transition-colors">
                                    <td className="px-8 py-6">
                                        <p className="font-black text-white uppercase tracking-tight">{order.user?.name || 'Guest'}</p>
                                        <p className="text-[10px] font-medium text-slate-500 mt-1 italic">{order.deliveryAddress}</p>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex flex-wrap gap-2">
                                            {order.items?.map((i, idx) => (
                                                <span key={idx} className="bg-white/5 text-slate-400 px-3 py-1 rounded-lg text-[10px] font-black border border-white/5">
                                                    {i.name} <span className="text-primary">x{i.quantity}</span>
                                                </span>
                                            ))}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 font-black text-primary text-lg">₹{order.totalAmount}</td>
                                    <td className="px-8 py-6">
                                        <span className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-full border ${order.status === 'Delivered' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
                                            order.status === 'Cancelled' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                                                order.status === 'Preparing' ? 'bg-primary/10 text-primary border-primary/20' :
                                                    'bg-slate-500/10 text-slate-500 border-slate-500/20'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex justify-end gap-3">
                                            <button onClick={() => updateStatus(order._id, 'Preparing')} className="p-3 bg-white/5 hover:bg-primary/20 text-slate-400 hover:text-primary rounded-2xl border border-white/5 transition-all text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                                                <X size={14} className="rotate-45" /> Prep
                                            </button>
                                            <button onClick={() => updateStatus(order._id, 'Out for Delivery')} className="p-3 bg-white/5 hover:bg-primary/20 text-slate-400 hover:text-primary rounded-2xl border border-white/5 transition-all text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                                                <Truck size={14} /> Send
                                            </button>
                                            <button onClick={() => updateStatus(order._id, 'Delivered')} className="p-3 bg-white/5 hover:bg-emerald-500/20 text-slate-400 hover:text-emerald-500 rounded-2xl border border-white/5 transition-all text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                                                <Check size={14} /> Done
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {orders.length === 0 && (
                    <div className="text-center py-32 text-slate-600 font-black uppercase tracking-[0.3em] text-[10px]">
                        The collection is currently awaiting orders.
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminOrders;
