import type { User } from "@/types/user.types.ts";
import type { PackageOrder } from "@/types/package.types.ts";
import { useState } from "react";
import { api } from "../../services/api"; // FIXED
import Select from "react-select";
interface Props {
    customers: User[];
    deliveryMen: User[];
    packages: PackageOrder[];
    onTripCreated: () => void;
}

export const TripManagement: React.FC<Props> = ({
                                                    deliveryMen,
                                                    packages,
                                                    onTripCreated
                                                }) => {

    const [selectedDeliveryMan, setSelectedDeliveryMan] = useState('');
    const [selectedPackages, setSelectedPackages] = useState<string[]>([]);

    const handleCreateTrip = async () => {
        if (!selectedDeliveryMan || selectedPackages.length === 0) {
            alert('Please select a delivery man and at least one package');
            return;
        }

        try {
            await api.createTrip({
                deliveryManId: selectedDeliveryMan,
                packageIds: selectedPackages,
                status: 'CREATED',
            });

            alert('Trip created successfully!');
            await onTripCreated();
            setSelectedDeliveryMan('');
            setSelectedPackages([]);

            onTripCreated(); // IMPORTANT
        } catch (err) {
            alert('Error creating trip');
        }
    };

    const availablePackages = packages.filter(p => p.status === 'PENDING');

    const deliveryManOptions = deliveryMen
        .filter(dm => dm.deliveryMan?.status === 'AVAILABLE')
        .map(dm => ({ value: dm.id!, label: dm.deliveryMan?.name }));

    return (
        <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-bold mb-4">Create Delivery Trip</h3>

            {/* Delivery Man */}
            <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Select Delivery Man</label>
                <Select
                    options={deliveryManOptions}
                    value={deliveryManOptions.find(opt => opt.value === selectedDeliveryMan)}
                    onChange={(opt) => setSelectedDeliveryMan(opt?.value || '')}
                    placeholder="Choose a delivery man..."
                    className="w-full"
                />
            </div>

            {/* Packages */}
            <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Select Packages</label>
                <div className="space-y-2 max-h-64 overflow-y-auto border rounded-lg p-4">
                    {availablePackages.map(pkg => (
                        <label key={pkg.id} className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={selectedPackages.includes(pkg.id!)}
                                onChange={(e) => {
                                    if (e.target.checked) {
                                        setSelectedPackages([...selectedPackages, pkg.id!]);
                                    } else {
                                        setSelectedPackages(selectedPackages.filter(id => id !== pkg.id));
                                    }
                                }}
                            />
                            <span>
                                Package {pkg.id?.slice(0, 8)} - Customer {pkg.customerId?.slice(0, 8)}
                            </span>
                        </label>
                    ))}
                </div>
            </div>

            <button
                onClick={handleCreateTrip}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
                Create Trip
            </button>
        </div>
    );
};
