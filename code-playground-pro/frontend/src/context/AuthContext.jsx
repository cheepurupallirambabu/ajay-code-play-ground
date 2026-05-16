import React, { createContext, useState, useContext, useEffect } from 'react';
import API from '../api/axios';
import { toast } from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMe = async () => {
            try {
                const { data } = await API.get('/auth/me');
                setUser(data.data.user);
            } catch (error) {
                // Not logged in
            } finally {
                setLoading(false);
            }
        };
        fetchMe();
    }, []);

    const login = async (email, password) => {
        try {
            const { data } = await API.post('/auth/login', { email, password });
            setUser(data.data.user);
            localStorage.setItem('token', data.token);
            toast.success('Welcome back!');
            return true;
        } catch (error) {
            toast.error(error.response?.data?.message || 'Login failed');
            return false;
        }
    };

    const register = async (userData) => {
        try {
            await API.post('/auth/register', userData);
            toast.success('OTP sent to your email. Please verify.');
            return { success: true, email: userData.email };
        } catch (error) {
            toast.error(error.response?.data?.message || 'Registration failed');
            return { success: false };
        }
    };

    const verifyOTP = async (email, otp) => {
        try {
            const { data } = await API.post('/auth/verify-otp', { email, otp });
            setUser(data.data.user);
            localStorage.setItem('token', data.token);
            toast.success('Account verified successfully!');
            return true;
        } catch (error) {
            toast.error(error.response?.data?.message || 'Verification failed');
            return false;
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('token');
        toast.success('Logged out');
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, verifyOTP, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
