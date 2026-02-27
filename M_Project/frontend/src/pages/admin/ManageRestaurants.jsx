import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { Utensils, Plus, Edit, Trash2, ExternalLink } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import Image from '../../components/Image';

const ManageRestaurants = () => {
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ name: '', description: '', address: '' });
    const [image, setImage] = useState(null);
    const [editingId, setEditingId] = useState(null);

    const fetchRestaurants = async () => {
        setLoading(true);
        try {
            const res = await api.get('/restaurants');
            setRestaurants(res.data.data);
        } catch (err) {
            toast.error('Failed to load restaurants');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRestaurants();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('name', formData.name);
        data.append('description', formData.description);
        data.append('address', formData.address);
        if (image) data.append('image', image);

        try {
            if (editingId) {
                await api.put(`/restaurants/${editingId}`, data);
                toast.success('Restaurant updated');
            } else {
                await api.post('/restaurants', data);
                toast.success('Restaurant added');
            }
            setShowForm(false);
            setEditingId(null);
            setFormData({ name: '', description: '', address: '' });
            fetchRestaurants();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Operation failed');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            await api.delete(`/restaurants/${id}`);
            toast.success('Restaurant deleted');
            fetchRestaurants();
        } catch (err) {
            toast.error('Failed to delete');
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
                        <Utensils className="text-primary" size={40} />
                        Manage <span className="text-gradient italic">Curations</span>
                    </h1>
                    <p className="text-slate-500 mt-2 font-black uppercase tracking-[0.3em] text-[10px]">Administrative Control Center</p>
                </div>
                <button
                    onClick={() => {
                        setShowForm(!showForm);
                        setEditingId(null);
                        setFormData({ name: '', description: '', address: '' });
                    }}
                    className="btn-primary px-10 py-4 text-xs font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20"
                >
                    {showForm ? 'Close Portal' : 'Add New Establishment'}
                </button>
            </div>

            {showForm && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-dark p-10 rounded-[3rem] border border-white/10 mb-16 max-w-3xl mx-auto relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
                    <h2 className="text-2xl font-black text-white mb-8 uppercase tracking-tight">
                        {editingId ? 'Refine' : 'Establish'} <span className="text-primary">Details</span>
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Restaurant Name</label>
                                <input
                                    type="text" placeholder="e.g. The Grand Heritage" required
                                    className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white focus:border-primary/50 outline-none transition-all"
                                    value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Location / Address</label>
                                <input
                                    type="text" placeholder="e.g. Model Town, Phagwara" required
                                    className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white focus:border-primary/50 outline-none transition-all"
                                    value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Short Narrative (Description)</label>
                            <textarea
                                placeholder="Tell the story of this establishment..." required rows="3"
                                className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white focus:border-primary/50 outline-none transition-all"
                                value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Exhibition Image</label>
                            <input
                                type="file" onChange={e => setImage(e.target.files[0])}
                                className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-slate-400 file:bg-primary file:text-secondary file:border-none file:rounded-lg file:px-4 file:py-1 file:mr-4 file:font-black file:text-[10px] file:uppercase transition-all"
                            />
                        </div>
                        <button type="submit" className="w-full btn-primary py-5 text-sm font-black uppercase tracking-[0.3em]">
                            {editingId ? 'Update Establishment' : 'Authorize & Launch'}
                        </button>
                    </form>
                </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {restaurants.map(res => (
                    <motion.div
                        layout
                        key={res._id}
                        className="glass-dark rounded-[3rem] border border-white/5 overflow-hidden group hover:border-primary/30 transition-all"
                    >
                        <div className="h-48 relative overflow-hidden">
                            <Image src={res.image} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" alt="" />
                            <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent"></div>
                            <div className="absolute bottom-4 left-6">
                                <h3 className="text-xl font-black text-white uppercase tracking-tight">{res.name}</h3>
                                <p className="text-[10px] font-black text-primary uppercase tracking-widest">{res.address}</p>
                            </div>
                        </div>
                        <div className="p-8">
                            <p className="text-slate-500 text-sm font-medium line-clamp-2 mb-8 italic">"{res.description}"</p>
                            <div className="flex items-center justify-between border-t border-white/5 pt-6">
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => {
                                            setEditingId(res._id);
                                            setFormData({ name: res.name, description: res.description, address: res.address });
                                            setShowForm(true);
                                            window.scrollTo({ top: 0, behavior: 'smooth' });
                                        }}
                                        className="p-3 bg-white/5 hover:bg-primary/20 text-slate-400 hover:text-primary rounded-2xl border border-white/5 transition-all"
                                    >
                                        <Edit size={18} />
                                    </button>
                                    <button onClick={() => handleDelete(res._id)} className="p-3 bg-white/5 hover:bg-red-500/20 text-slate-400 hover:text-red-500 rounded-2xl border border-white/5 transition-all">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                                <div className="flex gap-2">
                                    <Link to={`/admin/restaurants/${res._id}/foods`} className="p-3 bg-primary text-secondary rounded-2xl shadow-lg shadow-primary/10 hover:shadow-primary/30 transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                                        Edit Menu
                                    </Link>
                                    <Link to={`/restaurant/${res._id}`} className="p-3 bg-white/5 text-white rounded-2xl border border-white/10 hover:bg-white/10 transition-all">
                                        <ExternalLink size={18} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default ManageRestaurants;
