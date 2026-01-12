import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, Lock, ArrowRight, CheckCircle2, Store, Truck, Sparkles } from 'lucide-react';

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', address: '',
        password: '', confirmPassword: '', accountType: 'seller'
    });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/login');
    };

    const InputField = ({ label, name, type, icon: Icon, placeholder }) => (
        <div className="space-y-1.5 text-left">
            <label className="text-xs font-extrabold text-[var(--color-text-muted)] uppercase tracking-wider ml-1">{label}</label>
            <div className={`flex items-center w-full h-14 px-4 bg-gray-50 hover:bg-white focus-within:bg-white rounded-2xl border-2 transition-all duration-300 ${errors[name]
                ? 'border-red-500 bg-red-50/50'
                : 'border-transparent focus-within:border-[var(--color-primary)] focus-within:shadow-[var(--shadow-glow)]'
                }`}>
                <Icon size={20} className={`min-w-[20px] ${errors[name] ? 'text-red-400' : 'text-gray-400'}`} />
                <input
                    type={type}
                    name={name}
                    value={formData[name]}
                    onChange={handleChange}
                    placeholder={placeholder}
                    className="flex-1 bg-transparent border-none outline-none text-[var(--color-dark)] placeholder:text-gray-400 font-semibold text-base h-full ml-3 w-full"
                />
            </div>
            {errors[name] && <p className="text-red-500 text-xs font-bold ml-1">{errors[name]}</p>}
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 py-6 sm:py-12 font-sans relative overflow-x-hidden overflow-y-auto">
            {/* Background Accents */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[var(--color-primary)] opacity-10 rounded-full blur-3xl pointer-events-none translate-x-1/3 -translate-y-1/3" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[var(--color-secondary)] opacity-10 rounded-full blur-3xl pointer-events-none -translate-x-1/3 translate-y-1/3" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative w-full max-w-2xl bg-white/80 backdrop-blur-xl rounded-3xl sm:rounded-[2.5rem] shadow-2xl shadow-indigo-900/10 border border-white/50 overflow-hidden my-auto"
            >
                <div className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] p-6 sm:p-10 text-center text-white relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
                    <div className="relative z-10">
                        <h1 className="text-2xl sm:text-3xl font-extrabold font-heading mb-2 tracking-tight">Create Account</h1>
                        <p className="text-indigo-100 font-medium text-sm sm:text-base">Join the eco-friendly scrap marketplace</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="p-5 sm:p-10 space-y-6 sm:space-y-8">

                    {/* Account Type Selection */}
                    <div>
                        <label className="text-xs font-extrabold text-[var(--color-text-muted)] uppercase tracking-wider block mb-3 ml-1 text-left">Select Account Type</label>
                        <div className="grid grid-cols-2 gap-4">
                            {['seller', 'buyer'].map((type) => (
                                <button
                                    key={type}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, accountType: type })}
                                    className={`relative p-4 rounded-3xl border-2 flex flex-col items-center gap-3 text-center transition-all duration-300 cursor-pointer group ${formData.accountType === type
                                        ? 'border-[var(--color-primary)] bg-indigo-50 text-[var(--color-primary)] shadow-md shadow-indigo-500/10'
                                        : 'border-gray-100 bg-gray-50 hover:bg-white hover:border-indigo-200 text-gray-500'
                                        }`}
                                >
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${formData.accountType === type ? 'bg-indigo-100 text-[var(--color-primary)]' : 'bg-white text-gray-400 group-hover:text-[var(--color-primary)]'
                                        }`}>
                                        {type === 'seller' ? <Store size={24} /> : <Truck size={24} />}
                                    </div>
                                    <span className="font-bold capitalize text-sm">{type}</span>
                                    {formData.accountType === type && (
                                        <div className="absolute top-3 right-3 text-[var(--color-primary)]"><CheckCircle2 size={20} /></div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <InputField label="Full Name" name="name" type="text" icon={User} placeholder="John Doe" />
                        <InputField label="Email Address" name="email" type="email" icon={Mail} placeholder="name@example.com" />
                        <InputField label="Phone" name="phone" type="tel" icon={Phone} placeholder="9876543210" />
                        <InputField label="Location" name="address" type="text" icon={MapPin} placeholder="City, State" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-1.5 text-left">
                            <label className="text-xs font-extrabold text-[var(--color-text-muted)] uppercase tracking-wider ml-1">Password</label>
                            <div className="flex items-center w-full h-14 px-4 bg-gray-50 hover:bg-white focus-within:bg-white rounded-2xl border-2 border-transparent focus-within:border-[var(--color-primary)] focus-within:shadow-lg focus-within:shadow-[var(--shadow-glow)] transition-all duration-300">
                                <Lock size={20} className="text-gray-400 min-w-[20px]" />
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Create password"
                                    className="flex-1 bg-transparent border-none outline-none text-[var(--color-dark)] placeholder:text-gray-400 font-semibold text-base h-full ml-3 w-full"
                                />
                            </div>
                        </div>
                        <div className="space-y-1.5 text-left">
                            <label className="text-xs font-extrabold text-[var(--color-text-muted)] uppercase tracking-wider ml-1">Confirm</label>
                            <div className="flex items-center w-full h-14 px-4 bg-gray-50 hover:bg-white focus-within:bg-white rounded-2xl border-2 border-transparent focus-within:border-[var(--color-primary)] focus-within:shadow-lg focus-within:shadow-[var(--shadow-glow)] transition-all duration-300">
                                <Lock size={20} className="text-gray-400 min-w-[20px]" />
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="Repeat password"
                                    className="flex-1 bg-transparent border-none outline-none text-[var(--color-dark)] placeholder:text-gray-400 font-semibold text-base h-full ml-3 w-full"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 ml-1 bg-gray-50 p-4 rounded-xl border border-gray-100 text-left">
                        <input type="checkbox" className="mt-0.5 w-4 h-4 rounded border-gray-300 text-[var(--color-primary)] focus:ring-[var(--color-primary)] cursor-pointer" />
                        <p className="text-xs text-gray-500 font-medium leading-relaxed">
                            By creating an account, you agree to our <span className="text-[var(--color-primary)] font-bold cursor-pointer hover:underline">Terms of Service</span> and <span className="text-[var(--color-primary)] font-bold cursor-pointer hover:underline">Privacy Policy</span>.
                        </p>
                    </div>

                    <motion.button
                        whileTap={{ scale: 0.98 }}
                        whileHover={{ y: -2 }}
                        type="submit"
                        className="w-full h-14 btn-primary text-white rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all relative overflow-hidden group"
                    >
                        <span className="relative z-10 tracking-wide">Create Account</span>
                        <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.button>

                    <div className="text-center">
                        <p className="text-gray-500 font-medium text-sm">
                            Already have an account?{' '}
                            <Link to="/login" className="text-[var(--color-primary)] font-extrabold hover:text-[var(--color-primary-hover)] hover:underline inline-flex items-center gap-1">
                                Log in
                            </Link>
                        </p>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default Signup;
