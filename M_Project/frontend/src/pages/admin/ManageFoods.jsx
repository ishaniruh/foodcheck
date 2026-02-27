import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../services/api';
import { Plus, Trash2, Edit } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import Image from '../../components/Image';

const ManageFoods = () => {
    const { id: restaurantId } = useParams();
    const [foods, setFoods] = useState([]);
    const [editingId, setEditingId] = useState(null);

    const fetchFoods = async () => {
        setLoading(true);
        try {
            const res = await api.get(`/foods/${restaurantId}`);
            setFoods(res.data.data);
        } catch (err) {
            toast.error('Failed to load menu');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchFoods();
    }, [restaurantId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('name', formData.name);
        data.append('price', formData.price);
        data.append('category', formData.category);
        if (image) data.append('image', image);

        try {
            if (editingId) {
                await api.put(`/foods/${editingId}`, data);
                toast.success('Item updated');
            } else {
                await api.post(`/foods/${restaurantId}`, data);
                toast.success('Food added');
            }
            setShowForm(false);
            setEditingId(null);
            setFormData({ name: '', price: '', category: '' });
            fetchFoods();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Operation failed');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this item?')) return;
        try {
            await api.delete(`/foods/${id}`);
            toast.success('Item removed');
            fetchFoods();
        } catch (err) {
            toast.error('Failed to delete');
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[60vh]">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-16">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
                <div>
                    <h1 className="text-4xl lg:text-5xl font-black text-white uppercase tracking-tighter">
                        Manage <span className="text-gradient italic">Gastronomy</span>
                    </h1>
                    <p className="text-slate-500 mt-2 font-black uppercase tracking-[0.3em] text-[10px]">Menu curation dashboard</p>
                </div>
                <button
                    onClick={() => {
                        setShowForm(!showForm);
                        setEditingId(null);
                        setFormData({ name: '', price: '', category: '' });
                    }}
                    className="btn-primary px-10 py-4 text-xs font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20"
                >
                    {showForm ? 'Cancel Curation' : 'Add Signature Dish'}
                </button>
            </div>

            {showForm && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-dark p-10 rounded-[3rem] border border-white/10 mb-16 max-w-2xl mx-auto relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
                    <h2 className="text-2xl font-black text-white mb-8 uppercase tracking-tight">
                        {editingId ? 'Refine' : 'Add'} <span className="text-primary">Creation</span>
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <input
                            type="text" placeholder="Dish Name" required
                            className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-primary/50 transition-all"
                            value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                        <div className="grid grid-cols-2 gap-6">
                            <input
                                type="number" placeholder="Price (₹)" required
                                className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-primary/50 transition-all"
                                value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })}
                            />
                            <input
                                type="text" placeholder="Category" required
                                className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:border-primary/50 transition-all"
                                value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}
                            />
                        </div>
                        <input
                            type="file" onChange={e => setImage(e.target.files[0])}
                            className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-slate-400 file:bg-primary file:text-secondary file:border-none file:rounded-lg file:px-4 file:py-1 file:mr-4 file:font-black file:text-[10px] file:uppercase transition-all"
                        />
                        <button type="submit" className="w-full btn-primary py-5 text-sm font-black uppercase tracking-[0.3em]">
                            {editingId ? 'Save Refinements' : 'Add to Collection'}
                        </button>
                    </form>
                </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
                {foods.map(food => (
                    <motion.div
                        layout
                        key={food._id}
                        className="glass-dark p-8 rounded-[3rem] border border-white/5 flex items-center gap-8 hover:border-primary/30 transition-all group"
                    >
                        <div className="relative w-32 h-32 shrink-0 overflow-hidden rounded-[2rem] border-2 border-white/5">
                            <Image src={food.image} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-125" alt="" />
                        </div>
                        <div className="flex-grow">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-2xl font-black text-white uppercase tracking-tight group-hover:text-primary transition-colors">{food.name}</h3>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{food.category}</p>
                                </div>
                                <span className="text-2xl font-black text-primary bg-primary/5 px-4 py-2 rounded-2xl border border-primary/10">₹{food.price}</span>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => {
                                        setEditingId(food._id);
                                        setFormData({ name: food.name, price: food.price, category: food.category });
                                        setShowForm(true);
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }}
                                    className="p-3 bg-white/5 hover:bg-primary/20 text-slate-400 hover:text-primary rounded-2xl border border-white/5 transition-all text-xs font-black uppercase tracking-widest flex items-center gap-2"
                                >
                                    <Edit size={16} /> Edit
                                </button>
                                <button onClick={() => handleDelete(food._id)} className="p-3 bg-white/5 hover:bg-red-500/20 text-slate-400 hover:text-red-500 rounded-2xl border border-white/5 transition-all text-xs font-black uppercase tracking-widest flex items-center gap-2">
                                    <Trash2 size={16} /> Delete
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default ManageFoods;
