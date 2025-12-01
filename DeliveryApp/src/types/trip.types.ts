import type {PackageOrder} from "./package.types.ts";

export interface DeliveryTrip {
    id?: string;
    deliveryManId: string;
    packageIds: string[];
    status: 'CREATED' | 'ASSIGNED' | 'OUT_FOR_DELIVERY' | 'COMPLETED';
    packages?: PackageOrder[];
}
