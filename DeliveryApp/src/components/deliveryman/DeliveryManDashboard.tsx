import React, { useState, useEffect } from 'react';
import { Truck, CheckCircle, Play, Flag } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { api } from '../../services/api';
import type {DeliveryTrip} from '@/types/trip.types.ts';
import { getStatusColor } from '../../utils/statuscolors.ts';

export const DeliveryManDashboard: React.FC = () => {
    const { user } = useStore();
    const [trips, setTrips] = useState<DeliveryTrip[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadTrips();
    }, []);

    const loadTrips = async () => {
        try {
            setLoading(true);
            const data = await api.getAssignedTrips(user?.id!);
            setTrips(data);
        } catch (err) {
            console.error('Error loading trips:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleAccept = async (tripId: string) => {
        try {
            await api.acceptTrip(tripId);
            alert('Trip accepted successfully!');
            loadTrips();
        } catch (err) {
            alert('Error accepting trip');
        }
    };

    const handleStart = async (tripId: string) => {
        try {
            await api.startTrip(tripId);
            alert('Trip started successfully!');
            loadTrips();
        } catch (err) {
            alert('Error starting trip');
        }
    };

    const handleEnd = async (tripId: string) => {
        try {
            await api.endTrip(tripId);
            alert('Trip completed successfully!');
            loadTrips();
        } catch (err) {
            alert('Error ending trip');
        }
    };

    if (loading) {
        return (
            <div className="p-6 flex justify-center items-center">
                <div className="text-gray-600">Loading trips...</div>
            </div>
        );
    }

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-6">My Delivery Trips</h2>

            {trips.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-8 text-center">
                    <Truck className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No assigned trips</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {trips.map((trip) => (
                        <div key={trip.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <Truck className="w-6 h-6 text-blue-600" />
                                    <h3 className="font-bold text-lg">Trip {trip.id?.slice(0, 8)}</h3>
                                </div>
                                <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(trip.status)}`}>
                  {trip.status}
                </span>
                            </div>

                            <div className="mb-4">
                                <p className="text-sm text-gray-600 mb-2">
                                    <span className="font-medium">Packages:</span> {trip.packageIds?.length || 0}
                                </p>
                                {trip.packages && trip.packages.length > 0 && (
                                    <div className="bg-gray-50 rounded-lg p-3 space-y-1">
                                        {trip.packages.map((pkg, index) => (
                                            <div key={pkg.id} className="text-xs text-gray-600">
                                                {index + 1}. Package {pkg.id?.slice(0, 8)} - {pkg.status}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="flex gap-2">
                                {trip.status === 'CREATED' && (
                                    <button
                                        onClick={() => handleAccept(trip.id!)}
                                        className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
                                    >
                                        <CheckCircle className="w-4 h-4" />
                                        Accept Trip
                                    </button>
                                )}

                                {trip.status === 'ASSIGNED' && (
                                    <button
                                        onClick={() => handleStart(trip.id!)}
                                        className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"
                                    >
                                        <Play className="w-4 h-4" />
                                        Start Trip
                                    </button>
                                )}

                                {trip.status === 'OUT_FOR_DELIVERY' && (
                                    <button
                                        onClick={() => handleEnd(trip.id!)}
                                        className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 flex items-center justify-center gap-2"
                                    >
                                        <Flag className="w-4 h-4" />
                                        End Trip
                                    </button>
                                )}

                                {trip.status === 'COMPLETED' && (
                                    <div className="flex-1 text-center text-green-600 text-sm font-medium py-2">
                                        ✓ Trip Completed
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};