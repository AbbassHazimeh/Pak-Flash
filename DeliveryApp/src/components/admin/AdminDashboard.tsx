import React, { useState, useEffect } from 'react';
import { Package, Truck, Users, FileUp } from 'lucide-react';
import { api } from '../../services/api';
import type {User, PackageOrder} from '../../types';
import { getStatusColor } from '../../utils/statuscolors.ts';
import {TripManagement}  from './TripManagement.tsx';
import { ImportUsers } from './ImportUsers';
import Select from 'react-select';
export const AdminDashboard: React.FC = () => {

    const [view, setView] = useState<'packages' | 'users' | 'trips' | 'import'>('packages');
    const [packages, setPackages] = useState<PackageOrder[]>([]);
    const [customers, setCustomers] = useState<User[]>([]);
    const [deliveryMen, setDeliveryMen] = useState<User[]>([]);
    const [newPackageName, setNewPackageName] = useState('');
    const [selectedCustomerId, setSelectedCustomerId] = useState('');
    const customerOptions = customers.map((c) => ({
        value: c.id,
        label: `${c.customer?.name} - ${c.customer?.phone}`,
    }));

    useEffect(() => {
        loadData();
    }, [view]);

    useEffect(() => {
        // Load all data on mount
        const fetchInitialData = async () => {
            try {
                if (view === 'packages') {
                    const packagesData = await api.getAllPackages();
                    setPackages(packagesData);
                }

                // Fetch customers and delivery men for dropdowns/trips
                const [custData, delData] = await Promise.all([
                    api.getAllCustomers(),
                    api.getAllDeliveryMen(),
                ]);
                setCustomers(custData);
                setDeliveryMen(delData);
            } catch (err) {
                console.error('Error loading data:', err);
            }
        };

        fetchInitialData();
    }, []); // empty dependency = runs once on mount

    const loadData = async () => {
        try {
            if (view === 'packages') {
                const data = await api.getAllPackages();
                setPackages(data);
            } else if (view === 'users') {
                const [custData, delData] = await Promise.all([
                    api.getAllCustomers(),
                    api.getAllDeliveryMen(),
                ]);
                setCustomers(custData);
                setDeliveryMen(delData);
            }
        } catch (err) {
            console.error('Error loading data:', err);
        }
    };
    const handleCreatePackage = async () => {
        try {
            if (!selectedCustomerId) return;

            const packageData: PackageOrder = {
                name: newPackageName,
                customerId: selectedCustomerId,
                status: 'PENDING',
            };

            const created = await api.createPackage(packageData);
            setPackages((prev) => [created, ...prev]);

            // reset form
            setNewPackageName('');
            setSelectedCustomerId('');
        } catch (err) {
            console.error('Error creating package:', err);
            alert('Failed to create package. Check console for details.');
        }
    };


    return (
        <div className="p-6">
            <div className="flex gap-4 mb-6">
                <button
                    onClick={() => setView('packages')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                        view === 'packages' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'
                    }`}
                >
                    <Package className="w-5 h-5" />
                    Packages
                </button>
                <button
                    onClick={() => setView('users')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                        view === 'users' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'
                    }`}
                >
                    <Users className="w-5 h-5" />
                    Users
                </button>
                <button
                    onClick={() => setView('trips')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                        view === 'trips' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'
                    }`}
                >
                    <Truck className="w-5 h-5" />
                    Trips
                </button>
                <button
                    onClick={() => setView('import')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                        view === 'import' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'
                    }`}
                >
                    <FileUp className="w-5 h-5" />
                    Import
                </button>
            </div>

            {view === 'packages' && (
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Trip ID</th>
                        </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                        {packages.map((pkg) => (
                            <tr key={pkg.id}>
                                <td className="px-6 py-4 text-sm text-gray-900">{pkg.id?.slice(0, 8)}</td>
                                <td className="px-6 py-4 text-sm text-gray-900">{pkg.customerId?.slice(0, 8)}</td>
                                <td className="px-6 py-4 text-sm text-gray-900">{pkg.phone}</td>
                                <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(pkg.status)}`}>
                      {pkg.status}
                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-900">{pkg.deliveryTripId?.slice(0, 8) || 'N/A'}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}

            {view === 'users' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-xl font-bold mb-4">Customers</h3>
                        <div className="space-y-3">
                            {customers.map((customer) => (
                                <div key={customer.id} className="border rounded-lg p-4">
                                    <p className="font-medium">{customer.customer?.name}</p>
                                    <p className="text-sm text-gray-600">{customer.customer?.phone}</p>
                                    <p className="text-xs text-gray-500">{customer.customer?.address}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-xl font-bold mb-4">Delivery Men</h3>
                        <div className="space-y-3">
                            {deliveryMen.map((dm) => (
                                <div key={dm.id} className="border rounded-lg p-4">
                                    <p className="font-medium">{dm.deliveryMan?.name}</p>
                                    <p className="text-sm text-gray-600">{dm.deliveryMan?.phone}</p>
                                    <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(dm.deliveryMan?.status || '')}`}>
                    {dm.deliveryMan?.status}
                  </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {view === 'trips' && (
                <TripManagement
                    customers={customers}
                    deliveryMen={deliveryMen}
                    packages={packages}
                    onTripCreated={loadData}
                />
            )}
            {view === 'packages' && (
                <div className="bg-white rounded-lg shadow p-6 mb-6">
                    <h3 className="text-lg font-bold mb-4">Create New Package</h3>
                    <form
                        className="grid grid-cols-1 md:grid-cols-2 gap-4"
                        onSubmit={async (e) => {
                            e.preventDefault();
                            await handleCreatePackage();
                        }}
                    >
                        <input
                            type="text"
                            placeholder="Package Name"
                            value={newPackageName}
                            onChange={(e) => setNewPackageName(e.target.value)}
                            className="border rounded px-3 py-2"
                            required
                        />

                        <Select
                            options={customerOptions}
                            value={customerOptions.find((opt) => opt.value === selectedCustomerId)}
                            onChange={(opt) => setSelectedCustomerId(opt?.value || '')}
                            placeholder="Select Customer"
                        />

                        <button
                            type="submit"
                            className="bg-blue-600 text-white px-4 py-2 rounded"
                        >
                            Create Package
                        </button>
                    </form>
                </div>
            )}


            {view === 'import' && <ImportUsers />}
        </div>
    );
};