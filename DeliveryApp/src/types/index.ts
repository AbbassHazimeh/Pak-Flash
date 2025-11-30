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

export interface PackageOrder {
    id?: string;
    name: string;
    customerId: string;
    phone?: string;
    status: 'PENDING' | 'ASSIGNED' | 'DELIVERED' | 'CONFIRMED';
    deliveryTripId?: string | null;
    time?: string;
}

export interface DeliveryTrip {
    id?: string;
    deliveryManId: string;
    packageIds: string[];
    status: 'CREATED' | 'ASSIGNED' | 'OUT_FOR_DELIVERY' | 'COMPLETED';
    packages?: PackageOrder[];
}

export interface AppState {
    user: User | null;
    token: string | null;
    setUser: (user: User | null) => void;
    setToken: (token: string | null) => void;
    logout: () => void;
}