import React, { useState } from 'react';
import { Header } from './components/Header';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';
import { useNavigate } from 'react-router-dom';

const AdminApp: React.FC = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const navigate = useNavigate();

    const handleNavigation = (viewId: string) => {
        // Simple navigation to client side
        navigate('/');
    };

    return (
        <div className="min-h-screen flex flex-col bg-stone-50">
            <Header onNavigate={handleNavigation} />
            {!isLoggedIn ? (
                <AdminLogin
                    onLoginSuccess={() => setIsLoggedIn(true)}
                    onCancel={() => navigate('/')}
                />
            ) : (
                <AdminDashboard onExit={() => { setIsLoggedIn(false); navigate('/'); }} />
            )}
        </div>
    );
};

export default AdminApp;
