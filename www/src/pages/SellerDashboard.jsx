import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Package, TrendingUp, DollarSign, Search, Filter, Plus, Bell, MoreVertical, LogOut, LayoutGrid, List
} from 'lucide-react';
import storage from '../utils/storage';

const SellerDashboard = () => {
    const [listings, setListings] = useState([]);
    const [viewMode, setViewMode] = useState('grid');
    const navigate = useNavigate();

    // Load listings from IndexedDB on component mount
    useEffect(() => {
        const loadListings = async () => {
            try {
                const savedListings = await storage.getAllListings();
                setListings(savedListings);
            } catch (error) {
                console.error('Error loading listings:', error);
                setListings([]);
            }
        };
        loadListings();
    }, []);

    // Calculate total earnings from all sold and active listings
    const totalEarnings = listings
        .filter(l => l.status === 'sold' || l.status === 'active')
        .reduce((sum, l) => sum + parseFloat(l.price || 0), 0);

    const stats = [
        { label: 'Total Listings', value: listings.length, icon: Package, color: 'text-[var(--color-primary)]', bg: 'bg-indigo-50', border: 'border-indigo-100' },
        { label: 'Active', value: listings.filter(l => l.status === 'active').length, icon: TrendingUp, color: 'text-[var(--color-secondary)]', bg: 'bg-pink-50', border: 'border-pink-100' },
        { label: 'Pending', value: listings.filter(l => l.status === 'pending').length, icon: Filter, color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100' },
        { label: 'Total Earnings', value: `₹${(totalEarnings / 1000).toFixed(1)}k`, icon: DollarSign, color: 'text-[var(--color-accent)]', bg: 'bg-violet-50', border: 'border-violet-100' }
    ];

    return (
        <div className="min-h-screen bg-[var(--color-light)] font-sans pb-24 sm:pb-8">

            {/* Header */}
            <header className="glass sticky top-0 z-30 px-4 sm:px-8 py-4 border-b border-gray-200/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <h1 className="text-2xl font-bold font-heading text-[var(--color-dark)] tracking-tight">Dashboard</h1>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => navigate('/test-data')}
                        className="p-2.5 text-[var(--color-primary)] hover:bg-indigo-50 rounded-xl transition-colors"
                        title="Test Data Generator"
                    >
                        <span className="text-xl">🧪</span>
                    </button>

                    <button className="hidden sm:flex items-center gap-2 btn-primary text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg hover:shadow-indigo-500/30 transition-all active:scale-95" onClick={() => navigate('/add-listing')}>
                        <Plus size={18} strokeWidth={3} />
                        <span>New Listing</span>
                    </button>

                    <button className="p-2.5 text-gray-500 hover:bg-gray-100 rounded-xl transition-colors relative">
                        <Bell size={20} />
                        <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[var(--color-secondary)] rounded-full ring-2 ring-white"></span>
                    </button>

                    <div className="h-8 w-[1px] bg-gray-200 mx-1 hidden sm:block"></div>

                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-secondary)] p-[2px] cursor-pointer">
                        <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
                        </div>
                    </div>
                </div>
            </header>

            <main className="p-4 sm:p-8 max-w-7xl mx-auto space-y-8">

                {/* Stats Section */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -4 }}
                            className={`bg-white/80 backdrop-blur-md p-5 rounded-[1.5rem] border ${stat.border} shadow-sm hover:shadow-[var(--shadow-card)] transition-all duration-300 relative overflow-hidden group`}
                        >
                            <div className="flex justify-between items-start mb-4 relative z-10">
                                <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center shadow-sm`}>
                                    <stat.icon size={24} />
                                </div>
                                <div className={`text-xs font-bold px-2 py-1 rounded-lg bg-gray-50 text-gray-400`}>
                                    +2.5%
                                </div>
                            </div>
                            <div className="relative z-10">
                                <h3 className="text-3xl font-extrabold text-[var(--color-dark)] tracking-tight">{stat.value}</h3>
                                <p className="text-sm font-bold text-[var(--color-text-muted)] mt-1">{stat.label}</p>
                            </div>

                            {/* Decorative gradient blob */}
                            <div className={`absolute -bottom-4 -right-4 w-24 h-24 rounded-full ${stat.bg} filter blur-2xl opacity-50 group-hover:scale-150 transition-transform duration-500`} />
                        </motion.div>
                    ))}
                </div>

                {/* Actions & Filters */}
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <h2 className="text-xl font-bold text-[var(--color-dark)] self-start sm:self-auto">Your Listings</h2>

                    <div className="flex gap-3 w-full sm:w-auto">
                        <div className="relative flex-1 sm:flex-initial sm:w-64 group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[var(--color-primary)] transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full h-11 pl-11 pr-4 bg-white rounded-xl border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-[var(--color-primary)]/20 outline-none transition-all shadow-sm font-medium text-sm"
                            />
                        </div>
                        <button className="h-11 w-11 bg-white ring-1 ring-gray-200 rounded-xl flex items-center justify-center text-gray-500 hover:text-[var(--color-dark)] hover:ring-gray-300 transition-all shadow-sm hover:shadow-md">
                            <Filter size={18} />
                        </button>
                        <div className="bg-white p-1 rounded-xl flex items-center shadow-sm ring-1 ring-gray-200">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-indigo-50 text-[var(--color-primary)]' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                <LayoutGrid size={18} />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-indigo-50 text-[var(--color-primary)]' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                <List size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Content Grid */}
                {listings.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="bg-white/80 backdrop-blur rounded-[2rem] border border-dashed border-gray-300 p-12 text-center"
                    >
                        <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                            <Package size={48} className="text-[var(--color-primary)] opacity-50" />
                        </div>
                        <h3 className="text-xl font-bold text-[var(--color-dark)] mb-2">No Active Listings</h3>
                        <p className="text-[var(--color-text-muted)] max-w-sm mx-auto mb-8">
                            Change that by adding your first product to the marketplace.
                        </p>
                        <button
                            onClick={() => navigate('/add-listing')}
                            className="btn-primary text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 mx-auto shadow-lg hover:shadow-indigo-500/30 hover:scale-105 transition-all"
                        >
                            <Plus size={20} /> Create Listing
                        </button>
                    </motion.div>
                ) : (
                    <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                        <AnimatePresence>
                            {listings.map((listing, idx) => {
                                const imageUrl = listing.images?.[0]?.url || listing.images?.[0] || 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&auto=format&fit=crop';
                                const status = listing.status || 'active';

                                return (
                                    <motion.div
                                        key={listing.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        whileHover={{ y: -8 }}
                                        onClick={() => navigate(`/listing/${listing.id}`)}
                                        className={`bg-white group rounded-3xl overflow-visible border border-gray-100 shadow-sm hover:shadow-[var(--shadow-card)] transition-all duration-300 cursor-pointer ${viewMode === 'list' ? 'flex items-center p-3 gap-4' : ''}`}
                                    >
                                        <div className={`${viewMode === 'list' ? 'w-32 h-32 rounded-2xl' : 'aspect-[4/3] -mx-[1px] -mt-[1px] rounded-t-3xl'} relative overflow-hidden bg-gray-100`}>
                                            <img
                                                src={imageUrl}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                alt={listing.title}
                                            />
                                            {viewMode === 'grid' && (
                                                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wide shadow-sm">
                                                    <span className={status === 'active' ? 'text-[var(--color-primary)]' : 'text-amber-500'}>
                                                        {status}
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        <div className={`flex-1 ${viewMode === 'grid' ? 'p-6' : 'py-1 pr-4'}`}>
                                            <h3 className="font-bold text-[var(--color-dark)] text-lg line-clamp-1 mb-2 group-hover:text-[var(--color-primary)] transition-colors">
                                                {listing.title || 'Untitled Listing'}
                                            </h3>

                                            <div className="flex items-center gap-2 mb-5">
                                                <span className="text-xs font-bold text-[var(--color-text-muted)] bg-gray-100 px-2.5 py-1 rounded-lg">
                                                    {listing.category || 'Recyclable'}
                                                </span>
                                                {viewMode === 'list' && (
                                                    <span className={`text-xs font-bold uppercase tracking-wide px-2 py-0.5 rounded-md bg-gray-50 ${status === 'active' ? 'text-[var(--color-primary)]' : 'text-amber-500'}`}>
                                                        {status}
                                                    </span>
                                                )}
                                            </div>

                                            <div className="flex items-end justify-between border-t border-gray-50 pt-4 mt-auto">
                                                <div>
                                                    <p className="text-xs text-[var(--color-text-light)] font-bold uppercase tracking-wider mb-1">Price</p>
                                                    <p className="text-2xl font-extrabold text-[var(--color-dark)]">
                                                        ₹{parseInt(listing.price || 0).toLocaleString()}
                                                    </p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-xs text-[var(--color-text-light)] font-bold uppercase tracking-wider mb-1">Weight</p>
                                                    <p className="text-sm font-bold text-[var(--color-text-muted)]">
                                                        {parseFloat(listing.weight || 0)} kg
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </div>
                )}
            </main>

            {/* Mobile FAB */}
            <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => navigate('/add-listing')}
                className="fixed bottom-6 right-6 w-14 h-14 btn-primary text-white rounded-full shadow-[var(--shadow-float)] flex items-center justify-center sm:hidden z-40"
            >
                <Plus size={28} />
            </motion.button>
        </div>
    );
};

export default SellerDashboard;
