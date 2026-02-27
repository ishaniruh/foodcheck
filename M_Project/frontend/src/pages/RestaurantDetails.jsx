import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { Star, Clock, Plus, Minus, Info, ArrowLeft, Heart, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from '../components/Image';

const RestaurantDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [restaurant, setRestaurant] = useState(null);
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [resRes, foodRes] = await Promise.all([
                    api.get(`/restaurants/${id}`),
                    api.get(`/foods/${id}`)
                ]);
                setRestaurant(resRes.data.data);
                setFoods(foodRes.data.data);
            } catch (err) {
                console.error('Error fetching details', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    if (loading) {
        return (
            <div className="flex flex-col justify-center items-center h-[60vh] gap-4">
                <div className="relative">
                    <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-100"></div>
                    <div className="absolute inset-0 animate-spin rounded-full h-16 w-16 border-t-4 border-primary"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="pb-20">
            {/* Header & Sticky Nav */}
            <div className="container mx-auto px-4 py-12">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-slate-400 font-black hover:text-primary mb-12 transition-all uppercase tracking-widest text-xs group"
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Selection
                </button>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-dark rounded-[3.5rem] p-10 md:p-16 border border-white/10 relative overflow-hidden mb-20 group"
                >
                    <div className="absolute top-0 right-0 w-full h-full opacity-10 blur-3xl pointer-events-none bg-gradient-to-br from-primary via-transparent to-transparent"></div>

                    <div className="flex flex-col lg:flex-row gap-16 items-center relative z-10">
                        <div className="w-full lg:w-[400px] h-[300px] shrink-0 relative">
                            <Image
                                src={restaurant.image}
                                className="w-full h-full rounded-[3rem] object-cover shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] border-4 border-white/5"
                                alt={restaurant.name}
                            />
                            <div className="absolute -top-4 -right-4 flex gap-3">
                                <motion.button whileHover={{ scale: 1.1 }} className="p-4 bg-primary text-secondary rounded-[1.5rem] shadow-xl">
                                    <Heart size={20} />
                                </motion.button>
                            </div>
                        </div>

                        <div className="flex-grow text-center lg:text-left">
                            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
                                <span className="bg-primary text-secondary px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-primary/20">Signature Establishment</span>
                                <span className="bg-white/5 text-slate-300 px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border border-white/10 backdrop-blur-md italic">Chef's Favorite</span>
                            </div>

                            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight leading-tight uppercase">
                                {restaurant.name.split(' ')[0]} <span className="text-gradient italic lowercase">{restaurant.name.split(' ').slice(1).join(' ')}</span>
                            </h1>

                            <p className="text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed font-medium">
                                {restaurant.description}
                            </p>

                            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-12 pt-10 border-t border-white/5">
                                <div className="flex items-center gap-4">
                                    <div className="h-14 w-14 rounded-[1.5rem] bg-white/5 flex items-center justify-center text-primary border border-white/10">
                                        <Star size={24} fill="currentColor" />
                                    </div>
                                    <div className="text-left">
                                        <p className="font-black text-white text-xl uppercase tracking-tighter">4.8 <span className="text-xs text-primary">/ 5.0</span></p>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-none mt-1">Critic's Review</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="h-14 w-14 rounded-[1.5rem] bg-white/5 flex items-center justify-center text-primary border border-white/10">
                                        <Clock size={24} />
                                    </div>
                                    <div className="text-left">
                                        <p className="font-black text-white text-xl uppercase tracking-tighter">Elite <span className="text-xs text-primary">Prep</span></p>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-none mt-1">20-30 Minutes</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Menu Section Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16 px-4">
                    <div>
                        <h2 className="text-4xl lg:text-5xl font-black text-white mb-4 uppercase tracking-tighter">
                            The <span className="text-gradient italic">Collection</span>
                        </h2>
                        <div className="h-1.5 w-24 bg-primary/20 rounded-full"></div>
                    </div>
                    <div className="flex gap-3 overflow-x-auto pb-4 md:pb-0 no-scrollbar">
                        {['All Items', 'Gourmet', 'Artisant', 'Heritage'].map(cat => (
                            <button key={cat} className={`whitespace-nowrap px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${cat === 'All Items' ? 'bg-primary text-secondary shadow-xl shadow-primary/20' : 'bg-white/5 text-slate-400 border border-white/5 hover:border-white/20'}`}>
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Cards Layout */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
                    {foods.map((food, index) => (
                        <motion.div
                            key={food._id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="glass-dark p-8 rounded-[3rem] border border-white/5 flex flex-col sm:flex-row items-center gap-8 hover:border-primary/30 transition-all group"
                        >
                            <div className="relative w-full sm:w-44 h-44 shrink-0 overflow-hidden rounded-[2.5rem] shadow-2xl border-2 border-white/5">
                                <Image
                                    src={food.image}
                                    className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-125"
                                    alt={food.name}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                            </div>

                            <div className="flex-grow text-center sm:text-left w-full">
                                <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 mb-6">
                                    <div>
                                        <h3 className="text-2xl font-black text-white mb-2 leading-tight uppercase tracking-tight group-hover:text-primary transition-colors">{food.name}</h3>
                                        <span className="text-[10px] font-black italic text-slate-500 uppercase tracking-[0.2em]">{food.category}</span>
                                    </div>
                                    <span className="text-2xl font-black text-primary bg-primary/5 px-4 py-2 rounded-2xl border border-primary/10">₹{food.price}</span>
                                </div>

                                <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                                    <div className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-500 tracking-widest">
                                        <div className="flex items-center gap-0.5 text-primary">
                                            {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                                        </div>
                                        <span className="ml-2 font-black italic">Must Experience</span>
                                    </div>
                                    <motion.button
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => addToCart(food._id)}
                                        className="btn-primary py-4 px-10 text-xs font-black uppercase tracking-[0.2em] w-full sm:w-auto shadow-xl shadow-primary/10 hover:shadow-primary/30"
                                    >
                                        Add To Order
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {foods.length === 0 && (
                    <div className="text-center py-40 glass-dark rounded-[4rem] border-4 border-dashed border-white/5">
                        <Utensils size={80} className="mx-auto mb-8 text-white/10" />
                        <p className="text-white text-2xl font-black uppercase tracking-tighter">Menu In Preparation</p>
                        <p className="text-slate-500 mt-4 font-medium max-w-md mx-auto">The executive chef is currently curating a signature menu for this establishment. Please revisit soon.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RestaurantDetails;
