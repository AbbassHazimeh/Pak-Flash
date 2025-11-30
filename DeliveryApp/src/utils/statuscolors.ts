export const getStatusColor = (status: string): string => {
    switch (status) {
        case 'PENDING':
            return 'bg-yellow-100 text-yellow-800';
        case 'ASSIGNED':
            return 'bg-blue-100 text-blue-800';
        case 'DELIVERED':
            return 'bg-purple-100 text-purple-800';
        case 'CONFIRMED':
            return 'bg-green-100 text-green-800';
        case 'AVAILABLE':
            return 'bg-green-100 text-green-800';
        case 'ON_TRIP':
            return 'bg-red-100 text-red-800';
        case 'CREATED':
            return 'bg-yellow-100 text-yellow-800';
        case 'OUT_FOR_DELIVERY':
            return 'bg-purple-100 text-purple-800';
        case 'COMPLETED':
            return 'bg-green-100 text-green-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
};