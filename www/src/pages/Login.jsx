import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Recycle, Sparkles } from 'lucide-react';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/seller-dashboard');
    };

    return (
        <div className="min-h-screen flex flex-col justify-center items-center py-10 sm:py-0 bg-gray-50 p-4 font-sans relative overflow-hidden">
            {/* Dynamic Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-[var(--color-primary-light)] to-transparent opacity-30" />
                <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[var(--color-primary)] opacity-20 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute top-1/2 -left-20 w-[500px] h-[500px] bg-[var(--color-secondary)] opacity-15 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-gradient-to-t from-[var(--color-light)] via-transparent to-transparent" />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative w-full max-w-[440px] glass-card rounded-[2.5rem] p-1 overflow-visible shadow-2xl"
            >
                <div className="bg-white/60 backdrop-blur-md rounded-[2.3rem] p-8 sm:p-10 relative z-10 border border-white/50">

                    {/* Header */}
                    <div className="text-center mb-10">
                        <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-secondary)] rounded-3xl flex items-center justify-center shadow-lg shadow-indigo-500/30 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                            <Recycle size={36} className="text-white drop-shadow-md" />
                        </div>
                        <h1 className="text-4xl font-extrabold font-heading text-[var(--color-dark)] mb-2 tracking-tight">
                            Welcome Back
                        </h1>
                        <p className="text-[var(--color-text-muted)] font-medium text-base">Log in to manage your empire</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Email Input */}
                        <div className="space-y-2 text-left">
                            <label className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider ml-1">Email Address</label>
                            <div className={`group flex items-center w-full h-14 px-5 bg-white/50 hover:bg-white focus-within:bg-white rounded-2xl border-2 transition-all duration-300 ${errors.email ? 'border-red-400' : 'border-transparent focus-within:border-[var(--color-primary)] focus-within:shadow-[var(--shadow-glow)]'}`}>
                                <Mail size={20} className={`${errors.email ? 'text-red-400' : 'text-gray-400 group-focus-within:text-[var(--color-primary)]'} transition-colors`} />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="your@email.com"
                                    className="flex-1 bg-transparent border-none outline-none text-[var(--color-dark)] placeholder:text-gray-400 font-semibold h-full ml-3 text-base"
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div className="space-y-2 text-left">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider">Password</label>
                                <Link to="#" className="text-xs font-bold text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors">Forgot?</Link>
                            </div>
                            <div className={`group flex items-center w-full h-14 px-5 bg-white/50 hover:bg-white focus-within:bg-white rounded-2xl border-2 transition-all duration-300 ${errors.password ? 'border-red-400' : 'border-transparent focus-within:border-[var(--color-primary)] focus-within:shadow-[var(--shadow-glow)]'}`}>
                                <Lock size={20} className={`${errors.password ? 'text-red-400' : 'text-gray-400 group-focus-within:text-[var(--color-primary)]'} transition-colors`} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className="flex-1 bg-transparent border-none outline-none text-[var(--color-dark)] placeholder:text-gray-400 font-semibold h-full ml-3 text-base"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <motion.button
                            whileTap={{ scale: 0.98 }}
                            whileHover={{ scale: 1.02 }}
                            type="submit"
                            className="w-full h-14 mt-6 btn-primary rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center gap-3 transition-all relative overflow-hidden group"
                        >
                            <span className="relative z-10 tracking-wide">Sign In</span>
                            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center relative z-10 group-hover:translate-x-1 transition-transform">
                                <ArrowRight size={18} />
                            </div>
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 backdrop-blur-sm" />
                        </motion.button>

                        {/* Footer */}
                        <div className="text-center pt-2">
                            <p className="text-gray-500 font-medium text-sm">
                                New here?{' '}
                                <Link to="/signup" className="text-[var(--color-dark)] font-extrabold hover:text-[var(--color-primary)] inline-flex items-center gap-1 transition-colors">
                                    Create an account
                                    <Sparkles size={14} className="text-[var(--color-primary)]" />
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
