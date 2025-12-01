export interface PackageOrder {
    id?: string;
    name: string;
    customerId: string;
    phone?: string;
    status: 'PENDING' | 'ASSIGNED' | 'DELIVERED' | 'CONFIRMED';
    deliveryTripId?: string | null;
    time?: string;
}