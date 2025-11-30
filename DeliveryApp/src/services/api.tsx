import type {User, PackageOrder, DeliveryTrip} from '../types';

const API_BASE_URL = 'http://localhost:8080';

const request = async (endpoint: string, options: RequestInit = {}) => {
    const token = localStorage.getItem('token');
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: { ...headers, ...options.headers },
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
    }

    return response.json();
};

export const api = {
    // Auth
    login: (username: string, password: string) =>
        request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ username, password }),
        }),

    // Users
    createCustomer: (customer: User) =>
        request('/users/customer', { method: 'POST', body: JSON.stringify(customer) }),

    createDeliveryMan: (deliveryMan: User) =>
        request('/users/deliveryman', { method: 'POST', body: JSON.stringify(deliveryMan) }),

    getAllCustomers: () => request('/users/customers'),

    getAllDeliveryMen: () => request('/users/deliverymen'),

    // Packages
    createPackage: (pkg: PackageOrder) =>
        request('/packages', { method: 'POST', body: JSON.stringify(pkg) }),

    getAllPackages: () => request('/packages'),

    getAssignedPackages: () => request('/packages/assigned'),

    getCustomerPackages: (customerId: string) =>
        request(`/packages/${customerId}/assignedByCustomer`),

    markDelivered: (packageId: string) =>
        request(`/packages/${packageId}/delivered`, { method: 'PUT' }),

    confirmPackage: (packageId: string) =>
        request(`/packages/${packageId}/confirm`, { method: 'PUT' }),

    // Trips
    createTrip: (trip: DeliveryTrip) =>
        request('/trips', { method: 'POST', body: JSON.stringify(trip) }),

    getAssignedTrips: (deliveryManId: string) =>
        request(`/trips/${deliveryManId}/assigned`),

    acceptTrip: (tripId: string) =>
        request(`/trips/${tripId}/accept`, { method: 'PUT' }),

    startTrip: (tripId: string) =>
        request(`/trips/${tripId}/start`, { method: 'PUT' }),

    endTrip: (tripId: string) =>
        request(`/trips/${tripId}/end`, { method: 'PUT' }),

    // Import
    importUsers: (file: File) => {
        const formData = new FormData();
        formData.append('file', file);
        const token = localStorage.getItem('token');
        return fetch(`${API_BASE_URL}/import/users`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}` },
            body: formData,
        });
    },
};