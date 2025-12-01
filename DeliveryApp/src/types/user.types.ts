export interface User {
    id?: string;
    username: string;
    password?: string;
    role: 'ADMIN' | 'CUSTOMER' | 'DELIVERYMAN';
    customer?: Customer;
    deliveryMan?: DeliveryMan;
}

export interface Customer {
    name: string;
    phone: string;
    address: string;
}

export interface DeliveryMan {
    name: string;
    phone: string;
    status: 'AVAILABLE' | 'ON_TRIP';
    deliveryTripId: string | null;
}
export interface AppState {
    user: User | null;
    token: string | null;
    setUser: (user: User | null) => void;
    setToken: (token: string | null) => void;
    logout: () => void;
}