import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useLanguage } from './context/LanguageContext';
import { authAPI } from './utils/api';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import FarmerForm from './pages/FarmerForm';
import Dashboard from './pages/Dashboard';

// Icons
import { FaLanguage } from 'react-icons/fa';

function App() {
    const { language, toggleLanguage, t } = useLanguage();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkSession();
    }, []);

    const checkSession = async () => {
        try {
            const response = await authAPI.checkSession();
            if (response.data.logged_in) {
                setUser(response.data);
            }
        } catch (error) {
            console.error('Session check failed:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            await authAPI.logout();
            setUser(null);
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-2xl text-farm-green-600">Loading...</div>
            </div>
        );
    }

    return (
        <BrowserRouter>
            <div className="min-h-screen">
                {/* Language Toggle - Fixed position */}
                <button
                    onClick={toggleLanguage}
                    className="fixed top-4 right-4 z-50 bg-white shadow-lg rounded-full p-3 hover:bg-farm-green-50 transition-all"
                    title={language === 'en' ? 'Switch to Tamil' : 'Switch to English'}
                >
                    <FaLanguage className="text-2xl text-farm-green-600" />
                    <span className="ml-2 font-semibold text-farm-green-700">
                        {language === 'en' ? 'த' : 'EN'}
                    </span>
                </button>

                <Routes>
                    <Route
                        path="/login"
                        element={user ? <Navigate to="/dashboard" /> : <Login setUser={setUser} />}
                    />
                    <Route
                        path="/register"
                        element={user ? <Navigate to="/dashboard" /> : <Register setUser={setUser} />}
                    />
                    <Route
                        path="/form"
                        element={user ? <FarmerForm user={user} /> : <Navigate to="/login" />}
                    />
                    <Route
                        path="/dashboard"
                        element={user ? <Dashboard user={user} onLogout={handleLogout} /> : <Navigate to="/login" />}
                    />
                    <Route
                        path="/"
                        element={<Navigate to={user ? "/dashboard" : "/login"} />}
                    />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;
