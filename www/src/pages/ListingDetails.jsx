import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Share2, MapPin, Phone, MessageCircle, Star, Package, Weight, ShieldCheck, ChevronRight } from 'lucide-react';
import storage from '../utils/storage';

const ListingDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [selectedImage, setSelectedImage] = useState(0);
    const [listing, setListing] = useState(null);

    // Load listing from IndexedDB
    useEffect(() => {
        const loadListing = async () => {
            try {
                const foundListing = await storage.getListing(parseInt(id));

                if (foundListing) {
                    // Ensure images is an array
                    const images = foundListing.images
                        ? foundListing.images.map(img => img.url || img)
                        : ['https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=1200&auto=format&fit=crop'];

                    setListing({
                        ...foundListing,
                        images,
                        condition: foundListing.condition || 'Good',
                        description: foundListing.description || 'No description provided.',
                        createdAt: foundListing.createdAt
                            ? new Date(foundListing.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                            : 'Recently',
                        seller: {
                            name: 'Your Business',
                            rating: 4.8,
                            sales: 0,
                            verified: true
                        }
                    });
                } else {
                    // Listing not found, redirect back
                    navigate('/seller-dashboard');
                }
            } catch (error) {
                console.error('Error loading listing:', error);
                navigate('/seller-dashboard');
            }
        };
        loadListing();
    }, [id, navigate]);

    // Show loading state while data is being fetched
    if (!listing) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 font-medium">Loading listing...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-28 font-sans">

            {/* Navbar */}
            <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-40 px-4 h-16 flex items-center justify-between">
                <button onClick={() => navigate('/seller-dashboard')} className="w-10 h-10 hover:bg-gray-100 rounded-full flex items-center justify-center transition-colors">
                    <ArrowLeft size={20} className="text-gray-600" />
                </button>
                <span className="font-bold text-gray-900 truncate max-w-40 sm:max-w-none ml-2">Listing #{id}</span>
                <div className="flex gap-2">
                    <button className="w-10 h-10 hover:bg-gray-100 rounded-full flex items-center justify-center text-gray-600 transition-colors">
                        <Share2 size={20} />
                    </button>
                </div>
            </nav>

            <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Left Column: Images */}
                <div className="space-y-4">
                    <motion.div
                        layoutId={`image-${id}`}
                        className="aspect-[4/3] bg-gray-200 rounded-3xl overflow-hidden shadow-sm relative group"
                    >
                        <img src={listing.images[selectedImage]} className="w-full h-full object-cover" alt="Product" />
                        <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-extrabold uppercase tracking-wide text-gray-900 shadow-sm">
                            {listing.category}
                        </div>
                    </motion.div>

                    <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide snap-x px-1">
                        {listing.images.map((img, i) => (
                            <button
                                key={i}
                                onClick={() => setSelectedImage(i)}
                                className={`w-20 h-20 rounded-2xl flex-shrink-0 overflow-hidden border-2 transition-all snap-start ${selectedImage === i ? 'border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/20' : 'border-transparent opacity-70 hover:opacity-100'}`}
                            >
                                <img src={img} className="w-full h-full object-cover" alt="Thumbnail" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right Column: Details */}
                <div className="space-y-6">
                    {/* Main Info Card */}
                    <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">{listing.title}</h1>
                        </div>

                        <div className="flex items-baseline gap-2 mb-6">
                            <span className="text-4xl font-extrabold text-gray-900">₹{parseInt(listing.price).toLocaleString()}</span>
                            <span className="text-lg font-medium text-gray-400">total</span>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                                <div className="flex items-center gap-2 mb-1 text-[var(--color-primary)]">
                                    <Weight size={18} /> <span className="text-xs font-bold uppercase">Weight</span>
                                </div>
                                <p className="text-lg font-bold text-gray-900">{listing.weight} kg</p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                                <div className="flex items-center gap-2 mb-1 text-[var(--color-primary)]">
                                    <Package size={18} /> <span className="text-xs font-bold uppercase">Condition</span>
                                </div>
                                <p className="text-lg font-bold text-gray-900 capitalize">{listing.condition}</p>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
                        <h3 className="font-bold text-gray-900 mb-3 text-lg">Description</h3>
                        <p className="text-gray-600 leading-relaxed font-medium">{listing.description}</p>
                        <div className="mt-4 pt-4 border-t border-gray-100 text-sm text-gray-400 font-medium">
                            Posted on {listing.createdAt}
                        </div>
                    </div>

                    {/* Seller Card */}
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-indigo-50 rounded-full flex items-center justify-center text-[var(--color-primary)] font-bold text-xl">
                                {listing.seller.name.substring(0, 2)}
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <h4 className="font-bold text-gray-900 text-lg group-hover:text-[var(--color-primary)] transition-colors">{listing.seller.name}</h4>
                                    {listing.seller.verified && <ShieldCheck size={18} className="text-blue-500" />}
                                </div>
                                <div className="flex items-center gap-3 text-sm font-medium text-gray-500 mt-1">
                                    <span className="flex items-center gap-1 text-amber-500"><Star size={14} fill="currentColor" /> {listing.seller.rating}</span>
                                    <span>•</span>
                                    <span>{listing.seller.sales} Sales</span>
                                </div>
                            </div>
                            <ChevronRight size={20} className="text-gray-400 group-hover:text-[var(--color-primary)]" />
                        </div>
                    </div>

                    {/* Location */}
                    <div className="bg-white p-4 rounded-2xl border border-gray-100 flex items-start gap-3">
                        <MapPin className="text-gray-400 mt-1" size={20} />
                        <p className="text-gray-600 font-medium leading-tight pt-0.5">{listing.location}</p>
                    </div>
                </div>
            </div>

            {/* Floating Action Bar */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 px-6 z-50">
                <div className="max-w-5xl mx-auto flex gap-4">
                    <button className="flex-1 h-16 bg-indigo-50 hover:bg-indigo-100 text-[var(--color-primary)] border border-indigo-100 font-bold rounded-2xl flex items-center justify-center gap-2 transition-colors">
                        <MessageCircle size={20} /> <span className="hidden sm:inline">Message</span>
                    </button>
                    <button className="flex-[2] h-16 btn-primary text-white font-bold rounded-2xl shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-98">
                        <Phone size={20} /> Contact Seller
                    </button>
                </div>
            </div>

        </div>
    );
};

export default ListingDetails;
