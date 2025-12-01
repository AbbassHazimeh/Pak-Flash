import {useStore} from "../../store/useStore.ts";
import {useEffect, useState} from "react";
import type {PackageOrder} from "@/types/package.types.ts";
import {api} from "../../services/api.tsx";
import {CheckCircle, Package} from "lucide-react";

export const CustomerDashboard: React.FC = () => {
    const { user } = useStore();
    const [packages, setPackages] = useState<PackageOrder[]>([]);

    useEffect(() => {
        loadPackages();
    }, []);

    const loadPackages = async () => {
        try {
            const data = await api.getCustomerPackages(user?.id!);
            setPackages(data);
        } catch (err) {
            console.error('Error loading packages:', err);
        }
    };

    const handleConfirm = async (packageId: string) => {
        try {
            await api.confirmPackage(packageId);
            loadPackages();
        } catch (err) {
            alert('Error confirming package');
        }
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-6">My Packages</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {packages.map((pkg) => (
                    <div key={pkg.id} className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center justify-between mb-4">
                            <Package className="w-8 h-8 text-blue-600" />
                            <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                                pkg.status === 'DELIVERED' ? 'bg-purple-100 text-purple-800' :
                                    pkg.status === 'CONFIRMED' ? 'bg-green-100 text-green-800' :
                                        'bg-blue-100 text-blue-800'
                            }`}>
                {pkg.status}
              </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">Package ID: {pkg.id?.slice(0, 12)}</p>
                        <p className="text-sm text-gray-600 mb-4">Phone: {pkg.phone}</p>
                        {pkg.status === 'DELIVERED' && (
                            <button
                                onClick={() => handleConfirm(pkg.id!)}
                                className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"
                            >
                                <CheckCircle className="w-4 h-4" />
                                Confirm Delivery
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};