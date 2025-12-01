import { create } from 'zustand';
import type {AppState} from '@/types/user.types';

export const useStore = create<AppState>((set) => ({
    user: null,
    token: localStorage.getItem('token'),
    setUser: (user) => set({ user }),
    setToken: (token) => {
        if (token) {
            localStorage.setItem('token', token);
        } else {
            localStorage.removeItem('token');
        }
        set({ token });
    },
    logout: () => {
        localStorage.removeItem('token');
        set({ user: null, token: null });
    },
}));