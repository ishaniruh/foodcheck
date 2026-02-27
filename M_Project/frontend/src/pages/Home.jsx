import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { MapPin, Star, Clock, Search, ArrowRight, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from '../components/Image';

const Home = () => {
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const categories = [
        { name: 'Biryani', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=400' },
        { name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400' },
        { name: 'Burgers', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=400' },
        { name: 'Chinese', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&q=80&w=400' },
        { name: 'Desserts', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=400' },
        { name: 'Healthy', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400' },
    ];

    const brands = [
        { name: 'Starbucks', logo: 'https://upload.wikimedia.org/wikipedia/en/d/d3/Starbucks_Corporation_Logo_2011.svg' },
        { name: 'Burger King', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/85/Burger_King_logo_%282021%29.svg' },
        { name: 'McDonalds', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/36/McDonald%27s_Golden_Arches.svg' },
        { name: 'KFC', logo: 'https://upload.wikimedia.org/wikipedia/en/b/bf/KFC_logo.svg' },
        { name: "Domino's", logo: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Domino%27s_pizza_logo.svg' },
        { name: 'Pizza Hut', logo: 'https://upload.wikimedia.org/wikipedia/en/d/d2/Pizza_Hut_logo.svg' },
        { name: 'Subway', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5c/Subway_2016_logo.svg' },
        { name: 'Zomato', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/bd/Zomato_Logo.svg' },
    ];

    const fetchRestaurants = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await api.get('/restaurants');
            setRestaurants(res.data.data);
        } catch (err) {
            console.error('Error fetching restaurants', err);
            setError('Could not connect to the server. Please ensure the backend is running on port 5000.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRestaurants();
    }, []);

    const filteredRestaurants = restaurants.filter(r =>
        r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.description?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (error) {
        return (
            <div className="flex flex-col justify-center items-center h-[60vh] gap-6 text-center px-4">
                <div className="bg-red-50 p-6 rounded-[2rem] border-2 border-red-100 max-w-md">
                    <h2 className="text-2xl font-black text-red-600 mb-2">Connection Issues</h2>
                    <p className="text-slate-600 font-medium mb-6">{error}</p>
                    <button
                        onClick={fetchRestaurants}
                        className="btn-primary bg-red-600 hover:bg-red-700 shadow-red-200"
                    >
                        Try Again
                    </button>
                    <div className="mt-8 pt-6 border-t border-red-100 text-xs text-slate-400 font-bold uppercase tracking-widest">
                        Tip: Run "npm run seed" in the backend folder
                    </div>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="flex flex-col justify-center items-center h-[60vh] gap-4">
                <div className="relative">
                    <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-100"></div>
                    <div className="absolute inset-0 animate-spin rounded-full h-16 w-16 border-t-4 border-primary"></div>
                </div>
                <p className="text-secondary-light font-bold animate-pulse">Finding the best spots for you...</p>
            </div>
        );
    }

    return (
        <div className="pb-20">
            {/* Hero Section */}
            <section className="relative pt-12 pb-24 overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2 text-center lg:text-left">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                            >
                                <span className="inline-block px-4 py-2 rounded-2xl bg-primary/10 text-primary text-sm font-black mb-8 uppercase tracking-widest">
                                    🇮🇳 India's #1 Food Delivery App
                                </span>
                                <h1 className="text-6xl lg:text-8xl font-black text-white leading-[1.05] mb-8">
                                    Taste the <span className="text-gradient">Magic</span> Delivered <span className="relative inline-block">Fast<span className="absolute bottom-2 left-0 w-full h-3 bg-primary/20 -rotate-1"></span></span>
                                </h1>
                                <p className="text-xl text-slate-400 mb-12 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium bg-white/5 backdrop-blur-sm p-4 rounded-3xl border border-white/10">
                                    Discover a world of flavors from India’s finest kitchens, delivered with love to your doorstep in minutes.
                                </p>

                                <div className="relative max-w-2xl mx-auto lg:mx-0 group">
                                    <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                                        <Search size={24} className="text-slate-400 group-focus-within:text-primary transition-colors" />
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="Search for restaurants, cuisines, or dishes..."
                                        className="w-full pl-16 pr-44 py-7 bg-white/5 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border-2 border-white/10 focus:border-primary/40 focus:outline-none transition-all text-xl font-medium text-white placeholder:text-slate-500"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                    <button className="absolute right-3 top-3 bottom-3 bg-primary text-white px-10 rounded-[2rem] font-black hover:bg-primary-dark transition-all flex items-center gap-3 shadow-lg shadow-primary/40 active:scale-95 text-lg">
                                        Search <ArrowRight size={22} />
                                    </button>
                                </div>
                            </motion.div>
                        </div>

                        <div className="lg:w-1/2 relative">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                transition={{ duration: 1, type: "spring" }}
                                className="relative z-10"
                            >
                                <div className="relative rounded-[4rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] border-[12px] border-white max-w-lg mx-auto transform hover:rotate-2 transition-transform duration-700">
                                    <img
                                        src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1000"
                                        className="w-full aspect-[4/5] object-cover"
                                        alt="Premium Food"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

                                    <div className="absolute bottom-10 left-10 right-10">
                                        <div className="glass p-6 rounded-[2rem] border-white/20">
                                            <div className="flex items-center gap-4">
                                                <div className="h-12 w-12 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg">
                                                    <Clock size={28} />
                                                </div>
                                                <div>
                                                    <p className="text-xs font-black uppercase tracking-widest text-primary mb-1">Live Tracking</p>
                                                    <p className="text-secondary font-black text-xl">Arriving in <span className="text-primary animate-pulse">20 mins</span></p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Floating Stat Badges */}
                                <motion.div
                                    animate={{ y: [0, -20, 0] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute -top-10 -right-10 glass p-6 rounded-[2.5rem] shadow-2xl flex items-center gap-5 z-20 hover:scale-105 transition-transform"
                                >
                                    <div className="bg-yellow-100 p-3 rounded-[1.5rem] text-yellow-600">
                                        <Star size={32} fill="currentColor" />
                                    </div>
                                    <div>
                                        <p className="font-black text-secondary text-2xl tracking-tighter">4.9/5.0</p>
                                        <p className="text-xs text-secondary-light font-bold uppercase tracking-wider">Top Rated Service</p>
                                    </div>
                                </motion.div>

                                <motion.div
                                    animate={{ x: [0, 20, 0] }}
                                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                    className="absolute bottom-20 -left-16 glass p-6 rounded-[2.5rem] shadow-2xl flex items-center gap-5 z-20 hover:scale-105 transition-transform"
                                >
                                    <div className="bg-green-100 p-3 rounded-[1.5rem] text-green-600">
                                        <MapPin size={32} />
                                    </div>
                                    <div>
                                        <p className="font-black text-secondary text-2xl tracking-tighter">10,000+</p>
                                        <p className="text-xs text-secondary-light font-bold uppercase tracking-wider">Restaurants Active</p>
                                    </div>
                                </motion.div>
                            </motion.div>

                            {/* Background Blobs */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-primary/5 via-accent/5 to-transparent rounded-full blur-[100px] -z-10"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="container mx-auto px-4 mb-24 overflow-hidden">
                <div className="mb-12 text-center lg:text-left">
                    <h2 className="text-4xl lg:text-5xl font-black text-white mb-6">What's on your <span className="text-gradient">mind?</span></h2>
                    <div className="h-2 w-32 bg-primary/20 rounded-full mx-auto lg:mx-0"></div>
                </div>
                <div className="flex gap-10 overflow-x-auto pb-10 mask-fade no-scrollbar">
                    {categories.map((cat, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -10 }}
                            className="flex-shrink-0 group cursor-pointer"
                        >
                            <div className="w-44 h-56 bg-white/5 rounded-[3rem] p-6 border border-white/5 shadow-2xl group-hover:bg-white/10 group-hover:border-primary/30 transition-all text-center flex flex-col items-center justify-between backdrop-blur-md">
                                <div className="w-32 h-32 rounded-full overflow-hidden mb-4 border-4 border-white/10 shadow-inner group-hover:border-primary/20 transition-all">
                                    <Image src={cat.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-125" alt={cat.name} />
                                </div>
                                <p className="font-black text-slate-300 group-hover:text-primary transition-colors text-lg">{cat.name}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Top Brands Section */}
            <section className="py-24 mb-24 relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="mb-16 text-center lg:text-left">
                        <h2 className="text-4xl lg:text-5xl font-black text-white mb-6">Top Brands <span className="text-gradient">Carousel</span></h2>
                        <div className="h-2 w-32 bg-primary/20 rounded-full mx-auto lg:mx-0"></div>
                    </div>
                    <div className="flex gap-10 overflow-x-auto pb-12 mask-fade no-scrollbar px-2">
                        {brands.map((brand, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -15, scale: 1.05 }}
                                className="flex-shrink-0 w-44 h-44 bg-white p-8 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-center justify-center group cursor-pointer overflow-hidden border-2 border-transparent hover:border-primary transition-all duration-500"
                            >
                                <Image
                                    src={brand.logo}
                                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 filter drop-shadow-md"
                                    alt={brand.name}
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
                {/* Decorative background circle */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-primary/5 rounded-full blur-[120px] -z-10"></div>
            </section>

            {/* Deal of the Day Section */}
            <section className="container mx-auto px-4 mb-24">
                <div className="glass-dark p-12 lg:p-20 rounded-[4rem] relative overflow-hidden group border border-primary/20">
                    <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full opacity-30 lg:opacity-100">
                        <img
                            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                            alt="Luxury Dining"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/40 to-transparent"></div>
                    </div>
                    <div className="relative z-10 lg:w-1/2">
                        <motion.span
                            initial={{ x: -20, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            className="inline-block px-5 py-2 rounded-full bg-primary text-secondary text-xs font-black uppercase tracking-[0.3em] mb-8"
                        >
                            Executive Offer
                        </motion.span>
                        <h2 className="text-5xl lg:text-7xl font-black text-white mb-8 leading-tight">
                            Elevate Your <span className="text-primary italic">Taste</span>
                        </h2>
                        <p className="text-slate-400 text-xl font-medium mb-12 leading-relaxed max-w-md">
                            Experience the finest culinary masterpieces from across India with exclusive member-only benefits.
                        </p>
                        <button className="btn-primary flex items-center gap-3 py-5 px-12 group">
                            Join the Elite <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                        </button>
                    </div>

                    {/* Decorative Ring */}
                    <div className="absolute -bottom-24 -left-24 w-96 h-96 border-[40px] border-primary/5 rounded-full -z-10"></div>
                </div>
            </section>

            {/* Restaurant Section */}
            <div className="container mx-auto px-4" id="explore">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
                    <div>
                        <h2 className="text-5xl font-black text-white flex items-center justify-center md:justify-start gap-4 mb-4">
                            Premium Dining
                            <span className="flex h-4 w-4">
                                <span className="animate-ping absolute inline-flex h-4 w-4 rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-4 w-4 bg-primary"></span>
                            </span>
                        </h2>
                        <p className="text-slate-400 font-bold text-lg">Curated list of top restaurants from across India</p>
                    </div>

                    <div className="flex items-center gap-4 bg-white/5 p-2 rounded-3xl shadow-lg border border-white/10 backdrop-blur-md">
                        <button className="px-6 py-3 bg-primary text-secondary font-black rounded-2xl shadow-lg shadow-primary/20">All</button>
                        <button className="px-6 py-3 text-slate-300 font-bold hover:bg-white/10 transition-colors rounded-2xl">Near Me</button>
                        <button className="px-6 py-3 text-slate-300 font-bold hover:bg-white/10 transition-colors rounded-2xl">Offers</button>
                    </div>
                </div>

                <AnimatePresence mode='wait'>
                    {filteredRestaurants.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="text-center py-24 bg-white rounded-[4rem] border-4 border-dashed border-slate-100 shadow-inner"
                        >
                            <img src="https://illustrations.popsy.co/slate/shaking-hands.svg" className="w-64 mx-auto mb-10 opacity-20" alt="No results" />
                            <p className="text-secondary text-2xl font-black mb-4">No results found for your search.</p>
                            <p className="text-secondary-light font-medium mb-10">Try searching for something else or clear filters.</p>
                            <button
                                onClick={() => setSearchQuery('')}
                                className="btn-primary"
                            >
                                Clear All Search
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div
                            layout
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
                        >
                            {filteredRestaurants.map((restaurant, index) => (
                                <motion.div
                                    key={restaurant._id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.1, duration: 0.5 }}
                                    className="shimmer-effect rounded-[3rem]"
                                >
                                    <Link to={`/restaurant/${restaurant._id}`} className="group card overflow-hidden block relative h-full">
                                        <div className="relative h-72 overflow-hidden">
                                            <Image
                                                src={restaurant.image}
                                                alt={restaurant.name}
                                                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>

                                            <div className="absolute top-6 left-6 glass px-3 py-1.5 rounded-2xl text-[10px] font-black flex items-center gap-2 border-white/30 backdrop-blur-md">
                                                <div className="bg-green-500 h-2 w-2 rounded-full animate-pulse"></div>
                                                <span className="text-secondary uppercase tracking-widest">Open Now</span>
                                            </div>

                                            <div className="absolute bottom-6 left-6 flex items-center gap-3">
                                                <div className="bg-yellow-400 text-white px-3 py-1.5 rounded-2xl text-xs font-black flex items-center gap-1.5 shadow-xl">
                                                    <Star size={16} fill="currentColor" />
                                                    4.5
                                                </div>
                                                <div className="glass px-3 py-1.5 rounded-2xl text-[10px] text-secondary font-black border-white/30 uppercase tracking-widest">
                                                    20-30 MINS
                                                </div>
                                            </div>

                                            {index < 3 && (
                                                <div className="absolute top-6 right-6 bg-accent text-white px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl animate-float">
                                                    Elite Choice
                                                </div>
                                            )}
                                        </div>

                                        <div className="p-8">
                                            <div className="flex justify-between items-start mb-4">
                                                <h3 className="text-2xl font-black text-white group-hover:text-primary transition-colors leading-tight">
                                                    {restaurant.name}
                                                </h3>
                                            </div>

                                            <p className="text-slate-400 font-medium line-clamp-2 text-sm leading-relaxed mb-8 h-10">
                                                {restaurant.description}
                                            </p>

                                            <div className="flex items-center justify-between pt-6 border-t border-white/5">
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Cuisine</span>
                                                    <span className="text-xs font-black text-slate-300 group-hover:text-primary transition-colors flex items-center gap-1.5">
                                                        <MapPin size={12} /> {restaurant.address?.split(',')[1] || 'India'}
                                                    </span>
                                                </div>
                                                <div className="flex flex-col items-end">
                                                    <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Cost for two</span>
                                                    <span className="text-xs font-black text-slate-200 tracking-tighter">₹500 for two</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="absolute inset-0 border-4 border-transparent group-hover:border-primary/5 transition-all rounded-[2.5rem] pointer-events-none"></div>
                                    </Link>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Home;
