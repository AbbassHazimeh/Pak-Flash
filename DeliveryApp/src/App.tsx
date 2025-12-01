import React from 'react';
import { useStore } from './store/useStore';
import {Navbar} from "./components/layout/Navbar.tsx";
import {Login} from './components/auth/Login.tsx';
import {AdminDashboard} from './components/admin/AdminDashboard.tsx';
import {CustomerDashboard} from './components/customer/CustomerDashboard.tsx';
import {DeliveryManDashboard} from './components/deliveryman/DeliveryManDashboard.tsx';

const App: React.FC = () => {
    const { user, token} = useStore();

    if (!token || !user) return <Login />;

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar/>
            <main className="max-w-7xl mx-auto py-6">
                {user.role === 'ADMIN' && <AdminDashboard />}
                {user.role === 'CUSTOMER' && <CustomerDashboard />}
                {user.role === 'DELIVERYMAN' && <DeliveryManDashboard />}
            </main>
        </div>
    );
};

export default App;
