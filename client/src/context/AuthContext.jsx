import { createContext, useState, useContext, useEffect } from 'react';
import api from '../config/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (token) {
            api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            fetchUser();
        } else {
            setLoading(false);
        }
    }, [token]);

    const fetchUser = async () => {
        try {
            const response = await api.get('/me');
            setUser(response.data.user);
        } catch (error) {
            localStorage.removeItem('token');
            setToken(null);
            delete api.defaults.headers.common['Authorization'];
        } finally {
            setLoading(false);
        }
    };

    const login = async (credentials) => {
        try {
            const response = await api.post('/login', credentials);  // ← POST!

            localStorage.setItem('token', response.data.token);
            setToken(response.data.token);
            setUser(response.data.user);

            return response.data;
        } catch (error) {
            throw error;  // Component will handle error display
        }
    };

    const register = async (userData) => {
        try {
            const response = await api.post('/register', userData);  // ← POST!

            localStorage.setItem('token', response.data.token);
            setToken(response.data.token);
            setUser(response.data.user);

            return response.data;
        } catch (error) {
            throw error;
        }
    };

    const logout = async () => {
        try {
            await api.post('/logout');  // ← POST!
        } catch (error) {
            console.error('Logout API call failed:', error);
        } finally {
            // Always clear local state
            localStorage.removeItem('token');
            setToken(null);
            setUser(null);
            delete api.defaults.headers.common['Authorization'];
        }
    };

    const value = {
        user,
        token,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};