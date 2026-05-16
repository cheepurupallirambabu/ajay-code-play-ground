import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, User, LogOut, Search, Flame, Layout } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="h-16 glass border-b border-white/10 flex items-center justify-between px-6 z-50 sticky top-0">
            <div className="flex items-center gap-8">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="p-2 bg-primary rounded-lg group-hover:rotate-12 transition-transform">
                        <Code2 className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-bold tracking-tight">CodePlay <span className="text-primary">Pro</span></span>
                </Link>

                

                <div className="relative hidden lg:block">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input 
                        type="text" 
                        placeholder="Search pens..." 
                        className="bg-white/5 border border-white/10 rounded-full py-1.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 w-64 transition-all"
                    />
                </div>

                {user ? (
                    <div className="flex items-center gap-4">
                        <Link to={`/profile/${user.username}`} className="flex items-center gap-2 glass p-1 pr-3 rounded-full hover:bg-white/10 transition-colors">
                            <img src={user.avatar} alt={user.username} className="w-8 h-8 rounded-full border border-white/20" />
                            <span className="text-sm font-medium">{user.username}</span>
                        </Link>
                        <button onClick={logout} className="p-2 text-muted-foreground hover:text-destructive transition-colors">
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                ) : (
                    <div className="flex items-center gap-3">
                        <Link to="/login" className="text-sm font-medium px-4 py-2 hover:text-primary transition-colors">Log In</Link>
                        <Link to="/signup" className="bg-primary hover:bg-primary/90 text-white text-sm font-medium px-5 py-2 rounded-lg transition-all shadow-lg shadow-primary/20">Sign Up</Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
