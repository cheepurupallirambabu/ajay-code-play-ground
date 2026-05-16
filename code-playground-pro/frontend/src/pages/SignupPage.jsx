import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, KeyRound, ArrowRight } from 'lucide-react';

const SignupPage = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    
    const { register, verifyOTP } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        const res = await register(formData);
        setLoading(false);
        if (res?.success) {
            setStep(2);
        }
    };

    const handleVerify = async (e) => {
        e.preventDefault();
        setLoading(true);
        const success = await verifyOTP(formData.email, otp);
        setLoading(false);
        if (success) {
            navigate('/editor');
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[128px] pointer-events-none" />

            <div className="w-full max-w-md">
                <div className="glass p-8 rounded-3xl border border-white/10 shadow-2xl relative z-10">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-black mb-2">
                            {step === 1 ? 'Create Account' : 'Verify Email'}
                        </h1>
                        <p className="text-muted-foreground text-sm">
                            {step === 1 
                                ? 'Join the ultimate frontend playground' 
                                : `Enter the 6-digit code sent to ${formData.email}`}
                        </p>
                    </div>

                    {step === 1 ? (
                        <form onSubmit={handleRegister} className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-muted-foreground ml-1">Username</label>
                                <div className="relative">
                                    <User className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                    <input 
                                        type="text" name="username" value={formData.username} onChange={handleChange} required
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                        placeholder="johndoe"
                                    />
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-muted-foreground ml-1">Email</label>
                                <div className="relative">
                                    <Mail className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                    <input 
                                        type="email" name="email" value={formData.email} onChange={handleChange} required
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-muted-foreground ml-1">Password</label>
                                <div className="relative">
                                    <Lock className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                    <input 
                                        type="password" name="password" value={formData.password} onChange={handleChange} required minLength="6"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>

                            <button 
                                type="submit" disabled={loading}
                                className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 mt-6 disabled:opacity-50"
                            >
                                {loading ? 'Sending OTP...' : 'Continue'}
                                {!loading && <ArrowRight className="w-5 h-5" />}
                            </button>
                            
                            <p className="text-center text-sm text-muted-foreground mt-4">
                                Already have an account? <Link to="/login" className="text-primary hover:underline">Log in</Link>
                            </p>
                        </form>
                    ) : (
                        <form onSubmit={handleVerify} className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-muted-foreground ml-1">One-Time Password</label>
                                <div className="relative">
                                    <KeyRound className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                    <input 
                                        type="text" value={otp} onChange={(e) => setOtp(e.target.value)} required maxLength="6"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all tracking-widest text-center text-xl font-mono"
                                        placeholder="123456"
                                    />
                                </div>
                            </div>

                            <button 
                                type="submit" disabled={loading || otp.length !== 6}
                                className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 mt-6 disabled:opacity-50"
                            >
                                {loading ? 'Verifying...' : 'Verify Account'}
                            </button>
                            
                            <button 
                                type="button" onClick={() => setStep(1)}
                                className="w-full text-center text-sm text-muted-foreground mt-4 hover:text-white transition-colors"
                            >
                                Back to Registration
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SignupPage;
