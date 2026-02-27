import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { MapPin, CreditCard, ShoppingBag, CheckCircle2, ArrowRight } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';

const Checkout = () => {
    const { cart, clearLocalCart } = useCart();
    const [address, setAddress] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('COD');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [orderDone, setOrderDone] = useState(false);
    const navigate = useNavigate();

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        if (!address) return toast.error('Please enter delivery address');

        setIsSubmitting(true);
        try {
            await api.post('/orders', {
                deliveryAddress: address,
                paymentMethod
            });
            clearLocalCart();
            setOrderDone(true);
            setTimeout(() => {
                navigate('/orders');
            }, 3000);
        } catch (err) {
            toast.error('Failed to place order');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (orderDone) {
        return (
            <div className="flex-grow flex flex-col items-center justify-center p-10 py-48 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-primary/5 rounded-full blur-[120px] -z-10 animate-pulse"></div>
                <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="h-40 w-40 bg-primary/10 rounded-full flex items-center justify-center mb-10 border border-primary/20 shadow-[0_0_50px_rgba(212,175,55,0.2)]"
                >
                    <CheckCircle2 size={80} className="text-primary" />
                </motion.div>
                <h1 className="text-5xl font-black text-white mb-6 uppercase tracking-tighter italic">Order <span className="text-gradient">Secured</span></h1>
                <p className="text-slate-400 text-lg font-medium max-w-md">Your selection has been forwarded to our master chefs. Prepare for an exquisite experience.</p>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mt-12 animate-pulse">Redirecting to history...</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-20 min-h-screen">
            <div className="mb-16">
                <h1 className="text-4xl lg:text-6xl font-black text-white uppercase tracking-tighter italic mb-4">Final <span className="text-gradient text-white">Review</span></h1>
                <p className="text-slate-500 font-black uppercase tracking-[0.3em] text-xs">Curate your delivery details</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-16">
                <div className="flex-grow space-y-12">
                    {/* Address Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-dark rounded-[3rem] p-12 border border-white/5 relative overflow-hidden"
                    >
                        <h2 className="text-2xl font-black text-white mb-8 flex items-center gap-4 uppercase tracking-tighter">
                            <MapPin className="text-primary" size={28} />
                            Destination
                        </h2>
                        <textarea
                            rows="4"
                            className="w-full p-6 bg-white/5 border border-white/10 rounded-3xl text-white focus:outline-none focus:border-primary/50 transition-all font-medium placeholder:text-slate-600"
                            placeholder="Specify the delivery coordinates..."
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                        />
                    </motion.div>

                    {/* Payment Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="glass-dark rounded-[3rem] p-12 border border-white/5"
                    >
                        <h2 className="text-2xl font-black text-white mb-8 flex items-center gap-4 uppercase tracking-tighter">
                            <CreditCard className="text-primary" size={28} />
                            Settlement
                        </h2>
                        <div className="space-y-6">
                            <label className={`flex items-center gap-6 p-6 rounded-3xl border transition-all cursor-pointer group ${paymentMethod === 'COD' ? 'bg-primary/5 border-primary/40' : 'bg-white/5 border-white/5 hover:border-white/20'}`}>
                                <input
                                    type="radio"
                                    name="payment"
                                    className="hidden"
                                    checked={paymentMethod === 'COD'}
                                    onChange={() => setPaymentMethod('COD')}
                                />
                                <div className={`h-6 w-6 rounded-full border-2 flex items-center justify-center transition-colors ${paymentMethod === 'COD' ? 'border-primary' : 'border-slate-600'}`}>
                                    {paymentMethod === 'COD' && <div className="h-3 w-3 bg-primary rounded-full shadow-[0_0_10px_rgba(212,175,55,0.8)]"></div>}
                                </div>
                                <div>
                                    <span className="font-black text-white uppercase tracking-widest text-sm">Cash on Hand</span>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Traditional fulfillment upon arrival</p>
                                </div>
                            </label>

                            <label className="flex items-center gap-6 p-6 rounded-3xl border border-white/5 bg-white/[0.02] opacity-40 cursor-not-allowed group">
                                <div className="h-6 w-6 rounded-full border-2 border-slate-700 flex items-center justify-center"></div>
                                <div>
                                    <span className="font-black text-slate-500 uppercase tracking-widest text-sm">Digital Ledger</span>
                                    <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest mt-1">Undergoing elite authentication</p>
                                </div>
                            </label>
                        </div>
                    </motion.div>
                </div>

                {/* Bill Card */}
                <div className="lg:w-[450px]">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-dark rounded-[3.5rem] overflow-hidden border border-primary/20 shadow-2xl sticky top-32"
                    >
                        <div className="bg-gradient-to-r from-primary to-primary-dark p-8 text-secondary flex items-center justify-between">
                            <span className="font-black uppercase tracking-[0.2em] text-xs">Awaiting Confirmation</span>
                            <ShoppingBag size={20} />
                        </div>
                        <div className="p-10 space-y-6">
                            <div className="max-h-60 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                                {cart.items.map(item => (
                                    <div key={item.foodItem._id} className="flex justify-between items-center group">
                                        <div>
                                            <span className="text-white font-black uppercase text-[10px] tracking-widest block">{item.foodItem.name}</span>
                                            <span className="text-slate-500 font-bold text-[9px] uppercase tracking-[0.2em]">Quantity: {item.quantity}</span>
                                        </div>
                                        <span className="font-black text-primary text-sm group-hover:scale-110 transition-transform">₹{item.foodItem.price * item.quantity}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-white/10 pt-8 mt-4">
                                <div className="flex justify-between items-end mb-8">
                                    <span className="text-slate-400 font-black uppercase tracking-[0.3em] text-[10px]">Total Investment</span>
                                    <span className="text-4xl font-black text-white italic tracking-tighter">₹{cart.totalAmount}</span>
                                </div>
                            </div>

                            <button
                                onClick={handlePlaceOrder}
                                disabled={isSubmitting}
                                className="w-full py-6 btn-primary text-sm font-black uppercase tracking-[0.4em] disabled:opacity-50 group flex items-center justify-center gap-4"
                            >
                                {isSubmitting ? 'Verifying...' : (
                                    <>Authorize Order <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" /></>
                                )}
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
