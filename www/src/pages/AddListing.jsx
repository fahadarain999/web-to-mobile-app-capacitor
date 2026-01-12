import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, DollarSign, Weight, MapPin, Camera, X, ArrowLeft, Check, AlertCircle, ChevronDown, Sparkles } from 'lucide-react';
import storage from '../utils/storage';

// InputWrapper component 
const InputWrapper = ({ icon: Icon, children, className = "" }) => (
    <div className={`flex items-center w-full h-14 px-5 bg-white rounded-2xl border border-gray-200 focus-within:border-[var(--color-primary)] focus-within:ring-4 focus-within:ring-[var(--color-primary)]/10 transition-all shadow-sm ${className}`}>
        {Icon && <Icon size={20} className="text-gray-400 min-w-[20px]" />}
        <div className={`flex-1 h-full flex items-center ${Icon ? 'ml-3' : ''}`}>
            {children}
        </div>
    </div>
);

const AddListing = () => {
    const [formData, setFormData] = useState({
        title: '', category: '', weight: '', price: '',
        description: '', location: '', condition: 'good'
    });
    const [images, setImages] = useState([]);
    const [showSuccess, setShowSuccess] = useState(false);
    const navigate = useNavigate();

    // Load images from IndexedDB
    useEffect(() => {
        const loadImages = async () => {
            try {
                const savedImages = await storage.getTemporaryImages();
                if (savedImages && savedImages.length > 0) {
                    setImages(savedImages);
                }
            } catch (error) {
                console.error('Error loading images:', error);
            }
        };
        loadImages();
    }, []);

    // Save images to IndexedDB
    useEffect(() => {
        const saveImages = async () => {
            try {
                if (images.length > 0) {
                    await storage.saveTemporaryImages(images);
                } else {
                    await storage.clearTemporaryImages();
                }
            } catch (error) {
                console.error('Error saving images:', error);
            }
        };
        saveImages();
    }, [images]);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        if (images.length + files.length > 5) return alert('Max 5 images');
        files.forEach(file => {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImages(prev => [...prev, { id: Date.now() + Math.random(), url: reader.result }]);
            };
            reader.readAsDataURL(file);
        });
    };

    const removeImage = (imageId) => {
        setImages(images.filter(i => i.id !== imageId));
    };

    const handlePublishListing = async () => {
        if (!formData.title.trim()) return alert('Please enter a title');
        if (!formData.category) return alert('Please select a category');
        if (!formData.weight || parseFloat(formData.weight) <= 0) return alert('Please enter a valid weight');
        if (!formData.price || parseFloat(formData.price) <= 0) return alert('Please enter a valid price');
        if (!formData.location.trim()) return alert('Please enter a pickup address');
        if (images.length === 0) return alert('Please add at least one image');

        const newListing = {
            id: Date.now(),
            ...formData,
            images: images,
            status: 'active',
            createdAt: new Date().toISOString()
        };

        try {
            await storage.saveListing(newListing);
            setFormData({
                title: '', category: '', weight: '', price: '',
                description: '', location: '', condition: 'good'
            });
            setImages([]);
            await storage.clearTemporaryImages();
            setShowSuccess(true);
            setTimeout(() => {
                navigate('/seller-dashboard');
            }, 1500);
        } catch (error) {
            console.error('Error saving listing:', error);
            alert('Failed to save listing. Please try again.');
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="min-h-screen bg-[var(--color-light)] pb-24 font-sans border-t-8 border-[var(--color-primary)]">

            {/* Header */}
            <div className="bg-white/80 backdrop-blur-md sticky top-0 z-30 border-b border-gray-100">
                <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button onClick={() => navigate('/seller-dashboard')} className="p-2.5 hover:bg-gray-100/80 rounded-xl transition-all active:scale-95 text-gray-600">
                            <ArrowLeft size={20} />
                        </button>
                        <h1 className="text-xl font-bold font-heading text-[var(--color-dark)]">New Listing</h1>
                    </div>
                    <div className="text-sm font-medium text-[var(--color-primary)] bg-indigo-50 px-3 py-1 rounded-lg hidden sm:block">
                        Draft saved
                    </div>
                </div>
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-4xl mx-auto px-4 py-8 space-y-8"
            >
                {/* Image Upload Section */}
                <motion.div variants={itemVariants} className="bg-white p-6 sm:p-8 rounded-[2rem] shadow-[var(--shadow-card)] border border-gray-100 overflow-hidden relative group hover:shadow-lg transition-all duration-300">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-primary)] opacity-5 rounded-bl-[100px] pointer-events-none" />

                    <div className="flex items-center justify-between mb-6 relative z-10">
                        <div>
                            <h3 className="text-lg font-bold text-[var(--color-dark)] flex items-center gap-2">
                                <Camera size={22} className="text-[var(--color-primary)]" />
                                Photos
                            </h3>
                            <p className="text-sm text-[var(--color-text-muted)] mt-1">Add up to 5 photos of your scrap.</p>
                        </div>
                        {images.length > 0 && (
                            <button
                                onClick={() => setImages([])}
                                className="text-sm text-red-500 hover:text-red-700 font-bold px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors"
                            >
                                Clear All
                            </button>
                        )}
                    </div>

                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 lg:gap-4">
                        {images.map(img => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.5 }}
                                key={img.id}
                                className="aspect-square relative rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 shadow-sm"
                            >
                                <img src={img.url} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                                <button
                                    onClick={() => removeImage(img.id)}
                                    className="absolute top-1 right-1 bg-white/90 backdrop-blur text-red-500 rounded-full p-1.5 shadow-sm hover:bg-red-500 hover:text-white transition-all active:scale-90"
                                >
                                    <X size={14} />
                                </button>
                            </motion.div>
                        ))}
                        {images.length < 5 && (
                            <label className="aspect-square rounded-2xl border-2 border-dashed border-gray-300 hover:border-[var(--color-primary)] bg-gray-50/50 hover:bg-indigo-50/30 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all group">
                                <div className="p-3 bg-white rounded-full shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all">
                                    <Sparkles size={20} className="text-gray-400 group-hover:text-[var(--color-primary)]" />
                                </div>
                                <span className="text-xs font-bold text-gray-500 group-hover:text-[var(--color-primary)]">Add Photo</span>
                                <input type="file" accept="image/*" multiple onChange={handleImageUpload} className="hidden" />
                            </label>
                        )}
                    </div>
                </motion.div>

                {/* Main Details */}
                <motion.div variants={itemVariants} className="bg-white p-6 sm:p-8 rounded-[2rem] shadow-[var(--shadow-card)] border border-gray-100 space-y-6">
                    <div>
                        <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-2 ml-1">Title</label>
                        <InputWrapper>
                            <input value={formData.title} name="title" onChange={handleChange} placeholder="What are you selling? (e.g. Copper Wire)" className="w-full h-full bg-transparent border-none outline-none font-bold text-[var(--color-dark)] placeholder:text-gray-400 placeholder:font-normal" />
                        </InputWrapper>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="relative">
                            <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-2 ml-1">Category</label>
                            <InputWrapper>
                                <select value={formData.category} name="category" onChange={handleChange} className="w-full h-full bg-transparent border-none outline-none font-bold text-[var(--color-dark)] cursor-pointer appearance-none z-10 relative">
                                    <option value="">Select Category</option>
                                    {['Metal', 'Plastic', 'Paper', 'Electronics', 'Glass', 'Other'].map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                                <ChevronDown className="absolute right-5 text-gray-400 pointer-events-none" size={20} />
                            </InputWrapper>
                        </div>
                        <div className="relative">
                            <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-2 ml-1">Condition</label>
                            <InputWrapper>
                                <select value={formData.condition} name="condition" onChange={handleChange} className="w-full h-full bg-transparent border-none outline-none font-bold text-[var(--color-dark)] cursor-pointer appearance-none z-10 relative">
                                    <option value="good">Good</option>
                                    <option value="fair">Fair</option>
                                    <option value="poor">Poor</option>
                                </select>
                                <ChevronDown className="absolute right-5 text-gray-400 pointer-events-none" size={20} />
                            </InputWrapper>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-2 ml-1">Description</label>
                        <textarea
                            value={formData.description}
                            name="description"
                            onChange={handleChange}
                            rows="4"
                            className="w-full p-5 rounded-2xl border border-gray-200 focus:border-[var(--color-primary)] focus:ring-4 focus:ring-[var(--color-primary)]/10 outline-none font-medium text-[var(--color-dark)] resize-none transition-all shadow-sm placeholder:text-gray-400"
                            placeholder="Describe the quality, quantity, and other details..."
                        />
                    </div>
                </motion.div>

                {/* Price & Weight */}
                <motion.div variants={itemVariants} className="bg-white p-6 sm:p-8 rounded-[2rem] shadow-[var(--shadow-card)] border border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-2 ml-1">Estimated Weight (kg)</label>
                        <InputWrapper icon={Weight}>
                            <input type="number" name="weight" value={formData.weight} onChange={handleChange} className="w-full h-full bg-transparent border-none outline-none font-bold text-[var(--color-dark)] placeholder:text-gray-400 text-lg" placeholder="0" />
                        </InputWrapper>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-2 ml-1">Total Price (₹)</label>
                        <InputWrapper icon={DollarSign}>
                            <input type="number" name="price" value={formData.price} onChange={handleChange} className="w-full h-full bg-transparent border-none outline-none font-bold text-[var(--color-dark)] placeholder:text-gray-400 text-lg" placeholder="0" />
                        </InputWrapper>
                    </div>
                </motion.div>

                {/* Location */}
                <motion.div variants={itemVariants} className="bg-white p-6 sm:p-8 rounded-[2rem] shadow-[var(--shadow-card)] border border-gray-100">
                    <label className="block text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-2 ml-1">Pickup Address</label>
                    <InputWrapper icon={MapPin}>
                        <input type="text" name="location" value={formData.location} onChange={handleChange} className="w-full h-full bg-transparent border-none outline-none font-bold text-[var(--color-dark)] placeholder:text-gray-400" placeholder="Enter full address..." />
                    </InputWrapper>
                </motion.div>

                {/* Submit Action */}
                <motion.div variants={itemVariants} className="pt-4">
                    <motion.button
                        whileTap={{ scale: 0.98 }}
                        whileHover={{ y: -2 }}
                        onClick={handlePublishListing}
                        className="w-full h-16 btn-primary text-white rounded-2xl font-bold text-xl shadow-lg hover:shadow-indigo-500/30 transition-all flex items-center justify-center gap-3 cursor-pointer relative overflow-hidden group border-none"
                    >
                        <span className="relative z-10">Publish Listing</span>
                        <div className="relative z-10 bg-white/20 p-2 rounded-full group-hover:rotate-12 transition-transform">
                            <Check size={24} />
                        </div>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </motion.button>
                </motion.div>
            </motion.div>

            {/* Success Modal */}
            <AnimatePresence>
                {showSuccess && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 30 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 30 }}
                            className="bg-white rounded-[2.5rem] p-10 max-w-sm w-full text-center shadow-2xl relative overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)]" />

                            <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                                <Check size={40} className="text-[var(--color-primary)] stroke-[3]" />
                            </div>
                            <h3 className="text-3xl font-extrabold text-[var(--color-dark)] mb-3 tracking-tight">Published!</h3>
                            <p className="text-[var(--color-text-muted)] font-medium leading-relaxed">
                                Your listing has been successfully visible on the marketplace.
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AddListing;
