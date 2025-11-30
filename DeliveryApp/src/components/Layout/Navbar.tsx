import React from 'react';
import { LogOut } from 'lucide-react';
import { useStore } from '../../store/useStore';

export const Navbar: React.FC = () => {
    const { user, logout } = useStore();

    return (
        <nav className="bg-white shadow-lg">
            <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <img src="../../../public/logo_2.png" alt="Pak Flash Logo" className="h-20 w-auto mr-2"/>
                </div>
                <div className="flex items-center gap-4">
          <span className="text-sm text-white px-2 py-2.5 rounded bg-[#F58220] font-bold">
            {user?.customer?.name || user?.deliveryMan?.name || user?.username}
          </span>
                    <button
                        onClick={logout}
                        className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 font-bold"
                    >
                        <LogOut className="w-4 h-4" />
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};