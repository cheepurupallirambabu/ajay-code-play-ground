import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { EditorProvider } from './context/EditorContext';
import Navbar from './components/layout/Navbar';
import EditorPage from './pages/EditorPage';

import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

// Placeholder Pages
const Home = () => (
    <div className="h-[calc(100vh-64px)] flex flex-col items-center justify-center text-center px-4 space-y-8 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background">
        <div className="space-y-4 max-w-2xl">
            <h1 className="text-6xl font-black tracking-tight leading-tight">
                The IDE for <span className="text-primary">Frontend</span> Educators.
            </h1>
            <p className="text-xl text-muted-foreground">
                Build, share, and fork amazing frontend projects in real-time. 
                Designed for students, teachers, and creators.
            </p>
        </div>
        <div className="flex gap-4">
            <a href="/editor" className="px-8 py-4 bg-primary text-white font-bold rounded-2xl hover:scale-105 transition-all shadow-xl shadow-primary/30">
                Start Coding Now
            </a>
            <a href="/explore" className="px-8 py-4 glass text-white font-bold rounded-2xl hover:bg-white/10 transition-all">
                Explore Feed
            </a>
        </div>
        
        {/* Simple Mock Trending */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 w-full max-w-5xl">
            {[1, 2, 3].map(i => (
                <div key={i} className="glass p-4 rounded-2xl text-left space-y-4 group cursor-pointer hover:border-primary/50 transition-all">
                    <div className="aspect-video bg-black/40 rounded-lg overflow-hidden border border-white/5">
                        <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center opacity-50 group-hover:opacity-100 transition-opacity">
                            <span className="text-xs text-muted-foreground font-mono">Pen Preview #{i}</span>
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold">Amazing Animation Example {i}</h3>
                        <p className="text-sm text-muted-foreground">by @creator{i}</p>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const App = () => {
    return (
        <AuthProvider>
            <EditorProvider>
                <Router>
                    <div className="min-h-screen bg-background text-foreground">
                        <Navbar />
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/editor" element={<EditorPage />} />
                            <Route path="/editor/:id" element={<EditorPage />} />
                            <Route path="/login" element={<LoginPage />} />
                            <Route path="/signup" element={<SignupPage />} />
                            {/* More routes can be added here */}
                        </Routes>
                        <Toaster position="bottom-right" toastOptions={{
                            style: {
                                background: '#18181b',
                                color: '#fff',
                                border: '1px solid rgba(255,255,255,0.1)'
                            }
                        }} />
                    </div>
                </Router>
            </EditorProvider>
        </AuthProvider>
    );
};

export default App;
